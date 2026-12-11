/* ==========================================================================
   Ahmed M Elngar — portfolio script (FILES variant)
   --------------------------------------------------------------------------
   Loaded with `defer` from index.html, so the DOM is ready when this runs.
   (The only inline script left in index.html is the tiny early-theme snippet
   in <head>, which sets data-theme before first paint to avoid a flash.)

   Layout of this file:
     1. DATA — I18N (all EN/AR text), then PROJECTS (apps + real screens).
        Edit content there; keep EN and AR keys in parity.
        Certificates are the one exception: their content lives as markup in
        index.html (.cert-file cards in #credentials) and the filter/lightbox
        below reads it from the DOM, so edit certificates in the HTML.
     2. LOGIC — project cards + full-screen showcase, language (EN/AR, RTL),
        theme (dark default / light), credentials filter, certificate
        lightbox, intro.

   Image paths in the data below are relative to index.html
   (they point into the assets/images folder), not to this file.
   ========================================================================== */
(function(){
"use strict";
var lang = "en";
function L(en, ar){ return lang === "ar" ? ar : en; }

/* ================= DATA 1/2: i18n — every EN/AR string =================
   Keys are referenced from index.html via data-i18n / data-i18n-html.
   Add a string to BOTH en and ar, or it will not switch language. */
var I18N = {
en:{
  brandName:"Ahmed M Elngar",
  introRole:"Flutter Developer", introSkip:"Skip intro",
  brandSub:"Flutter Developer", navProjects:"Projects", navProcess:"How I build", navSkills:"Skills", navExp:"Experience", navCta:"Let's talk",
  avail:"Open to junior Flutter roles, internships & app projects",
  heroRole:"Junior Flutter Developer",heroPill:"Junior Flutter Developer",heroTitle1:"Building thoughtful mobile",heroTitleGrad:"experiences",heroSub:"I'm a Flutter developer who loves turning ideas into beautiful, fast and user-friendly apps.",ctaCv:"Download CV",ctaProjects:"View Projects",ctaContact:"Contact Me", heroBuild:"building practical apps people actually use.",
  heroLede:"Clean user flows, solid state management with <strong>BLoC/Cubit</strong>, and real data behind every screen — for <strong>Android &amp; iOS</strong> from one Flutter codebase. Three working apps below, shown with their real screens.",
  ctaJourney:"See the real app screens", ctaWhats:"Contact on WhatsApp", socialEmail:"Email",
  heroMeta:"Flutter · Dart · BLoC/Cubit · Firebase · SQLite · Cairo, Egypt",
  projKicker:"// PROJECTS", projTitle:"Don't read about the apps. Walk through their real screens.",
  projSub:"Three project files, fanned out like a deck. Tap one to bring it to the front, then walk through its real screens below.",
  fileHint:"📁 Tap a file to open that project ↓",
  projPill:"My Projects", projTitleMy:"Featured", projTitleGrad:"Projects", projSubtitle:"A collection of apps I've built with passion.", projHero1:"Turning Ideas Into", projHeroGrad:"Apps.", projHeroDesc:"Exploring creativity through mobile applications and meaningful digital experiences.", exploreWork:"Explore My Work", showMore:"Show More Projects", showLess:"Show Less", yourTitle:"Your Project Here", yourDesc:"Have an app idea? Let's turn it into the next card in this grid.", yourCta:"Start a project",
  filterAll:"All", filterMobile:"Mobile Apps", filterTools:"Tools", filterOthers:"Others", catMobile:"📱 Mobile App", catUtility:"Utility App", viewAll:"View All Projects", featuredPill:"★ Featured Project", viewProject:"View Project", viewDetails:"View Details",
  metroSub:"Metro Made Easier", moreTitle:"More Projects", moreTag:"Stay Tuned!", moreDesc:"More exciting projects are coming soon…", exploreMore:"Explore More",
  showClose:"Close project", showPrev:"Previous screen", showNext:"Next screen",
  prev:"Back", next:"Next screen", viewCode:"View the code on GitHub",
  procKicker:"// HOW I BUILD", procTitle:"From user flow to a polished app",
  procSub:"The same order I followed on StyliQ, Metro and FitLife — screens first, structure underneath, polish last.",
  proc1T:"Understand the user flow", proc1B:"Map the journey before writing code: what the user opens the app for, and the fewest screens that get them there.",
  proc2T:"Build the UI in Flutter", proc2B:"Turn designs into responsive Flutter screens that hold up on real Android and iOS sizes, not just the emulator.",
  proc3T:"Wire state & data", proc3B:"BLoC/Cubit keeps state predictable; Firebase and SQLite keep data where the app needs it — synced or on-device.",
  proc4T:"Test & polish", proc4B:"Run the full flow end to end, fix the awkward states — empty, loading, error — then ship a clean build.",
  skillKicker:"// SKILLS", skillTitle:"A mobile-only toolkit",
  skillSub:"Everything here is used inside the three apps above — nothing listed for decoration.",
  skill1T:"App development", skillFlutter:"Android & iOS, one codebase", skillDart:"app logic & UI",
  skillBloc:"state management", skillResp:"Responsive layouts", skillRespS:"real device sizes",
  skill2T:"Data & backend", skillFb:"auth & cloud data", skillSql:"on-device storage",
  skillNo:"local app data", skillRest:"REST-ready structure", skillRestS:"clean data layer",
  skill3T:"Tools & workflow", skillGit:"version control", skillAs:"build & debug",
  skillVs:"daily editor", skillFig:"implementing designs",
  expKicker:"// JOURNEY", expTitle:"Experience",
  expDone:"Completed", expOngoing:"Ongoing",
  expChallenge:"CHALLENGE", expAction:"ACTION", expResult:"RESULT",
  exp1T:"ITI Training",
  exp1C:"Turn a 102-hour cross-platform track into skills I could actually apply, not just theory.",
  exp1A:"Completed all 102 training hours and applied each concept in hands-on Flutter projects.",
  exp1R:"Finished the track with practical projects and a solid foundation in building cross-platform mobile apps.",
  exp2T:"DEPI Training",
  exp2C:"Go deeper into mobile app development with Flutter and Dart while keeping up with a structured training pace.",
  exp2A:"Taking part in DEPI training and practicing through real projects such as FitLife.",
  exp2R:"A growing project portfolio and stronger Flutter and Dart skills as the program continues.",
  navHome:"Home", navEdu:"College", navCred:"Credentials", navContact:"Contact",
  eduKicker:"// COLLEGE", eduTitle:"My College", eduName:"Modern Academy Maadi", eduDesc:"A private higher-education institution in Maadi, Cairo.", eduChip1:"Business Information Systems",
  eduDegree:"Bachelor of Business Information Systems (BIS)", eduPlace:"Maadi, Cairo",
  eduClass:"Class of 2027", eduNow:"Currently studying here",
  credKicker:"// CREDENTIALS", credTitle:"Certificates", credSub:"Verified credentials only.",
  credAll:"All", credMobile:"Mobile", certOpen:"Open file", certCatMobile:"Mobile", certClose:"Close certificate", certPrev:"Previous certificate", certNext:"Next certificate", cert4D:"Certificate of Appreciation",
  cert1X:"102 hours of cross-platform Flutter training at ITI.", cert2X:"Certificate of Completion · 30 hours with Eng. Hady Heikal.", cert3X:"Verification No. 398C397DCAA1 · Egypt Academy 24 (EG-24).", cert4X:"Certificate of Appreciation from OrbScope Academy.", cert5X:"Excel 2019 & Access 2019 · Microsoft Egypt.", cert6X:"Word, PowerPoint, Windows 10, Outlook 2019 & Internet · Microsoft Egypt.",
  cert1T:"Cross-Platform Mobile App Development with Flutter",
  cert1I:"Information Technology Institute (ITI) · 102 hours", cert1D:"20 Sep – 10 Oct 2026",
  cert2T:"Flutter Mobile App Development",
  cert2I:"Certificate of Completion · Eng. Hady Heikal · 30 hours",
  cert3T:"Flutter & Dart Course", cert3I:"Egypt Academy 24 (EG-24)", cert3D:"4 Sep 2026",
  cert4T:"Cross-Platform Mobile App Developer",
  cert4I:"OrbScope Academy · Certificate of Appreciation",
  cert5I:"Microsoft Egypt · Ministry of Youth & Sports", cert5D:"2 – 6 Feb 2025",
  cert6I:"Microsoft Egypt · Ministry of Youth & Sports", cert6D:"26 – 30 Jan 2025",
  contactKicker:"// CONTACT", contactAvail:"Available now", contactTitle:"Have an app to build, or a Flutter seat to fill?",
  contactSub:"I'm open to junior Flutter roles, internships and freelance app projects. The fastest way to reach me is WhatsApp.",
  ctaWhats2:"Message on WhatsApp", ctaEmail:"Send an email", cardEmail:"Email",
  footRole:"Junior Flutter Developer, Cairo", footNote:"Built around one idea: show the app, not just the résumé."
},
ar:{
  brandName:"أحمد النجار",
  introRole:"Flutter Developer", introSkip:"تخطي المقدمة",
  brandSub:"Flutter Developer", navProjects:"المشاريع", navProcess:"طريقة شغلي", navSkills:"المهارات", navExp:"الخبرة", navCta:"كلّمني",
  avail:"متاح لوظائف Flutter للمبتدئين، وتدريب، ومشاريع تطبيقات",
  heroRole:"Junior Flutter Developer",heroPill:"Junior Flutter Developer",heroTitle1:"أبني تجارب موبايل",heroTitleGrad:"مدروسة",heroSub:"مطوّر Flutter بحب أحوّل الأفكار لتطبيقات جميلة وسريعة وسهلة الاستخدام.",ctaCv:"تنزيل الـCV",ctaProjects:"شوف المشاريع",ctaContact:"تواصل معايا", heroBuild:"ببني تطبيقات عملية الناس تستخدمها فعلًا.",
  heroLede:"تجربة استخدام واضحة، وإدارة حالة منظمة بـ <strong>BLoC/Cubit</strong>، وبيانات حقيقية ورا كل شاشة — لـ <strong>Android &amp; iOS</strong> من كود Flutter واحد. تحت هتلاقي تلات تطبيقات شغالة، معروضة بشاشاتها الحقيقية.",
  ctaJourney:"شوف شاشات التطبيقات الحقيقية", ctaWhats:"تواصل WhatsApp", socialEmail:"Email",
  heroMeta:"Flutter · Dart · BLoC/Cubit · Firebase · SQLite · القاهرة، مصر",
  projKicker:"// PROJECTS", projTitle:"متقراش عن التطبيقات… امشِ في شاشاتها الحقيقية.",
  projSub:"تلات فايلات مشاريع مفرودة جنب بعض. دوس على واحد ييجي قدام ويفتح، وبعدين امشِ في شاشاته الحقيقية تحت.",
  fileHint:"📁 دوس على فايل عشان تفتح المشروع ↓",
  projPill:"مشاريعي", projTitleMy:"أبرز", projTitleGrad:"مشاريعي", projSubtitle:"مجموعة تطبيقات بنيتها بشغف.", projHero1:"أحوّل الأفكار إلى", projHeroGrad:"تطبيقات.", projHeroDesc:"أستكشف الإبداع من خلال تطبيقات موبايل وتجارب رقمية ليها معنى.", exploreWork:"اكتشف شغلي", showMore:"شوف مشاريع أكتر", showLess:"شوف أقل", yourTitle:"مشروعك هنا", yourDesc:"عندك فكرة تطبيق؟ خلينا نحوّلها للكارت اللي جاي في الشبكة دي.", yourCta:"ابدأ مشروع",
  filterAll:"الكل", filterMobile:"تطبيقات موبايل", filterTools:"أدوات", filterOthers:"أخرى", catMobile:"📱 تطبيق موبايل", catUtility:"تطبيق خدمي", viewAll:"شوف كل المشاريع", featuredPill:"★ المشروع المميز", viewProject:"شوف المشروع", viewDetails:"شوف التفاصيل",
  metroSub:"المترو بقى أسهل", moreTitle:"مشاريع جاية", moreTag:"استنّى الجديد!", moreDesc:"مشاريع جديدة جاية قريب…", exploreMore:"اكتشف أكتر",
  showClose:"اقفل المشروع", showPrev:"الشاشة اللي قبلها", showNext:"الشاشة اللي بعدها",
  prev:"رجوع", next:"الشاشة اللي بعدها", viewCode:"شوف الكود على GitHub",
  procKicker:"// HOW I BUILD", procTitle:"من رحلة المستخدم لتطبيق جاهز",
  procSub:"نفس الترتيب اللي مشيت بيه في StyliQ وMetro وFitLife — الشاشات الأول، والبنية تحتها، واللمسات الأخيرة في الآخر.",
  proc1T:"أفهم رحلة المستخدم", proc1B:"برسم الرحلة قبل ما أكتب كود: المستخدم بيفتح التطبيق ليه، وأقل عدد شاشات يوصّله لهدفه.",
  proc2T:"أبني الواجهة بـ Flutter", proc2B:"أحوّل التصميم لشاشات Flutter متجاوبة تثبت على مقاسات Android وiOS الحقيقية، مش بس المحاكي.",
  proc3T:"أربط الحالة والبيانات", proc3B:"BLoC/Cubit بيخلي الحالة متوقعة، وFirebase وSQLite بيحطوا البيانات في مكانها — متزامنة أو على الجهاز.",
  proc4T:"أختبر وألمّع", proc4B:"أمشي في الرحلة كاملة من الأول للآخر، وأصلّح الحالات المحرجة — فاضي، تحميل، خطأ — وبعدين أطلع نسخة نظيفة.",
  skillKicker:"// SKILLS", skillTitle:"أدوات موبايل بس",
  skillSub:"كل اللي هنا مستخدم فعليًا جوه التلات تطبيقات اللي فوق — مفيش حاجة محطوطة للزينة.",
  skill1T:"App Development", skillFlutter:"Android & iOS من كود واحد", skillDart:"منطق التطبيق والواجهة",
  skillBloc:"إدارة الحالة", skillResp:"تخطيطات متجاوبة", skillRespS:"مقاسات أجهزة حقيقية",
  skill2T:"Data & Backend", skillFb:"تسجيل دخول وبيانات سحابية", skillSql:"تخزين على الجهاز",
  skillNo:"بيانات محلية", skillRest:"بنية جاهزة لـ REST", skillRestS:"طبقة بيانات نظيفة",
  skill3T:"Tools & Workflow", skillGit:"إدارة النسخ", skillAs:"بناء وتصحيح",
  skillVs:"المحرر اليومي", skillFig:"تنفيذ التصميمات",
  expKicker:"// JOURNEY", expTitle:"الخبرة",
  expDone:"مكتمل", expOngoing:"جارٍ",
  expChallenge:"التحدي", expAction:"الإجراء", expResult:"النتيجة",
  exp1T:"تدريب ITI",
  exp1C:"أحوّل مسار 102 ساعة متعدد المنصات لمهارات أقدر أطبّقها فعلًا، مش مجرد نظرية.",
  exp1A:"كمّلت الـ102 ساعة تدريب كلهم وطبّقت كل فكرة في مشاريع Flutter عملية.",
  exp1R:"خلّصت المسار بمشاريع عملية وأساس قوي في بناء تطبيقات موبايل متعددة المنصات.",
  exp2T:"تدريب DEPI",
  exp2C:"أتعمّق أكتر في تطوير تطبيقات الموبايل بـ Flutter وDart وأنا ماشي على إيقاع تدريب منظّم.",
  exp2A:"بشارك في تدريب DEPI وبتدرّب من خلال مشاريع حقيقية زي FitLife.",
  exp2R:"بورتفوليو مشاريع بيكبر ومهارات Flutter وDart أقوى مع استمرار البرنامج.",
  navHome:"الرئيسية", navEdu:"الكلية", navCred:"الشهادات", navContact:"تواصل",
  eduKicker:"// COLLEGE", eduTitle:"كليتي", eduName:"Modern Academy Maadi", eduDesc:"مؤسسة تعليم عالٍ خاصة في المعادي بالقاهرة.", eduChip1:"نظم معلومات الأعمال",
  eduDegree:"بكالوريوس نظم معلومات الأعمال (BIS)", eduPlace:"المعادي، القاهرة",
  eduClass:"خريج 2027", eduNow:"أدرس بها حاليًا",
  credKicker:"// CREDENTIALS", credTitle:"الشهادات", credSub:"شهادات موثقة فقط.",
  credAll:"الكل", credMobile:"موبايل", certOpen:"افتح الفايل", certCatMobile:"موبايل", certClose:"اقفل الشهادة", certPrev:"الشهادة اللي قبلها", certNext:"الشهادة اللي بعدها", cert4D:"شهادة تقدير",
  cert1X:"102 ساعة تدريب Flutter متعدد المنصات في ITI.", cert2X:"شهادة إتمام · 30 ساعة مع م. هادي هيكل.", cert3X:"رقم التحقق 398C397DCAA1 · Egypt Academy 24 (EG-24).", cert4X:"شهادة تقدير من OrbScope Academy.", cert5X:"Excel 2019 وAccess 2019 · Microsoft Egypt.", cert6X:"Word وPowerPoint وWindows 10 وOutlook 2019 والإنترنت · Microsoft Egypt.",
  cert1T:"تطوير تطبيقات الموبايل متعددة المنصات بـ Flutter",
  cert1I:"معهد تكنولوجيا المعلومات (ITI) · 102 ساعة", cert1D:"20 سبتمبر – 10 أكتوبر 2026",
  cert2T:"تطوير تطبيقات الموبايل بـ Flutter",
  cert2I:"شهادة إتمام · م. هادي هيكل · 30 ساعة",
  cert3T:"كورس Flutter & Dart", cert3I:"Egypt Academy 24 (EG-24)", cert3D:"4 سبتمبر 2026",
  cert4T:"مطوّر تطبيقات موبايل متعددة المنصات",
  cert4I:"OrbScope Academy · شهادة تقدير",
  cert5I:"Microsoft Egypt · وزارة الشباب والرياضة", cert5D:"2 – 6 فبراير 2025",
  cert6I:"Microsoft Egypt · وزارة الشباب والرياضة", cert6D:"26 – 30 يناير 2025",
  contactKicker:"// CONTACT", contactAvail:"متاح دلوقتي", contactTitle:"عندك تطبيق يتبني، أو مكان فاضي لمطوّر Flutter؟",
  contactSub:"متاح لوظائف Flutter للمبتدئين، وتدريب، ومشاريع تطبيقات فريلانس. أسرع طريقة توصلي بيها هي WhatsApp.",
  ctaWhats2:"ابعت WhatsApp", ctaEmail:"ابعت Email", cardEmail:"Email",
  footRole:"Junior Flutter Developer, Cairo", footNote:"الموقع مبني على فكرة واحدة: اعرض التطبيق، مش السيرة الذاتية بس."
}};

/* ================= DATA 2/2: projects =================
   Order matters: PROJECTS[0] is the featured card (StyliQ, uses
   steps[0] + steps[2] as its two phone shots); PROJECTS[1] and [2]
   are the Metro / FitLife cards (use steps[0]). Each step is one real
   app screen in the full-screen showcase. Card chips/categories/icons
   live in CARD_META in the logic section below, keyed by project id. */
/* ---------------- project data (real prepared screens) ---------------- */
var PROJECTS = [
{
  id:"styliq", name:"StyliQ", color:"#b7791f",
  tag:{en:"Digital Wardrobe & AI Stylist", ar:"Digital Wardrobe & AI Stylist"},
  desc:{en:"A team graduation app that turns your real wardrobe into a digital one — catalogue what you own, then get outfit suggestions built from your own clothes.",
        ar:"تطبيق تخرج جماعي بيحوّل دولابك الحقيقي لدولاب رقمي — تسجّل اللي عندك، وتاخد اقتراحات أطقم مبنية من هدومك انت."},
  stack:["Flutter","Dart","BLoC / Cubit","NoSQL local storage"],
  role:{en:"<strong>My role:</strong> Flutter developer — the full UI across 33 screens and the data-storage layer.",
        ar:"<strong>دوري:</strong> مطوّر Flutter — الواجهة كاملة عبر ٣٣ شاشة، وطبقة تخزين البيانات."},
  github:"https://github.com/ahmedelngar2005-alt/StyliQ",
  steps:[
    { img:"assets/images/styliq-1.webp",
      cap:{en:"Screen 1 · Welcome", ar:"الشاشة ١ · الترحيب"},
      alt:{en:"StyliQ welcome screen: Discover Your Personal Style, with a Get Started button",
           ar:"شاشة ترحيب StyliQ: اكتشف ستايلك الشخصي، مع زر البدء"},
      t:{en:"Welcome: discover your style", ar:"الترحيب: اكتشف ستايلك"},
      b:{en:"The app opens style-first — pick a look and start. This is the first of 33 screens in the graduation build.",
         ar:"التطبيق بيفتح بالستايل أول حاجة — اختار لوك وابدأ. دي أول شاشة من ٣٣ شاشة في مشروع التخرج."} },
    { img:"assets/images/styliq-2.webp",
      cap:{en:"Screen 2 · Home", ar:"الشاشة ٢ · الرئيسية"},
      alt:{en:"StyliQ home screen: daily outfit with 92% palette match, 124 garments indexed, wardrobe studio shortcuts",
           ar:"شاشة StyliQ الرئيسية: طقم اليوم بتطابق ألوان ٩٢٪، و١٢٤ قطعة متسجلة، واختصارات استوديو الدولاب"},
      t:{en:"Home: today's look, matched", ar:"الرئيسية: لوك النهاردة، متطابق"},
      b:{en:"The daily look up front with a palette-match score, the indexed wardrobe count, and quick access to My Wardrobe and the AI Stylist.",
         ar:"لوك اليوم في المقدمة مع درجة تطابق الألوان، وعدد القطع المتسجلة، ووصول سريع لدولابك وAI Stylist."} },
    { img:"assets/images/styliq-3.webp",
      cap:{en:"Screen 3 · My Wardrobe", ar:"الشاشة ٣ · دولابي"},
      alt:{en:"StyliQ My Wardrobe screen: search garments, colours and fabrics, category filters and curated pieces",
           ar:"شاشة دولابي في StyliQ: بحث بالقطع والألوان والخامات، وفلاتر تصنيفات وقطع مختارة"},
      t:{en:"My Wardrobe: every piece, catalogued", ar:"دولابي: كل قطعة متسجلة"},
      b:{en:"Browse the whole wardrobe by category — outerwear, tops, bottoms, bags — with search across garments, colours and fabrics.",
         ar:"اتصفح الدولاب كله بالتصنيف — جاكيتات، بلوزات، بنطلونات، شنط — مع بحث بالقطع والألوان والخامات."} },
    { img:"assets/images/styliq-4.webp",
      cap:{en:"Screen 4 · AI Stylist", ar:"الشاشة ٤ · AI Stylist"},
      alt:{en:"StyliQ AI Stylist screen: weather-aware curated outfit suggestion with a 98% wardrobe harmony score",
           ar:"شاشة المنسّق الذكي في StyliQ: اقتراح طقم واعي بالطقس مع درجة تناسق دولاب ٩٨٪"},
      t:{en:"AI Stylist: weather-aware outfits", ar:"AI Stylist: أطقم واعية بالطقس"},
      b:{en:"Suggestions account for the weather and score how well pieces harmonise. Under the hood, BLoC/Cubit and local NoSQL storage keep all 33 screens consistent — and working offline.",
         ar:"الاقتراحات بتحسب حساب الطقس وبتقيّم تناسق القطع. وتحت الغطا، BLoC/Cubit وتخزين NoSQL المحلي بيخلوا الـ٣٣ شاشة متناسقة — وشغالة من غير نت."} }
  ]
},
{
  id:"metro", name:"Metro App", color:"#d64545",
  tag:{en:"Cairo Metro Trip Planner", ar:"مخطط رحلات مترو القاهرة"},
  desc:{en:"Plan a Cairo Metro trip in seconds: pick your stations, see the route, the ticket price and how long the ride takes — or let GPS find your nearest station.",
        ar:"خطط رحلة مترو القاهرة في ثواني: اختار المحطات، وشوف الطريق وسعر التذكرة ومدة الرحلة — أو خلي الـGPS يلاقيلك أقرب محطة."},
  stack:["Flutter","Dart","GPS nearest station","Line network data"],
  role:{en:"<strong>My role:</strong> built the full app — station data, route logic and interface.",
        ar:"<strong>دوري:</strong> بنيت التطبيق كامل — بيانات المحطات، منطق الطريق، والواجهة."},
  github:"https://github.com/ahmedelngar2005-alt/updated_metro_app",
  steps:[
    { img:"assets/images/metro-1.webp",
      cap:{en:"Screen 1 · Home", ar:"الشاشة ١ · الرئيسية"},
      alt:{en:"Cairo Metro home screen: select start and destination stations, find route and fares, or find the nearest station by GPS",
           ar:"شاشة مترو القاهرة الرئيسية: اختار محطة البداية والوصول، أو ابحث عن الطريق والأجرة، أو أقرب محطة بالـGPS"},
      t:{en:"Home: pick your stations", ar:"الرئيسية: اختار محطاتك"},
      b:{en:"Start and destination up front, one button for route and fares — and a GPS shortcut to the nearest station when you don't know where you are.",
         ar:"محطة البداية والوصول في المقدمة، وزر واحد للطريق والأجرة — واختصار GPS لأقرب محطة لما متبقاش عارف انت فين."} },
    { img:"assets/images/metro-2.webp",
      cap:{en:"Screen 2 · Route Summary", ar:"الشاشة ٢ · ملخص الطريق"},
      alt:{en:"Cairo Metro route summary: 8 minutes, 10 EGP ticket, one transfer at Sadat, station by station steps",
           ar:"ملخص طريق مترو القاهرة: ٨ دقائق، تذكرة ١٠ جنيه، تبديلة واحدة في السادات، وخطوات محطة بمحطة"},
      t:{en:"Route summary: time, fare, transfers", ar:"ملخص الطريق: الوقت والأجرة والتبديلات"},
      b:{en:"The full picture in one view — duration, ticket price, number of transfers, and every station step including where to change lines.",
         ar:"الصورة كاملة في عرض واحد — المدة، سعر التذكرة، عدد التبديلات، وكل محطة في الطريق بما فيها مكان تبديل الخط."} },
    { img:"assets/images/metro-3.webp",
      cap:{en:"Screen 3 · Network Lines", ar:"الشاشة ٣ · خطوط الشبكة"},
      alt:{en:"Cairo Metro network lines screen: browse every station on Line 1, Line 2 and Line 3",
           ar:"شاشة خطوط شبكة مترو القاهرة: تصفح كل محطات الخط الأول والتاني والتالت"},
      t:{en:"Network lines: every station", ar:"خطوط الشبكة: كل المحطات"},
      b:{en:"Browse all three lines station by station, and set any station as your start or destination straight from the list.",
         ar:"اتصفح الخطوط التلاتة محطة بمحطة، وحدد أي محطة كبداية أو وصول من القايمة على طول."} },
    { img:"assets/images/metro-4.webp",
      cap:{en:"Screen 4 · Nearest Station", ar:"الشاشة ٤ · أقرب محطة"},
      alt:{en:"Cairo Metro nearest station screen: GPS found Maadi station 640 metres away, set as start or end, or open in Maps",
           ar:"شاشة أقرب محطة في مترو القاهرة: الـGPS لقى محطة المعادي على بعد ٦٤٠ متر، حددها بداية أو نهاية أو افتحها في الخرائط"},
      t:{en:"Nearest station, by GPS", ar:"أقرب محطة، بالـGPS"},
      b:{en:"Location does the work: the closest station with its distance, ready to set as start or end — or open in Maps for walking directions.",
         ar:"الموقع بيعمل الشغل: أقرب محطة بمسافتها، جاهزة تتحدد بداية أو نهاية — أو تتفتح في الخرائط لاتجاهات المشي."} }
  ]
},
{
  id:"fitlife", name:"FitLife", color:"#5b9a1e",
  tag:{en:"Fitness & Nutrition App", ar:"تطبيق لياقة وتغذية"},
  desc:{en:"Workouts, calories and nutrition in one daily loop — see today's goal, follow a workout, log your food, and watch the week add up.",
        ar:"تمارين وسعرات وتغذية في روتين يومي واحد — شوف هدف النهاردة، امشِ على تمرين، سجّل أكلك، وشوف الأسبوع بيتراكم."},
  stack:["Flutter","Dart","Workouts","Nutrition tracking","Arabic & English"],
  role:{en:"<strong>My role:</strong> built the full app — workout flows, calorie and nutrition tracking.",
        ar:"<strong>دوري:</strong> بنيت التطبيق كامل — رحلات التمرين، وتتبع السعرات والتغذية."},
  github:"https://github.com/ahmedelngar2005-alt/Fitlife-App",
  steps:[
    { img:"assets/images/fit-1.webp",
      cap:{en:"Screen 1 · Dashboard", ar:"الشاشة ١ · لوحة اليوم"},
      alt:{en:"FitLife dashboard: energy balance ring, macros, water, weight and today's workout at a glance",
           ar:"لوحة FitLife: دايرة توازن الطاقة، والماكروز، والمياه، والوزن، وتمرين النهاردة بنظرة واحدة"},
      t:{en:"Dashboard: today at a glance", ar:"لوحة اليوم: النهاردة بنظرة واحدة"},
      b:{en:"Calories left, macros, water, weight and today's workout — the whole day on the first screen, so progress is never invisible.",
         ar:"السعرات اللي فاضلة، والماكروز، والمياه، والوزن، وتمرين النهاردة — اليوم كله في أول شاشة، فالتقدم عمره ما بيختفي."} },
    { img:"assets/images/fit-2.webp",
      cap:{en:"Screen 2 · Workouts", ar:"الشاشة ٢ · التمارين"},
      alt:{en:"FitLife workout plans: Push Day chest and triceps focus, with every exercise, sets, reps and rest",
           ar:"خطط تمارين FitLife: يوم دفع للصدر والترايسبس، مع كل تمرين والمجموعات والتكرارات والراحة"},
      t:{en:"Workouts: the daily split", ar:"التمارين: تقسيمة اليوم"},
      b:{en:"Each day's split with every exercise, sets, reps and rest laid out — follow it top to bottom, no notebook needed.",
         ar:"تقسيمة كل يوم بكل تمرين والمجموعات والتكرارات والراحة — امشِ عليها من فوق لتحت، من غير ما تحتاج نوتة."} },
    { img:"assets/images/fit-3.webp",
      cap:{en:"Screen 3 · Nutrition", ar:"الشاشة ٣ · التغذية"},
      alt:{en:"FitLife nutrition screen: daily fuel, macros and a food diary by meal",
           ar:"شاشة تغذية FitLife: وقود اليوم، والماكروز، ويوميات أكل بالوجبة"},
      t:{en:"Nutrition: food becomes numbers", ar:"التغذية: الأكل بيتحول لأرقام"},
      b:{en:"Daily fuel against the goal, protein, carbs and fats tracked, and a food diary meal by meal — logging updates the dashboard instantly.",
         ar:"وقود اليوم قصاد الهدف، وبروتين وكارب ودهون متتبعة، ويوميات أكل وجبة بوجبة — والتسجيل بيحدّث اللوحة فورًا."} },
    { img:"assets/images/fit-4.webp",
      cap:{en:"Screen 4 · Progress", ar:"الشاشة ٤ · التقدم"},
      alt:{en:"FitLife progress screen: weight curve, streak and body measurements",
           ar:"شاشة تقدم FitLife: منحنى الوزن، والسلسلة، وقياسات الجسم"},
      t:{en:"Progress: the week adds up", ar:"التقدم: الأسبوع بيتراكم"},
      b:{en:"Weight curve from start to target, the current streak, and body measurements — consistency, the thing that changes bodies, made visible.",
         ar:"منحنى الوزن من البداية للهدف، والسلسلة الحالية، وقياسات الجسم — الاستمرارية، الحاجة اللي بتغيّر الجسم، باينة قدامك."} }
  ]
}
];

/* ================= certificates =================
   No JS data array: certificate cards are markup in index.html
   (#credentials .cert-file; certificate images live in assets/images/).
   The credentials filter + lightbox logic below reads title, issuer,
   date and image straight from that markup. */

/* ================= LOGIC ================= */
/* ---------------- projects: featured + cards + full-screen showcase ---------------- */
var curProj = 0, curStep = 0;
var $ = function(id){ return document.getElementById(id); };

var CARD_META = {
  styliq:  { chips:["Flutter","Dart","BLoC / Cubit"], title:"StyliQ", icon:"hanger",
             short:{en:"Your AI fashion assistant to discover stylish outfits using your own wardrobe.", ar:"مساعدك الذكي لاكتشاف أطقم أنيقة من دولابك انت."} },
  metro:   { chips:["Flutter","Dart"], title:"Cairo Metro", icon:"train",
             short:{en:"Navigate the Cairo Metro with ease — route, fare and trip duration.", ar:"اتنقل في مترو القاهرة بسهولة — الطريق والأجرة ومدة الرحلة."} },
  fitlife: { chips:["Flutter","Dart"], title:"FitLife", icon:"dumbbell",
             short:{en:"Workouts, calories and nutrition in one daily loop.", ar:"تمارين وسعرات وتغذية في روتين يومي واحد."} }
};
var GH_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.7 1.297-.7 1.09 0 1.98.745 1.98.745a1.688 1.688 0 0 0 1.02 1.24c-.096.267-.333.56-.333.56-1.36 2.3.74 2.3.74 2.3 1.44.13 2.24-1.12 2.24-1.12.63-1.6 2.46-1.15 3.06-.87.1.68.37 1.15.67 1.42-2.35.26-4.82 1.17-4.82 5.22 0 1.16.42 2.11 1.1 2.85-.11.27-.48 1.36.1 2.83 0 0 .9.29 2.94-1.1a10.2 10.2 0 0 1 5.34 0c2.04 1.39 2.94 1.1 2.94 1.1.58-1.47.21-2.56.1-2.83.68-.74 1.1-1.69 1.1-2.85 0-4.05-2.47-4.96-4.83-5.22.38-.33.72-.97.72-1.96 0-1.42-.01-2.56-.01-2.91 0-.28.19-.62.7-.51 4.12.45 7.04 3.94 7.04 8.21 0 4.58-3.72 8.3-8.3 8.3"/></svg>';
var HANGER_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 7a2 2 0 1 1 2-2"/><path d="M12 7v2.2L2.6 16.4A1.6 1.6 0 0 0 4 19h16a1.6 1.6 0 0 0 1.4-2.6L12 9.2"/></svg>';
var TRAIN_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="3" width="14" height="13" rx="3"/><path d="M5 10h14"/><circle cx="9" cy="13.5" r=".6" fill="currentColor"/><circle cx="15" cy="13.5" r=".6" fill="currentColor"/><path d="m8 20-2 2M16 20l2 2M9 16l-1.5 4M15 16l1.5 4"/></svg>';
var DUMB_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.5 6.5v11M3.5 9v6M17.5 6.5v11M20.5 9v6M6.5 12h11"/></svg>';
var CARD_ICONS = { hanger:HANGER_SVG, train:TRAIN_SVG, dumbbell:DUMB_SVG };
var moreOpen = false;
var FLUTTER_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#3cc2f4" d="M13.2 2 4 11.2l3.1 3.1L19.4 2z"/><path fill="#5eead4" d="m10.6 13.7-3.5 3.5 3.1 3.1 3.5-3.5z"/><path fill="#0f766e" d="M13.7 13.7 19.4 8l-2.8-2.8-5.7 5.7 2.8 2.8 5.7 5.7h-5.7z" opacity=".85"/></svg>';

function chipRow(chips){
  return '<div class="chip-row">' + chips.map(function(c){ return "<span>"+c+"</span>"; }).join("") + "</div>";
}
function ghCircle(p){
  return '<a class="gh-circle" href="'+p.github+'" target="_blank" rel="noopener" aria-label="GitHub — '+p.name+'">'+GH_SVG+'</a>';
}

var EXT_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><path d="M15 3h6v6"/><path d="M10 14 21 3"/></svg>';

function renderProjects(){
  var html = '<div class="ref-grid" id="projGrid">';
  PROJECTS.forEach(function(p, i){
    var m = CARD_META[p.id];
    html += '<article class="ref-card reveal" data-open="'+i+'" tabindex="0" role="button" aria-label="'+L("Open the ","افتح مشروع ")+m.title+L(" project","")+'">'
      + '<div class="ref-visual rv-'+p.id+'" aria-hidden="true">'
      +   '<span class="card-ext">'+EXT_SVG+'</span><span class="rv-blob"></span>'
      +   '<span class="ref-phone"><img src="'+p.steps[p.id==="styliq"?2:0].img+'" alt="" width="720" height="1280" loading="lazy" decoding="async" /></span>'
      + '</div>'
      + '<div class="ref-body">'
      +   '<div class="ref-title"><span class="ref-icon ri-'+p.id+'">'+CARD_ICONS[m.icon]+'</span><h3>'+m.title+'</h3></div>'
      +   '<p class="ref-desc">'+m.short[lang]+'</p>'
      +   '<div class="ref-tags">'+m.chips.map(function(c){return "<span>"+c+"</span>";}).join("")+'</div>'
      +   '<div class="ref-foot"><button type="button" class="btn-outline-purple" data-open="'+i+'">'+I18N[lang].viewProject+' <span class="ph-arrow" aria-hidden="true">→</span></button>'
      +   '<a class="gh-icon-only" href="'+p.github+'" target="_blank" rel="noopener" aria-label="GitHub — '+m.title+'">'+GH_SVG+'</a></div>'
      + '</div></article>';
  });
  html += "</div>";
  /* revealed by Show More */
  html += '<div class="more-wrap'+(moreOpen?" is-open":"")+'" id="moreWrap"'+(moreOpen?"":" hidden")+'>'
    + '<article class="ref-card more-card"><div class="ref-body">'
    +   '<div class="ref-title"><span class="ref-icon ri-more" aria-hidden="true">🚀</span><h3>'+I18N[lang].moreTitle+'</h3></div>'
    +   '<p class="ref-desc">'+I18N[lang].moreDesc+' '+I18N[lang].moreTag+'</p>'
    +   '<div class="ref-foot"><a class="btn-outline-purple" href="#contact">'+I18N[lang].exploreMore+' <span class="ph-arrow" aria-hidden="true">→</span></a></div>'
    + '</div></article>'
    + '<article class="ref-card more-card"><div class="ref-body">'
    +   '<div class="ref-title"><span class="ref-icon ri-your" aria-hidden="true">✦</span><h3>'+I18N[lang].yourTitle+'</h3></div>'
    +   '<p class="ref-desc">'+I18N[lang].yourDesc+'</p>'
    +   '<div class="ref-foot"><a class="btn-outline-purple" href="#contact">'+I18N[lang].yourCta+' <span class="ph-arrow" aria-hidden="true">→</span></a></div>'
    + '</div></article></div>';
  html += '<div class="show-more-wrap"><button type="button" class="btn-show-more" id="showMoreBtn" aria-expanded="'+String(moreOpen)+'">'
    + '<span>'+(moreOpen?I18N[lang].showLess:I18N[lang].showMore)+'</span><span class="chev" aria-hidden="true">⌄</span></button></div>';
  $("projShowcase").innerHTML = html;
  Array.prototype.forEach.call($("projShowcase").querySelectorAll("[data-open]"), function(el){
    el.addEventListener("click", function(e){
      if (e.target.closest("a")) return;
      e.stopPropagation();
      openShowcase(parseInt(el.getAttribute("data-open"), 10), el);
    });
    if (el.getAttribute("role") === "button"){
      el.addEventListener("keydown", function(e){
        if (e.key === "Enter" || e.key === " "){
          if (e.target.closest("a,button") && e.target !== el) return;
          e.preventDefault();
          openShowcase(parseInt(el.getAttribute("data-open"), 10), el);
        }
      });
    }
  });
  $("showMoreBtn").addEventListener("click", function(){
    moreOpen = !moreOpen;
    var wrap = $("moreWrap"), btn = $("showMoreBtn");
    btn.setAttribute("aria-expanded", String(moreOpen));
    btn.querySelector("span").textContent = moreOpen ? I18N[lang].showLess : I18N[lang].showMore;
    btn.classList.toggle("is-open", moreOpen);
    if (moreOpen){
      wrap.hidden = false;
      requestAnimationFrame(function(){ requestAnimationFrame(function(){ wrap.classList.add("is-open"); }); });
    } else {
      wrap.classList.remove("is-open");
      setTimeout(function(){ if (!moreOpen) wrap.hidden = true; }, 380);
    }
  });
  if (moreOpen) $("showMoreBtn").classList.add("is-open");
  observeReveal();
}

/* scroll-into-view entrance for the projects hero card + cards */
var revealObs = null;
function observeReveal(){
  var els = document.querySelectorAll("#projects .reveal:not(.inview)");
  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches){
    Array.prototype.forEach.call(els, function(el){ el.classList.add("inview"); });
    return;
  }
  if (!revealObs){
    revealObs = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if (en.isIntersecting){ en.target.classList.add("inview"); revealObs.unobserve(en.target); }
      });
    }, { threshold: .12 });
  }
  Array.prototype.forEach.call(els, function(el){ revealObs.observe(el); });
}

