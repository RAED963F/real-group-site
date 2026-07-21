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
  {
    img:"assets/photo-product/2.jpeg",
    ar:{ name:"منغنيز – فوسفور", tagline:"مخصب ورقي مضاد للإجهاد",
      desc:"يمد النبات بالمنغنيز والفوسفور سريعَي الامتصاص، يعزز المناعة والبناء الضوئي، وفعّال خصوصًا في التربة الحمضية.",
      tags:["Mn 13.9٪","P 6.6٪","N 2.7٪"],
      full:[
        "التركيبة: منغنيز 13.9٪، فوسفور 6.6٪، نيتروجين 2.7٪.",
        "ينشّط نحو 30 إنزيمًا نباتيًا، ويحفّز تخليق البروتينات والكربوهيدرات.",
        "يعيد توزيع الفوسفور من الأوراق القديمة إلى الأعضاء التناسلية، ويرفع محتوى السكريات والكلوروفيل.",
        "يعالج اصفرار الأوراق، والبقع الرمادية في الحبوب، والاصفرار المرقط في بنجر السكر.",
        "معدل الاستخدام: 0.5 – 2.0 لتر/هكتار رشًا ورقيًا، حسب المحصول ومرحلة النمو."
      ]},
    en:{ name:"Manganese – Phosphorus", tagline:"Anti-stress foliar blend",
      desc:"Fast-absorbed manganese and phosphorus that boost immunity and photosynthesis — especially effective on acidic soils.",
      tags:["Mn 13.9%","P 6.6%","N 2.7%"],
      full:[
        "Composition: Manganese 13.9%, Phosphorus 6.6%, Nitrogen 2.7%.",
        "Activates around 30 plant enzymes and drives protein and carbohydrate synthesis.",
        "Remobilizes phosphorus from old leaves to reproductive organs; raises sugar and chlorophyll content.",
        "Treats leaf yellowing, grey grain spot, and speckled yellowing in sugar beet.",
        "Rate: 0.5–2.0 L/ha as a foliar spray, depending on crop and growth stage."
      ]}
  },
  {
    img:"assets/photo-product/3.jpeg",
    ar:{ name:"سماد الحديد", tagline:"حديد مخلبي، امتصاص حتى 95٪",
      desc:"عنصر أساسي لتكوين الكلوروفيل والتنفس؛ يعالج الاصفرار بين العروق ويوقف تراجع النمو.",
      tags:["Fe 6.5٪","امتصاص 95٪"],
      full:[
        "حديد مخلبي بنسبة 6.5٪، مع أحماض أمينية بروتينية 5٪ وأحماض هيدروكسي كربوكسيلية 20٪.",
        "فعّال في التربة الكلسية وظروف الرطوبة العالية.",
        "يعالج الاصفرار بين العروق على الأوراق الصغيرة، وتوقف النمو، وموت الأوراق التدريجي.",
        "يرفع كفاءة التمثيل الضوئي والتنفس، ويخفض مستويات النترات في المحصول.",
        "معدل الاستخدام: 0.5 – 3 لتر/هكتار، كل 10–14 يومًا عند ظهور الأعراض."
      ]},
    en:{ name:"Iron Fertilizer", tagline:"Chelated iron, up to 95% uptake",
      desc:"Essential for chlorophyll formation and respiration — corrects interveinal yellowing and halts stunted growth.",
      tags:["Fe 6.5%","95% uptake"],
      full:[
        "6.5% chelated iron, with 5% protein amino acids and 20% hydroxy-carboxylic acids.",
        "Effective on calcareous soils and under high-moisture conditions.",
        "Treats interveinal chlorosis on young leaves, stalled growth, and progressive leaf death.",
        "Boosts photosynthesis and respiration efficiency; lowers nitrate levels in the crop.",
        "Rate: 0.5–3 L/ha every 10–14 days once symptoms appear."
      ]}
  },
  {
    img:"assets/photo-product/4.jpg",
    ar:{ name:"سماد الكالسيوم", tagline:"تقوية الأنسجة ومنع التشقق",
      desc:"تركيز عالٍ من الكالسيوم والنيتروجين يقوّي مناعة النبات ويمنع تعفن نهاية الزهرة وتشقق الثمار.",
      tags:["Ca 135غم/ل","N 80غم/ل"],
      full:[
        "التركيز: 135 غم/لتر كالسيوم، 80 غم/لتر نيتروجين، بامتصاص يصل إلى 95٪.",
        "يمنع تشقق الثمار وتعفنها، ويحسّن نمو الجذور وتوازن الماء داخل النبات.",
        "يعالج تشوّه الأوراق الجديدة، والبقع الصفراء، وتعفن نهاية الزهرة والنخر المر.",
        "يقلل من حموضة التربة ويحسّن بيئة النمو العامة.",
        "معدل الاستخدام: 1 – 3 لتر/هكتار كل 10–14 يومًا حسب المحصول."
      ]},
    en:{ name:"Calcium Fertilizer", tagline:"Stronger tissue, no fruit cracking",
      desc:"High calcium and nitrogen concentration that boosts plant immunity and prevents blossom-end rot and fruit cracking.",
      tags:["Ca 135g/L","N 80g/L"],
      full:[
        "Concentration: 135 g/L calcium, 80 g/L nitrogen, with up to 95% uptake.",
        "Prevents fruit cracking and rot; improves root growth and internal water balance.",
        "Treats new-leaf deformation, yellow spotting, blossom-end rot and bitter pit.",
        "Reduces soil acidity and improves the overall growing environment.",
        "Rate: 1–3 L/ha every 10–14 days depending on crop."
      ]}
  },
  {
    img:"assets/photo-product/5.jpeg",
    ar:{ name:"سماد الكبريت", tagline:"بروتين أعلى وجلوتين أفضل",
      desc:"عنصر متوسط أساسي يحفّز الأحماض الأمينية والكلوروفيل، مثالي للمحاصيل الزيتية والبقولية والحبوب.",
      tags:["SO₃ 70٪","N 10٪"],
      full:[
        "التركيب: ثالث أكسيد الكبريت SO₃ 70٪، نيتروجين 10٪.",
        "يرفع نسبة البروتين والجلوتين في الحبوب، ونسبة الزيت في البذور الزيتية.",
        "يحسّن امتصاص النيتروجين ويقلل فقده، ويرفع مقاومة الجفاف والأمراض.",
        "الأنسب لـ: الخضراوات الصليبية، البقوليات، المحاصيل الزيتية (اللفت، الكتان)، الحبوب.",
        "معدل الاستخدام: 0.5 – 3.0 لتر/هكتار حسب المحصول ومرحلة النمو."
      ]},
    en:{ name:"Sulfur Fertilizer", tagline:"Higher protein, better gluten",
      desc:"A key secondary nutrient that drives amino-acid and chlorophyll synthesis — ideal for oilseed, legume and grain crops.",
      tags:["SO₃ 70%","N 10%"],
      full:[
        "Composition: SO₃ 70%, Nitrogen 10%.",
        "Raises protein and gluten content in grain, and oil content in oilseed crops.",
        "Improves nitrogen uptake and cuts losses; increases drought and disease resistance.",
        "Best suited to: brassicas, legumes, oilseed crops (rapeseed, flax), and cereals.",
        "Rate: 0.5–3.0 L/ha depending on crop and growth stage."
      ]}
  },
  {
    img:"assets/photo-product/6.jpeg",
    ar:{ name:"مغنيسيوم وزنك مضاد للإجهاد", tagline:"صيغة متوازنة عالية الامتصاص",
      desc:"لعلاج نقص المغنيسيوم والزنك سريعًا، ورفع مقاومة النبات للجفاف والحرارة والأمراض.",
      tags:["MgO 6.8٪","Zn 6.8٪"],
      full:[
        "التركيبة: MgO 6.8٪، Zn 6.8٪، أحماض هيدروكسي كربوكسيلية 7.5٪، مع نسب من N وP₂O₅ وSO₃.",
        "علاج سريع لنقص المغنيسيوم والزنك، يحسّن التمثيل الضوئي وتخليق السكريات والبروتينات والفيتامينات.",
        "يرفع مقاومة النبات للجفاف والحرارة والأمراض، ويزيد الإنتاجية وجودة المحصول.",
        "معدل الاستخدام: 0.5 – 3.0 لتر/هكتار رشًا ورقيًا للمحاصيل الحقلية."
      ]},
    en:{ name:"Anti-Stress Mg-Zn", tagline:"Balanced, high-uptake formula",
      desc:"Rapidly corrects magnesium and zinc deficiency, and raises plant resistance to drought, heat and disease.",
      tags:["MgO 6.8%","Zn 6.8%"],
      full:[
        "Composition: MgO 6.8%, Zn 6.8%, 7.5% hydroxy-carboxylic acids, plus N, P₂O₅ and SO₃.",
        "Fast correction of magnesium and zinc deficiency; improves photosynthesis and sugar, protein and vitamin synthesis.",
        "Increases resistance to drought, heat and disease, and lifts yield and crop quality.",
        "Rate: 0.5–3.0 L/ha as a foliar spray for field crops."
      ]}
  },
  {
    img:"assets/photo-product/7.jpeg",
    ar:{ name:"سماد البوتاسيوم المعدني", tagline:"يزيد المحصول 10–35٪",
      desc:"تركيز عالٍ من البوتاسيوم مع عناصر مخلبية دقيقة، يقوّي المناعة ويطيل مدة تخزين المحصول.",
      tags:["K 152غم/ل","+10-35٪"],
      full:[
        "التركيبة: بوتاسيوم 15.2٪، فوسفور 14.2٪، نيتروجين 6.6٪، كبريت 4.6٪، وعناصر صغرى مخلبية (Mn, Cu, Zn, Fe, Mo, B, Se, Co).",
        "ينشّط التمثيل الغذائي والإنزيمات، ويعزز مقاومة الجفاف والصقيع والأمراض (البياض الدقيقي، الصدأ، العفن).",
        "مثالي للمراحل المتأخرة، قبل الحصاد بـ2–3 أسابيع، ومتوافق مع المبيدات والمستحضرات الحيوية.",
        "يزيد المحصول بنسبة 10–35٪، ويطيل مدة التخزين."
      ]},
    en:{ name:"Mineral Potassium", tagline:"Lifts yield by 10–35%",
      desc:"A high concentration of potassium with trace chelates that strengthens immunity and extends crop storage life.",
      tags:["K 152g/L","+10-35%"],
      full:[
        "Composition: Potassium 15.2%, Phosphorus 14.2%, Nitrogen 6.6%, Sulfur 4.6%, plus chelated micronutrients (Mn, Cu, Zn, Fe, Mo, B, Se, Co).",
        "Activates metabolism and enzymes; boosts resistance to drought, frost and disease (powdery mildew, rust, rot).",
        "Ideal for late growth stages, 2–3 weeks before harvest, and compatible with pesticides and biologicals.",
        "Increases yield by 10–35% and extends storage life."
      ]}
  },
  {
    img:"assets/photo-product/8.jpeg",
    ar:{ name:"سماد نيتروجيني فائق التركيز", tagline:"نمو خضري سريع وكثيف",
      desc:"لنمو خضري سريع وأوراق كثيفة نابضة بالحياة، ويدعم تعافي النبات من الإجهاد والجفاف والصقيع.",
      tags:["N 41.1٪"],
      full:[
        "التركيبة: نيتروجين 41.1٪، فوسفور 2.47٪، بوتاسيوم 4.11٪، وعناصر صغرى متكاملة (Zn, MgO, Cu, Fe, Mn, Mo, B, Co).",
        "يعزز النمو الخضري النشط، ويرفع الغلة ويحسّن جودة المحاصيل.",
        "مناسب للخضروات والفاكهة والتوت والعنب والزهور والمروج والنباتات المنزلية.",
        "الاستخدام: 15–30 مل لكل 10 لتر ماء، رشًا أو ريًا كل 7 إلى 15 يومًا."
      ]},
    en:{ name:"Super-Concentrated Nitrogen", tagline:"Fast, dense green growth",
      desc:"Drives rapid vegetative growth and dense, vibrant foliage, and helps plants recover from stress, drought and frost.",
      tags:["N 41.1%"],
      full:[
        "Composition: Nitrogen 41.1%, Phosphorus 2.47%, Potassium 4.11%, plus a full micronutrient set (Zn, MgO, Cu, Fe, Mn, Mo, B, Co).",
        "Drives active vegetative growth; raises yield and improves crop quality.",
        "Suited to vegetables, fruit, berries, grapes, flowers, lawns and houseplants.",
        "Use: 15–30 mL per 10 L water, sprayed or watered in every 7–15 days."
      ]}
  },
  {
    img:"assets/photo-product/9.jpg",
    ar:{ name:"السماد الشامل", tagline:"من البذرة حتى الحصاد",
      desc:"مزيج متكامل من الأحماض الأمينية والعناصر الكبرى والصغرى، مناسب لجميع المحاصيل في كل مراحل النمو.",
      tags:["أحماض أمينية 15٪"],
      full:[
        "يحتوي أحماضًا أمينية بنسبة 15٪، إلى جانب الكبريت والنيتروجين والمغنيسيوم والبوتاسيوم وعناصر صغرى متعددة.",
        "يحفّز النمو الخضري والزهري، ويخفف إجهاد الزراعة والنقل، ويسرّع النضج.",
        "يُستخدم لنقع البذور والدرنات، الرش الورقي، التغذية الجذرية، وتسميد الأشجار المثمرة وشجيرات التوت.",
        "حل اقتصادي شامل يغطي جميع أنواع المحاصيل من الربيع وحتى الحصاد."
      ]},
    en:{ name:"Universal Complex Fertilizer", tagline:"From seed to harvest",
      desc:"A complete blend of amino acids and macro/micro nutrients, suited to every crop at every growth stage.",
      tags:["15% amino acids"],
      full:[
        "Contains 15% amino acids, alongside sulfur, nitrogen, magnesium, potassium and multiple micronutrients.",
        "Stimulates vegetative and floral growth; eases transplant stress and speeds ripening.",
        "Used for seed/tuber soaking, foliar spraying, root feeding, and fertilizing fruit trees and berry bushes.",
        "A single economical solution covering every crop, spring through harvest."
      ]}
  },
  {
    img:"assets/photo-product/10.jpg",
    ar:{ name:"أكوادون مايكرو وكورا", tagline:"تقنية المصفوفة البوليمرية",
      desc:"أسمدة بوليمرية فائقة التركيز تحبس العناصر الغذائية وتطلقها تدريجيًا على مدى أسابيع.",
      tags:["تقنية بوليمرية","تحلل حيوي كامل"],
      full:[
        "تحبس المصفوفة البوليمرية العناصر الكبرى والصغرى وتحميها من التحلل المائي والأكسدة والأشعة فوق البنفسجية.",
        "تثبّت العناصر على سطح الورقة فلا تُغسل بالمطر، وتمنح امتصاصًا تدريجيًا مدته 14–20 يومًا.",
        "«أكوادون مايكرو»: عناصر صغرى ووسطى مخصصة لكل محصول. «كورا»: عناصر كبرى NPK بتركيبات NPK-1، NPK-2، فوسفور، وآزوت.",
        "تتحلل المصفوفة خلال 2–3 أسابيع إلى ثاني أكسيد الكربون والماء دون أي بقايا ضارة.",
        "نتائج ميدانية موثقة (2010–2026): زيادات إنتاج من 6٪ حتى 120٪ حسب المحصول — حبوب، بقوليات، بنجر سكر، بطاطس."
      ]},
    en:{ name:"Aquadon Micro & Cora", tagline:"Polymer-matrix technology",
      desc:"Ultra-concentrated polymer fertilizers that lock in nutrients and release them gradually over several weeks.",
      tags:["Polymer matrix","Fully biodegradable"],
      full:[
        "The polymer matrix encapsulates macro and micro nutrients, protecting them from hydrolysis, oxidation and UV.",
        "Nutrients bind to the leaf surface so rain won't wash them off, giving 14–20 days of gradual uptake.",
        "\"Aquadon Micro\": crop-specific micro/meso nutrients. \"Cora\": macro NPK line with NPK-1, NPK-2, Phosphorus and Nitrogen variants.",
        "The matrix fully biodegrades within 2–3 weeks into CO₂ and water, leaving no harmful residue.",
        "Documented field results (2010–2026): yield gains of 6–120% across grain, legume, sugar beet and potato crops."
      ]}
  },
  {
    img:"assets/photo-product/11.jpeg",
    ar:{ name:"NPK 18-18-18 السائل المركز", tagline:"تركيبة متوازنة بالكامل",
      desc:"نسب متساوية من النيتروجين والفوسفور والبوتاسيوم مع عناصر دقيقة مخلبية، امتصاص يصل إلى 95٪.",
      tags:["N 18","P 18","K 18"],
      full:[
        "نسب متساوية 18٪ لكل من N وP وK، إضافة إلى عناصر مخلبية (Fe, Zn, Cu, Mn, Mo, B, Se) والمغنيسيوم والكبريت.",
        "فعّال في الظروف القاسية (حرارة مرتفعة، جفاف)، ويعزز التمثيل الضوئي ونمو الجذور والكتلة الخضرية.",
        "يزيد الإنتاجية وجودة المحاصيل عبر تسميد ورقي متكامل.",
        "معدل الاستخدام: 1–5 لتر/هكتار، بمحلول عامل 100–300 لتر/هكتار."
      ]},
    en:{ name:"NPK 18-18-18 Liquid", tagline:"A fully balanced formula",
      desc:"Equal ratios of nitrogen, phosphorus and potassium with chelated micronutrients, absorbed at up to 95%.",
      tags:["N 18","P 18","K 18"],
      full:[
        "Equal 18% ratios of N, P and K, plus chelated micronutrients (Fe, Zn, Cu, Mn, Mo, B, Se), magnesium and sulfur.",
        "Effective under harsh conditions (high heat, drought); boosts photosynthesis, root growth and green mass.",
        "Increases yield and crop quality through complete foliar feeding.",
        "Rate: 1–5 L/ha, in a working solution of 100–300 L/ha."
      ]}
  },
  {
    img:"assets/photo-product/12.jpeg",
    ar:{ name:"سماد الفوسفور – إيزاغري", tagline:"تحفيز الجذور وتسريع النضج",
      desc:"فوسفور سائل عالي التركيز مع أحماض أمينية وعناصر مخلبية، يحفّز الجذور ويسرّع النضج والحصاد.",
      tags:["P₂O₅ 27.7٪"],
      full:[
        "التركيبة: P₂O₅ 27.7٪، N 9.7٪، K₂O 6.8٪، أحماض أمينية 2.0٪، عناصر صغرى مخلبية، مرطبات 1.0٪.",
        "يعالج نقص الفوسفور، ويحفّز نمو الجذور القوية والعمليات الأيضية والبناء الضوئي.",
        "يعزز مقاومة البرد والجفاف والأمراض، ويحسّن تكوين البذور والدرنات.",
        "يزيد الإنتاجية بمقدار 5–10 سنتارات/هكتار.",
        "الأنسب لـ: البطاطس، الحبوب، اللفت، بنجر السكر، عباد الشمس، الذرة."
      ]},
    en:{ name:"Phosphorus – Izagri", tagline:"Root power, faster ripening",
      desc:"A high-concentration liquid phosphorus with amino acids and chelates that drives root growth and speeds ripening.",
      tags:["P₂O₅ 27.7%"],
      full:[
        "Composition: P₂O₅ 27.7%, N 9.7%, K₂O 6.8%, 2.0% amino acids, chelated micronutrients, 1.0% wetting agents.",
        "Corrects phosphorus deficiency; drives strong root growth, metabolism and photosynthesis.",
        "Improves cold, drought and disease resistance, and seed/tuber formation.",
        "Increases yield by 5–10 centners/ha.",
        "Best suited to: potato, cereals, rapeseed, sugar beet, sunflower, and corn."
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
      { ar:{ when:"مرحلة التفريع", title:"بناء الأشطاء", text:"المنغنيز والفوسفور يزيدان عدد الأشطاء المثمرة، وهو ما يحدد عدد السنابل لاحقًا." },
        en:{ when:"Tillering", title:"Building tillers", text:"Manganese and phosphorus raise the number of productive tillers, which sets your final ear count." },
        picks:[ {p:1, rate:{ ar:"0.5–2 ل/هـ", en:"0.5–2 L/ha" }} ] },
      { ar:{ when:"الاستطالة", title:"تقوية الساق", text:"الكبريت يرفع البروتين، والسيليكون يصلّب الساق فيقلل الرقاد قبل الحصاد." },
        en:{ when:"Stem elongation", title:"Strengthening the stem", text:"Sulfur lifts protein while silicon stiffens the stem, cutting lodging before harvest." },
        picks:[ {p:4, rate:{ ar:"0.5–3 ل/هـ", en:"0.5–3 L/ha" }}, {p:0, rate:{ ar:"رش ورقي", en:"foliar spray" }} ] },
      { ar:{ when:"طرد السنابل", title:"حماية الإزهار", text:"البوتاسيوم يرفع مقاومة الأمراض في أخطر مرحلة، ويحسّن امتلاء الحبة." },
        en:{ when:"Heading", title:"Protecting flowering", text:"Potassium raises disease resistance at the most vulnerable stage and improves grain fill." },
        picks:[ {p:6, rate:{ ar:"1–3 ل/هـ", en:"1–3 L/ha" }} ] },
      { ar:{ when:"امتلاء الحبة", title:"رفع الجلوتين", text:"تغذية متوازنة أخيرة ترفع وزن الألف حبة ونسبة الجلوتين والبروتين." },
        en:{ when:"Grain fill", title:"Raising gluten", text:"A final balanced feed lifts thousand-grain weight, gluten and protein." },
        picks:[ {p:10, rate:{ ar:"1–5 ل/هـ", en:"1–5 L/ha" }} ] }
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
      { ar:{ when:"التفريع", title:"زيادة الأشطاء", text:"تغذية متوازنة في الماء الدافئ تضاعف عدد الأشطاء المنتجة." },
        en:{ when:"Tillering", title:"More tillers", text:"Balanced feeding in warm water multiplies the number of productive tillers." },
        picks:[ {p:10, rate:{ ar:"1–5 ل/هـ", en:"1–5 L/ha" }} ] },
      { ar:{ when:"الطرد", title:"تصليب الساق", text:"أهم مرحلة في الأرز: السيليكون يمنع الرقاد الذي يفقدكم جزءًا من المحصول عند الحصاد." },
        en:{ when:"Panicle initiation", title:"Stem stiffening", text:"The critical rice stage: silicon prevents the lodging that costs you yield at harvest." },
        picks:[ {p:0, rate:{ ar:"1–2 ل/هـ", en:"1–2 L/ha" }}, {p:6, rate:{ ar:"1–3 ل/هـ", en:"1–3 L/ha" }} ] },
      { ar:{ when:"امتلاء الحبة", title:"جودة الحبة", text:"البوتاسيوم يرفع نسبة الحبوب الكاملة ويقلل الكسر عند التبييض." },
        en:{ when:"Grain fill", title:"Grain quality", text:"Potassium raises the whole-grain share and reduces breakage during milling." },
        picks:[ {p:6, rate:{ ar:"1–3 ل/هـ", en:"1–3 L/ha" }} ] }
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
        picks:[ {p:7, rate:{ ar:"1–3 ل/هـ", en:"1–3 L/ha" }} ] },
      { ar:{ when:"بداية التدرن", title:"تحفيز عقد الدرنات", text:"الفوسفور في هذه النافذة الضيقة يحدد عدد الدرنات لكل نبات." },
        en:{ when:"Tuber initiation", title:"Setting tuber count", text:"Phosphorus in this narrow window sets how many tubers each plant forms." },
        picks:[ {p:11, rate:{ ar:"1–2 ل/هـ", en:"1–2 L/ha" }} ] },
      { ar:{ when:"تضخيم الدرنات", title:"زيادة الحجم والنشا", text:"البوتاسيوم يضخّم الدرنة ويرفع النشا ويطيل التخزين بعد الحصاد." },
        en:{ when:"Tuber bulking", title:"Size and starch", text:"Potassium bulks the tuber, raises starch and extends post-harvest storage." },
        picks:[ {p:6, rate:{ ar:"2–3 ل/هـ", en:"2–3 L/ha" }} ] }
    ]
  },
  {
    gain:"+53%",
    ar:{ name:"الطماطم والخضروات", note:"برنامج المحاصيل الثمرية، يركّز على الكالسيوم لمنع تعفن نهاية الزهرة." },
    en:{ name:"Tomato & Vegetables", note:"A fruiting-crop program centred on calcium to prevent blossom-end rot." },
    stages:[
      { ar:{ when:"بعد الشتل", title:"تجاوز صدمة الشتل", text:"الأحماض الأمينية تقصّر فترة التوقف بعد النقل وتسرّع التجذير." },
        en:{ when:"After transplant", title:"Beating transplant shock", text:"Amino acids shorten the post-transplant stall and speed rooting." },
        picks:[ {p:8, rate:{ ar:"2–3 ل/هـ", en:"2–3 L/ha" }} ] },
      { ar:{ when:"ما قبل الإزهار", title:"تجهيز العقد", text:"المغنيسيوم والزنك يرفعان عدد الأزهار المتكوّنة ويقلّلان تساقطها." },
        en:{ when:"Pre-flowering", title:"Preparing fruit set", text:"Magnesium and zinc raise flower count and reduce blossom drop." },
        picks:[ {p:5, rate:{ ar:"1–2 ل/هـ", en:"1–2 L/ha" }} ] },
      { ar:{ when:"العقد والإثمار", title:"منع تعفن نهاية الزهرة", text:"الكالسيوم هنا ليس اختياريًا: هو الفرق بين ثمرة سليمة وأخرى تُرمى." },
        en:{ when:"Fruit set", title:"Preventing blossom-end rot", text:"Calcium here isn't optional: it's the difference between a sound fruit and a discarded one." },
        picks:[ {p:3, rate:{ ar:"1–3 ل/هـ", en:"1–3 L/ha" }} ] },
      { ar:{ when:"النضج", title:"اللون والطعم والتخزين", text:"البوتاسيوم يرفع السكريات واللون، ويطيل عمر الثمرة على الرف." },
        en:{ when:"Ripening", title:"Colour, taste, shelf life", text:"Potassium lifts sugars and colour, and extends shelf life." },
        picks:[ {p:6, rate:{ ar:"1–3 ل/هـ", en:"1–3 L/ha" }} ] }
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
      { ar:{ when:"3 أوراق حقيقية", title:"دعم مبكر", text:"المغنيسيوم والزنك يمنعان الاصفرار المبكر ويدعمان بناء العقد." },
        en:{ when:"3 true leaves", title:"Early support", text:"Magnesium and zinc prevent early yellowing and support nodule formation." },
        picks:[ {p:5, rate:{ ar:"0.5–2 ل/هـ", en:"0.5–2 L/ha" }} ] },
      { ar:{ when:"بداية الإزهار", title:"تثبيت الأزهار", text:"الكبريت ضروري لتخليق البروتين في البقوليات تحديدًا." },
        en:{ when:"Early flowering", title:"Holding flowers", text:"Sulfur is essential for protein synthesis in legumes specifically." },
        picks:[ {p:4, rate:{ ar:"1–3 ل/هـ", en:"1–3 L/ha" }} ] },
      { ar:{ when:"ملء القرون", title:"وزن الحبة", text:"الفوسفور يرفع عدد الحبوب في القرن ووزنها النهائي." },
        en:{ when:"Pod fill", title:"Seed weight", text:"Phosphorus raises seeds per pod and final seed weight." },
        picks:[ {p:11, rate:{ ar:"1–2 ل/هـ", en:"1–2 L/ha" }} ] }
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
      { ar:{ when:"4–6 أوراق", title:"علاج الاصفرار المرقط", text:"المنغنيز يعالج الاصفرار المرقط الشائع في بنجر السكر تحديدًا." },
        en:{ when:"4–6 leaves", title:"Treating speckled yellows", text:"Manganese treats the speckled yellowing common specifically in sugar beet." },
        picks:[ {p:1, rate:{ ar:"1–2 ل/هـ", en:"1–2 L/ha" }} ] },
      { ar:{ when:"إغلاق الصفوف", title:"بناء الكتلة الخضرية", text:"الكبريت والنيتروجين يبنيان الأوراق التي ستصنع السكر." },
        en:{ when:"Row closure", title:"Building canopy", text:"Sulfur and nitrogen build the leaves that will manufacture the sugar." },
        picks:[ {p:4, rate:{ ar:"2–3 ل/هـ", en:"2–3 L/ha" }} ] },
      { ar:{ when:"تراكم السكر", title:"رفع نسبة السكر", text:"البوتاسيوم في آخر 3 أسابيع هو ما يحدد نسبة السكر عند التوريد." },
        en:{ when:"Sugar accumulation", title:"Raising sugar content", text:"Potassium in the final 3 weeks is what sets your sugar percentage at delivery." },
        picks:[ {p:6, rate:{ ar:"2–3 ل/هـ", en:"2–3 L/ha" }} ] }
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
        picks:[ {p:4, rate:{ ar:"1–3 ل/هـ", en:"1–3 L/ha" }} ] },
      { ar:{ when:"قبل الإزهار", title:"حماية القرص", text:"البورون والزنك يمنعان تشوّه القرص وفراغ مركزه." },
        en:{ when:"Pre-flowering", title:"Protecting the head", text:"Boron and zinc prevent head deformation and hollow centres." },
        picks:[ {p:5, rate:{ ar:"1–2 ل/هـ", en:"1–2 L/ha" }} ] },
      { ar:{ when:"امتلاء البذور", title:"رفع نسبة الزيت", text:"تغذية متوازنة أخيرة ترفع وزن البذرة ونسبة الزيت فيها." },
        en:{ when:"Seed fill", title:"Lifting oil content", text:"A final balanced feed raises seed weight and oil percentage." },
        picks:[ {p:10, rate:{ ar:"2–3 ل/هـ", en:"2–3 L/ha" }} ] }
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

  const add = document.createElement("article");
  add.className = "product-card add-card";
  add.setAttribute("data-reveal","");
  add.innerHTML = `
    <div class="plus">+</div>
    <h3>${lang === "ar" ? "منتج جديد قريبًا" : "New product soon"}</h3>
    <p>${lang === "ar"
      ? "الكتالوج قابل للتوسّع — راسلونا لإضافة منتجكم القادم."
      : "The catalog keeps growing — contact us to add your next product."}</p>`;
  grid.appendChild(add);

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
  slider.style.transform = `translateX(${a.left - w.left - 4}px)`;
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
