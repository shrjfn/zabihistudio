// Interface text for v3, in the order [en, fr, fa, ar].
(function () {
  var S = {
    skip: ['Skip to content', 'Aller au contenu', 'رفتن به محتوا', 'انتقل إلى المحتوى'],
    announce: ['Delivery to France and the United Arab Emirates — taxes included', 'Livraison en France et aux Émirats arabes unis — taxes incluses', 'ارسال به فرانسه و امارات متحده عربی — شامل مالیات', 'التوصيل إلى فرنسا والإمارات العربية المتحدة — شامل الضريبة'],
    menu: ['Menu', 'Menu', 'منو', 'القائمة'],
    close: ['Close', 'Fermer', 'بستن', 'إغلاق'],
    shop: ['Shop', 'Boutique', 'فروشگاه', 'المتجر'],
    shopAll: ['Shop all', 'Tout voir', 'همه محصولات', 'تسوق الكل'],
    newIn: ['New in', 'Nouveautés', 'تازه‌ها', 'وصل حديثاً'],
    kaftans: ['Kaftans', 'Caftans', 'کافتان‌ها', 'قفاطين'],
    capes: ['Capes', 'Capes', 'شنل‌ها', 'كابات'],
    all: ['All', 'Tout', 'همه', 'الكل'],
    atelier: ['Atelier', 'Atelier', 'آتلیه', 'الأتيليه'],
    parisEdit: ['The Paris Edit', 'L’édition Paris', 'منتخب پاریس', 'مختارات باريس'],
    support: ['Support', 'Aide', 'پشتیبانی', 'الدعم'],
    collections: ['Collections', 'Collections', 'کالکشن‌ها', 'المجموعات'],
    contact: ['Contact', 'Contact', 'تماس', 'اتصل بنا'],
    bag: ['Bag', 'Panier', 'سبد', 'الحقيبة'],
    language: ['Language', 'Langue', 'زبان', 'اللغة'],
    currency: ['Currency', 'Devise', 'واحد پول', 'العملة'],
    shipping: ['Shipping', 'Livraison', 'ارسال', 'الشحن'],
    returns: ['Returns', 'Retours', 'مرجوعی', 'الإرجاع'],
    sizeGuide: ['Size guide', 'Guide des tailles', 'راهنمای سایز', 'دليل المقاسات'],
    legal: ['Legal', 'Mentions légales', 'حقوقی', 'قانوني'],
    legalNotice: ['Legal notice', 'Mentions légales', 'اطلاعات حقوقی', 'إشعار قانوني'],
    privacy: ['Privacy policy', 'Politique de confidentialité', 'حریم خصوصی', 'سياسة الخصوصية'],
    terms: ['Terms of sale', 'Conditions générales de vente', 'شرایط فروش', 'شروط البيع'],
    follow: ['Follow', 'Suivre', 'دنبال کنید', 'تابعنا'],
    information: ['Information', 'Informations', 'اطلاعات', 'معلومات'],

    heroTitle: ['The Paris Edit', 'L’édition Paris', 'منتخب پاریس', 'مختارات باريس'],
    heroText: ['Cut and sewn by hand in our atelier. Photographed at the Louvre.', 'Coupé et cousu à la main dans notre atelier. Photographié au Louvre.', 'برش و دوخت با دست در آتلیه ما. عکاسی‌شده در موزه لوور.', 'قُصّ وخِيط يدوياً في مشغلنا. صُوّر في متحف اللوفر.'],
    heroCta: ['Shop the collection', 'Découvrir la collection', 'دیدن کالکشن', 'تسوّق المجموعة'],
    prev: ['Previous', 'Précédent', 'قبلی', 'السابق'],
    next: ['Next', 'Suivant', 'بعدی', 'التالي'],
    isNew: ['New', 'Nouveau', 'جدید', 'جديد'],
    viewProduct: ['View product', 'Voir le produit', 'مشاهده محصول', 'عرض المنتج'],
    teaserName: ['Lilac crepe', 'Crêpe lilas', 'کرپ یاسی', 'كريب ليلكي'],
    teaserSub: ['On the cutting table — coming soon', 'Sur la table de coupe — bientôt', 'روی میز برش — به‌زودی', 'على طاولة القصّ — قريباً'],

    golTitle: ['Golestan', 'Golestan', 'گلستان', 'گلستان'],
    golText: ['Black jacquard with turquoise and gold blooms — from the hanger to the steps of the Louvre.', 'Jacquard noir aux fleurs turquoise et or — du cintre aux marches du Louvre.', 'ژاکارد مشکی با گل‌های فیروزه‌ای و طلایی — از چوب‌لباسی تا پله‌های لوور.', 'جاكار أسود بزهور فيروزية وذهبية — من العلّاقة إلى درجات اللوفر.'],
    golCta: ['Shop Golestan', 'Voir Golestan', 'خرید گلستان', 'تسوّق گلستان'],

    lookTitle: ['Shop the look', 'Shopper le look', 'خرید این استایل', 'تسوّق الإطلالة'],
    lookText: ['The Aseman Kaftan in sky-blue jacquard, worn open over black and finished with pointed ankle boots. The back pleat opens with every step.', 'Le caftan Aseman en jacquard bleu ciel, porté ouvert sur du noir avec des bottines pointues. Le pli du dos s’ouvre à chaque pas.', 'کافتان آسمان از ژاکارد آبی آسمانی، باز روی لباس مشکی با نیم‌بوت نوک‌تیز. پیلی پشت با هر قدم باز می‌شود.', 'قفطان آسمان من الجاكار الأزرق السماوي، يُلبس مفتوحاً فوق الأسود مع حذاء كاحل مدبّب. تنفتح طيّة الظهر مع كل خطوة.'],

    fromAtelier: ['From the atelier', 'Depuis l’atelier', 'از آتلیه', 'من الأتيليه'],
    atelierText: ['Every piece begins on our cutting table: a paper pattern, a length of cloth and a pair of stork scissors. We make in small numbers, by hand, and finish every seam in the studio.', 'Chaque pièce commence sur notre table de coupe : un patron en papier, un métrage de tissu et une paire de ciseaux cigogne. Nous produisons en petite série, à la main, et finissons chaque couture à l’atelier.', 'هر قطعه روی میز برش ما آغاز می‌شود: یک الگوی کاغذی، یک قواره پارچه و یک قیچی لک‌لکی. در تعداد کم و با دست می‌دوزیم و هر درز را در آتلیه تمام می‌کنیم.', 'تبدأ كل قطعة على طاولة القصّ: باترون ورقي وقطعة قماش ومقصّ اللقلق. ننتج بكميات صغيرة، يدوياً، ونُنهي كل درزة في المشغل.'],
    atelierCta: ['Visit the atelier', 'Visiter l’atelier', 'آتلیه را ببینید', 'زوروا الأتيليه'],
    step1: ['Pattern', 'Patron', 'الگو', 'الباترون'],
    step1t: ['Drafted on paper, pinned to the cloth.', 'Tracé sur papier, épinglé sur le tissu.', 'روی کاغذ کشیده و به پارچه سنجاق می‌شود.', 'يُرسم على الورق ويُثبّت على القماش.'],
    step2: ['Cut', 'Coupe', 'برش', 'القصّ'],
    step2t: ['Lilac crepe, cut by hand.', 'Crêpe lilas, coupé à la main.', 'کرپ یاسی، برش‌خورده با دست.', 'كريب ليلكي يُقصّ يدوياً.'],
    step3: ['Sew', 'Couture', 'دوخت', 'الخياطة'],
    step3t: ['Every seam finished in the studio.', 'Chaque couture finie à l’atelier.', 'هر درز در آتلیه تمام می‌شود.', 'كل درزة تُنهى في المشغل.'],
    step4: ['Label', 'Étiquette', 'برچسب', 'العلامة'],
    step4t: ['Woven labels, sewn in last.', 'Étiquettes tissées, cousues en dernier.', 'برچسب‌های بافته، آخرین دوخت.', 'علامات منسوجة تُخاط في النهاية.'],

    parisTitle: ['Paris notes', 'Notes de Paris', 'یادداشت‌های پاریس', 'ملاحظات باريس'],
    parisText: ['What we looked at while making the collection.', 'Ce que nous regardions en créant la collection.', 'آنچه هنگام ساختن این کالکشن تماشا می‌کردیم.', 'ما كنّا نتأمّله أثناء صنع المجموعة.'],
    note1: ['Fashion plates at the booksellers on the Seine', 'Gravures de mode chez les bouquinistes de la Seine', 'گراورهای مد در بساط کتاب‌فروشان کنار رود سن', 'رسوم أزياء لدى باعة الكتب على ضفاف السين'],
    note2: ['Drapery in marble — Canova, at the Louvre', 'Un drapé de marbre — Canova, au Louvre', 'چین‌های مرمری — کانوا، در لوور', 'ثنيات من الرخام — كانوفا، في اللوفر'],
    note3: ['Paris, at dusk', 'Paris, à la tombée du jour', 'پاریس، هنگام غروب', 'باريس عند الغسق'],
    note4: ['Alstroemeria on satin', 'Alstroemeria sur satin', 'آلسترومریا روی ساتن', 'ألستروميريا على الساتان'],

    joinTitle: ['Join the list', 'Rejoindre la liste', 'عضویت در خبرنامه', 'انضمّوا إلى القائمة'],
    joinText: ['Be the first to see new pieces and private previews.', 'Découvrez en avant-première les nouvelles pièces et nos présentations privées.', 'اولین نفری باشید که قطعه‌های تازه و پیش‌نمایش‌های خصوصی را می‌بیند.', 'كن أول من يرى القطع الجديدة والعروض الخاصة.'],
    email: ['Email address', 'Adresse e-mail', 'آدرس ایمیل', 'البريد الإلكتروني'],
    subscribe: ['Subscribe', 'S’inscrire', 'عضویت', 'اشترك'],
    thanks: ['Thank you — you are on the list.', 'Merci — vous êtes inscrit·e.', 'سپاس — نام شما ثبت شد.', 'شكراً — تمت إضافتك إلى القائمة.'],
    badEmail: ['Please enter a valid email address.', 'Veuillez saisir une adresse e-mail valide.', 'لطفاً یک ایمیل معتبر وارد کنید.', 'يرجى إدخال بريد إلكتروني صالح.'],

    deliveryNote: ['Delivery to France and the United Arab Emirates.', 'Livraison en France et aux Émirats arabes unis.', 'ارسال به فرانسه و امارات متحده عربی.', 'التوصيل إلى فرنسا والإمارات العربية المتحدة.'],
    paymentNote: ['Secure payment by card, Apple Pay and Google Pay.', 'Paiement sécurisé par carte, Apple Pay et Google Pay.', 'پرداخت امن با کارت بانکی، Apple Pay و Google Pay.', 'دفع آمن بالبطاقة وApple Pay وGoogle Pay.'],
    rights: ['All rights reserved.', 'Tous droits réservés.', 'همه حقوق محفوظ است.', 'جميع الحقوق محفوظة.'],

    piece: ['%d piece', '%d pièce', '%d قطعه', '%d قطعة'],
    pieces: ['%d pieces', '%d pièces', '%d قطعه', '%d قطع'],
    noProducts: ['No pieces in this category yet.', 'Aucune pièce dans cette catégorie pour le moment.', 'هنوز قطعه‌ای در این دسته نیست.', 'لا توجد قطع في هذه الفئة بعد.'],

    size: ['Size', 'Taille', 'سایز', 'المقاس'],
    one: ['One size', 'Taille unique', 'فری‌سایز', 'مقاس واحد'],
    selectSize: ['Please select a size.', 'Veuillez choisir une taille.', 'لطفاً سایز را انتخاب کنید.', 'يرجى اختيار المقاس.'],
    addToBag: ['Add to bag', 'Ajouter au panier', 'افزودن به سبد', 'أضف إلى الحقيبة'],
    added: ['Added to bag', 'Ajouté au panier', 'به سبد اضافه شد', 'تمت الإضافة إلى الحقيبة'],
    colour: ['Colour', 'Couleur', 'رنگ', 'اللون'],
    taxes: ['Taxes included. Delivery to France and the UAE.', 'Taxes incluses. Livraison en France et aux EAU.', 'شامل مالیات. ارسال به فرانسه و امارات.', 'شامل الضريبة. التوصيل إلى فرنسا والإمارات.'],
    description: ['Description', 'Description', 'توضیحات', 'الوصف'],
    care: ['Composition & care', 'Composition et entretien', 'جنس و نگهداری', 'التركيبة والعناية'],
    shipReturns: ['Shipping & returns', 'Livraison et retours', 'ارسال و مرجوعی', 'الشحن والإرجاع'],
    shipText: ['Delivered to France and the UAE. Shipping costs and duties are shown at checkout. Returns are accepted within 14 days of delivery.', 'Livraison en France et aux Émirats. Les frais de port et droits de douane sont indiqués au paiement. Retours acceptés sous 14 jours après réception.', 'ارسال به فرانسه و امارات. هزینه ارسال و عوارض گمرکی هنگام پرداخت نمایش داده می‌شود. مرجوعی تا ۱۴ روز پس از تحویل پذیرفته می‌شود.', 'التوصيل إلى فرنسا والإمارات. تظهر تكاليف الشحن والرسوم الجمركية عند الدفع. يُقبل الإرجاع خلال 14 يوماً من الاستلام.'],
    alsoLike: ['You may also like', 'Vous aimerez aussi', 'شاید این‌ها را هم دوست داشته باشید', 'قد يعجبك أيضاً'],
    notFound: ['This piece could not be found.', 'Cette pièce est introuvable.', 'این قطعه پیدا نشد.', 'تعذّر العثور على هذه القطعة.'],
    madeIn: ['Made by hand in our atelier, in small numbers.', 'Fait main dans notre atelier, en petite série.', 'دست‌دوز در آتلیه ما، در تعداد محدود.', 'مصنوع يدوياً في مشغلنا، بكميات محدودة.'],

    bagTitle: ['Bag', 'Panier', 'سبد خرید', 'حقيبة التسوق'],
    empty: ['Your bag is empty.', 'Votre panier est vide.', 'سبد خرید شما خالی است.', 'حقيبتك فارغة.'],
    subtotal: ['Subtotal', 'Sous-total', 'جمع جزء', 'المجموع الفرعي'],
    checkout: ['Checkout', 'Passer commande', 'تکمیل خرید', 'إتمام الشراء'],
    continueShopping: ['Continue shopping', 'Continuer mes achats', 'ادامه خرید', 'متابعة التسوق'],
    remove: ['Remove', 'Retirer', 'حذف', 'إزالة'],
    calcNote: ['Shipping and duties are calculated at checkout.', 'Frais de port et droits calculés au paiement.', 'هزینه ارسال و عوارض در مرحله پرداخت محاسبه می‌شود.', 'يتم احتساب الشحن والرسوم عند الدفع.'],
    demoNote: ['Preview only — checkout opens in the live shop.', 'Aperçu uniquement — le paiement s’ouvre dans la boutique en ligne.', 'فقط پیش‌نمایش — پرداخت در فروشگاه اصلی باز می‌شود.', 'معاينة فقط — يفتح الدفع في المتجر الفعلي.'],
    qtyLess: ['Decrease quantity', 'Diminuer la quantité', 'کم کردن تعداد', 'إنقاص الكمية'],
    qtyMore: ['Increase quantity', 'Augmenter la quantité', 'افزایش تعداد', 'زيادة الكمية'],

    atTitle: ['The atelier', 'L’atelier', 'آتلیه', 'الأتيليه'],
    atIntro: ['Statement kaftans and capes — generous silhouettes in jacquard and embroidered organza, made to move.', 'Des caftans et des capes forts — silhouettes amples en jacquard et organza brodé, pensées pour le mouvement.', 'کافتان‌ها و شنل‌های شاخص — فرم‌های آزاد و گشاد از ژاکارد و ارگانزای گلدوزی‌شده، ساخته‌شده برای حرکت.', 'قفاطين وكابات لافتة — قصّات واسعة من الجاكار والأورجانزا المطرّزة، مصمّمة للحركة.'],
    atP1: ['Every piece is produced in small numbers, with attention to fabric, colour and drape. Patterns are drafted on paper and pinned straight onto the cloth; each panel is cut by hand on the long white table you see here.', 'Chaque pièce est produite en petite série, avec une attention portée à la matière, à la couleur et au tombé. Les patrons sont tracés sur papier puis épinglés directement sur le tissu ; chaque pan est coupé à la main sur la longue table blanche que vous voyez ici.', 'هر قطعه در تعداد محدود و با دقت در پارچه، رنگ و افتادگی دوخته می‌شود. الگوها روی کاغذ کشیده و مستقیم به پارچه سنجاق می‌شوند؛ هر تکه با دست روی همین میز بلند سفید برش می‌خورد.', 'تُنتَج كل قطعة بكميات محدودة مع عناية بالقماش واللون والانسدال. تُرسم الباترونات على الورق وتُثبّت مباشرة على القماش، ويُقصّ كل جزء يدوياً على الطاولة البيضاء الطويلة التي ترونها هنا.'],
    atP2: ['The current collection was photographed in Paris, around the Louvre — the city where we walked, looked and collected the notes below.', 'La collection actuelle a été photographiée à Paris, autour du Louvre — la ville où nous avons marché, regardé et rassemblé les notes ci-dessous.', 'کالکشن فعلی در پاریس، در اطراف موزه لوور عکاسی شده است — شهری که در آن قدم زدیم، تماشا کردیم و یادداشت‌های زیر را جمع کردیم.', 'صُوّرت المجموعة الحالية في باريس، حول متحف اللوفر — المدينة التي مشينا فيها وتأمّلنا وجمعنا الملاحظات أدناه.'],
    howMade: ['How a piece is made', 'Comment naît une pièce', 'یک قطعه چگونه ساخته می‌شود', 'كيف تُصنع القطعة'],
    identity: ['The mark', 'La marque', 'نشان', 'العلامة'],
    identityText: ['A single Z, drawn with one sweeping line — the same gesture as a length of cloth thrown open on the table. It is woven into every label.', 'Un seul Z, tracé d’un geste ample — le même que celui d’un métrage de tissu déployé sur la table. Il est tissé dans chaque étiquette.', 'یک Z تنها، کشیده‌شده با یک خط پیوسته — همان حرکتی که قواره‌ای پارچه روی میز باز می‌شود. این نشان در هر برچسب بافته شده است.', 'حرف Z واحد، مرسوم بخطّ ممتدّ — الحركة نفسها التي يُفرد بها القماش على الطاولة. وهو منسوج في كل علامة.'],
    monogramCap: ['Monogram', 'Monogramme', 'مونوگرام', 'المونوغرام'],
    wordmarkCap: ['Wordmark', 'Logotype', 'نوشتار', 'الشعار النصي'],
    writeUs: ['Write to us', 'Écrivez-nous', 'با ما در تماس باشید', 'راسلنا'],
    writeText: ['For orders and sizing questions, contact us on WhatsApp or Instagram.', 'Pour toute commande ou question de taille, contactez-nous sur WhatsApp ou Instagram.', 'برای سفارش و پرسش درباره سایز، از طریق واتس‌اپ یا اینستاگرام با ما در تماس باشید.', 'للطلبات والاستفسار عن المقاسات، تواصل معنا عبر واتساب أو إنستغرام.']
  };
  var LANGS = ['en', 'fr', 'fa', 'ar'];
  var idx = { en: 0, fr: 1, fa: 2, ar: 3 };
  var lang = 'fa';
  try {
    var q = new URLSearchParams(location.search).get('lang');
    var saved = localStorage.getItem('z3:lang');
    lang = LANGS.indexOf(q) > -1 ? q : (LANGS.indexOf(saved) > -1 ? saved : 'fa');
    localStorage.setItem('z3:lang', lang);
  } catch (e) {}
  var rtl = lang === 'fa' || lang === 'ar';
  document.documentElement.lang = lang;
  document.documentElement.dir = rtl ? 'rtl' : 'ltr';
  window.Z_I18N = {
    lang: lang, rtl: rtl, langs: LANGS,
    t: function (k, n) {
      var row = S[k]; var s = row ? row[idx[lang]] : k;
      if (n !== undefined) s = s.replace('%d', window.Z_I18N.num(n));
      return s;
    },
    num: function (n) {
      try { return new Intl.NumberFormat(lang === 'fa' ? 'fa-IR' : lang === 'ar' ? 'ar-AE' : lang).format(n); } catch (e) { return String(n); }
    }
  };
})();