/* ----- full-screen showcase ----- */
var showOpen = false, showReturnFocus = null;
function renderShowcase(dir){
  var p = PROJECTS[curProj], step = p.steps[curStep];
  $("showPanel").style.setProperty("--pc", p.color);
  var img = $("showImg");
  if (img.getAttribute("src") !== step.img) img.setAttribute("src", step.img);
  img.alt = step.alt[lang];
  var n = p.steps.length;
  $("trioPrevImg").setAttribute("src", p.steps[(curStep - 1 + n) % n].img);
  $("trioNextImg").setAttribute("src", p.steps[(curStep + 1) % n].img);
  $("trioPrev").setAttribute("aria-label", I18N[lang].showPrev);
  $("trioNext").setAttribute("aria-label", I18N[lang].showNext);
  var phone = $("showPhone");
  phone.classList.remove("slide-next","slide-prev");
  if (dir){ void phone.offsetWidth; phone.classList.add(dir > 0 ? "slide-next" : "slide-prev"); }
  $("showCaption").innerHTML = step.cap[lang]
    + ' &nbsp;<span class="count">' + (curStep+1) + " / " + p.steps.length + "</span>";
  $("showThumbs").innerHTML = p.steps.map(function(st, i){
    return '<button type="button" class="show-thumb" data-step="'+i+'" aria-current="'+(i===curStep)+'" aria-label="'+st.cap[lang]+'">'
      + '<img src="'+st.img+'" alt="" width="720" height="1280" loading="lazy" decoding="async" /></button>';
  }).join("");
  Array.prototype.forEach.call($("showThumbs").children, function(btn){
    btn.addEventListener("click", function(){
      var next = parseInt(btn.getAttribute("data-step"), 10);
      var d = next > curStep ? 1 : -1;
      curStep = next;
      renderShowcase(d);
    });
  });
  $("showTag").textContent = p.tag[lang];
  $("showTitle").textContent = (CARD_META[p.id] && CARD_META[p.id].title) || p.name;
  $("showDesc").textContent = p.desc[lang];
  $("showStack").innerHTML = p.stack.map(function(x){ return "<span>"+x+"</span>"; }).join("");
  $("showRole").innerHTML = p.role[lang];
  $("showStepT").textContent = step.t[lang];
  $("showStepB").textContent = step.b[lang];
  $("showProgress").style.width = ((curStep+1) / p.steps.length * 100) + "%";
  $("showBack").disabled = curStep === 0;
  $("showBack").textContent = I18N[lang].prev;
  $("showNextBtn").textContent = curStep === p.steps.length - 1
    ? L("Next app: ", "التطبيق اللي بعده: ") + PROJECTS[(curProj+1) % PROJECTS.length].name
    : I18N[lang].next;
  $("showGithub").href = p.github;
  $("showClose").setAttribute("aria-label", I18N[lang].showClose);
  $("showPrev").setAttribute("aria-label", I18N[lang].showPrev);
  $("showNext").setAttribute("aria-label", I18N[lang].showNext);
}
function stepShowcase(delta){
  var p = PROJECTS[curProj];
  curStep = (curStep + delta + p.steps.length) % p.steps.length;
  renderShowcase(delta);
}
function openShowcase(index, trigger){
  curProj = index;
  curStep = 0;
  showReturnFocus = trigger || null;
  renderShowcase(1);
  $("projOverlay").hidden = false;
  showOpen = true;
  document.body.classList.add("show-lock");
  $("showPanel").scrollTop = 0;
  $("showClose").focus({preventScroll:true});
}
function closeShowcase(){
  if (!showOpen) return;
  $("projOverlay").hidden = true;
  showOpen = false;
  document.body.classList.remove("show-lock");
  if (showReturnFocus) showReturnFocus.focus({preventScroll:true});
}
$("showClose").addEventListener("click", closeShowcase);
$("projOverlay").querySelector("[data-show-close]").addEventListener("click", closeShowcase);
$("showPrev").addEventListener("click", function(){ stepShowcase(-1); });
$("trioPrev").addEventListener("click", function(){ stepShowcase(-1); });
$("trioNext").addEventListener("click", function(){ stepShowcase(1); });
$("showNext").addEventListener("click", function(){ stepShowcase(1); });
$("showBack").addEventListener("click", function(){ if (curStep > 0){ curStep--; renderShowcase(-1); } });
$("showNextBtn").addEventListener("click", function(){
  var p = PROJECTS[curProj];
  if (curStep < p.steps.length - 1){ curStep++; renderShowcase(1); }
  else { curProj = (curProj + 1) % PROJECTS.length; curStep = 0; renderShowcase(1); $("showPanel").scrollTop = 0; }
});
document.addEventListener("keydown", function(e){
  if (!showOpen) return;
  var rtl = document.documentElement.dir === "rtl";
  if (e.key === "Escape"){ e.preventDefault(); e.stopPropagation(); closeShowcase(); }
  else if (e.key === "ArrowRight"){ e.preventDefault(); e.stopPropagation(); stepShowcase(rtl ? -1 : 1); }
  else if (e.key === "ArrowLeft"){ e.preventDefault(); e.stopPropagation(); stepShowcase(rtl ? 1 : -1); }
  else if (e.key === "Tab"){
    var focusables = Array.prototype.slice.call(
      $("showPanel").querySelectorAll("button:not(:disabled), a[href]"));
    if (!focusables.length) return;
    var i = focusables.indexOf(document.activeElement);
    e.preventDefault(); e.stopPropagation();
    if (e.shiftKey) focusables[(i <= 0 ? focusables.length : i) - 1].focus({preventScroll:true});
    else focusables[(i + 1) % focusables.length].focus({preventScroll:true});
  }
}, true);
var showTouchX = null;
$("showStage").addEventListener("touchstart", function(e){ showTouchX = e.changedTouches[0].clientX; }, {passive:true});
$("showStage").addEventListener("touchend", function(e){
  if (showTouchX === null) return;
  var dx = e.changedTouches[0].clientX - showTouchX;
  showTouchX = null;
  if (Math.abs(dx) < 48) return;
  var rtl = document.documentElement.dir === "rtl";
  stepShowcase((dx < 0) !== rtl ? 1 : -1);
}, {passive:true});

