/* ==========================================================================
   #المشروع : موقع ريال جروب — أسمدة Bio-Si الحيوية
   #الملف   : script.js — البيانات + كل التفاعلات
   #النسخة  : 3
   #المبدأ  : كل المحتوى مخزّن هنا بلغتين. تبديل اللغة يُعيد الرسم من نفس
              المصدر، فلا يوجد نص مكرّر داخل HTML.

   #فهرس_الملف  (ابحث عن الوسم للانتقال السريع)
   ----------------------------------------------------------------
   #01_المنتجات      بيانات المنتجات الـ12
   #02_النتائج       نسب زيادة الإنتاج
   #03_دليل_التسميد   برامج التغذية حسب المحصول
   #04_المعرض        الصور + #الهاشتاقات
   #05_الفيديوهات    قسم الفيديو
   #06_الحالة        متغيّرات التشغيل
   #07_اللغة         الترجمة وتبديل العلمين
   #08_الرسم         دوال بناء الأقسام
   #09_الهاشتاقات    فلترة المعرض
   #10_الوسائط       التبويبات + مشغّل الفيديو
   #11_النوافذ       Modal + Lightbox
   #12_نموذج_التواصل  الدول + الهاتف + عدّاد الأحرف
   #13_المساعدات     Reveal / Toast / التمرير
   #14_التشغيل       نقطة البداية
   ========================================================================== */


/* ==========================================================================
   #01_المنتجات
   #البنية : صورة + نسخة عربية + نسخة إنجليزية
   #لإضافة_منتج : انسخ أي كائن أدناه وعدّل حقوله.
   ========================================================================== */
