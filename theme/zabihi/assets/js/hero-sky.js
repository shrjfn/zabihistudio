/* Zabihi Studio — the homepage hero: a slow, hazy sky behind a still figure.
   Shared by the WordPress theme and the static preview. No dependencies.

   The figure is a plain image that main.css fades in after the sky. This script only draws the sky:
   without it (or without WebGL 2, or with reduced motion) the CSS sky in its place stands still. */
(function () {
  'use strict';

  var hero = document.querySelector('.home-hero--sky');
  if (!hero || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  /* ---------- Feel: everything worth tuning is here ---------- */
  var SPEED = 4;        // pace of the clouds: 1 barely moves, 4 is like a slow time-lapse
  var CLOUDS = 0.95;    // how clearly the near clouds stand out, 0 to 1
  var MIST = 1;         // the low mist that passes behind the hem, 0 to 1
  var GLOW = 0.22;      // how much the light swells and fades, 0 to 1
  var POINTER = 36;     // how far the near clouds slide with the pointer, in CSS px (the far ones a third)

  /* ---------- Figure: wait for the photo, so it fades in whole ---------- */
  var img = hero.querySelector('.home-hero__figure');
  if (img && !img.complete) {
    var show = function () { hero.classList.remove('is-pending'); };
    hero.classList.add('is-pending');
    img.addEventListener('load', show, { once: true });
    img.addEventListener('error', show, { once: true });
  }

  /* ---------- Shaders ---------- */
  var QUAD = '#version 300 es\n' +
    'in vec2 p; out vec2 uv; void main(){ uv = p * .5 + .5; gl_Position = vec4(p, 0., 1.); }';
  var HASH = 'float h(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }\n';

  // Clouds, drawn small (they have no fine detail) and stretched over the sky.
  // red: a far veil, green: nearer clouds that pass in front of it faster, blue: which side of them is lit,
  // alpha: low mist near the horizon, the closest and quickest of the three.
  var CLOUD = '#version 300 es\n' +
    'precision highp float; in vec2 uv; out vec4 o; uniform float t; uniform float aspect; uniform float look;\n' + HASH +
    'float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*f*(f*(f*6.-15.)+10.);\n' +
    '  return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }\n' +
    'float fbm(vec2 p){ float a = .5, s = 0.; for (int i = 0; i < 5; i++){ s += a * n(p); p = mat2(1.6, .5, -.5, 1.6) * p + 7.3; a *= .48; } return s; }\n' +
    'void main(){\n' +
    '  vec2 p = vec2((uv.x - .5) * aspect, uv.y);\n' +
    '  vec2 far = vec2((p.x + look * .33) * .8 - t * .0085, p.y * 2.7 + p.x * .12);\n' +
    '  vec2 w = vec2(fbm(far * 1.1 + t * .014), fbm(far * 1.1 + 19.7 - t * .012));\n' + // slowly reshapes both layers
    '  vec2 near = vec2((p.x + look) * 1.1 - t * .021, p.y * 2.5 - p.x * .24 - t * .0045) + w * 1.05 + 4.;\n' +
    '  float veil = fbm(far + w * .9);\n' +
    '  float cloud = fbm(near);\n' +
    '  float toLight = fbm(near + vec2(-.13, -.17));\n' +
    '  float mist = fbm(vec2((p.x + look * 1.5) * 1.7 - t * .040, p.y * 4.4 + p.x * .22 - t * .006) + w * 1.2 + 11.);\n' +
    '  o = vec4(smoothstep(.28, .74, veil), smoothstep(.34, .72, cloud), clamp(.5 + (cloud - toLight) * 3.6, 0., 1.), smoothstep(.30, .70, mist));\n' +
    '}';

  // Sky: colours taken from the photo — the grey-green shade of the kaftan above,
  // its ivory and gold thread towards the horizon.
  var SKY = '#version 300 es\n' +
    'precision highp float; in vec2 uv; out vec4 o; uniform sampler2D clouds; uniform float aspect; uniform float amount; uniform float mist; uniform vec3 glow;\n' + HASH +
    'vec3 c(float r, float g, float b){ return vec3(r, g, b) / 255.; }\n' +
    'void main(){\n' +
    '  float y = 1. - uv.y, low = smoothstep(.08, .95, y);\n' +
    '  vec3 s = mix(c(139.,148.,155.), c(159.,164.,163.), smoothstep(0., .36, y));\n' +
    '  s = mix(s, c(180.,176.,166.), smoothstep(.26, .70, y));\n' +
    '  s = mix(s, c(200.,187.,168.), smoothstep(.60, 1.02, y));\n' +
    '  vec4 z = texture(clouds, uv);\n' +
    '  s = mix(s, mix(c(178.,181.,181.), c(211.,200.,183.), low), z.r * .42);\n' +
    '  vec3 shade = mix(c(138.,144.,152.), c(171.,160.,148.), low);\n' +
    '  vec3 lit = mix(c(214.,213.,208.), c(234.,222.,204.), low);\n' +
    '  s = mix(s, mix(shade, lit, z.b), z.g * amount);\n' +
    '  float ground = smoothstep(.42, .88, y);\n' +
    '  s = mix(s, mix(c(170.,158.,144.), c(235.,224.,207.), z.a), ground * mist * (.30 + .50 * abs(z.a - .5)));\n' +
    '  vec2 g = (uv - glow.xy) * vec2(aspect * .60, 1.);\n' +          // light from the left, as on the figure
    '  s += c(20.,14.,6.) * exp(-dot(g, g) * 3.2) * glow.z * (.75 + .5 * z.b);\n' +
    '  s += (h(gl_FragCoord.xy) - .5) * (2.4 / 255.);\n' +             // fine grain: no banding
    '  o = vec4(s, 1.);\n' +
    '}';

  /* ---------- Setup ---------- */
  if (!window.WebGL2RenderingContext) return;
  var canvas = document.createElement('canvas');
  canvas.className = 'home-hero__canvas';
  canvas.setAttribute('aria-hidden', 'true');
  // alpha: a frame the browser shows before it is drawn is see-through (the CSS sky), never black.
  var gl = canvas.getContext('webgl2', { alpha: true, antialias: false, depth: false, stencil: false, powerPreference: 'low-power' });
  if (!gl) return;

  function program(fs) {
    var p = gl.createProgram();
    [[gl.VERTEX_SHADER, QUAD], [gl.FRAGMENT_SHADER, fs]].forEach(function (s) {
      var sh = gl.createShader(s[0]);
      gl.shaderSource(sh, s[1]);
      gl.compileShader(sh);
      gl.attachShader(p, sh);
    });
    gl.bindAttribLocation(p, 0, 'p');
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return null;
    return { p: p, u: {} };
  }
  function uniforms(prog, names) {
    names.forEach(function (n) { prog.u[n] = gl.getUniformLocation(prog.p, n); });
  }

  var cloud = program(CLOUD), sky = program(SKY);
  if (!cloud || !sky) return;
  uniforms(cloud, ['t', 'aspect', 'look']);
  uniforms(sky, ['aspect', 'amount', 'mist', 'glow']);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  var CW = 576, CH = 360, fbo = gl.createFramebuffer();
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, CW, CH, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, gl.getParameter(gl.TEXTURE_BINDING_2D), 0);

  /* ---------- Drawing ---------- */
  var w = 1, h = 1;
  // One canvas pixel per CSS pixel is plenty: nothing in the sky is sharp. Only measured here: resizing
  // a canvas empties it, so draw() does that right before it paints. (Phones resize the hero while
  // scrolling, as the browser's toolbars fold away; until the next frame CSS stretches the last one.)
  function layout() {
    w = Math.max(1, hero.clientWidth);
    h = Math.max(1, hero.clientHeight);
  }

  var time = 0, light = 0, last = 0, raf = 0, onScreen = true;
  var target = 0, ahead = 0, follow = 0;
  function draw(now) {
    raf = requestAnimationFrame(draw);
    var ms = Math.min(50, now - (last || now)); // a throttled tab resumes where it was
    last = now;
    time += ms / 1000 * SPEED;
    light += ms / 1000; // its own clock: faster clouds must not make the light flicker
    // Two chained low-passes: no jump when the pointer enters, no abrupt stop when it leaves.
    var k = 1 - Math.exp(-ms / 800);
    ahead += (target - ahead) * k;
    follow += (ahead - follow) * k;

    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.viewport(0, 0, CW, CH);
    gl.useProgram(cloud.p);
    gl.uniform1f(cloud.u.t, time);
    gl.uniform1f(cloud.u.aspect, w / h);
    gl.uniform1f(cloud.u.look, follow * POINTER / h);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    gl.viewport(0, 0, w, h);
    gl.useProgram(sky.p);
    gl.uniform1f(sky.u.aspect, w / h);
    gl.uniform1f(sky.u.amount, CLOUDS);
    gl.uniform1f(sky.u.mist, MIST);
    gl.uniform3f(sky.u.glow,
      0.25 + 0.05 * Math.sin(light * 0.14), 0.18 + 0.03 * Math.sin(light * 0.22 + 1),
      1 + GLOW * (0.7 * Math.sin(light * 0.31) + 0.3 * Math.sin(light * 0.2 + 2)));
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  function run() { // only while someone can see it
    var on = onScreen && !document.hidden;
    if (on && !raf) { last = 0; raf = requestAnimationFrame(draw); }
    if (!on && raf) { cancelAnimationFrame(raf); raf = 0; }
  }

  hero.querySelector('.home-hero__sky').insertAdjacentElement('afterend', canvas);
  layout();
  if ('ResizeObserver' in window) new ResizeObserver(layout).observe(hero);
  else window.addEventListener('resize', layout);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (e) { onScreen = e[e.length - 1].isIntersecting; run(); }, { rootMargin: '25% 0px' }).observe(hero); // moving again just before it scrolls back in
  }
  document.addEventListener('visibilitychange', run);
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    window.addEventListener('pointermove', function (e) { target = e.clientX / window.innerWidth * 2 - 1; }, { passive: true });
    document.documentElement.addEventListener('pointerleave', function () { target = 0; });
  }
  canvas.addEventListener('webglcontextlost', function () { // the CSS sky underneath takes over
    onScreen = false;
    run();
    canvas.remove();
  });
  run();
})();