/* ---------------- language ---------------- */
function applyLang(){
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.title = lang === "ar"
    ? "أحمد النجار — مطوّر Flutter"
    : "Ahmed M Elngar — Junior Flutter Developer";
  Array.prototype.forEach.call(document.querySelectorAll(".lang-opt"), function(btn){
    var on = btn.getAttribute("data-lang") === lang;
    btn.classList.toggle("is-active", on);
    btn.setAttribute("aria-pressed", on ? "true" : "false");
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-i18n]"), function(el){
    var v = I18N[lang][el.getAttribute("data-i18n")];
    if (v) el.textContent = v;
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-i18n-html]"), function(el){
    var v = I18N[lang][el.getAttribute("data-i18n-html")];
    if (v) el.innerHTML = v;
  });
  renderProjects();
  if (showOpen) renderShowcase(0);
  if (typeof refreshCertLightbox === "function") refreshCertLightbox();
}
Array.prototype.forEach.call(document.querySelectorAll(".lang-opt"), function(btn){
  btn.addEventListener("click", function(){
    var next = btn.getAttribute("data-lang");
    if (next === lang) return;
    lang = next;
    applyLang();
  });
});

/* ---------------- theme (Dark Mode / Light Mode) ---------------- */
function applyTheme(theme, save){
  document.documentElement.setAttribute("data-theme", theme);
  var btn = $("themeBtn");
  var dark = theme === "dark";
  btn.setAttribute("aria-pressed", dark ? "true" : "false");
  btn.setAttribute("aria-label", dark ? "Switch to Light Mode" : "Switch to Dark Mode");
  btn.setAttribute("title", dark ? "Light Mode" : "Dark Mode");
  if (save){ try{ localStorage.setItem("ae-theme", theme); }catch(e){} }
}
applyTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light", false);
$("themeBtn").addEventListener("click", function(){
  applyTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark", true);
});