const PRODUCTS = [
  /* ملاحظة: صور المنتجات في مجلد assets/photo-product/ بأسماء 1..9
     (بامتدادات مختلطة jpg/jpeg حسب ملفاتك). لتبديل صورة: استبدل الملف
     بنفس الاسم، أو غيّر مسار img أدناه. */

  /* ===== 1 · ريال بيوسي (يبقى كما هو) ===== */
  {
    img:"assets/photo-product/1.jpg",
    ar:{ name:"ريال بيوسي", tagline:"سيليكون نشط بيولوجيًا حر 100٪",
      desc:"السماد العضوي الوحيد عالميًا القائم على سيليكون نشط بيولوجيًا في صورته الحرة النقية، بلا روابط كيميائية أو مركبات اصطناعية.",
      tags:["Si حر 100٪","عضوي بالكامل","خالٍ من الكيماويات"],
      full:[
        "المادة الفعالة: سيليكون نشط بيولوجيًا بنسبة نقاء عالية في صورة حرة (Si)، ضمن وسط ناقل عضوي طبيعي آمن.",
        "يحسّن بنية التربة واحتفاظها بالماء، وينشّط الكائنات الدقيقة النافعة ومثبّتات النيتروجين.",
        "يقضي شبه كليًا على النيماتودا في التربة، ويعيد تأهيل الأراضي الموبوءة للزراعة مجددًا.",
        "يعزز مقاومة النبات للجفاف والملوحة وتقلبات الحرارة، ويقوّي المناعة ضد الأمراض الفطرية والبكتيرية.",
        "يسرّع نمو الجذور وتكوين الأزهار وعقد الثمار، ويحسّن الطعم والقيمة الغذائية.",
        "زيادة موثقة في الإنتاجية من 35٪ إلى 40٪، مع إطالة فترة التخزين وتقليل التعفن.",
        "يُستخدم بثلاث طرق: معالجة البذور قبل الزراعة، الرش الورقي، أو الري الأرضي."
      ]},
    en:{ name:"Real BioSi", tagline:"100% free-form bio-active silicon",
      desc:"The world's only organic fertilizer built on bio-active silicon in its pure free form — no chemical bonds, no synthetic additives.",
      tags:["100% free Si","Fully organic","Chemical-free"],
      full:[
        "Active ingredient: high-purity, bio-active free silicon (Si) in a safe natural organic carrier.",
        "Improves soil structure and water retention; activates beneficial microbes and nitrogen-fixing bacteria.",
        "Suppresses soil nematodes almost completely, reclaiming infested land for farming again.",
        "Builds resistance to drought, salinity and temperature swings; strengthens immunity to fungal and bacterial disease.",
        "Speeds root development, flowering and fruit set; improves taste and nutritional quality.",
        "Documented yield increase of 35–40%, with longer storage life and less spoilage.",
        "Applied three ways: pre-sowing seed treatment, foliar spray, or soil irrigation."
      ]}
  },

  /* ===== 2 · كورا N (سلسلة كورا — عناصر كبرى) ===== */
  {
    img:"assets/photo-product/2.jpeg",
    ar:{ name:"كورا N", tagline:"نيتروجين بوليمري مركّز · بديل اليوريا الورقية",
      desc:"تركيز عالٍ جدًا من النيتروجين (180 غم/لتر) في مصفوفة بوليمرية، بديل تقني واقتصادي فائق الكفاءة لليوريا الورقية.",
      tags:["N 180غم/ل","سلسلة كورا","مضاد إجهاد"],
      full:[
        "التركيب: نيتروجين 180 غم/لتر في مصفوفة بوليمرية تحمي العنصر وتطلقه تدريجيًا.",
        "يحفّز النمو الخضري ويرفع نسبة البروتين في الحبوب بشكل ملحوظ.",
        "في التسميد الورقي يكون النيتروجين في المصفوفة البوليمرية أكثر فعالية من النيتروجين التقليدي بـ12–20 مرة.",
        "معالجة ورقية للقمح بجرعة 2.0 لتر/هكتار تعادل 10–15 كغم/هكتار من اليوريا.",
        "مضاد إجهاد فعّال بعد الإفراط في المبيدات وأثناء الجفاف (استهلاك ماء لا يقل عن 100–150 لتر/هكتار).",
        "وقت الاستخدام: مرحلة النمو المكثف، والمراحل المتأخرة لمحاصيل الحبوب لتحسين جودة الحبة."
      ]},
    en:{ name:"Kora N", tagline:"Concentrated polymer nitrogen · foliar urea alternative",
      desc:"A very high nitrogen concentration (180 g/L) in a polymer matrix — a highly efficient technical and economic alternative to foliar urea.",
      tags:["N 180g/L","Kora series","Anti-stress"],
      full:[
        "Composition: 180 g/L nitrogen in a polymer matrix that protects the element and releases it gradually.",
        "Drives vegetative growth and markedly raises grain protein content.",
        "In foliar feeding, nitrogen in the polymer matrix is 12–20× more effective than conventional nitrogen.",
        "A foliar wheat treatment at 2.0 L/ha equals 10–15 kg/ha of urea.",
        "Effective anti-stress agent after pesticide overuse and during drought (water use ≥ 100–150 L/ha).",
        "Timing: intensive growth stage, and late stages of cereal crops to improve grain quality."
      ]}
  },

  /* ===== 3 · كورا PK (سلسلة كورا) ===== */
  {
    img:"assets/photo-product/3.jpeg",
    ar:{ name:"كورا PK", tagline:"فوسفور وبوتاسيوم مركّز · للإزهار والعقد",
      desc:"تركيبة قوية (فوسفور 200 غم/لتر، بوتاسيوم 220 غم/لتر) لمراحل الإزهار والعقد، تعزز تكوين الثمار ومقاومة الإجهاد البيئي.",
      tags:["P 200غم/ل","K 220غم/ل","سلسلة كورا"],
      full:[
        "التركيب: فوسفور 200 غم/لتر، بوتاسيوم 220 غم/لتر.",
        "أعلى منتجات سلسلة كورا تركيزًا للمواد الفعالة، بمعدل استهلاك منخفض، ما يجعله خيارًا اقتصاديًا فعّالًا.",
        "ملاءمة عالية للاستخدام المشترك مع مبيدات الآفات بفضل القاعدة البوليمرية المرتفعة.",
        "يُستخدم خلال النمو النشط، ولمحاصيل الحبوب الشتوية واللفت بعد الإنبات (خريفًا لتحمل الشتاء، وربيعًا لتكوين المحصول).",
        "يزيد بروتين القمح بنسبة 1.4٪ ويرفع السكريات عمومًا، وأثبتت التجارب تحسّن مقاومة النبات للشتاء."
      ]},
    en:{ name:"Kora PK", tagline:"Concentrated phosphorus & potassium · flowering and set",
      desc:"A strong formula (P 200 g/L, K 220 g/L) for flowering and fruit set, boosting fruit formation and environmental-stress resistance.",
      tags:["P 200g/L","K 220g/L","Kora series"],
      full:[
        "Composition: Phosphorus 200 g/L, Potassium 220 g/L.",
        "The most concentrated product in the Kora series, with a low application rate — an economical, effective choice.",
        "Highly compatible with tank-mixing pesticides thanks to its high polymer base.",
        "Used during active growth, and on winter cereals and rapeseed after emergence (autumn for winter hardiness, spring for yield formation).",
        "Raises wheat protein by 1.4% and sugars generally; trials confirm improved winter resistance."
      ]}
  },

  /* ===== 4 · كورا NPK-2 (سلسلة كورا — غني بالبوتاسيوم) ===== */
  {
    img:"assets/photo-product/4.jpg",
    ar:{ name:"كورا NPK-2", tagline:"غني بالبوتاسيوم · لتضخيم الثمار والتخزين",
      desc:"بوتاسيوم عالٍ (150 غم/لتر) مع نيتروجين وفوسفور، لمراحل تضخم الثمار: يزيد الحجم ونسبة السكر ويحسّن جودة التخزين.",
      tags:["K 150غم/ل","N 75غم/ل","P 35غم/ل"],
      full:[
        "التركيب: نيتروجين 75 غم/لتر، فوسفور 35 غم/لتر، بوتاسيوم 150 غم/لتر.",
        "يُطبّق في مراحل نمو وتضخم الثمار لزيادة حجم المحصول ورفع نسبة السكر في الفاكهة والبنجر.",
        "يحسّن جودة التخزين في البطاطس، ويُستخدم على الخضروات والفواكه والتوت في الحقل والبيوت المحمية.",
        "وقت الاستخدام: قبل الحصاد بفترة قصيرة.",
        "مضاد إجهاد فعّال، خاصة بعد الإفراط في المبيدات أو في ظروف الجفاف الحراري."
      ]},
    en:{ name:"Kora NPK-2", tagline:"Potassium-rich · fruit bulking and storage",
      desc:"High potassium (150 g/L) with nitrogen and phosphorus for fruit-bulking stages: increases size, raises sugar, and improves storage quality.",
      tags:["K 150g/L","N 75g/L","P 35g/L"],
      full:[
        "Composition: Nitrogen 75 g/L, Phosphorus 35 g/L, Potassium 150 g/L.",
        "Applied during fruit growth and bulking to increase crop size and raise sugar content in fruit and beet.",
        "Improves storage quality in potato; used on vegetables, fruit and berries in open field and greenhouses.",
        "Timing: shortly before harvest.",
        "An effective anti-stress agent, especially after pesticide overuse or under heat-drought conditions."
      ]}
  },

  /* ===== 5 · أكوادون مايكرو توربو (سلسلة أكوادون-مايكرو) ===== */
  {
    img:"assets/photo-product/5.jpeg",
    ar:{ name:"أكوادون مايكرو توربو", tagline:"عناصر دقيقة عالية الكفاءة · الأكثر شعبية",
      desc:"مجموعة متطورة من المغذيات الدقيقة (بورون، موليبدنوم، زنك، حديد، منغنيز، كوبالت) بتركيزات متوازنة، للتغذية الورقية عالية الكفاءة.",
      tags:["B · Mo · Zn","Fe · Mn · Co","سلسلة مايكرو"],
      full:[
        "مركّبات متخصصة من العناصر الدقيقة مع البورون والموليبدنوم، والزنك والحديد والمنغنيز والكوبالت بتركيزات عالية ومعيارية.",
        "العلامة الأكثر شعبية في سلسلة أكوادون-مايكرو، تُستخدم لمختلف المحاصيل ضمن برامج التغذية.",
        "الكوبالت يلعب دورًا حاسمًا في التثبيت الحيوي للنيتروجين في البقوليات والأرز.",
        "صيغ متخصصة لبنجر السكر (1.0–2.5 ل/هـ)، البقوليات (1.0–2.0 ل/طن)، والأعشاب المعمرة (1.0–2.5 ل/هـ).",
        "تُطبّق ورقيًا: التغذية الأولى في طور 4–6 أوراق، والثانية بعد 10–14 يومًا."
      ]},
    en:{ name:"Aquadon Micro Turbo", tagline:"High-efficiency micronutrients · the most popular",
      desc:"An advanced micronutrient blend (boron, molybdenum, zinc, iron, manganese, cobalt) at balanced concentrations for high-efficiency foliar feeding.",
      tags:["B · Mo · Zn","Fe · Mn · Co","Micro series"],
      full:[
        "Specialized micronutrient compounds with boron and molybdenum, plus zinc, iron, manganese and cobalt at high, standardized concentrations.",
        "The most popular mark in the Aquadon-Micro series, used across crops within feeding programs.",
        "Cobalt plays a decisive role in biological nitrogen fixation in legumes and rice.",
        "Specialized formulas for sugar beet (1.0–2.5 L/ha), legumes (1.0–2.0 L/t), and perennial grasses (1.0–2.5 L/ha).",
        "Applied foliar: first feed at the 4–6 true-leaf stage, the second 10–14 days later."
      ]}
  },

  /* ===== 6 · أكوادون للخضروات (سلسلة أكوادون-مايكرو) ===== */
  {
    img:"assets/photo-product/6.jpeg",
    ar:{ name:"أكوادون للخضروات", tagline:"كبريت ومغنيسيوم عاليان · للخضروات والبطاطس",
      desc:"سماد بتركيز عالٍ من الكبريت والمغنيسيوم مع الحديد والمنغنيز وبورون أعلى، مصمّم لدعم الخضروات والبطاطس ورفع الإنتاجية.",
      tags:["SO₄ 60غ/ل","Mg 23غ/ل","B 1.4غ/ل"],
      full:[
        "يتميّز بارتفاع محتوى الكبريت (SO₄ حتى 60,000 ملغ/لتر) والمغنيسيوم (23,000 ملغ/لتر).",
        "صيغة «للمحاصيل الخضرية» تحوي جرعة بورون أكبر (1400 ملغ/لتر) مع جرعات كبيرة من الحديد والمنغنيز.",
        "«يونيفرسال» مصدر شامل للكبريت والمغنيسيوم والعناصر الدقيقة لأي محصول.",
        "يُطبّق ورقيًا وجذريًا، ولمعالجة درنات البطاطس قبل الزراعة (1.0–2.0 ل/طن).",
        "نتائج ممتازة على القمح الربيعي والخضروات ومحاصيل الفاكهة والتوت وفول الصويا، 1–3 مرات بفاصل 10–15 يومًا."
      ]},
    en:{ name:"Aquadon for Vegetables", tagline:"High sulfur & magnesium · for vegetables and potato",
      desc:"A fertilizer high in sulfur and magnesium with iron, manganese and elevated boron, designed to support vegetables and potato and raise yield.",
      tags:["SO₄ 60g/L","Mg 23g/L","B 1.4g/L"],
      full:[
        "Distinguished by high sulfur (SO₄ up to 60,000 mg/L) and magnesium (23,000 mg/L) content.",
        "The 'vegetable crops' formula carries a larger boron dose (1400 mg/L) with substantial iron and manganese.",
        "'Universal' is a complete source of sulfur, magnesium and micronutrients for any crop.",
        "Applied foliar and to roots, and for pre-planting potato-tuber treatment (1.0–2.0 L/t).",
        "Excellent results on spring wheat, vegetables, fruit and berry crops and soybean, 1–3 times at 10–15 day intervals."
      ]}
  },

  /* ===== 7 · أكواليت زنك (سلسلة أكواليت — مصححات نقص) ===== */
  {
    img:"assets/photo-product/7.jpeg",
    ar:{ name:"أكواليت زنك", tagline:"مصحّح نقص الزنك · جرعات صغيرة فائقة التركيز",
      desc:"سماد سائل عالي الفعالية يحتوي الزنك مدعّمًا بالنيتروجين والبورون والكبريت، لمعالجة البذور والتسميد الورقي.",
      tags:["Zn 28غ/ل","N 20غ/ل","B · S"],
      full:[
        "التركيب: زنك 28 غم/لتر، نيتروجين 20 غم/لتر، بورون 1 غم/لتر، كبريت 4 غم/لتر.",
        "يُستخدم في المعالجة المسبقة للبذور والرش الورقي للذرة والحبوب وبنجر السكر والعنب والفاكهة والتوت والبرسيم والخيار والطماطم.",
        "ينظّم الزنك التثبيت الحيوي للنيتروجين في البقوليات، ما يبرّر استخدامه على فول الصويا والبازلاء.",
        "يزيد مقاومة المحاصيل للصقيع والجفاف، ويحسّن احتفاظ النبات بالرطوبة.",
        "يرفع المناعة: مقاومة الطماطم للبقع البنية، والحبوب لأعفان الجذور، والبطاطس للفحة المتأخرة."
      ]},
    en:{ name:"Aqualit Zinc", tagline:"Zinc deficiency corrector · small, ultra-concentrated doses",
      desc:"A highly effective liquid fertilizer with zinc reinforced by nitrogen, boron and sulfur, for seed treatment and foliar feeding.",
      tags:["Zn 28g/L","N 20g/L","B · S"],
      full:[
        "Composition: Zinc 28 g/L, Nitrogen 20 g/L, Boron 1 g/L, Sulfur 4 g/L.",
        "Used for pre-treating seed and foliar feeding of corn, cereals, sugar beet, grapes, fruit and berries, alfalfa, cucumber and tomato.",
        "Zinc regulates biological nitrogen fixation in legumes, justifying its use on soybean and peas.",
        "Increases crop resistance to frost and drought, and improves the plant's moisture retention.",
        "Raises immunity: tomato resistance to brown spot, cereals to root rots, and potato to late blight."
      ]}
  },

  /* ===== 8 · أكواليت بور (سلسلة أكواليت) ===== */
  {
    img:"assets/photo-product/8.jpeg",
    ar:{ name:"أكواليت بور", tagline:"مصحّح نقص البورون · للتزهير وعقد البذور",
      desc:"سماد سائل بالبورون والنيتروجين والكبريت، يدعم التزهير وعقد البذور ورفع الجودة، ويرفع مقاومة الجفاف والصقيع والملوحة.",
      tags:["B 95غ/ل","N 50غ/ل","S 3غ/ل"],
      full:[
        "التركيب: بورون 95 غم/لتر، نيتروجين 50 غم/لتر، كبريت 3 غم/لتر.",
        "أعلى فعالية على دوار الشمس وبنجر السكر والكولزا والكرنب والحنطة السوداء والبقوليات.",
        "مرحلة النمو الخضري: يحفّز التطور وسطح الأوراق وتكوين المحصول.",
        "مرحلة التبرعم (الفترة الحرجة للبورون): الرش الرئيسي لزيادة عقد البذور.",
        "مرحلة تكوين المحصول: يرفع سكريات الجذور وبروتين فول الصويا وزيتية الكولزا، ويحسّن التخزين ومقاومة الملوحة."
      ]},
    en:{ name:"Aqualit Boron", tagline:"Boron deficiency corrector · flowering and seed set",
      desc:"A liquid fertilizer with boron, nitrogen and sulfur that supports flowering, seed set and quality, and raises resistance to drought, frost and salinity.",
      tags:["B 95g/L","N 50g/L","S 3g/L"],
      full:[
        "Composition: Boron 95 g/L, Nitrogen 50 g/L, Sulfur 3 g/L.",
        "Highest efficacy on sunflower, sugar beet, rapeseed, cabbage, buckwheat and legumes.",
        "Vegetative stage: stimulates development, leaf surface and crop formation.",
        "Budding stage (the critical boron window): the main spray to increase seed set.",
        "Yield-formation stage: raises root sugars, soybean protein and rapeseed oil content, and improves storage and salinity resistance."
      ]}
  },

  /* ===== 9 · أكواليت بور-موليبدنوم (سلسلة أكواليت) ===== */
  {
    img:"assets/photo-product/9.jpg",
    ar:{ name:"أكواليت بور-موليبدنوم", tagline:"بورون وموليبدنوم · لتثبيت النيتروجين",
      desc:"سماد بالبورون والموليبدنوم والنيتروجين، يعزّز تثبيت وامتصاص النيتروجين ويحسّن الجودة ومقاومة الإجهاد، خاصة للبقوليات.",
      tags:["B 30غ/ل","Mo 9غ/ل","N 30غ/ل"],
      full:[
        "التركيب: بورون 30 غم/لتر، موليبدنوم 9 غم/لتر، نيتروجين 30 غم/لتر، كبريت 3 غم/لتر.",
        "مصدر فعّال للموليبدنوم، مع دور تآزري للبورون والنيتروجين لتعزيز كفاءة الامتصاص.",
        "البقوليات الأكثر احتياجًا للموليبدنوم لدوره الأساسي في تثبيت النيتروجين.",
        "يُستخدم على البقوليات والكرنب وبنجر السكر والكولزا والذرة ودوار الشمس والكتان والحبوب والطماطم والفاكهة.",
        "يزيد بروتين فول الصويا وزيت الكولزا وسكريات الجذور، ويعزّز مقاومة البرودة والجفاف وتثبيت الأغشية الخلوية."
      ]},
    en:{ name:"Aqualit Boron-Molybdenum", tagline:"Boron & molybdenum · for nitrogen fixation",
      desc:"A fertilizer with boron, molybdenum and nitrogen that boosts nitrogen fixation and uptake and improves quality and stress resistance, especially for legumes.",
      tags:["B 30g/L","Mo 9g/L","N 30g/L"],
      full:[
        "Composition: Boron 30 g/L, Molybdenum 9 g/L, Nitrogen 30 g/L, Sulfur 3 g/L.",
        "An effective molybdenum source, with a synergistic role for boron and nitrogen to boost uptake efficiency.",
        "Legumes need molybdenum most, for its essential role in nitrogen fixation.",
        "Used on legumes, cabbage, sugar beet, rapeseed, corn, sunflower, flax, cereals, tomato and fruit crops.",
        "Raises soybean protein, rapeseed oil and root sugars, and boosts cold/drought resistance and cell-membrane stability."
      ]}
  }
];


