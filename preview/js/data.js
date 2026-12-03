// Demo catalogue for the static preview. In WordPress these come from WooCommerce products.
// Prices, sizes and composition are PLACEHOLDERS — replace with the real values in WooCommerce.
// IRT = Iranian toman (WooCommerce's own currency code), shown by default in Persian.
window.ZABIHI_PRODUCTS = [
  {
    slug: 'aseman',
    cat: 'Kaftans',
    isNew: true,
    price: { EUR: 460, AED: 1870, IRT: 46000000 },
    images: ['aseman-01', 'aseman-02', 'aseman-03'],
    pos: ['50% 30%', '50% 35%', '50% 35%'],
    swatch: '#b9cfe4',
    sizes: ['S', 'M', 'L'],
    name: { fa: 'کافتان آسمان', en: 'Aseman Kaftan', ar: 'قفطان Aseman', fr: 'Caftan Aseman' },
    colour: { fa: 'آبی آسمانی', en: 'Sky blue', ar: 'أزرق سماوي', fr: 'Bleu ciel' },
    desc: {
      fa: 'کافتانی بلند از ژاکارد آبی آسمانی که نقش گل‌هایش هم‌رنگ پارچه بافته شده است. آستین‌های گشاد و افتادگی صاف و آزاد.',
      en: 'A long kaftan in pale sky-blue jacquard, woven with a tonal floral pattern. Wide sleeves and an easy, straight fall.',
      ar: 'قفطان طويل من الجاكار بلون أزرق سماوي فاتح، منسوج بنقشة زهرية من اللون نفسه. أكمام واسعة وانسدال مستقيم وحرّ.',
      fr: 'Un caftan long en jacquard bleu ciel pâle, tissé d’un motif floral ton sur ton. Manches amples et tombé droit, tout en aisance.'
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
    price: { EUR: 480, AED: 1950, IRT: 48000000 },
    images: ['golestan-02', 'golestan-05', 'golestan-01', 'golestan-03', 'golestan-06', 'golestan-04'],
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
    price: { EUR: 420, AED: 1700, IRT: 42000000 },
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