/* ---------------- credentials filter ---------------- */
Array.prototype.forEach.call(document.querySelectorAll(".cred-filter"), function(btn){
  btn.addEventListener("click", function(){
    var f = btn.getAttribute("data-filter");
    Array.prototype.forEach.call(document.querySelectorAll(".cred-filter"), function(b){
      var on = b === btn;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
    Array.prototype.forEach.call(document.querySelectorAll(".cert-file"), function(card){
      var show = (f === "all" || card.getAttribute("data-cat") === f);
      card.hidden = !show;
      if (show){
        card.classList.remove("cert-in");
        void card.offsetWidth;
        card.classList.add("cert-in");
      }
    });
  });
});

/* ---------------- certificate lightbox: full-screen-width view ---------------- */
var certFiles = Array.prototype.slice.call(document.querySelectorAll(".cert-file"));
var certLb = $("certLightbox"), certLbPanel = $("certLbPanel");
var certLbIndex = 0, certLbOpen = false, certLbReturnFocus = null;
function certText(file, selector){
  var el = file.querySelector(selector);
  return el ? el.textContent.replace(/\s+/g, " ").trim() : "";
}
function renderCertLightbox(){
  var file = certFiles[certLbIndex];
  if (!file) return;
  var img = file.querySelector(".cert-img img");
  var title = certText(file, ".cert-title");
  certLbPanel.style.setProperty("--pc", file.style.getPropertyValue("--pc") || "#056b9a");
  $("certLbImg").src = img ? img.src : "";
  $("certLbImg").alt = title;
  $("certLbFile").textContent = file.getAttribute("data-file") || "";
  $("certLbCount").textContent = (certLbIndex + 1) + " / " + certFiles.length;
  $("certLbTitle").textContent = title;
  $("certLbIssuer").textContent = certText(file, ".cert-issuer");
  $("certLbDetail").textContent = certText(file, ".cert-detail");
  $("certLbDate").textContent = certText(file, ".cred-date");
  $("certLbChip").textContent = certText(file, ".cert-chip");
  $("certLbClose").setAttribute("aria-label", I18N[lang].certClose);
  $("certLbPrev").setAttribute("aria-label", I18N[lang].certPrev);
  $("certLbNext").setAttribute("aria-label", I18N[lang].certNext);
}
function refreshCertLightbox(){ if (certLbOpen) renderCertLightbox(); }
function stepCertLightbox(delta){
  certLbIndex = (certLbIndex + delta + certFiles.length) % certFiles.length;
  renderCertLightbox();
}
function openCertLightbox(index, trigger){
  certLbIndex = index;
  certLbReturnFocus = trigger || certFiles[index];
  renderCertLightbox();
  certLb.hidden = false;
  certLbOpen = true;
  document.body.classList.add("cert-lb-lock");
  $("certLbClose").focus({preventScroll:true});
}
function closeCertLightbox(){
  if (!certLbOpen) return;
  certLb.hidden = true;
  certLbOpen = false;
  document.body.classList.remove("cert-lb-lock");
  var back = certFiles[certLbIndex] || certLbReturnFocus;
  if (back) back.focus({preventScroll:true});
}
certFiles.forEach(function(file, index){
  file.addEventListener("click", function(){ openCertLightbox(index, file); });
});
$("certLbClose").addEventListener("click", closeCertLightbox);
$("certLbPrev").addEventListener("click", function(){ stepCertLightbox(-1); });
$("certLbNext").addEventListener("click", function(){ stepCertLightbox(1); });
certLb.querySelector("[data-cert-close]").addEventListener("click", closeCertLightbox);
document.addEventListener("keydown", function(e){
  if (!certLbOpen) return;
  var rtl = document.documentElement.dir === "rtl";
  if (e.key === "Escape"){ e.preventDefault(); e.stopPropagation(); closeCertLightbox(); }
  else if (e.key === "ArrowRight"){ e.preventDefault(); e.stopPropagation(); stepCertLightbox(rtl ? -1 : 1); }
  else if (e.key === "ArrowLeft"){ e.preventDefault(); e.stopPropagation(); stepCertLightbox(rtl ? 1 : -1); }
  else if (e.key === "Tab"){
    var btns = [$("certLbClose"), $("certLbPrev"), $("certLbNext")];
    var i = btns.indexOf(document.activeElement);
    e.preventDefault(); e.stopPropagation();
    if (e.shiftKey) btns[(i <= 0 ? btns.length : i) - 1].focus({preventScroll:true});
    else btns[(i + 1) % btns.length].focus({preventScroll:true});
  }
}, true);
var certTouchX = null;
certLbPanel.addEventListener("touchstart", function(e){ certTouchX = e.changedTouches[0].clientX; }, {passive:true});
certLbPanel.addEventListener("touchend", function(e){
  if (certTouchX === null) return;
  var dx = e.changedTouches[0].clientX - certTouchX;
  certTouchX = null;
  if (Math.abs(dx) < 56) return;
  var rtl = document.documentElement.dir === "rtl";
  stepCertLightbox((dx < 0) !== rtl ? 1 : -1);
}, {passive:true});

/* ---------------- intro (initial load only) ----------------
   iPhone 18 Pro style phone; runs once on load, never replays on
   language/theme toggle (the overlay is removed when it finishes). */
(function(){
  var intro = $("intro");
  if (!intro) return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches){
    intro.remove();
    document.body.classList.add("intro-done");
    return;
  }
  /* name letter reveal (short name only; Arabic reveals word by word
     so the letters stay connected) */
  var nameEl = $("introName");
  if (nameEl){
    var brand = I18N[lang].brandName;
    nameEl.setAttribute("aria-label", brand);
    nameEl.innerHTML = "";
    var delay = 1.45;
    function addSpan(text, grad, step){
      var sp = document.createElement("span");
      sp.textContent = text;
      if (grad) sp.className = "intro-grad";
      sp.style.animationDelay = delay + "s";
      delay += step;
      nameEl.appendChild(sp);
    }
    if (lang === "ar"){
      var words = brand.split(" ");
      words.forEach(function(w, i){
        if (i) nameEl.appendChild(document.createTextNode("\u00A0"));
        addSpan(w, i === words.length - 1, .18);
      });
    } else {
      var cut = brand.lastIndexOf(" ");
      var prefix = cut > 0 ? brand.slice(0, cut + 1) : "";
      var last = cut > 0 ? brand.slice(cut + 1) : brand;
      prefix.split("").forEach(function(ch){ addSpan(ch === " " ? "\u00A0" : ch, false, .045); });
      last.split("").forEach(function(ch){ addSpan(ch, true, .045); });
    }
  }
  /* rising particles inside the stage — skipped on phones / coarse
     pointers / data-saver so the intro never janks on mobile */
  var stage = intro.querySelector(".intro-stage");
  var smallScreen = window.matchMedia && window.matchMedia("(max-width: 820px), (pointer: coarse)").matches;
  var saveData = !!(navigator.connection && navigator.connection.saveData);
  if (stage && stage.animate && !smallScreen && !saveData){
    for (var i = 0; i < 22; i++){
      var pt = document.createElement("i");
      pt.className = "intro-particle";
      var size = 2 + Math.random() * 3.5;
      pt.style.width = pt.style.height = size + "px";
      pt.style.left = (15 + Math.random() * 70) + "%";
      pt.style.top = (55 + Math.random() * 40) + "%";
      stage.appendChild(pt);
      pt.animate([
        {opacity:0, transform:"translateY(0)"},
        {opacity:.95, offset:.25},
        {opacity:0, transform:"translateY(-" + (120 + Math.random() * 140) + "px) translateX(" + ((Math.random() - .5) * 60) + "px)"}
      ], {duration:1800 + Math.random() * 1200, delay:700 + Math.random() * 900, easing:"ease-out", fill:"forwards"});
    }
  }
  document.body.classList.add("intro-lock");
  var done = false;
  var timer = setTimeout(finish, 3150);
  function finish(){
    if (done) return;
    done = true;
    clearTimeout(timer);
    document.removeEventListener("keydown", onKey, true);
    intro.classList.add("intro-leaving");
    document.body.classList.remove("intro-lock");
    document.body.classList.add("intro-done");
    setTimeout(function(){ intro.remove(); }, 650);
  }
  function onKey(e){
    e.stopPropagation();
    finish();
  }
  intro.addEventListener("pointerdown", finish);
  document.addEventListener("keydown", onKey, true);
})();


/* ---------------- scroll progress bar + nav scrollspy ---------------- */
(function(){
  var bar = $("scrollProgress");
  var ticking = false;
  function updateProgress(){
    ticking = false;
    if (!bar) return;
    var doc = document.documentElement;
    var max = doc.scrollHeight - window.innerHeight;
    var p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    bar.style.transform = "scaleX(" + p + ")";
  }
  function requestProgress(){
    if (!ticking){ ticking = true; window.requestAnimationFrame(updateProgress); }
  }
  window.addEventListener("scroll", requestProgress, {passive:true});
  window.addEventListener("resize", requestProgress, {passive:true});
  updateProgress();

  var links = Array.prototype.slice.call(document.querySelectorAll(".nav-links a[href^='#']"));
  var linkById = {};
  links.forEach(function(a){ linkById[a.getAttribute("href").slice(1)] = a; });
  function setActive(id){
    var target = linkById[id];
    if (!target || target.classList.contains("is-active")) return;
    links.forEach(function(a){
      a.classList.toggle("is-active", a === target);
      if (a === target) a.setAttribute("aria-current", "location");
      else a.removeAttribute("aria-current");
    });
    /* Keep the active pill visible in the scrollable mobile row by
       scrolling ONLY that row horizontally. Never scrollIntoView here:
       the nav is sticky, so the browser also scrolls the PAGE
       vertically to "reveal" the link — yanking the user back up on
       every section change while they scroll. */
    var row = target.parentElement;
    if (row && row.scrollWidth > row.clientWidth + 4){
      var rowRect = row.getBoundingClientRect();
      var tRect = target.getBoundingClientRect();
      if (tRect.left < rowRect.left + 8 || tRect.right > rowRect.right - 8){
        var delta = (tRect.left - rowRect.left) - (row.clientWidth - tRect.width) / 2;
        row.scrollBy({left: delta, behavior: "smooth"});
      }
    }
  }
  links.forEach(function(a){
    a.addEventListener("click", function(){ setActive(a.getAttribute("href").slice(1)); });
  });
  /* process has no nav item: keep the nearest nav section lit */
  var spyMap = {top:"top", education:"education", credentials:"credentials",
                projects:"projects", process:"projects", skills:"skills",
                experience:"experience", contact:"contact"};
  if ("IntersectionObserver" in window){
    var spy = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if (en.isIntersecting) setActive(spyMap[en.target.getAttribute("data-spy")] || "top");
      });
    }, {rootMargin:"-38% 0px -55% 0px", threshold:0});
    Object.keys(spyMap).forEach(function(id){
      var el = id === "top" ? document.querySelector(".hero") : $(id);
      if (el){ el.setAttribute("data-spy", id); spy.observe(el); }
    });
  }
})();

/* pause decorative infinite animations while their section is offscreen */
(function(){
  if (!("IntersectionObserver" in window)) return;
  var targets = [document.querySelector(".hero"), $("projects")].filter(Boolean);
  if (!targets.length) return;
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      en.target.classList.toggle("anim-offscreen", !en.isIntersecting);
    });
  }, {rootMargin:"120px 0px"});
  targets.forEach(function(el){ io.observe(el); });
})();

applyLang();
})();