/* ==========================================================================
   #02_النتائج
   ========================================================================== */
const RESULTS = [
  { ar:"فول الصويا",                  en:"Soybean",                 pct:120  },
  { ar:"البطاطس",                     en:"Potato",                  pct:86   },
  { ar:"الحبوب (قمح، شعير)",          en:"Cereals (wheat, barley)", pct:57   },
  { ar:"الملفوف",                     en:"Cabbage",                 pct:53   },
  { ar:"عباد الشمس والمحاصيل الزيتية", en:"Sunflower & oilseeds",    pct:28   },
  { ar:"بنجر السكر",                  en:"Sugar beet",              pct:24.5 }
];


/* ==========================================================================
   #03_دليل_التسميد — برامج التغذية حسب المحصول
   #الفكرة : بديل عملي عن قسم التقييمات. المزارع يختار محصوله فيحصل على
             البرنامج الكامل مرحلة بمرحلة، مع المنتج والجرعة الحقيقية.
   #الربط  : كل عنصر في picks يحمل رقم المنتج (p) في مصفوفة PRODUCTS،
             فيفتح نافذة تفاصيله عند النقر.
   ========================================================================== */
const CROPS = [
  {
    gain:"+57%",
    ar:{ name:"القمح والشعير", note:"برنامج الحبوب الشتوية والربيعية، من معالجة البذور حتى امتلاء الحبة." },
    en:{ name:"Wheat & Barley", note:"Winter and spring cereals, from seed treatment to grain fill." },
    stages:[
      { ar:{ when:"قبل الزراعة", title:"معالجة البذور", text:"نقع البذور يرفع نسبة الإنبات ويبني جذورًا أعمق تقاوم الجفاف من الأسبوع الأول." },
        en:{ when:"Pre-sowing", title:"Seed treatment", text:"Soaking raises germination and builds deeper roots that resist drought from week one." },
        picks:[ {p:0, rate:{ ar:"1–2 ل/طن", en:"1–2 L/t" }} ] },
      { ar:{ when:"مرحلة التفريع", title:"بناء الأشطاء", text:"النيتروجين المركّز يزيد عدد الأشطاء المثمرة، وهو ما يحدد عدد السنابل لاحقًا." },
        en:{ when:"Tillering", title:"Building tillers", text:"Concentrated nitrogen raises the number of productive tillers, which sets your final ear count." },
        picks:[ {p:1, rate:{ ar:"0.5–2 ل/هـ", en:"0.5–2 L/ha" }} ] },
      { ar:{ when:"الاستطالة", title:"تقوية الساق", text:"السيليكون يصلّب الساق فيقلل الرقاد، وكورا PK يعزّز تكوين السنابل قبل الحصاد." },
        en:{ when:"Stem elongation", title:"Strengthening the stem", text:"Silicon stiffens the stem to cut lodging, while Kora PK boosts ear formation before harvest." },
        picks:[ {p:0, rate:{ ar:"0.5–3 ل/هـ", en:"0.5–3 L/ha" }}, {p:2, rate:{ ar:"رش ورقي", en:"foliar spray" }} ] },
      { ar:{ when:"طرد السنابل", title:"حماية الإزهار", text:"البوتاسيوم يرفع مقاومة الأمراض في أخطر مرحلة، ويحسّن امتلاء الحبة." },
        en:{ when:"Heading", title:"Protecting flowering", text:"Potassium raises disease resistance at the most vulnerable stage and improves grain fill." },
        picks:[ {p:3, rate:{ ar:"1–3 ل/هـ", en:"1–3 L/ha" }} ] },
      { ar:{ when:"امتلاء الحبة", title:"رفع الجلوتين", text:"النيتروجين البوليمري في المرحلة المتأخرة يرفع نسبة الجلوتين والبروتين ووزن الألف حبة." },
        en:{ when:"Grain fill", title:"Raising gluten", text:"Late-stage polymer nitrogen lifts gluten, protein and thousand-grain weight." },
        picks:[ {p:1, rate:{ ar:"1–2 ل/هـ", en:"1–2 L/ha" }} ] }
    ]
  },
  {
    gain:"+40%",
    ar:{ name:"الأرز", note:"برنامج الأرز الغميق، مع تركيز على السيليكون الذي يصلّب الساق ويمنع الرقاد." },
    en:{ name:"Rice", note:"A paddy rice program centred on silicon, which stiffens the stem and prevents lodging." },
    stages:[
      { ar:{ when:"قبل الزراعة", title:"معالجة البذور", text:"السيليكون الحر يرفع الإنبات ويبني بادرات قوية تتحمل الغمر." },
        en:{ when:"Pre-sowing", title:"Seed treatment", text:"Free silicon raises germination and builds strong seedlings that tolerate flooding." },
        picks:[ {p:0, rate:{ ar:"1–2 ل/طن", en:"1–2 L/t" }} ] },
      { ar:{ when:"التفريع", title:"زيادة الأشطاء", text:"العناصر الدقيقة (مايكرو توربو) تضاعف عدد الأشطاء المنتجة في الماء الدافئ." },
        en:{ when:"Tillering", title:"More tillers", text:"Micronutrients (Micro Turbo) multiply the number of productive tillers in warm water." },
        picks:[ {p:4, rate:{ ar:"1–2 ل/هـ", en:"1–2 L/ha" }} ] },
      { ar:{ when:"الطرد", title:"تصليب الساق", text:"أهم مرحلة في الأرز: السيليكون يمنع الرقاد الذي يفقدكم جزءًا من المحصول عند الحصاد." },
        en:{ when:"Panicle initiation", title:"Stem stiffening", text:"The critical rice stage: silicon prevents the lodging that costs you yield at harvest." },
        picks:[ {p:0, rate:{ ar:"1–2 ل/هـ", en:"1–2 L/ha" }}, {p:3, rate:{ ar:"1–3 ل/هـ", en:"1–3 L/ha" }} ] },
      { ar:{ when:"امتلاء الحبة", title:"جودة الحبة", text:"البوتاسيوم يرفع نسبة الحبوب الكاملة ويقلل الكسر عند التبييض." },
        en:{ when:"Grain fill", title:"Grain quality", text:"Potassium raises the whole-grain share and reduces breakage during milling." },
        picks:[ {p:3, rate:{ ar:"1–3 ل/هـ", en:"1–3 L/ha" }} ] }
    ]
  },
  {
    gain:"+86%",
    ar:{ name:"البطاطس", note:"برنامج الدرنات، من معالجة التقاوي حتى تضخيم الدرنة قبل الحصاد." },
    en:{ name:"Potato", note:"A tuber program, from seed-potato treatment to bulking before harvest." },
    stages:[
      { ar:{ when:"قبل الزراعة", title:"معالجة التقاوي", text:"نقع الدرنات يسرّع البزوغ ويقلل الإصابة بالنيماتودا في التربة." },
        en:{ when:"Pre-planting", title:"Seed-potato treatment", text:"Soaking tubers speeds emergence and cuts soil nematode infestation." },
        picks:[ {p:0, rate:{ ar:"2 ل/طن", en:"2 L/t" }} ] },
      { ar:{ when:"النمو الخضري", title:"بناء المجموع الخضري", text:"النيتروجين المركّز يبني المصنع الذي سيغذّي الدرنات لاحقًا." },
        en:{ when:"Vegetative growth", title:"Building canopy", text:"Concentrated nitrogen builds the factory that will feed the tubers later." },
        picks:[ {p:1, rate:{ ar:"1–3 ل/هـ", en:"1–3 L/ha" }} ] },
      { ar:{ when:"بداية التدرن", title:"تحفيز عقد الدرنات", text:"الفوسفور في هذه النافذة الضيقة يحدد عدد الدرنات لكل نبات." },
        en:{ when:"Tuber initiation", title:"Setting tuber count", text:"Phosphorus in this narrow window sets how many tubers each plant forms." },
        picks:[ {p:2, rate:{ ar:"1–2 ل/هـ", en:"1–2 L/ha" }} ] },
      { ar:{ when:"تضخيم الدرنات", title:"زيادة الحجم والنشا", text:"البوتاسيوم يضخّم الدرنة ويرفع النشا ويطيل التخزين بعد الحصاد." },
        en:{ when:"Tuber bulking", title:"Size and starch", text:"Potassium bulks the tuber, raises starch and extends post-harvest storage." },
        picks:[ {p:3, rate:{ ar:"2–3 ل/هـ", en:"2–3 L/ha" }} ] }
    ]
  },
  {
    gain:"+53%",
    ar:{ name:"الطماطم والخضروات", note:"برنامج المحاصيل الثمرية، يركّز على البورون والزنك لضمان عقد الثمار." },
    en:{ name:"Tomato & Vegetables", note:"A fruiting-crop program centred on boron and zinc to secure fruit set and quality." },
    stages:[
      { ar:{ when:"بعد الشتل", title:"تجاوز صدمة الشتل", text:"الكبريت والمغنيسيوم يقصّران صدمة النقل ويسرّعان بناء الأوراق والتجذير." },
        en:{ when:"After transplant", title:"Beating transplant shock", text:"Sulfur and magnesium shorten transplant shock and speed leaf-building and rooting." },
        picks:[ {p:5, rate:{ ar:"2–3 ل/هـ", en:"2–3 L/ha" }} ] },
      { ar:{ when:"ما قبل الإزهار", title:"تجهيز العقد", text:"الزنك يرفع عدد الأزهار المتكوّنة ويقلّل تساقطها ويدعم العقد." },
        en:{ when:"Pre-flowering", title:"Preparing fruit set", text:"Zinc raises flower count, reduces blossom drop and supports fruit set." },
        picks:[ {p:6, rate:{ ar:"1–2 ل/هـ", en:"1–2 L/ha" }} ] },
      { ar:{ when:"العقد والإثمار", title:"ضمان عقد الثمار", text:"البورون هنا أساسي لعقد الثمار: هو الفرق بين عقد ناجح وأزهار تتساقط." },
        en:{ when:"Fruit set", title:"Securing fruit set", text:"Boron here is essential for fruit set: the difference between successful set and dropping blossoms." },
        picks:[ {p:7, rate:{ ar:"1–3 ل/هـ", en:"1–3 L/ha" }} ] },
      { ar:{ when:"النضج", title:"اللون والطعم والتخزين", text:"البوتاسيوم يرفع السكريات واللون، ويطيل عمر الثمرة على الرف." },
        en:{ when:"Ripening", title:"Colour, taste, shelf life", text:"Potassium lifts sugars and colour, and extends shelf life." },
        picks:[ {p:3, rate:{ ar:"1–3 ل/هـ", en:"1–3 L/ha" }} ] }
    ]
  },
  {
    gain:"+120%",
    ar:{ name:"فول الصويا والبقوليات", note:"أعلى استجابة سجّلناها في التجارب الميدانية، بفضل تنشيط العقد الجذرية." },
    en:{ name:"Soybean & Legumes", note:"The strongest response we've recorded in field trials, thanks to nodule activation." },
    stages:[
      { ar:{ when:"قبل الزراعة", title:"معالجة البذور", text:"السيليكون ينشّط بكتيريا تثبيت النيتروجين فتتكوّن عقد جذرية أكثر وأكبر." },
        en:{ when:"Pre-sowing", title:"Seed treatment", text:"Silicon activates nitrogen-fixing bacteria, producing more and larger root nodules." },
        picks:[ {p:0, rate:{ ar:"1–2 ل/طن", en:"1–2 L/t" }} ] },
      { ar:{ when:"3 أوراق حقيقية", title:"دعم مبكر", text:"الزنك يمنع الاصفرار المبكر وينظّم تثبيت النيتروجين ويدعم بناء العقد الجذرية." },
        en:{ when:"3 true leaves", title:"Early support", text:"Zinc prevents early yellowing, regulates nitrogen fixation and supports nodule formation." },
        picks:[ {p:6, rate:{ ar:"0.5–2 ل/هـ", en:"0.5–2 L/ha" }} ] },
      { ar:{ when:"بداية الإزهار", title:"تثبيت الأزهار", text:"الكبريت ضروري لتخليق البروتين في البقوليات تحديدًا." },
        en:{ when:"Early flowering", title:"Holding flowers", text:"Sulfur is essential for protein synthesis in legumes specifically." },
        picks:[ {p:5, rate:{ ar:"1–3 ل/هـ", en:"1–3 L/ha" }} ] },
      { ar:{ when:"ملء القرون", title:"وزن الحبة", text:"البورون والموليبدنوم يرفعان عقد الحبوب في القرن ووزنها ويعزّزان تثبيت النيتروجين." },
        en:{ when:"Pod fill", title:"Seed weight", text:"Boron and molybdenum raise seed set per pod and weight, and boost nitrogen fixation." },
        picks:[ {p:8, rate:{ ar:"1–2 ل/هـ", en:"1–2 L/ha" }} ] }
    ]
  },
  {
    gain:"+24.5%",
    ar:{ name:"بنجر السكر", note:"برنامج يستهدف تراكم السكر في الجذر، لا الحجم فقط." },
    en:{ name:"Sugar Beet", note:"A program targeting sugar accumulation in the root, not just size." },
    stages:[
      { ar:{ when:"قبل الزراعة", title:"معالجة البذور", text:"بداية قوية تعني نظامًا جذريًا يصل لعمق أكبر في التربة." },
        en:{ when:"Pre-sowing", title:"Seed treatment", text:"A strong start means a root system that reaches deeper into the soil." },
        picks:[ {p:0, rate:{ ar:"1–2 ل/طن", en:"1–2 L/t" }} ] },
      { ar:{ when:"4–6 أوراق", title:"علاج الاصفرار المرقط", text:"العناصر الدقيقة (منغنيز وبورون) تعالج الاصفرار المرقط الشائع في بنجر السكر." },
        en:{ when:"4–6 leaves", title:"Treating speckled yellows", text:"Micronutrients (manganese and boron) treat the speckled yellowing common in sugar beet." },
        picks:[ {p:4, rate:{ ar:"1–2 ل/هـ", en:"1–2 L/ha" }} ] },
      { ar:{ when:"إغلاق الصفوف", title:"بناء الكتلة الخضرية", text:"الكبريت والمغنيسيوم يبنيان الأوراق التي ستصنع السكر." },
        en:{ when:"Row closure", title:"Building canopy", text:"Sulfur and magnesium build the leaves that will manufacture the sugar." },
        picks:[ {p:5, rate:{ ar:"2–3 ل/هـ", en:"2–3 L/ha" }} ] },
      { ar:{ when:"تراكم السكر", title:"رفع نسبة السكر", text:"البوتاسيوم في آخر 3 أسابيع هو ما يحدد نسبة السكر عند التوريد." },
        en:{ when:"Sugar accumulation", title:"Raising sugar content", text:"Potassium in the final 3 weeks is what sets your sugar percentage at delivery." },
        picks:[ {p:3, rate:{ ar:"2–3 ل/هـ", en:"2–3 L/ha" }} ] }
    ]
  },
  {
    gain:"+28%",
    ar:{ name:"عباد الشمس والزيتية", note:"برنامج يستهدف نسبة الزيت، وهي أساس التسعير في المحاصيل الزيتية." },
    en:{ name:"Sunflower & Oilseeds", note:"A program targeting oil content — the basis of pricing in oilseed crops." },
    stages:[
      { ar:{ when:"قبل الزراعة", title:"معالجة البذور", text:"تحسين الإنبات في التربة الباردة أول الموسم." },
        en:{ when:"Pre-sowing", title:"Seed treatment", text:"Improves germination in cold early-season soils." },
        picks:[ {p:0, rate:{ ar:"1–2 ل/طن", en:"1–2 L/t" }} ] },
      { ar:{ when:"4–6 أوراق", title:"الكبريت مبكرًا", text:"المحاصيل الزيتية شرهة للكبريت؛ نقصه يخفض نسبة الزيت مباشرة." },
        en:{ when:"4–6 leaves", title:"Sulfur, early", text:"Oilseeds are heavy sulfur feeders; a deficiency directly cuts oil content." },
        picks:[ {p:5, rate:{ ar:"1–3 ل/هـ", en:"1–3 L/ha" }} ] },
      { ar:{ when:"قبل الإزهار", title:"حماية القرص", text:"البورون يمنع تشوّه القرص وفراغ مركزه ويزيد عقد البذور." },
        en:{ when:"Pre-flowering", title:"Protecting the head", text:"Boron prevents head deformation and hollow centres and increases seed set." },
        picks:[ {p:7, rate:{ ar:"1–2 ل/هـ", en:"1–2 L/ha" }} ] },
      { ar:{ when:"امتلاء البذور", title:"رفع نسبة الزيت", text:"البوتاسيوم في NPK-2 يرفع وزن البذرة ونسبة الزيت فيها." },
        en:{ when:"Seed fill", title:"Lifting oil content", text:"Potassium in NPK-2 raises seed weight and oil percentage." },
        picks:[ {p:3, rate:{ ar:"2–3 ل/هـ", en:"2–3 L/ha" }} ] }
    ]
  }
];


