/* Content for the v4 static site: pieces, journal entries and interface text in four languages.
   Prices, sizes and composition are PLACEHOLDERS: replace them with the real values before launch.
   Image names refer to web/assets/img/<name>.jpg (full) and <name>-sm.jpg (900px). */
window.ZS = window.ZS || {};

ZS.pieces = [
  {
    slug: 'golestan',
    type: 'kaftan',
    color: '#B1C3CE', // hover tint: reference palette, nearest to the turquoise
    price: { EUR: 480, AED: 1950 },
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
    price: { EUR: 460, AED: 1850 },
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
    price: { EUR: 420, AED: 1700 },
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

/* Interface text. Keys are short ids; every entry has en / fa / ar / fr. */
ZS.t = {
  skip: { en: 'Skip to content', fa: 'رفتن به محتوا', ar: 'انتقل إلى المحتوى', fr: 'Aller au contenu' },
  collection: { en: 'Collection', fa: 'کالکشن', ar: 'المجموعة', fr: 'Collection' },
  atelier: { en: 'Atelier', fa: 'آتلیه', ar: 'الأتيليه', fr: 'Atelier' },
  journal: { en: 'Journal', fa: 'ژورنال', ar: 'اليوميات', fr: 'Journal' },
  home: { en: 'Home', fa: 'خانه', ar: 'الرئيسية', fr: 'Accueil' },
  bag: { en: 'Bag', fa: 'سبد', ar: 'الحقيبة', fr: 'Panier' },
  menu: { en: 'Menu', fa: 'منو', ar: 'القائمة', fr: 'Menu' },
  close: { en: 'Close', fa: 'بستن', ar: 'إغلاق', fr: 'Fermer' },
  kaftan: { en: 'Kaftan', fa: 'کافتان', ar: 'قفطان', fr: 'Caftan' },
  cape: { en: 'Cape', fa: 'شنل', ar: 'كاب', fr: 'Cape' },
  tagline: { en: 'Kaftans and capes, drafted, cut and sewn in our own atelier.', fa: 'کافتان و شنل؛ الگو، برش و دوخت در آتلیه‌ی خودمان.', ar: 'قفاطين وكابات، نرسم باتروناتها ونقصّها ونخيطها في أتيليهنا.', fr: 'Caftans et capes, dessinés, coupés et cousus dans notre atelier.' },
  strap: { en: 'Zabihi Studio is a kaftan atelier. Every piece starts as a paper pattern and ends up on the street.', fa: 'استودیو ذبیحی آتلیه‌ی کافتان است. هر تکه از یک الگوی کاغذی شروع می‌شود و به خیابان می‌رسد.', ar: 'Zabihi Studio أتيليه للقفاطين. كل قطعة تبدأ باترونًا من ورق وتنتهي في الشارع.', fr: 'Zabihi Studio est un atelier de caftans. Chaque pièce commence sur un patron en papier et finit dans la rue.' },
  allEntries: { en: 'All entries', fa: 'همه‌ی یادداشت‌ها', ar: 'كل اليوميات', fr: 'Tout le journal' },
  collectionIntro: { en: 'Three pieces, photographed in Paris.', fa: 'سه تکه، عکاسی‌شده در پاریس.', ar: 'ثلاث قطع، صُوّرت في باريس.', fr: 'Trois pièces, photographiées à Paris.' },
  journalIntro: { en: 'Notes from the atelier and from Paris.', fa: 'یادداشت‌هایی از آتلیه و از پاریس.', ar: 'ملاحظات من الأتيليه ومن باريس.', fr: 'Notes de l’atelier et de Paris.' },
  view: { en: 'View', fa: 'دیدن', ar: 'عرض', fr: 'Voir' },
  all: { en: 'All', fa: 'همه', ar: 'الكل', fr: 'Tout' },
  look: { en: 'Look', fa: 'لُک', ar: 'إطلالة', fr: 'Silhouette' },
  detail: { en: 'Detail', fa: 'جزئیات', ar: 'تفاصيل', fr: 'Détail' },
  description: { en: 'Description', fa: 'توضیحات', ar: 'الوصف', fr: 'Description' },
  details: { en: 'Details', fa: 'مشخصات', ar: 'التفاصيل', fr: 'Détails' },
  price: { en: 'Price', fa: 'قیمت', ar: 'السعر', fr: 'Prix' },
  colour: { en: 'Colour', fa: 'رنگ', ar: 'اللون', fr: 'Couleur' },
  size: { en: 'Size', fa: 'سایز', ar: 'المقاس', fr: 'Taille' },
  sizes: { en: 'Sizes', fa: 'سایزها', ar: 'المقاسات', fr: 'Tailles' },
  oneSize: { en: 'One size', fa: 'فری‌سایز', ar: 'مقاس واحد', fr: 'Taille unique' },
  chooseSize: { en: 'Choose a size', fa: 'انتخاب سایز', ar: 'اختر المقاس', fr: 'Choisir une taille' },
  pickSize: { en: 'Please select a size.', fa: 'لطفاً سایز را انتخاب کنید.', ar: 'يرجى اختيار المقاس.', fr: 'Veuillez choisir une taille.' },
  addToBag: { en: 'Add to bag', fa: 'افزودن به سبد', ar: 'أضف إلى الحقيبة', fr: 'Ajouter au panier' },
  added: { en: 'Added to your bag.', fa: 'به سبد اضافه شد.', ar: 'أضيفت إلى حقيبتك.', fr: 'Ajouté à votre panier.' },
  askWhatsapp: { en: 'Ask on WhatsApp', fa: 'پرسش در واتس‌اپ', ar: 'اسأل عبر واتساب', fr: 'Écrire sur WhatsApp' },
  inquiry: { en: 'Hello, I have a question about', fa: 'سلام، درباره‌ی این تکه سؤال دارم:', ar: 'مرحباً، لديّ سؤال عن', fr: 'Bonjour, j’ai une question sur' },
  taxes: { en: 'Taxes included', fa: 'شامل مالیات', ar: 'شامل الضريبة', fr: 'TVA incluse' },
  care: { en: 'Composition & care', fa: 'جنس و نگهداری', ar: 'الخامة والعناية', fr: 'Composition et entretien' },
  shipping: { en: 'Shipping & returns', fa: 'ارسال و مرجوعی', ar: 'الشحن والإرجاع', fr: 'Livraison et retours' },
  shipText: { en: 'Delivered to France and the UAE. Shipping costs and duties are shown at checkout. Returns are accepted within 14 days of delivery.', fa: 'ارسال به فرانسه و امارات. هزینه ارسال و عوارض گمرکی هنگام پرداخت نمایش داده می‌شود. مرجوعی تا ۱۴ روز پس از تحویل پذیرفته می‌شود.', ar: 'التوصيل إلى فرنسا والإمارات. تظهر تكاليف الشحن والرسوم الجمركية عند الدفع. يُقبل الإرجاع خلال 14 يوماً من الاستلام.', fr: 'Livraison en France et aux Émirats. Les frais de port et droits de douane sont indiqués au paiement. Retours acceptés sous 14 jours après réception.' },
  prev: { en: 'Previous', fa: 'قبلی', ar: 'السابق', fr: 'Précédent' },
  next: { en: 'Next', fa: 'بعدی', ar: 'التالي', fr: 'Suivant' },
  bagEmpty: { en: 'Your bag is empty.', fa: 'سبد خرید شما خالی است.', ar: 'حقيبتك فارغة.', fr: 'Votre panier est vide.' },
  subtotal: { en: 'Subtotal', fa: 'جمع جزء', ar: 'المجموع الفرعي', fr: 'Sous-total' },
  checkout: { en: 'Checkout', fa: 'تکمیل خرید', ar: 'إتمام الشراء', fr: 'Passer commande' },
  remove: { en: 'Remove', fa: 'حذف', ar: 'إزالة', fr: 'Retirer' },
  bagNote: { en: 'Shipping and taxes are calculated at checkout.', fa: 'هزینه ارسال و مالیات در مرحله پرداخت محاسبه می‌شود.', ar: 'يتم احتساب الشحن والضرائب عند الدفع.', fr: 'Frais de port et taxes calculés au paiement.' },
  demo: { en: 'Demo preview: in WordPress this button opens the secure WooCommerce checkout.', fa: 'پیش‌نمایش آزمایشی: در وردپرس این دکمه صفحه پرداخت امن ووکامرس را باز می‌کند.', ar: 'معاينة تجريبية: في ووردبريس يفتح هذا الزر صفحة الدفع الآمنة في ووكومرس.', fr: 'Aperçu de démonstration : dans WordPress, ce bouton ouvre le paiement sécurisé WooCommerce.' },
  // Atelier
  atelierStatement: { en: 'We draw, cut and sew every piece in our own atelier.', fa: 'هر تکه را در آتلیه‌ی خودمان طراحی می‌کنیم، می‌بریم و می‌دوزیم.', ar: 'نرسم كل قطعة ونقصّها ونخيطها في أتيليهنا.', fr: 'Nous dessinons, coupons et cousons chaque pièce dans notre propre atelier.' },
  atelierIntro: { en: 'Each piece is made in small numbers, from the first pattern to the last seam.', fa: 'هر تکه در تعداد کم ساخته می‌شود، از اولین الگو تا آخرین درز.', ar: 'تُصنع كل قطعة بعدد قليل، من الباترون الأول حتى آخر درزة.', fr: 'Chaque pièce est réalisée en petit nombre, du premier patron à la dernière couture.' },
  howMade: { en: 'How a piece is made', fa: 'یک تکه چطور ساخته می‌شود', ar: 'كيف تُصنع القطعة', fr: 'Comment naît une pièce' },
  s1t: { en: 'Fabric', fa: 'پارچه', ar: 'القماش', fr: 'Le tissu' },
  s1: { en: 'It starts with the cloth. On the table: a lavender crepe and our woven labels.', fa: 'همه‌چیز از پارچه شروع می‌شود. روی میز: کرپ یاسی و برچسب‌های بافته‌ی ما.', ar: 'كل شيء يبدأ بالقماش. على الطاولة: كريب بلون الخزامى وملصقاتنا المنسوجة.', fr: 'Tout commence par le tissu. Sur la table : un crêpe lavande et nos étiquettes tissées.' },
  s2t: { en: 'Pattern', fa: 'الگو', ar: 'الباترون', fr: 'Le patron' },
  s2: { en: 'Patterns are drafted on paper, pinned to the fabric and checked before the first cut.', fa: 'الگو روی کاغذ کشیده می‌شود، روی پارچه سنجاق می‌شود و پیش از اولین برش بررسی می‌شود.', ar: 'يُرسم الباترون على الورق، ويُثبّت بالدبابيس على القماش، ويُراجع قبل القصّة الأولى.', fr: 'Le patron est tracé sur papier, épinglé sur le tissu et vérifié avant la première coupe.' },
  s3t: { en: 'Cutting', fa: 'برش', ar: 'القصّ', fr: 'La coupe' },
  s3: { en: 'Cut by hand with shears, following the line of the pattern.', fa: 'با قیچی و با دست، روی خط الگو برش می‌خورد.', ar: 'يُقصّ باليد بالمقصّ، على خطّ الباترون.', fr: 'Coupé à la main, aux ciseaux, en suivant la ligne du patron.' },
  s4t: { en: 'Sewing', fa: 'دوخت', ar: 'الخياطة', fr: 'La couture' },
  s4: { en: 'Seams are sewn and finished at the machine, in the same room.', fa: 'درزها در همان اتاق، پشت چرخ دوخته و تمیزکاری می‌شوند.', ar: 'تُخاط الدروز وتُشطّب على الماكينة، في الغرفة نفسها.', fr: 'Les coutures sont piquées et finies à la machine, dans la même pièce.' },
  s5t: { en: 'Worn', fa: 'پوشیدن', ar: 'الارتداء', fr: 'Portée' },
  s5: { en: 'Then the piece leaves the atelier. The current collection was photographed in Paris, around the Louvre.', fa: 'و بعد تکه از آتلیه بیرون می‌رود. کالکشن فعلی در پاریس، اطراف موزه‌ی لوور عکاسی شده است.', ar: 'ثم تغادر القطعة الأتيليه. صُوّرت المجموعة الحالية في باريس، حول متحف اللوفر.', fr: 'Puis la pièce quitte l’atelier. La collection actuelle a été photographiée à Paris, autour du Louvre.' },
  markTitle: { en: 'The mark', fa: 'نشان', ar: 'العلامة', fr: 'La signature' },
  markText: { en: 'A Z monogram circled by a single oval stroke, and a wordmark set in a classic serif.', fa: 'مونوگرام Z با یک خط بیضی که دورش می‌چرخد، و نام‌نشانی با حروف سریف کلاسیک.', ar: 'مونوغرام Z يلتفّ حوله خطّ بيضوي واحد، واسم مكتوب بخطّ كلاسيكي ذي زوائد.', fr: 'Un monogramme Z entouré d’un seul trait ovale, et un logotype en caractères classiques à empattements.' },
  monogram: { en: 'Monogram', fa: 'مونوگرام', ar: 'المونوغرام', fr: 'Monogramme' },
  wordmark: { en: 'Wordmark', fa: 'نام‌نشان', ar: 'الشعار النصي', fr: 'Logotype' },
  writeUs: { en: 'Write to us', fa: 'برای ما بنویسید', ar: 'راسلونا', fr: 'Écrivez-nous' },
  writeText: { en: 'For orders and sizing questions, message us on WhatsApp or Instagram.', fa: 'برای سفارش و پرسش درباره‌ی سایز، در واتس‌اپ یا اینستاگرام پیام بدهید.', ar: 'للطلبات وأسئلة المقاسات، راسلونا عبر واتساب أو إنستغرام.', fr: 'Pour une commande ou une question de taille, écrivez-nous sur WhatsApp ou Instagram.' },
  // Footer
  f1: { en: 'Zabihi Studio is <em>an atelier</em>.', fa: 'استودیو ذبیحی <em>یک آتلیه</em> است.', ar: 'Zabihi Studio <em>أتيليه</em>.', fr: 'Zabihi Studio est <em>un atelier</em>.' },
  f2: { en: 'We cut <em>by hand</em>.', fa: 'ما <em>با دست</em> برش می‌زنیم.', ar: 'نقصّ <em>باليد</em>.', fr: 'Nous coupons <em>à la main</em>.' },
  f3: { en: 'Few pieces, <em>made well</em>.', fa: 'تکه‌های کم، <em>خوب ساخته‌شده</em>.', ar: 'قطع قليلة، <em>مصنوعة بإتقان</em>.', fr: 'Peu de pièces, <em>bien faites</em>.' },
  f4: { en: 'Come <em>wear</em> them.', fa: 'بیایید و <em>بپوشیدشان</em>.', ar: 'تعالوا <em>وارتدوها</em>.', fr: 'Venez les <em>porter</em>.' },
  explore: { en: 'Explore', fa: 'بیشتر', ar: 'استكشف', fr: 'Explorer' },
  connect: { en: 'Connect', fa: 'ارتباط', ar: 'تواصل', fr: 'Contact' },
  language: { en: 'Language', fa: 'زبان', ar: 'اللغة', fr: 'Langue' },
  rights: { en: 'All rights reserved', fa: 'تمام حقوق محفوظ است', ar: 'جميع الحقوق محفوظة', fr: 'Tous droits réservés' }
};
