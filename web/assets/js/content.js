/* Content for the v4 static site: pieces, journal entries and interface text in four languages.
   Prices, sizes and composition are PLACEHOLDERS: replace them with the real values before launch.
   IRT = Toman, shown on Persian pages (placeholder amounts at 1 EUR = 100,000 Toman).
   Image names refer to web/assets/img/<name>.jpg (full) and <name>-sm.jpg (900px). */
window.ZS = window.ZS || {};

ZS.pieces = [
  {
    slug: 'golestan',
    type: 'kaftan',
    color: '#B1C3CE', // hover tint: reference palette, nearest to the turquoise
    price: { EUR: 480, AED: 1950, IRT: 48000000 },
    sizes: ['S', 'M', 'L'],
    short: { fa: 'گلستان', en: 'Golestan', ar: 'Golestan', fr: 'Golestan' },
    name: { fa: 'کافتان گلستان', en: 'Golestan Kaftan', ar: 'قفطان Golestan', fr: 'Caftan Golestan' },
    colour: { fa: 'مشکی / فیروزه‌ای / طلایی', en: 'Black / turquoise / gold', ar: 'أسود / فيروزي / ذهبي', fr: 'Noir / turquoise / or' },
    images: [
      { n: 'golestan-02', w: 600, h: 900, tag: 'look' },
      { n: 'golestan-01', w: 600, h: 900, tag: 'look' },
      { n: 'golestan-steps', w: 676, h: 900, tag: 'look' },
      { n: 'golestan-03', w: 600, h: 900, tag: 'look' },
      { n: 'golestan-louvre', w: 676, h: 900, tag: 'detail' },
      { n: 'golestan-04', w: 600, h: 900, tag: 'detail' }
    ],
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
    slug: 'aseman',
    type: 'kaftan',
    color: '#B1BDCA', // hover tint: reference palette, nearest to sky blue
    price: { EUR: 460, AED: 1850, IRT: 46000000 },
    sizes: ['S', 'M', 'L'],
    short: { fa: 'آسمان', en: 'Aseman', ar: 'Aseman', fr: 'Aseman' },
    name: { fa: 'کافتان آسمان', en: 'Aseman Kaftan', ar: 'قفطان Aseman', fr: 'Caftan Aseman' },
    colour: { fa: 'آبی آسمانی', en: 'Sky blue', ar: 'أزرق سماوي', fr: 'Bleu ciel' },
    images: [
      { n: 'aseman-01', w: 600, h: 900, tag: 'look' },
      { n: 'aseman-02', w: 600, h: 900, tag: 'look' },
      { n: 'aseman-03', w: 600, h: 900, tag: 'detail' }
    ],
    desc: {
      fa: 'کافتانی گشاد از ژاکارد آبی آسمانی با نقش برگ برجسته. سرشانه‌ی افتاده، آستین‌های باز و یک پیلی عمیق در پشت.',
      en: 'A wide kaftan in pale sky-blue jacquard with a raised leaf pattern. Dropped shoulders, open sleeves and a deep pleat down the back.',
      ar: 'قفطان واسع من الجاكار بلون أزرق سماوي فاتح بنقش أوراق بارز. أكتاف منسدلة وأكمام مفتوحة وطيّة عميقة على الظهر.',
      fr: 'Un caftan ample en jacquard bleu ciel à motif de feuilles en relief. Épaules tombantes, manches ouvertes et un pli profond dans le dos.'
    },
    care: {
      fa: 'ژاکارد برجسته. فقط خشک‌شویی. (متن نمونه — با اطلاعات واقعی جایگزین شود)',
      en: 'Textured jacquard. Dry clean only. (Sample text — replace with real composition.)',
      ar: 'جاكار بملمس بارز. تنظيف جاف فقط. (نص تجريبي — يُستبدل بالتركيبة الحقيقية)',
      fr: 'Jacquard texturé. Nettoyage à sec uniquement. (Texte d’exemple — à remplacer.)'
    }
  },
  {
    slug: 'mahtab',
    type: 'cape',
    color: '#CEB5AC', // hover tint: reference palette, soft neutral for ivory
    price: { EUR: 420, AED: 1700, IRT: 42000000 },
    sizes: ['One size'],
    short: { fa: 'مهتاب', en: 'Mahtab', ar: 'Mahtab', fr: 'Mahtab' },
    name: { fa: 'شنل مهتاب', en: 'Mahtab Cape', ar: 'كاب Mahtab', fr: 'Cape Mahtab' },
    colour: { fa: 'عاجی / طلایی', en: 'Ivory / gold', ar: 'عاجي / ذهبي', fr: 'Ivoire / or' },
    images: [
      { n: 'mahtab-01', w: 600, h: 900, tag: 'look' },
      { n: 'mahtab-02', w: 600, h: 900, tag: 'look' }
    ],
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

/* Journal: each entry points at the page it belongs to. bg = placeholder colour while loading. */
ZS.journal = [
  { img: 'golestan-louvre', w: 676, h: 900, bg: '#b9b2a3', href: 'piece.html?p=golestan',
    title: { en: 'Golestan × Louvre', fa: 'گلستان × لوور', ar: 'Golestan × اللوفر', fr: 'Golestan × Louvre' },
    text: { en: 'The jacquard kaftan on its hanger, in the courtyard of the Louvre.', fa: 'کافتان ژاکارد روی چوب‌لباسی، در حیاط موزه‌ی لوور.', ar: 'قفطان الجاكار على علّاقته، في باحة متحف اللوفر.', fr: 'Le caftan en jacquard sur son cintre, dans la cour du Louvre.' } },
  { img: 'paris-onset', w: 676, h: 900, bg: '#a9a59e', href: 'collection.html',
    title: { en: 'Behind the shoot', fa: 'پشت صحنه‌ی عکاسی', ar: 'كواليس التصوير', fr: 'Les coulisses' },
    text: { en: 'Between takes at the Louvre.', fa: 'بین برداشت‌ها، در لوور.', ar: 'بين اللقطات في اللوفر.', fr: 'Entre deux prises, au Louvre.' } },
  { video: 'atelier-cutting', img: 'atelier-cutting-poster', w: 3, h: 4, bg: '#cfc6bf', href: 'atelier.html#step-3',
    title: { en: 'In the atelier: cutting', fa: 'در آتلیه: برش', ar: 'في الأتيليه: القصّ', fr: 'À l’atelier : la coupe' },
    text: { en: 'Shears on lavender crepe.', fa: 'قیچی روی کرپ یاسی.', ar: 'مقصّ على كريب بلون الخزامى.', fr: 'Ciseaux sur crêpe lavande.' } },
  { img: 'aseman-03', w: 600, h: 900, bg: '#c4c3c0', href: 'piece.html?p=aseman',
    title: { en: 'Aseman, from behind', fa: 'آسمان، از پشت', ar: 'Aseman من الخلف', fr: 'Aseman, de dos' },
    text: { en: 'A deep pleat runs down the back.', fa: 'یک پیلی عمیق در پشت لباس.', ar: 'طيّة عميقة تمتدّ على الظهر.', fr: 'Un pli profond court le long du dos.' } },
  { img: 'atelier-pattern', w: 675, h: 900, bg: '#d6d0d0', href: 'atelier.html#step-2',
    title: { en: 'Pattern, pin, scissors', fa: 'الگو، سنجاق، قیچی', ar: 'باترون، دبوس، مقصّ', fr: 'Patron, épingle, ciseaux' },
    text: { en: 'Paper pattern pieces pinned to the cloth.', fa: 'تکه‌های الگوی کاغذی، سنجاق‌شده روی پارچه.', ar: 'قطع الباترون الورقية مثبّتة على القماش.', fr: 'Les pièces du patron épinglées sur le tissu.' } },
  { img: 'paris-plates', w: 676, h: 900, bg: '#8a7c66', href: 'journal.html',
    title: { en: 'Fashion plates on the quays', fa: 'گراورهای مد کنار سن', ar: 'رسوم الأزياء على ضفاف السين', fr: 'Gravures de mode sur les quais' },
    text: { en: 'Nineteenth-century gowns at a bouquiniste’s stall by the Seine.', fa: 'لباس‌های قرن نوزدهمی روی بساط کتاب‌فروشی کنار رود سن.', ar: 'فساتين من القرن التاسع عشر على بسطة كتب قديمة قرب نهر السين.', fr: 'Robes du XIXᵉ siècle chez un bouquiniste, au bord de la Seine.' } },
  { img: 'louvre-psyche', w: 676, h: 900, bg: '#bfae95', href: 'journal.html',
    title: { en: 'Canova at the Louvre', fa: 'کانووا در لوور', ar: 'كانوفا في اللوفر', fr: 'Canova au Louvre' },
    text: { en: 'Psyche Revived by Cupid’s Kiss, and the drape of marble.', fa: '«پسیکه با بوسه‌ی کوپید بیدار می‌شود» و چین‌های مرمر.', ar: '«بسيشه تنبعث بقبلة كيوبيد» وطيّات الرخام.', fr: 'Psyché ranimée par le baiser de l’Amour, et le drapé du marbre.' } },
  { img: 'detail-flower', w: 676, h: 900, bg: '#8f8780', href: 'journal.html',
    title: { en: 'Alstroemeria on satin', fa: 'آلسترومریا روی ساتن', ar: 'ألستروميريا على الساتان', fr: 'Alstroemère sur satin' },
    text: { en: 'Soft pink on ivory.', fa: 'صورتی ملایم روی عاجی.', ar: 'وردي ناعم على العاجي.', fr: 'Rose tendre sur ivoire.' } },
  { video: 'atelier-sewing', img: 'atelier-sewing-poster', w: 3, h: 4, bg: '#9e9a95', href: 'atelier.html#step-4',
    title: { en: 'At the machine', fa: 'پشت چرخ خیاطی', ar: 'على ماكينة الخياطة', fr: 'À la machine' },
    text: { en: 'Finishing a seam.', fa: 'تمیزکاری یک درز.', ar: 'تشطيب درزة.', fr: 'Finition d’une couture.' } },
  { img: 'paris-evening', w: 676, h: 900, bg: '#5d5a63', href: 'journal.html',
    title: { en: 'Paris, evening', fa: 'پاریس، غروب', ar: 'باريس، مساءً', fr: 'Paris, le soir' },
    text: { en: 'After the shoot.', fa: 'بعد از عکاسی.', ar: 'بعد التصوير.', fr: 'Après la séance.' } },
  { img: 'atelier-camera', w: 900, h: 675, bg: '#dcd6d4', href: 'atelier.html#step-2',
    title: { en: 'Instant notes', fa: 'یادداشت‌های فوری', ar: 'ملاحظات فورية', fr: 'Notes instantanées' },
    text: { en: 'An instant camera on the cutting table.', fa: 'یک دوربین فوری روی میز برش.', ar: 'كاميرا فورية على طاولة القصّ.', fr: 'Un appareil instantané sur la table de coupe.' } }
];

/* Atelier page (reference "Production" layout): a grid of process images with short titles. */
ZS.atelier = [
  { img: 'atelier-crepe', w: 675, h: 900, step: 1,
    title: { en: 'Fabric: lavender crepe', fa: 'پارچه: کرپ یاسی', ar: 'القماش: كريب بلون الخزامى', fr: 'Tissu : crêpe lavande' } },
  { img: 'atelier-table', w: 675, h: 900, step: 1,
    title: { en: 'Fabric: the cutting table', fa: 'پارچه: میز برش', ar: 'القماش: طاولة القصّ', fr: 'Tissu : la table de coupe' } },
  { img: 'atelier-pattern', w: 675, h: 900, step: 2,
    title: { en: 'Pattern: paper and pins', fa: 'الگو: کاغذ و سنجاق', ar: 'الباترون: ورق ودبابيس', fr: 'Patron : papier et épingles' } },
  { video: 'atelier-cutting', img: 'atelier-cutting-poster', w: 540, h: 960, step: 3,
    title: { en: 'Cutting by hand', fa: 'برش با دست', ar: 'القصّ باليد', fr: 'La coupe à la main' } },
  { img: 'atelier-camera', w: 900, h: 675, step: 2,
    title: { en: 'Pattern: instant notes', fa: 'الگو: یادداشت‌های فوری', ar: 'الباترون: ملاحظات فورية', fr: 'Patron : notes instantanées' } },
  { video: 'atelier-sewing', img: 'atelier-sewing-poster', w: 540, h: 960, step: 4,
    title: { en: 'Sewing at the machine', fa: 'دوخت پشت چرخ', ar: 'الخياطة على الماكينة', fr: 'La couture à la machine' } },
  { img: 'aseman-02', w: 600, h: 900, step: 5, href: 'piece.html?p=aseman',
    title: { en: 'Worn: Aseman at the Louvre', fa: 'پوشیده: آسمان در لوور', ar: 'مرتدى: Aseman في اللوفر', fr: 'Porté : Aseman au Louvre' } },
  { img: 'golestan-01', w: 600, h: 900, step: 5, href: 'piece.html?p=golestan',
    title: { en: 'Worn: Golestan in Paris', fa: 'پوشیده: گلستان در پاریس', ar: 'مرتدى: Golestan في باريس', fr: 'Porté : Golestan à Paris' } }
];

/* Interface text. Keys are short ids; every entry has en / fa / ar / fr. */
ZS.t = {
  skip: { en: 'Skip to content', fa: 'رفتن به محتوا', ar: 'انتقل إلى المحتوى', fr: 'Aller au contenu' },
  collection: { en: 'Collection', fa: 'کالکشن', ar: 'المجموعة', fr: 'Collection' },
  atelier: { en: 'Atelier', fa: 'آتلیه', ar: 'الأتيليه', fr: 'Atelier' },
  journal: { en: 'Journal', fa: 'ژورنال', ar: 'اليوميات', fr: 'Journal' },
  about: { en: 'About', fa: 'درباره', ar: 'من نحن', fr: 'À propos' },
  all: { en: 'All', fa: 'همه', ar: 'الكل', fr: 'Tout' },
  home: { en: 'Home', fa: 'خانه', ar: 'الرئيسية', fr: 'Accueil' },
  menu: { en: 'Menu', fa: 'منو', ar: 'القائمة', fr: 'Menu' },
  close: { en: 'Close', fa: 'بستن', ar: 'إغلاق', fr: 'Fermer' },
  kaftan: { en: 'Kaftan', fa: 'کافتان', ar: 'قفطان', fr: 'Caftan' },
  cape: { en: 'Cape', fa: 'شنل', ar: 'كاب', fr: 'Cape' },
  tagline: { en: 'Kaftans and capes, drafted, cut and sewn in our own atelier.', fa: 'کافتان و شنل؛ الگو، برش و دوخت در آتلیه‌ی خودمان.', ar: 'قفاطين وكابات، نرسم باتروناتها ونقصّها ونخيطها في أتيليهنا.', fr: 'Caftans et capes, dessinés, coupés et cousus dans notre atelier.' },
  strap: { en: 'Zabihi Studio is a kaftan atelier. Every piece starts as a paper pattern and ends up on the street.', fa: 'استودیو ذبیحی آتلیه‌ی کافتان است. هر تکه از یک الگوی کاغذی شروع می‌شود و به خیابان می‌رسد.', ar: 'Zabihi Studio أتيليه للقفاطين. كل قطعة تبدأ باترونًا من ورق وتنتهي في الشارع.', fr: 'Zabihi Studio est un atelier de caftans. Chaque pièce commence sur un patron en papier et finit dans la rue.' },
  allEntries: { en: 'All journal', fa: 'همه‌ی ژورنال', ar: 'كل اليوميات', fr: 'Tout le journal' },
  look: { en: 'Look', fa: 'لُک', ar: 'إطلالة', fr: 'Silhouette' },
  detail: { en: 'Detail', fa: 'جزئیات', ar: 'تفاصيل', fr: 'Détail' },
  details: { en: 'Details', fa: 'مشخصات', ar: 'التفاصيل', fr: 'Détails' },
  description: { en: 'Description', fa: 'توضیحات', ar: 'الوصف', fr: 'Description' },
  oneSize: { en: 'One size', fa: 'فری‌سایز', ar: 'مقاس واحد', fr: 'Taille unique' },
  sizes: { en: 'Sizes', fa: 'سایزها', ar: 'المقاسات', fr: 'Tailles' },
  toman: { en: 'Toman', fa: 'تومان', ar: 'تومان', fr: 'tomans' },
  taxes: { en: 'taxes included', fa: 'شامل مالیات', ar: 'شامل الضريبة', fr: 'TVA incluse' },
  shipShort: { en: 'Delivered to France and the UAE.', fa: 'ارسال به فرانسه و امارات.', ar: 'التوصيل إلى فرنسا والإمارات.', fr: 'Livraison en France et aux Émirats.' },
  inquiry: { en: 'Hello, I have a question about', fa: 'سلام، درباره‌ی این تکه سؤال دارم:', ar: 'مرحباً، لديّ سؤال عن', fr: 'Bonjour, j’ai une question sur' },
  work: { en: 'Work', fa: 'تصاویر', ar: 'الصور', fr: 'Images' },
  bio: { en: 'Bio', fa: 'توضیحات', ar: 'الوصف', fr: 'Fiche' },
  contact: { en: 'Contact', fa: 'تماس', ar: 'تواصل', fr: 'Contact' },
  gridLayout: { en: 'Grid layout', fa: 'نمای شبکه‌ای', ar: 'عرض شبكي', fr: 'Vue grille' },
  editorialLayout: { en: 'Editorial layout', fa: 'نمای تک‌ستونی', ar: 'عرض تحريري', fr: 'Vue éditoriale' },
  loadMore: { en: 'Load more', fa: 'بیشتر', ar: 'المزيد', fr: 'Voir plus' },
  drag: { en: 'Drag', fa: 'بکشید', ar: 'اسحب', fr: 'Glisser' },
  view: { en: 'View', fa: 'دیدن', ar: 'عرض', fr: 'Voir' },
  image: { en: 'image', fa: 'تصویر', ar: 'صورة', fr: 'image' },
  prev: { en: 'Previous', fa: 'قبلی', ar: 'السابق', fr: 'Précédent' },
  next: { en: 'Next', fa: 'بعدی', ar: 'التالي', fr: 'Suivant' },
  zoomIn: { en: 'Zoom in', fa: 'بزرگ‌نمایی', ar: 'تكبير', fr: 'Zoomer' },
  zoomOut: { en: 'Zoom out', fa: 'کوچک‌نمایی', ar: 'تصغير', fr: 'Dézoomer' },
  allTitle: { en: 'Everything, in one place', fa: 'همه‌چیز، یک‌جا', ar: 'كل شيء في مكان واحد', fr: 'Tout, au même endroit' },
  // About (reference About layout)
  aboutStrap: { en: 'Kaftans and capes, cut by hand.', fa: 'کافتان و شنل، برش‌خورده با دست.', ar: 'قفاطين وكابات، مقصوصة باليد.', fr: 'Caftans et capes, coupés à la main.' },
  aboutIntro: { en: 'We <em>draw</em>, <em>cut</em> and <em>sew</em> every piece in our own atelier, in small numbers, from the first pattern to the last seam.', fa: 'هر تکه را در آتلیه‌ی خودمان <em>طراحی</em> می‌کنیم، <em>می‌بریم</em> و <em>می‌دوزیم</em>؛ در تعداد کم، از اولین الگو تا آخرین درز.', ar: 'نرسم كل قطعة و<em>نقصّها</em> و<em>نخيطها</em> في أتيليهنا، بعدد قليل، من الباترون الأول حتى آخر درزة.', fr: 'Nous <em>dessinons</em>, <em>coupons</em> et <em>cousons</em> chaque pièce dans notre atelier, en petit nombre, du premier patron à la dernière couture.' },
  ordersSizing: { en: 'Orders & sizing', fa: 'سفارش و سایز', ar: 'الطلبات والمقاسات', fr: 'Commandes et tailles' },
  newPieces: { en: 'New pieces & the atelier', fa: 'تکه‌های تازه و آتلیه', ar: 'القطع الجديدة والأتيليه', fr: 'Nouvelles pièces et atelier' },
  // Footer
  f1: { en: 'Zabihi Studio is <em>an atelier</em>.', fa: 'استودیو ذبیحی <em>یک آتلیه</em> است.', ar: 'Zabihi Studio <em>أتيليه</em>.', fr: 'Zabihi Studio est <em>un atelier</em>.' },
  f2: { en: 'We cut <em>by hand</em>.', fa: 'ما <em>با دست</em> برش می‌زنیم.', ar: 'نقصّ <em>باليد</em>.', fr: 'Nous coupons <em>à la main</em>.' },
  f3: { en: 'Few pieces, <em>made well</em>.', fa: 'تکه‌های کم، <em>خوب ساخته‌شده</em>.', ar: 'قطع قليلة، <em>مصنوعة بإتقان</em>.', fr: 'Peu de pièces, <em>bien faites</em>.' },
  f4: { en: 'Come <em>wear</em> them.', fa: 'بیایید و <em>بپوشیدشان</em>.', ar: 'تعالوا <em>وارتدوها</em>.', fr: 'Venez les <em>porter</em>.' },
  explore: { en: 'Explore', fa: 'بیشتر', ar: 'استكشف', fr: 'Explorer' },
  connect: { en: 'Connect', fa: 'ارتباط', ar: 'تواصل', fr: 'Contact' },
  language: { en: 'Language', fa: 'زبان', ar: 'اللغة', fr: 'Langue' },
  rights: { en: 'All Rights Reserved', fa: 'تمام حقوق محفوظ است', ar: 'جميع الحقوق محفوظة', fr: 'Tous droits réservés' }
};