/* ==========================================================================
   #04_المعرض — الصور + #الهاشتاقات
   #ملاحظة : الوسوم مختصرة عمدًا (6 فقط) حتى يبقى الفلتر مفهومًا وسريعًا.
   #الصور  : من أرشيف الشركة وتجاربها الميدانية فقط.
   #لإضافة_صورة : ضعها في assets/img/ ثم انسخ سطرًا هنا.
   ========================================================================== */
const GALLERY = [
  { img:"assets/img/rice-paddy-sunset.jpg", big:true,
    cap:{ ar:"حقل أرز عند الغروب بعد المعالجة بـ Bio-Si", en:"Rice paddy at sunset, treated with Bio-Si" },
    tags:{ ar:["#أرز","#حقول"], en:["#rice","#fields"] } },

  { img:"assets/img/1.jpg",
    cap:{ ar:"نظام جذري بعد المعالجة — كثافة وتفرّع أعلى", en:"Root system after treatment — denser and more branched" },
    tags:{ ar:["#جذور","#مقارنة"], en:["#roots","#comparison"] } },

  { img:"assets/img/2.jpg",
    cap:{ ar:"نظام جذري بدون معالجة — للمقارنة", en:"Untreated root system — for comparison" },
    tags:{ ar:["#جذور","#مقارنة"], en:["#roots","#comparison"] } },

  { img:"assets/img/3.jpg",
    cap:{ ar:"بطاطس بعد البرنامج الكامل — درنات أكبر وأكثر", en:"Potato after the full program — bigger, more numerous tubers" },
    tags:{ ar:["#مقارنة","#جذور"], en:["#comparison","#roots"] } },

  { img:"assets/img/4.jpg",
    cap:{ ar:"بطاطس بدون معالجة — للمقارنة", en:"Untreated potato — for comparison" },
    tags:{ ar:["#مقارنة"], en:["#comparison"] } },

  { img:"assets/img/5.webp",
    cap:{ ar:"بادرات معالجة مقابل غير معالجة بعد أسبوعين", en:"Treated vs. untreated seedlings after two weeks" },
    tags:{ ar:["#مقارنة","#جذور"], en:["#comparison","#roots"] } },

  { img:"assets/img/6.jpg",
    cap:{ ar:"الحد الفاصل بين حقل قمح وحقل ذرة معالجَين", en:"The boundary between treated wheat and corn fields" },
    tags:{ ar:["#حبوب","#حقول"], en:["#grains","#fields"] } },

  { img:"assets/img/7.jpg",
    cap:{ ar:"حقل شعير في ذروة الموسم", en:"Barley field at peak season" },
    tags:{ ar:["#حبوب","#حقول"], en:["#grains","#fields"] } },

  { img:"assets/img/8.webp",
    cap:{ ar:"سنابل قمح ناضجة ممتلئة الحبوب", en:"Ripe wheat ears with full grain fill" },
    tags:{ ar:["#حبوب"], en:["#grains"] } },

];


