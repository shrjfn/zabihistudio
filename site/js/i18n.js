// Interface text for v3, in the order [en, fr, fa, ar]. English is the default, as on the reference.
(function () {
  var S = {
    skip: ['Skip to content', 'Aller au contenu', 'رفتن به محتوا', 'انتقل إلى المحتوى'],
    banner: ['Delivery to France and the United Arab Emirates', 'Livraison en France et aux Émirats arabes unis', 'ارسال به فرانسه و امارات متحده عربی', 'التوصيل إلى فرنسا والإمارات العربية المتحدة'],
    menu: ['Menu', 'Menu', 'منو', 'القائمة'],
    close: ['Close', 'Fermer', 'بستن', 'إغلاق'],
    shop: ['Shop', 'Boutique', 'فروشگاه', 'المتجر'],
    shopAll: ['Shop all', 'Tout voir', 'همه محصولات', 'تسوق الكل'],
    newArrivals: ['New arrivals', 'Nouveautés', 'تازه‌ها', 'وصل حديثاً'],
    shopNew: ['Shop new arrivals', 'Voir les nouveautés', 'دیدن تازه‌ها', 'تسوّق الجديد'],
    shopAllNew: ['Shop all new arrivals', 'Voir toutes les nouveautés', 'دیدن همه تازه‌ها', 'تسوّق كل الجديد'],
    kaftans: ['Kaftans', 'Caftans', 'کافتان‌ها', 'قفاطين'],
    capes: ['Capes', 'Capes', 'شنل‌ها', 'كابات'],
    all: ['All', 'Tout', 'همه', 'الكل'],
    allKaftans: ['All kaftans', 'Tous les caftans', 'همه کافتان‌ها', 'كل القفاطين'],
    allCapes: ['All capes', 'Toutes les capes', 'همه شنل‌ها', 'كل الكابات'],
    collections: ['Collections', 'Collections', 'کالکشن‌ها', 'المجموعات'],
    parisEdit: ['The Paris Edit', 'L’édition Paris', 'منتخب پاریس', 'مختارات باريس'],
    atelier: ['Atelier', 'Atelier', 'آتلیه', 'الأتيليه'],
    about: ['About', 'À propos', 'درباره ما', 'من نحن'],
    support: ['Support', 'Aide', 'پشتیبانی', 'الدعم'],
    search: ['Search', 'Rechercher', 'جستجو', 'بحث'],
    searchPh: ['Search for a piece', 'Rechercher une pièce', 'جستجوی یک قطعه', 'ابحث عن قطعة'],
    noResults: ['No pieces match your search.', 'Aucune pièce ne correspond à votre recherche.', 'قطعه‌ای با جستجوی شما پیدا نشد.', 'لا توجد قطع مطابقة لبحثك.'],
    cart: ['Cart', 'Panier', 'سبد', 'السلة'],
    language: ['Language', 'Langue', 'زبان', 'اللغة'],
    contact: ['Contact', 'Contact', 'تماس', 'اتصل بنا'],
    shipping: ['Shipping information', 'Informations de livraison', 'اطلاعات ارسال', 'معلومات الشحن'],
    returns: ['Returns', 'Retours', 'مرجوعی', 'الإرجاع'],
    sizeGuide: ['Size guide', 'Guide des tailles', 'راهنمای سایز', 'دليل المقاسات'],
    legal: ['Legal', 'Mentions légales', 'حقوقی', 'قانوني'],
    privacy: ['Privacy policy', 'Politique de confidentialité', 'حریم خصوصی', 'سياسة الخصوصية'],
    terms: ['Terms of sale', 'Conditions générales de vente', 'شرایط فروش', 'شروط البيع'],
    socials: ['Socials', 'Réseaux', 'شبکه‌های اجتماعی', 'التواصل'],
    information: ['Information', 'Informations', 'اطلاعات', 'معلومات'],
    studio: ['Studio', 'Studio', 'استودیو', 'الاستوديو'],
    studioText: ['Cut and sewn by hand in our atelier, in small numbers.', 'Coupé et cousu à la main dans notre atelier, en petite série.', 'برش و دوخت با دست در آتلیه ما، در تعداد محدود.', 'يُقصّ ويُخاط يدوياً في مشغلنا، بكميات محدودة.'],
    delivery: ['Delivery', 'Livraison', 'ارسال', 'التوصيل'],
    deliveryText: ['France · United Arab Emirates', 'France · Émirats arabes unis', 'فرانسه · امارات متحده عربی', 'فرنسا · الإمارات العربية المتحدة'],
    ordersText: ['Orders and sizing questions by WhatsApp or Instagram.', 'Commandes et questions de taille par WhatsApp ou Instagram.', 'سفارش و پرسش درباره سایز از طریق واتس‌اپ یا اینستاگرام.', 'الطلبات والاستفسار عن المقاسات عبر واتساب أو إنستغرام.'],
    rights: ['All rights reserved.', 'Tous droits réservés.', 'همه حقوق محفوظ است.', 'جميع الحقوق محفوظة.'],

    heroTitle: ['The Paris Edit', 'L’édition Paris', 'منتخب پاریس', 'مختارات باريس'],
    heroText: ['Cut by hand in our atelier. Photographed at the Louvre.', 'Coupé à la main dans notre atelier. Photographié au Louvre.', 'با دست در آتلیه ما برش خورده. در موزه لوور عکاسی شده.', 'قُصّ يدوياً في مشغلنا. صُوّر في متحف اللوفر.'],
    prev: ['Previous', 'Précédent', 'قبلی', 'السابق'],
    next: ['Next', 'Suivant', 'بعدی', 'التالي'],
    isNew: ['New', 'Nouveau', 'جدید', 'جديد'],
    soon: ['Coming soon', 'Bientôt', 'به‌زودی', 'قريباً'],
    viewProduct: ['View product', 'Voir le produit', 'مشاهده محصول', 'عرض المنتج'],
    teaserName: ['Lilac crepe', 'Crêpe lilas', 'کرپ یاسی', 'كريب ليلكي'],
    teaserSub: ['On the cutting table', 'Sur la table de coupe', 'روی میز برش', 'على طاولة القصّ'],

    lookA: ['The Paris Edit', 'L’édition Paris', 'منتخب پاریس', 'مختارات باريس'],
    lookAText: ['Three pieces, photographed around the Louvre. The Aseman Kaftan is worn open over black, with pointed ankle boots.', 'Trois pièces, photographiées autour du Louvre. Le caftan Aseman se porte ouvert sur du noir, avec des bottines pointues.', 'سه قطعه، عکاسی‌شده در اطراف لوور. کافتان آسمان باز روی لباس مشکی و با نیم‌بوت نوک‌تیز پوشیده شده است.', 'ثلاث قطع صُوّرت حول اللوفر. يُلبس قفطان آسمان مفتوحاً فوق الأسود مع حذاء كاحل مدبّب.'],
    lookB: ['Shop the look', 'Shopper le look', 'خرید این استایل', 'تسوّق الإطلالة'],
    lookBText: ['Golestan in black jacquard with turquoise and gold blooms, on the steps of the Louvre.', 'Golestan en jacquard noir aux fleurs turquoise et or, sur les marches du Louvre.', 'گلستان از ژاکارد مشکی با گل‌های فیروزه‌ای و طلایی، روی پله‌های لوور.', 'گلستان من الجاكار الأسود بزهور فيروزية وذهبية، على درجات اللوفر.'],
    shopKaftans: ['Shop kaftans', 'Voir les caftans', 'خرید کافتان', 'تسوّق القفاطين'],
    shopCapes: ['Shop capes', 'Voir les capes', 'خرید شنل', 'تسوّق الكابات'],
    visitAtelier: ['Visit the atelier', 'Visiter l’atelier', 'دیدن آتلیه', 'زوروا الأتيليه'],

    fromAtelier: ['From the atelier', 'Depuis l’atelier', 'از آتلیه', 'من الأتيليه'],
    fromAtelierText: ['Every piece begins on our cutting table: a paper pattern, a length of cloth and a pair of stork scissors.', 'Chaque pièce commence sur notre table de coupe : un patron en papier, un métrage de tissu et des ciseaux cigogne.', 'هر قطعه روی میز برش ما آغاز می‌شود: یک الگوی کاغذی، یک قواره پارچه و یک قیچی لک‌لکی.', 'تبدأ كل قطعة على طاولة القصّ: باترون ورقي وقطعة قماش ومقصّ اللقلق.'],
    exploreAtelier: ['Explore the atelier', 'Découvrir l’atelier', 'آتلیه را ببینید', 'اكتشفوا الأتيليه'],
    parisTitle: ['Paris notes', 'Notes de Paris', 'یادداشت‌های پاریس', 'ملاحظات باريس'],
    parisText: ['What we looked at while making the collection.', 'Ce que nous regardions en créant la collection.', 'آنچه هنگام ساختن این کالکشن تماشا می‌کردیم.', 'ما كنّا نتأمّله أثناء صنع المجموعة.'],
    readNotes: ['Read the notes', 'Lire les notes', 'خواندن یادداشت‌ها', 'اقرأ الملاحظات'],

    joinTitle: ['Join the list', 'Rejoindre la liste', 'عضویت در خبرنامه', 'انضمّوا إلى القائمة'],
    joinText: ['Early access to new pieces, private previews from the atelier and the occasional letter from Paris.', 'Accès anticipé aux nouvelles pièces, présentations privées de l’atelier et quelques lettres de Paris.', 'دسترسی زودتر به قطعه‌های تازه، پیش‌نمایش‌های خصوصی آتلیه و گاهی نامه‌ای از پاریس.', 'وصول مبكر إلى القطع الجديدة، وعروض خاصة من الأتيليه، ورسائل من باريس بين حين وآخر.'],
    firstName: ['First name', 'Prénom', 'نام', 'الاسم الأول'],
    lastName: ['Last name', 'Nom', 'نام خانوادگی', 'اسم العائلة'],
    email: ['Email', 'E-mail', 'ایمیل', 'البريد الإلكتروني'],
    signUp: ['Sign up', 'S’inscrire', 'عضویت', 'اشترك'],
    thanks: ['Thank you — you are on the list.', 'Merci — vous êtes inscrit·e.', 'سپاس — نام شما ثبت شد.', 'شكراً — تمت إضافتك إلى القائمة.'],
    badEmail: ['Please enter a valid email address.', 'Veuillez saisir une adresse e-mail valide.', 'لطفاً یک ایمیل معتبر وارد کنید.', 'يرجى إدخال بريد إلكتروني صالح.'],

    piece: ['%d piece', '%d pièce', '%d قطعه', '%d قطعة'],
    pieces: ['%d pieces', '%d pièces', '%d قطعه', '%d قطع'],
    noProducts: ['No pieces in this category yet.', 'Aucune pièce dans cette catégorie pour le moment.', 'هنوز قطعه‌ای در این دسته نیست.', 'لا توجد قطع في هذه الفئة بعد.'],

    size: ['Size', 'Taille', 'سایز', 'المقاس'],
    one: ['One size', 'Taille unique', 'فری‌سایز', 'مقاس واحد'],
    selectSize: ['Please select a size.', 'Veuillez choisir une taille.', 'لطفاً سایز را انتخاب کنید.', 'يرجى اختيار المقاس.'],
    addToCart: ['Add to cart', 'Ajouter au panier', 'افزودن به سبد', 'أضف إلى السلة'],
    added: ['Added to cart', 'Ajouté au panier', 'به سبد اضافه شد', 'تمت الإضافة إلى السلة'],
    colour: ['Colour', 'Couleur', 'رنگ', 'اللون'],
    taxes: ['Taxes included. Shipping calculated at checkout.', 'Taxes incluses. Livraison calculée au paiement.', 'شامل مالیات. هزینه ارسال هنگام پرداخت محاسبه می‌شود.', 'شامل الضريبة. يُحتسب الشحن عند الدفع.'],
    description: ['Description', 'Description', 'توضیحات', 'الوصف'],
    care: ['Composition & care', 'Composition et entretien', 'جنس و نگهداری', 'التركيبة والعناية'],
    shipReturns: ['Shipping & returns', 'Livraison et retours', 'ارسال و مرجوعی', 'الشحن والإرجاع'],
    shipText: ['Delivered to France and the UAE. Shipping costs and duties are shown at checkout. Returns are accepted within 14 days of delivery.', 'Livraison en France et aux Émirats. Les frais de port et droits de douane sont indiqués au paiement. Retours acceptés sous 14 jours après réception.', 'ارسال به فرانسه و امارات. هزینه ارسال و عوارض گمرکی هنگام پرداخت نمایش داده می‌شود. مرجوعی تا ۱۴ روز پس از تحویل پذیرفته می‌شود.', 'التوصيل إلى فرنسا والإمارات. تظهر تكاليف الشحن والرسوم الجمركية عند الدفع. يُقبل الإرجاع خلال 14 يوماً من الاستلام.'],
    madeIn: ['Made by hand in our atelier, in small numbers.', 'Fait main dans notre atelier, en petite série.', 'دست‌دوز در آتلیه ما، در تعداد محدود.', 'مصنوع يدوياً في مشغلنا، بكميات محدودة.'],
    alsoLike: ['You may also like', 'Vous aimerez aussi', 'شاید این‌ها را هم دوست داشته باشید', 'قد يعجبك أيضاً'],
    notFound: ['This piece could not be found.', 'Cette pièce est introuvable.', 'این قطعه پیدا نشد.', 'تعذّر العثور على هذه القطعة.'],

    cartEmpty: ['Your cart is empty.', 'Votre panier est vide.', 'سبد خرید شما خالی است.', 'سلتك فارغة.'],
    subtotal: ['Subtotal', 'Sous-total', 'جمع جزء', 'المجموع الفرعي'],
    checkout: ['Checkout', 'Passer commande', 'تکمیل خرید', 'إتمام الشراء'],
    remove: ['Remove', 'Retirer', 'حذف', 'إزالة'],
    calcNote: ['Shipping and duties are calculated at checkout.', 'Frais de port et droits calculés au paiement.', 'هزینه ارسال و عوارض در مرحله پرداخت محاسبه می‌شود.', 'يتم احتساب الشحن والرسوم عند الدفع.'],
    demoNote: ['Preview only — checkout opens in the live shop.', 'Aperçu uniquement — le paiement s’ouvre dans la boutique en ligne.', 'فقط پیش‌نمایش — پرداخت در فروشگاه اصلی باز می‌شود.', 'معاينة فقط — يفتح الدفع في المتجر الفعلي.'],
    qtyLess: ['Decrease quantity', 'Diminuer la quantité', 'کم کردن تعداد', 'إنقاص الكمية'],
    qtyMore: ['Increase quantity', 'Augmenter la quantité', 'افزایش تعداد', 'زيادة الكمية'],

    aboutTitle: ['Generous silhouettes, made to move.', 'Des silhouettes amples, pensées pour le mouvement.', 'فرم‌های آزاد و گشاد، ساخته‌شده برای حرکت.', 'قصّات واسعة، مصمّمة للحركة.'],
    aboutP1: ['Zabihi Studio makes statement kaftans and capes in jacquard and embroidered organza. Every piece is produced in small numbers, with attention to fabric, colour and drape.', 'Zabihi Studio crée des caftans et des capes forts, en jacquard et en organza brodé. Chaque pièce est produite en petite série, avec une attention portée à la matière, à la couleur et au tombé.', 'زبیحی استودیو کافتان‌ها و شنل‌های شاخص از ژاکارد و ارگانزای گلدوزی‌شده می‌سازد. هر قطعه در تعداد محدود و با دقت در پارچه، رنگ و افتادگی دوخته می‌شود.', 'يصنع زبيحي ستوديو قفاطين وكابات لافتة من الجاكار والأورجانزا المطرّزة. تُنتَج كل قطعة بكميات محدودة مع عناية بالقماش واللون والانسدال.'],
    aboutP2: ['Patterns are drafted on paper and pinned straight onto the cloth; each panel is cut by hand on a long white table, then sewn and finished in the studio. A woven label goes in last.', 'Les patrons sont tracés sur papier puis épinglés directement sur le tissu ; chaque pan est coupé à la main sur une longue table blanche, puis cousu et fini à l’atelier. L’étiquette tissée est cousue en dernier.', 'الگوها روی کاغذ کشیده و مستقیم به پارچه سنجاق می‌شوند؛ هر تکه با دست روی میز بلند سفید برش می‌خورد و سپس در آتلیه دوخته و تمام می‌شود. برچسب بافته آخرین دوخت است.', 'تُرسم الباترونات على الورق وتُثبّت مباشرة على القماش، ويُقصّ كل جزء يدوياً على طاولة بيضاء طويلة، ثم يُخاط ويُنهى في المشغل. وتُخاط العلامة المنسوجة في النهاية.'],
    aboutP3: ['The current collection was photographed in Paris, around the Louvre — the city where we walked, looked and collected the notes that shaped it.', 'La collection actuelle a été photographiée à Paris, autour du Louvre — la ville où nous avons marché, regardé et rassemblé les notes qui l’ont façonnée.', 'کالکشن فعلی در پاریس، در اطراف لوور عکاسی شده است — شهری که در آن قدم زدیم، تماشا کردیم و یادداشت‌هایی را جمع کردیم که به آن شکل داد.', 'صُوّرت المجموعة الحالية في باريس حول اللوفر — المدينة التي مشينا فيها وتأمّلنا وجمعنا الملاحظات التي شكّلتها.'],
    discoverNew: ['Discover our new arrivals', 'Découvrez nos nouveautés', 'تازه‌های ما را ببینید', 'اكتشفوا جديدنا'],
    viewAll: ['View all', 'Tout voir', 'دیدن همه', 'عرض الكل'],
    theMark: ['The mark', 'La marque', 'نشان', 'العلامة'],
    theMarkText: ['A single Z, drawn with one sweeping line — the same gesture as a length of cloth thrown open on the table. It is woven into every label.', 'Un seul Z, tracé d’un geste ample — le même que celui d’un métrage de tissu déployé sur la table. Il est tissé dans chaque étiquette.', 'یک Z تنها، کشیده‌شده با یک خط پیوسته — همان حرکتی که قواره‌ای پارچه روی میز باز می‌شود. این نشان در هر برچسب بافته شده است.', 'حرف Z واحد، مرسوم بخطّ ممتدّ — الحركة نفسها التي يُفرد بها القماش على الطاولة. وهو منسوج في كل علامة.'],
    monogram: ['Monogram', 'Monogramme', 'مونوگرام', 'المونوغرام'],
    wordmark: ['Wordmark', 'Logotype', 'نوشتار', 'الشعار النصي'],

    atelierTitle: ['Atelier', 'Atelier', 'آتلیه', 'الأتيليه'],
    atelierIntro: ['How a piece is made, and what we looked at while making it.', 'Comment naît une pièce, et ce que nous regardions en la créant.', 'یک قطعه چگونه ساخته می‌شود، و هنگام ساختنش به چه نگاه می‌کردیم.', 'كيف تُصنع القطعة، وما كنّا نتأمّله أثناء صنعها.'],
    howMade: ['How a piece is made', 'Comment naît une pièce', 'یک قطعه چگونه ساخته می‌شود', 'كيف تُصنع القطعة'],
    step1: ['01 Pattern', '01 Patron', '۰۱ الگو', '٠١ الباترون'],
    step1t: ['Drafted on paper, pinned to the cloth.', 'Tracé sur papier, épinglé sur le tissu.', 'روی کاغذ کشیده و به پارچه سنجاق می‌شود.', 'يُرسم على الورق ويُثبّت على القماش.'],
    step2: ['02 Cut', '02 Coupe', '۰۲ برش', '٠٢ القصّ'],
    step2t: ['Lilac crepe, cut by hand.', 'Crêpe lilas, coupé à la main.', 'کرپ یاسی، برش‌خورده با دست.', 'كريب ليلكي يُقصّ يدوياً.'],
    step3: ['03 Sew', '03 Couture', '۰۳ دوخت', '٠٣ الخياطة'],
    step3t: ['Every seam finished in the studio.', 'Chaque couture finie à l’atelier.', 'هر درز در آتلیه تمام می‌شود.', 'كل درزة تُنهى في المشغل.'],
    step4: ['04 Label', '04 Étiquette', '۰۴ برچسب', '٠٤ العلامة'],
    step4t: ['Woven labels, sewn in last.', 'Étiquettes tissées, cousues en dernier.', 'برچسب‌های بافته، آخرین دوخت.', 'علامات منسوجة تُخاط في النهاية.'],
    note1: ['Fashion plates at the booksellers on the Seine', 'Gravures de mode chez les bouquinistes de la Seine', 'گراورهای مد در بساط کتاب‌فروشان کنار رود سن', 'رسوم أزياء لدى باعة الكتب على ضفاف السين'],
    note2: ['Drapery in marble — Canova, at the Louvre', 'Un drapé de marbre — Canova, au Louvre', 'چین‌های مرمری — کانوا، در لوور', 'ثنيات من الرخام — كانوفا، في اللوفر'],
    note3: ['Paris, at dusk', 'Paris, à la tombée du jour', 'پاریس، هنگام غروب', 'باريس عند الغسق'],
    note4: ['Alstroemeria on satin', 'Alstroemeria sur satin', 'آلسترومریا روی ساتن', 'ألستروميريا على الساتان'],
    cView: ['View', 'Voir', 'دیدن', 'عرض'],
    cShop: ['Shop', 'Voir', 'خرید', 'تسوّق'],
    cVisit: ['Visit', 'Visiter', 'بازدید', 'زيارة'],
    writeUs: ['Write to us', 'Écrivez-nous', 'با ما در تماس باشید', 'راسلنا']
  };
  var LANGS = ['en', 'fr', 'fa', 'ar'];
  var idx = { en: 0, fr: 1, fa: 2, ar: 3 };
  var lang = 'en';
  try {
    var q = new URLSearchParams(location.search).get('lang');
    var saved = localStorage.getItem('z3:lang2');
    lang = LANGS.indexOf(q) > -1 ? q : (LANGS.indexOf(saved) > -1 ? saved : 'en');
    localStorage.setItem('z3:lang2', lang);
  } catch (e) {}
  var rtl = lang === 'fa' || lang === 'ar';
  document.documentElement.lang = lang;
  document.documentElement.dir = rtl ? 'rtl' : 'ltr';
  window.Z_I18N = {
    lang: lang, rtl: rtl, langs: LANGS,
    names: { en: 'En', fr: 'Fr', fa: 'فا', ar: 'ع' },
    t: function (k, n) {
      var row = S[k]; var s = row ? row[idx[lang]] : k;
      if (n !== undefined) s = s.replace('%d', window.Z_I18N.num(n));
      return s;
    },
    num: function (n) {
      try { return new Intl.NumberFormat(lang === 'fa' ? 'fa-IR' : lang === 'ar' ? 'ar-AE' : lang, { useGrouping: false }).format(n); } catch (e) { return String(n); }
    }
  };
})();
