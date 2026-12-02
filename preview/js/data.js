// Demo catalogue for the static preview. In WordPress these come from WooCommerce products.
// Prices, sizes and composition are PLACEHOLDERS — replace with the real values in WooCommerce.
// TOMAN prices are placeholders too (Persian site only) — set the real Toman prices before launch.
window.ZABIHI_PRODUCTS = [
  {
    slug: 'aseman',
    cat: 'Kaftans',
    isNew: true,
    price: { TOMAN: 52000000, EUR: 460, AED: 1850 },
    images: ['aseman-01', 'aseman-02', 'aseman-03'],
    swatch: 'linear-gradient(135deg, #bcd4ea 0 60%, #f4f1ea 0)',
    sizes: ['S', 'M', 'L'],
    name: { fa: 'کافتان آسمان', en: 'Aseman Kaftan', ar: 'قفطان Aseman', fr: 'Caftan Aseman' },
    colour: { fa: 'آبی آسمانی / عاجی', en: 'Sky blue / ivory', ar: 'أزرق سماوي / عاجي', fr: 'Bleu ciel / ivoire' },
    desc: {
      fa: 'کافتانی بلند و باز از ژاکارد آبی آسمانی با نقش‌های برجسته گل به رنگ عاجی. آستین‌های گشاد و یک بند ظریف در یقه؛ می‌توان آن را باز یا بسته پوشید.',
      en: 'A long, open kaftan in sky-blue jacquard, its surface raised in ivory floral lines. Wide sleeves and a fine tie at the neck — worn open or closed.',
      ar: 'قفطان طويل مفتوح من الجاكار بلون أزرق سماوي تبرز عليه خطوط زهرية بلون عاجي. أكمام واسعة وشريط رفيع عند العنق، يُلبس مفتوحاً أو مغلقاً.',
      fr: 'Un caftan long et ouvert en jacquard bleu ciel, relevé de lignes florales ivoire. Manches amples et fin lien à l’encolure — à porter ouvert ou fermé.'
    },
    care: {
      fa: 'ژاکارد. فقط خشک‌شویی. (متن نمونه — با اطلاعات واقعی جایگزین شود)',
      en: 'Jacquard. Dry clean only. (Sample text — replace with real composition.)',
      ar: 'جاكار. تنظيف جاف فقط. (نص تجريبي — يُستبدل بالتركيبة الحقيقية)',
      fr: 'Jacquard. Nettoyage à sec uniquement. (Texte d’exemple — à remplacer.)'
    }
  },
  {
    slug: 'golestan',
    cat: 'Kaftans',
    isNew: true,
    price: { TOMAN: 54000000, EUR: 480, AED: 1950 },
    images: ['golestan-02', 'golestan-01', 'golestan-06', 'golestan-03', 'golestan-04', 'golestan-05'],
    swatch: 'conic-gradient(#111 0 50%, #2fb0c2 0 75%, #d4962a 0)',
    sizes: ['S', 'M', 'L'],
    name: { fa: 'کافتان گلستان', en: 'Golestan Kaftan', ar: 'قفطان Golestan', fr: 'Caftan Golestan' },
    colour: { fa: 'مشکی / فیروزه‌ای / طلایی', en: 'Black / turquoise / gold', ar: 'أسود / فيروزي / ذهبي', fr: 'Noir / turquoise / or' },
    desc: {
      fa: 'کافتانی بلند از ژاکارد مشکی با گل‌های درشت فیروزه‌ای و طلایی. بخش‌های حریر در یقه و آستین نور را از خود عبور می‌دهند و برش خفاشی، حرکتی آزاد به لباس می‌بخشد.',
      en: 'A floor-length kaftan in black jacquard with oversized blooms in turquoise and gold. Sheer panels at the yoke and sleeves let the light through; the batwing cut moves freely.',
      ar: 'قفطان طويل من الجاكار الأسود بزهور كبيرة بالفيروزي والذهبي. ألواح شفافة عند الكتفين والأكمام تسمح بمرور الضوء، وقصّة الخفاش تمنحه حركة حرّة.',
      fr: 'Un caftan long en jacquard noir orné de grandes fleurs turquoise et or. Des empiècements transparents à l’empiècement et aux manches laissent passer la lumière ; la coupe chauve-souris accompagne chaque mouvement.'
    },
    care: {
      fa: 'ژاکارد با نخ متالیک. فقط خشک‌شویی. (متن نمونه — با اطلاعات واقعی جایگزین شود)',
      en: 'Jacquard with metallic thread. Dry clean only. (Sample text — replace with real composition.)',
      ar: 'جاكار بخيوط معدنية. تنظيف جاف فقط. (نص تجريبي — يُستبدل بالتركيبة الحقيقية)',
      fr: 'Jacquard à fil métallisé. Nettoyage à sec uniquement. (Texte d’exemple — à remplacer.)'
    }
  },
  {
    slug: 'mahtab',
    cat: 'Capes',
    isNew: false,
    price: { TOMAN: 47000000, EUR: 420, AED: 1700 },
    images: ['mahtab-01', 'mahtab-02'],
    swatch: '#f3efe2',
    sizes: ['One size'],
    name: { fa: 'شنل مهتاب', en: 'Mahtab Cape', ar: 'كاب Mahtab', fr: 'Cape Mahtab' },
    colour: { fa: 'عاجی / طلایی', en: 'Ivory / gold', ar: 'عاجي / ذهبي', fr: 'Ivoire / or' },
    desc: {
      fa: 'شنل‌کافتانی از ارگانزای عاجی با خطوط برجسته نخ طلایی. گشاد و سبک، برای پوشیدن باز روی شلوار یا پیراهن ساده.',
      en: 'A cape-kaftan in ivory organza traced with raised gold-thread embroidery. Cut wide and light, to wear open over trousers or a slip dress.',
      ar: 'كاب-قفطان من الأورجانزا العاجية تزيّنه تطريزات بارزة بخيوط ذهبية. واسع وخفيف، يُلبس مفتوحاً فوق بنطال أو فستان بسيط.',
      fr: 'Une cape-caftan en organza ivoire parcourue de broderies en relief au fil d’or. Ample et légère, à porter ouverte sur un pantalon ou une robe fluide.'
    },
    care: {
      fa: 'ارگانزا با دوخت نخ طلایی. فقط خشک‌شویی. (متن نمونه — با اطلاعات واقعی جایگزین شود)',
      en: 'Organza with gold-thread embroidery. Dry clean only. (Sample text — replace with real composition.)',
      ar: 'أورجانزا مطرّزة بخيوط ذهبية. تنظيف جاف فقط. (نص تجريبي — يُستبدل بالتركيبة الحقيقية)',
      fr: 'Organza brodé de fil d’or. Nettoyage à sec uniquement. (Texte d’exemple — à remplacer.)'
    }
  }
];

// Paris notebook (journal) — each entry is one of the photographs from the Paris trip.
window.ZABIHI_JOURNAL = [
  { img: 'golestan-06', title: 'Golestan at the Louvre', text: 'The Golestan kaftan, hung on a lamppost in the Louvre courtyard.', href: 'product.html?p=golestan' },
  { img: 'paris-02', title: 'Fashion plates, 1890s', text: 'Engraved fashion plates from the 1890s, open on a bouquiniste stall by the Seine — wide sleeves, long lines.' },
  { img: 'paris-03', title: 'Canova’s drapery', text: 'Psyche Revived by Cupid’s Kiss, at the Louvre. Marble that falls like fabric.' },
  { img: 'aseman-03', title: 'Aseman, first light', text: 'The new sky-blue kaftan, in front of the Louvre.', href: 'product.html?p=aseman' },
  { img: 'paris-01', title: 'Paris, early evening', text: 'A red 2CV in a narrow street, just as the lights come on.' },
  { img: 'paris-04', title: 'Colour study', text: 'Alstroemeria on ivory satin: blush, cream and one line of green.' },
  { img: 'golestan-05', title: 'On the steps', text: 'Golestan, on the stone steps.', href: 'product.html?p=golestan' }
];