/* ==========================================================================
   #05_الفيديوهات  (8 فيديوهات بترتيب)
   ----------------------------------------------------------------
   #كيف_تعمل : كل فيديو ملفه في مجلد  assets/video/  باسم رقمه: 1.mp4 … 8.mp4
               وملصقه (الغلاف)  poster-1.jpg … poster-8.jpg  في نفس المجلد.
   #الاتجاه  : orient:"v" عمودي (طول) — orient:"h" أفقي (عرض).
               غيّر الحرف حسب فيديوك، والموقع يضبط الأبعاد تلقائيًا.
   #إن_لم_يوجد_الملف : تظهر شارة «قريبًا» على الغلاف تلقائيًا.
   #بديل_يوتيوب : ضع المعرّف في الحقل youtube بدل ملف mp4.
                  مثال رابط  https://youtu.be/AbCdEfGh123  ← المعرّف  AbCdEfGh123
   ========================================================================== */
const VIDEOS = [
  { src:"assets/video/1.mp4", youtube:"", orient:"v", poster:"assets/video/poster-1.jpg", dur:"",
    ar:{ title:"جولة في حقول التجارب", desc: "" },
    en:{ title:"Inside the trial fields", desc:" " } },

  { src:"assets/video/3.mp4", youtube:"", orient:"h", poster:"assets/video/poster-2.jpg", dur:"",
    ar:{ title:"كيف يعمل السيليكون الحر؟", desc:"" },
    en:{ title:"How free silicon works", desc:"" } },

  { src:"assets/video/2.mp4", youtube:"", orient:"v", poster:"assets/video/poster-3.jpg", dur:"",
    ar:{ title:"طريقة التحضير والرش", desc:"" },
    en:{ title:"Mixing and spraying", desc:"" } },

  { src:"assets/video/4.mp4", youtube:"", orient:"h", poster:"assets/video/poster-4.jpg", dur:"",
    ar:{ title:"نتائج حقل الذرة", desc:"" },
    en:{ title:"Corn field results", desc:"" } },

  { src:"assets/video/5.mp4", youtube:"", orient:"v", poster:"assets/video/poster-5.jpg", dur:"",
    ar:{ title:"معالجة بذور القمح", desc:"" },
    en:{ title:"Treating wheat seed", desc:"" } },

  { src:"assets/video/6.mp4", youtube:"", orient:"h", poster:"assets/video/poster-6.jpg", dur:"",
    ar:{ title:"برنامج الطماطم", desc:"" },
    en:{ title:"Tomato program", desc:"" } },

  { src:"assets/video/7.mp4", youtube:"", orient:"v", poster:"assets/video/poster-7.jpg", dur:"",
    ar:{ title:"شهادة مزارع", desc:"" },
    en:{ title:"A grower's testimony", desc:"" } },

  { src:"assets/video/8.mp4", youtube:"", orient:"h", poster:"assets/video/poster-8.jpg", dur:"",
    ar:{ title:"نظرة على المصنع", desc:"" },
    en:{ title:"Inside the plant", desc:"" } }
];


/* ==========================================================================
   #06_الحالة
   ========================================================================== */
let lang = "ar";        // #اللغة_الحالية : "ar" أو "en"
let activeTag = null;   // #الهاشتاق_المفعّل في المعرض
let activeCrop = 0;     // #المحصول_المختار في دليل التسميد
let activeTab = "photos"; // #التبويب_النشط : photos | videos

const MSG_MAX = 4000;   // #حد_الرسالة : 4000 حرف كما طُلب


/* ==========================================================================
   #07_اللغة
   ========================================================================== */
function applyStaticTranslations(){
  document.querySelectorAll("[data-ar]").forEach(el=>{
    const v = el.getAttribute(lang === "ar" ? "data-ar" : "data-en");
    if(v !== null) el.textContent = v;
  });
  document.querySelectorAll("[data-ar-html]").forEach(el=>{
    const v = el.getAttribute(lang === "ar" ? "data-ar-html" : "data-en-html");
    if(v !== null) el.innerHTML = v;
  });
  document.querySelectorAll("[data-ar-ph]").forEach(el=>{
    const v = el.getAttribute(lang === "ar" ? "data-ar-ph" : "data-en-ph");
    if(v !== null) el.setAttribute("placeholder", v);
  });

  document.documentElement.setAttribute("lang", lang);
  document.documentElement.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");

  document.querySelectorAll(".lang-btn").forEach(b=>{
    b.classList.toggle("active", b.dataset.lang === lang);
    b.setAttribute("aria-pressed", b.dataset.lang === lang);
  });
}

function setLang(next){
  if(next === lang) return;
  lang = next;
  activeTag = null;
  applyStaticTranslations();
  renderProducts();
  renderResults();
  renderCropList();
  renderCropPanel();
  renderTagFilter();
  renderGallery();
  renderVideos();
  renderCountries();
  moveTabSlider();
  updateCharMeter();
}


/* ==========================================================================
   #08_الرسم
   ========================================================================== */
const ARROW = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`;

/* --- #رسم_المنتجات --- */
function renderProducts(){
  const grid = document.getElementById("productsGrid");
  grid.innerHTML = "";

  PRODUCTS.forEach((p,i)=>{
    const d = p[lang];
    const card = document.createElement("article");
    card.className = "product-card";
    card.setAttribute("data-reveal","");
    card.style.setProperty("--d", (i % 3) * 90 + "ms"); // #تدرّج_زمني حسب العمود
    card.innerHTML = `
      <div class="thumb">
        <img src="${p.img}" alt="${d.name}" loading="lazy" decoding="async">
        <span class="idx">${String(i+1).padStart(2,"0")}</span>
      </div>
      <div class="body">
        <span class="tagline">${d.tagline}</span>
        <h3>${d.name}</h3>
        <p class="desc">${d.desc}</p>
        <div class="nutrient-tags">${d.tags.map(t=>`<span>${t}</span>`).join("")}</div>
        <button class="more-btn" data-idx="${i}">
          ${lang === "ar" ? "اقرأ المزيد" : "Read more"} ${ARROW}
        </button>
      </div>`;
    grid.appendChild(card);
  });

  grid.querySelectorAll(".more-btn").forEach(b=>
    b.addEventListener("click", ()=> openProductModal(+b.dataset.idx)));

  revealObserve();
}

/* --- #رسم_النتائج --- */
function renderResults(){
  const wrap = document.getElementById("resultsGrid");
  wrap.innerHTML = "";
  const max = Math.max(...RESULTS.map(r=>r.pct));

  RESULTS.forEach((r,i)=>{
    const card = document.createElement("div");
    card.className = "result-card";
    card.setAttribute("data-reveal","");
    card.style.setProperty("--d", (i % 3) * 90 + "ms");
    card.innerHTML = `
      <div class="crop"><span>${r[lang]}</span><b>+${r.pct}%</b></div>
      <div class="bar-track"><div class="bar-fill" data-w="${(r.pct/max*100).toFixed(1)}"></div></div>
      <p class="note">${lang === "ar"
        ? "زيادة موثقة في الغلة مقارنة بالمعالجة القياسية"
        : "Documented yield increase vs. standard treatment"}</p>`;
    wrap.appendChild(card);
  });

  revealObserve();
  /* #تحريك_الأشرطة : تبدأ بعد ظهور البطاقات */
  setTimeout(()=> wrap.querySelectorAll(".bar-fill").forEach(b=>
    b.style.width = b.dataset.w + "%"), 260);
}

/* --- #رسم_قائمة_المحاصيل --- */
/* #أيقونات_المحاصيل : أيقونة بسيطة لكل محصول (بالترتيب) */
const CROP_ICONS = [
  `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22V8M12 8c0-3 2-5 5-5 0 3-2 5-5 5zM12 12c0-3-2-5-5-5 0 3 2 5 5 5zM12 16c0-3 2-5 5-5 0 3-2 5-5 5zM12 16c0-3-2-5-5-5 0 3 2 5 5 5z"/></svg>`,
  `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21V9M12 9c-2-2-6-2-8 0 2 2 6 2 8 0zM12 9c2-2 6-2 8 0-2 2-6 2-8 0zM12 15c-2-2-6-2-8 0 2 2 6 2 8 0zM12 15c2-2 6-2 8 0-2 2-6 2-8 0z"/></svg>`,
  `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="14" r="7"/><path d="M12 7c0-3 2-4 4-4"/></svg>`,
  `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13" r="8"/><path d="M12 5V2M9 3l3 2 3-2"/></svg>`,
  `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="15" r="4"/><circle cx="16" cy="15" r="4"/><path d="M8 11V6M16 11V6"/></svg>`,
  `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/></svg>`,
  `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22V10M8 22V13M16 22V13M12 10c0-4 3-7 7-7-1 4-3 7-7 7z"/></svg>`
];

function renderCropList(){
  const list = document.getElementById("cropList");
  list.innerHTML = "";

  /* #عنوان_اللوحة الجانبية */
  const title = document.createElement("div");
  title.className = "crop-title";
  title.textContent = lang === "ar" ? "اختر محصولك" : "Choose your crop";
  list.appendChild(title);

  CROPS.forEach((c,i)=>{
    const btn = document.createElement("button");
    btn.className = "crop-btn" + (i === activeCrop ? " active" : "");
    btn.setAttribute("role","tab");
    btn.innerHTML = `${CROP_ICONS[i] || ""}${c[lang].name}<span class="gain">${c.gain}</span>`;
    btn.addEventListener("click", ()=> selectCrop(i));
    list.appendChild(btn);
  });
}

/* --- #رسم_لوحة_البرنامج --- */
function renderCropPanel(){
  const c = CROPS[activeCrop], d = c[lang];
  const panel = document.getElementById("guidePanel");
  panel.innerHTML = `
    <div class="guide-head">
      <div>
        <h3>${d.name}</h3>
        <p>${d.note}</p>
      </div>
      <div class="guide-gain">
        <b>${c.gain}</b>
        <span>${lang === "ar" ? "زيادة الغلة" : "yield gain"}</span>
      </div>
    </div>
    <div class="stage-list">
      ${c.stages.map((s,si)=>{
        const sd = s[lang];
        return `
          <div class="stage">
            <span class="step-num">${si+1}</span>
            <span class="when">${sd.when}</span>
            <h4>${sd.title}</h4>
            <p>${sd.text}</p>
            <div class="picks">
              ${s.picks.map(pk=>`
                <button class="pick" data-p="${pk.p}">
                  ${PRODUCTS[pk.p][lang].name}
                  <span class="rate">${pk.rate[lang]}</span>
                </button>`).join("")}
            </div>
          </div>`;
      }).join("")}
    </div>`;

  /* #ربط_الوسوم_بالمنتجات */
  panel.querySelectorAll(".pick").forEach(b=>
    b.addEventListener("click", ()=> openProductModal(+b.dataset.p)));
}

/* #تبديل_المحصول : مع انتقال ناعم بدل قفزة مفاجئة */
function selectCrop(i){
  if(i === activeCrop) return;
  activeCrop = i;
  const panel = document.getElementById("guidePanel");
  panel.classList.add("swapping");
  setTimeout(()=>{
    renderCropList();
    renderCropPanel();
    panel.classList.remove("swapping");
  }, 200);
}


/* ==========================================================================
   #09_الهاشتاقات
   ========================================================================== */
function collectTags(){
  const counts = new Map();
  GALLERY.forEach(p=> p.tags[lang].forEach(t=> counts.set(t,(counts.get(t)||0)+1)));
  return [...counts.entries()].sort((a,b)=> b[1]-a[1]);
}

function renderTagFilter(){
  const bar = document.getElementById("tagFilter");
  bar.innerHTML = "";

  const all = document.createElement("button");
  all.className = "tag-chip" + (activeTag === null ? " active" : "");
  all.innerHTML = `${lang === "ar" ? "الكل" : "All"} <span class="count">${GALLERY.length}</span>`;
  all.addEventListener("click", ()=>{ activeTag = null; renderTagFilter(); renderGallery(); });
  bar.appendChild(all);

  collectTags().forEach(([tag,count])=>{
    const chip = document.createElement("button");
    chip.className = "tag-chip" + (activeTag === tag ? " active" : "");
    chip.innerHTML = `${tag} <span class="count">${count}</span>`;
    chip.addEventListener("click", ()=>{
      activeTag = (activeTag === tag) ? null : tag;  // #ضغطة_ثانية تلغي الفلتر
      renderTagFilter(); renderGallery();
    });
    bar.appendChild(chip);
  });
}

/* --- #رسم_المعرض --- */
function renderGallery(){
  const grid = document.getElementById("galleryGrid");
  grid.innerHTML = "";

  const photos = GALLERY.filter(p=> !activeTag || p.tags[lang].includes(activeTag));

  if(!photos.length){
    grid.innerHTML = `<p class="empty-state">${
      lang === "ar" ? "لا توجد صور بهذا الوسم." : "No photos with this tag."}</p>`;
    return;
  }

  photos.forEach((p,i)=>{
    const item = document.createElement("figure");
    item.className = "gallery-item" + (p.big ? " big" : "");
    item.style.animationDelay = (i * 35) + "ms";  // #تدرّج_ظهور
    item.setAttribute("tabindex","0");
    item.innerHTML = `
      <img src="${p.img}" alt="${p.cap[lang]}" loading="lazy" decoding="async">
      <span class="zoom"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5M11 8v6M8 11h6"/></svg></span>
      <figcaption class="cap">
        <b>${p.cap[lang]}</b>
        <span class="tags">${p.tags[lang].map(t=>`<i>${t}</i>`).join("")}</span>
      </figcaption>`;
    item.addEventListener("click", ()=> openLightbox(p));
    item.addEventListener("keydown", e=>{ if(e.key === "Enter") openLightbox(p); });
    grid.appendChild(item);
  });
}

/* --- #رسم_الفيديوهات --- */
function renderVideos(){
  const grid = document.getElementById("videoGrid");
  grid.innerHTML = "";

  VIDEOS.forEach((v,i)=>{
    const d = v[lang];
    const vertical = v.orient === "v";
    const card = document.createElement("article");
    card.className = "video-card" + (vertical ? " vertical" : "");
    card.style.animationDelay = (i * 55) + "ms";
    card.innerHTML = `
      <div class="poster">
        <img src="${v.poster}" alt="${d.title}" loading="lazy"
             onerror="this.style.opacity=0">
        <span class="play-btn"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></span>
        <span class="vnum">${String(i+1).padStart(2,"0")}</span>
        ${v.dur ? `<span class="dur">${v.dur}</span>` : ""}
      </div>
      <div class="vbody">
        <h4>${d.title}</h4>
        <p>${d.desc}</p>
      </div>`;
    /* #عند_النقر : يوتيوب يفتح فورًا؛ ملف mp4 نتحقق أنه موجود أولًا */
    card.addEventListener("click", ()=> tryOpenVideo(v));
    grid.appendChild(card);
  });
}

/* #تحقّق_من_وجود_ملف_mp4 قبل فتح المشغّل، وإلا رسالة واضحة */
function tryOpenVideo(v){
  if(v.youtube){ openVideo(v); return; }
  const probe = document.createElement("video");
  probe.preload = "metadata";
  let done = false;
  const ok = ()=>{ if(done) return; done = true; openVideo(v); };
  const fail = ()=>{ if(done) return; done = true; toast(lang === "ar"
    ? "هذا الفيديو لم يُرفع بعد. ضع ملفه في مجلد video."
    : "This video isn't uploaded yet. Add its file to the video folder."); };
  probe.addEventListener("loadedmetadata", ok);
  probe.addEventListener("error", fail);
  probe.src = v.src;
  /* مهلة أمان لو لم يُطلق أي حدث */
  setTimeout(()=>{ if(!done){ done = true; openVideo(v); } }, 1500);
}


/* ==========================================================================
   #10_الوسائط — التبويبات + مشغّل الفيديو
   ========================================================================== */

/* #المؤشّر_المنزلق : يتبع التبويب النشط
   #إصلاح_RTL : offsetLeft يقيس من يسار الحاوية دائمًا، لكن المؤشر مُنزلق
   بالإزاحة (transform:translateX) والتي تعمل بإحداثيات فيزيائية. النتيجة
   في العربية: المؤشر يذهب لجهة اليسار بينما التبويب النشط على اليمين.
   الحل: نحسب الفرق بين مستطيلَي التبويب والحاوية فعليًا. */
function moveTabSlider(){
  const active = document.querySelector(".media-tab.active");
  const slider = document.getElementById("tabSlider");
  if(!active || !slider) return;
  const wrap = active.parentElement;
  const a = active.getBoundingClientRect();
  const w = wrap.getBoundingClientRect();
  slider.style.width  = a.width + "px";
  slider.style.transform = `translateX(${a.left - w.left}px)`;
}

function setTab(tab){
  activeTab = tab;
  document.querySelectorAll(".media-tab").forEach(t=>
    t.classList.toggle("active", t.dataset.tab === tab));
  document.querySelectorAll(".media-pane").forEach(p=>
    p.classList.toggle("on", p.dataset.pane === tab));
  moveTabSlider();
}

function openVideo(v){
  const box = document.getElementById("videoModal");
  const inner = box.querySelector(".video-box");
  const ratio = box.querySelector(".ratio");
  /* #اتجاه_المشغّل : عمودي أضيق، أفقي أعرض */
  inner.classList.toggle("vertical", v.orient === "v");
  /* #يوتيوب_أو_ملف_محلي */
  ratio.innerHTML = v.youtube
    ? `<iframe src="https://www.youtube.com/embed/${v.youtube}?autoplay=1&rel=0" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>`
    : `<video src="${v.src}" controls autoplay playsinline></video>`;
  box.querySelector(".vcap").textContent = v[lang].title;
  openOverlay(box);
}


/* ==========================================================================
   #11_النوافذ
   ========================================================================== */
function openProductModal(i){
  const p = PRODUCTS[i], d = p[lang];
  const box = document.getElementById("productModal");
  box.querySelector(".modal-head img").src = p.img;
  box.querySelector(".modal-head img").alt = d.name;
  box.querySelector(".tagline").textContent = d.tagline;
  box.querySelector(".modal-title").textContent = d.name;
  box.querySelector(".nutrient-tags").innerHTML = d.tags.map(t=>`<span>${t}</span>`).join("");
  box.querySelector(".modal-list").innerHTML = d.full.map(li=>`<li>${li}</li>`).join("");
  openOverlay(box);
}

function openLightbox(p){
  const box = document.getElementById("lightbox");
  box.querySelector("img").src = p.img;
  box.querySelector("img").alt = p.cap[lang];
  box.querySelector("figcaption b").textContent = p.cap[lang];
  box.querySelector("figcaption .tags").innerHTML = p.tags[lang].map(t=>`<i>${t}</i>`).join("");
  openOverlay(box);
}

function openOverlay(el){
  el.classList.add("open");
  document.body.style.overflow = "hidden";
}
function closeOverlays(){
  document.querySelectorAll(".overlay.open").forEach(o=> o.classList.remove("open"));
  /* #إيقاف_الفيديو : تفريغ الإطار يوقف الصوت فورًا عند الإغلاق */
  const ratio = document.querySelector("#videoModal .ratio");
  if(ratio) ratio.innerHTML = "";
  document.body.style.overflow = "";
}


/* ==========================================================================
   #12_نموذج_التواصل — الدولة + عدّاد الأحرف
   #المصدر : COUNTRIES تأتي من countries.js (243 دولة وإقليمًا)
   #ملاحظة : حقل الدولة يعرض اسم الدولة فقط (بدون أي أرقام) — الهدف منه
             معرفة مصدر الرسالة، لا الاتصال. الهاتف حقل مستقل تمامًا.
   ========================================================================== */

/* #ملء_قائمة_الدول : الاسم فقط، مرتّبة أبجديًا حسب لغة العرض */
function renderCountries(){
  const sel = document.getElementById("cCountry");
  const current = sel.value;

  const sorted = [...COUNTRIES].sort((a,b)=>
    (lang === "ar" ? a[1] : a[2]).localeCompare(lang === "ar" ? b[1] : b[2], lang));

  /* #خيار_افتراضي فارغ يوجّه المستخدم للاختيار */
  const ph = lang === "ar" ? "— اختر دولتك —" : "— Select your country —";
  const detected = current || detectCountryName();

  sel.innerHTML =
    `<option value="" disabled ${detected ? "" : "selected"}>${ph}</option>` +
    sorted.map(c=>{
      const name = lang === "ar" ? c[1] : c[2];
      const sel = name === detected ? " selected" : "";
      return `<option value="${name}"${sel}>${c[4]}  ${name}</option>`;
    }).join("");
}

/* #كشف_اسم_الدولة تلقائيًا من لغة المتصفح ثم المنطقة الزمنية */
function detectCountryName(){
  const byCode = code=>{
    const row = COUNTRIES.find(c=>c[0] === code);
    return row ? (lang === "ar" ? row[1] : row[2]) : "";
  };
  const codes = COUNTRIES.map(c=>c[0]);

  for(const l of (navigator.languages || [navigator.language || ""])){
    const region = (l.split("-")[1] || "").toUpperCase();
    if(region && codes.includes(region)) return byCode(region);
  }
  const tzMap = {
    "Asia/Dubai":"AE","Asia/Riyadh":"SA","Asia/Qatar":"QA","Asia/Kuwait":"KW",
    "Asia/Bahrain":"BH","Asia/Muscat":"OM","Asia/Baghdad":"IQ","Asia/Amman":"JO",
    "Asia/Beirut":"LB","Asia/Damascus":"SY","Africa/Cairo":"EG","Africa/Khartoum":"SD",
    "Africa/Tripoli":"LY","Africa/Tunis":"TN","Africa/Algiers":"DZ","Africa/Casablanca":"MA",
    "Europe/Moscow":"RU","Europe/Istanbul":"TR","Asia/Almaty":"KZ","Asia/Baku":"AZ"
  };
  try{
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if(tzMap[tz]) return byCode(tzMap[tz]);
  }catch(e){}
  return "";
}

/* #عدّاد_الأحرف : يلوّن تدريجيًا ويمنع التجاوز */
function updateCharMeter(){
  const ta = document.getElementById("cMsg");
  const meter = document.getElementById("charMeter");
  if(!ta || !meter) return;

  const n = ta.value.length;
  const pct = Math.min(n / MSG_MAX * 100, 100);

  meter.querySelector(".bar i").style.width = pct + "%";
  meter.querySelector(".num").textContent = `${n} / ${MSG_MAX}`;
  meter.classList.toggle("warn", pct >= 80 && pct < 100);
  meter.classList.toggle("full", n >= MSG_MAX);
}


/* ==========================================================================
   #13_المساعدات
   ========================================================================== */
let revealIO;
function revealObserve(){
  if(!revealIO){
    revealIO = new IntersectionObserver(es=>{
      es.forEach(e=>{
        if(e.isIntersecting){ e.target.classList.add("in"); revealIO.unobserve(e.target); }
      });
    }, { threshold:.12, rootMargin:"0px 0px -50px 0px" });
  }
  document.querySelectorAll("[data-reveal]:not(.in)").forEach(el=> revealIO.observe(el));
}

let toastTimer;
function toast(msg){
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=> t.classList.remove("show"), 3400);
}

function initScrollSpy(){
  const links = [...document.querySelectorAll(".main-nav a")];
  const sections = links.map(a=> document.querySelector(a.getAttribute("href"))).filter(Boolean);
  const spy = new IntersectionObserver(es=>{
    es.forEach(e=>{
      if(e.isIntersecting)
        links.forEach(a=> a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
    });
  }, { rootMargin:"-45% 0px -50% 0px" });
  sections.forEach(s=> spy.observe(s));
}

function initScrollProgress(){
  const bar = document.querySelector(".scroll-progress");
  const update = ()=>{
    const h = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = `scaleX(${h > 0 ? window.scrollY / h : 0})`;
  };
  window.addEventListener("scroll", update, { passive:true });
  update();
}

/* #ضوء_يتبع_المؤشر على بطاقات المزايا */
function initCardGlow(){
  document.querySelectorAll(".feature-card").forEach(card=>{
    card.addEventListener("pointermove", e=>{
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", (e.clientX - r.left) + "px");
      card.style.setProperty("--my", (e.clientY - r.top) + "px");
    });
  });
}


/* ==========================================================================
   #14_التشغيل
   ========================================================================== */
document.addEventListener("DOMContentLoaded", ()=>{

  /* --- #الرسم_الأولي --- */
  applyStaticTranslations();
  renderProducts();
  renderResults();
  renderCropList();
  renderCropPanel();
  renderTagFilter();
  renderGallery();
  renderVideos();
  renderCountries();
  initScrollSpy();
  initScrollProgress();
  initCardGlow();
  revealObserve();
  moveTabSlider();
  updateCharMeter();

  /* #المؤشّر_المنزلق يحتاج القياس بعد تحميل الخطوط */
  window.addEventListener("load", moveTabSlider);
  window.addEventListener("resize", moveTabSlider);

  /* --- #الهيدر : يتحوّل من داكن إلى فاتح بعد الهيرو --- */
  const header = document.getElementById("siteHeader");
  window.addEventListener("scroll", ()=>{
    header.classList.toggle("scrolled", window.scrollY > 60);
  }, { passive:true });

  /* --- #قائمة_الجوال --- */
  document.getElementById("menuToggle").addEventListener("click", ()=>
    document.body.classList.toggle("nav-open"));
  document.querySelectorAll(".main-nav a").forEach(a=>
    a.addEventListener("click", ()=> document.body.classList.remove("nav-open")));

  /* --- #العلمان --- */
  document.querySelectorAll(".lang-btn").forEach(b=>
    b.addEventListener("click", ()=> setLang(b.dataset.lang)));

  /* --- #تبويبات_الوسائط --- */
  document.querySelectorAll(".media-tab").forEach(t=>
    t.addEventListener("click", ()=> setTab(t.dataset.tab)));

  /* --- #إغلاق_النوافذ --- */
  document.querySelectorAll("[data-close]").forEach(el=>
    el.addEventListener("click", closeOverlays));
  document.querySelectorAll(".overlay").forEach(o=>
    o.addEventListener("click", e=>{ if(e.target === o) closeOverlays(); }));
  document.getElementById("lightbox").addEventListener("click", closeOverlays);
  document.addEventListener("keydown", e=>{ if(e.key === "Escape") closeOverlays(); });

  /* --- #نموذج_التواصل --- */
  const msg = document.getElementById("cMsg");
  msg.setAttribute("maxlength", MSG_MAX);
  msg.addEventListener("input", updateCharMeter);

  document.getElementById("contactForm").addEventListener("submit", e=>{
    e.preventDefault();

    const first   = document.getElementById("cFirst").value.trim();
    const last    = document.getElementById("cLast").value.trim();
    const country = document.getElementById("cCountry").value.trim();
    const phone   = document.getElementById("cPhone").value.trim();
    const email   = document.getElementById("cEmail").value.trim();
    const body    = msg.value.trim();

    if(!first || !last || !country || !phone || !email || !body){
      toast(lang === "ar"
        ? "يرجى تعبئة جميع الحقول."
        : "Please fill in all fields.");
      return;
    }
    if(body.length > MSG_MAX){
      toast(lang === "ar"
        ? `الرسالة تتجاوز ${MSG_MAX} حرف.`
        : `Message exceeds ${MSG_MAX} characters.`);
      return;
    }

    toast(lang === "ar"
      ? "تم استلام رسالتك، سيتواصل فريقنا معك قريبًا."
      : "Message received — our team will reach out soon.");
    e.target.reset();
    renderCountries();
    updateCharMeter();
  });
});
