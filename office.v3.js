/* قسم الوظيفة المكتبية عن بُعد — بنك الأسئلة. أضف نموذجًا جديدًا بـregisterBank("office", {...}) */
(function(){
registerBank("office", {
 id: "o1",
 title: "Excel وجداول البيانات",
 desc: "الدوال الأساسية (VLOOKUP/COUNTIF)، المراجع النسبية والمطلقة، التحقق من البيانات، وإزالة التكرار وتنظيف البيانات.",
 minutes: 18, pass: 70,
 src: { label: "Microsoft Support — Excel", url: "https://support.microsoft.com/en-us/excel/functions/vlookup-function" },
 questions: [
 { q: "فى VLOOKUP، ماذا تعنى القيمة 0 أو FALSE فى الوسيط الأخير؟", o: [
   "مطابقة تامة (exact match)",
   "مطابقة تقريبية",
   "البحث من اليمين إلى اليسار",
   "إرجاع أول عمود بدلًا من العمود المطلوب" ], a: 0,
   e: "توثيق Microsoft: الوسيط الأخير يحدد مطابقة تقريبية (1/TRUE) أو تامة (0/FALSE)، والمطابقة التامة هى المطلوبة فى البحث عن قيم محددة.",
   s: "VLOOKUP function", u: "https://support.microsoft.com/en-us/excel/functions/vlookup-function" },

 { q: "فى =VLOOKUP(القيمة، النطاق، رقم العمود، 0)، من أين يُحسب رقم العمود؟", o: [
   "من أول عمود داخل النطاق المحدد، لا من أول عمود فى ورقة العمل",
   "من العمود A دائمًا",
   "من آخر عمود فى الورقة",
   "من الخلية النشطة" ], a: 0,
   e: "VLOOKUP يبحث فى العمود الأول من النطاق ويعيد القيمة من رقم العمود المطلوب داخل النطاق نفسه.",
   s: "VLOOKUP function", u: "https://support.microsoft.com/en-us/excel/functions/vlookup-function" },

 { q: "ما الميزتان الأساسيتان لـXLOOKUP مقارنة بـVLOOKUP كما تذكرهما Microsoft؟", o: [
   "يعمل فى أى اتجاه، ويعيد المطابقة التامة افتراضيًا",
   "أسرع لكنه يعمل على عمود واحد فقط",
   "لا يحتاج نطاق بحث",
   "يعمل فى جداول Pivot فقط" ], a: 0,
   e: "Microsoft توصى بـXLOOKUP كنسخة محسّنة من VLOOKUP: تعمل فى أى اتجاه وتُرجع المطابقة التامة افتراضيًا.",
   s: "VLOOKUP function — Tip", u: "https://support.microsoft.com/en-us/excel/functions/vlookup-function" },

 { q: "ما الصيغة الصحيحة لـCOUNTIF؟", o: [
   "=COUNTIF(range, criteria)",
   "=COUNTIF(criteria, range)",
   "=COUNTIF(range)",
   "=COUNT(range, criteria)" ], a: 0,
   e: "التوثيق: =COUNTIF(أين تبحث؟، عمّا تبحث؟) أى COUNTIF(range, criteria)، وتُستخدم لعدّ الخلايا التى تحقق شرطًا.",
   s: "Use the COUNTIF function", u: "https://support.microsoft.com/en-us/excel/get-started/use-the-countif-function-in-microsoft-excel" },

 { q: "لعدّ عدد مرات ظهور مدينة معينة فى قائمة عملاء، أى صيغة تستخدم؟", o: [
   "=COUNTIF(A2:A100,\"London\")",
   "=SUM(A2:A100)",
   "=COUNT(A2:A100)",
   "=VLOOKUP(\"London\",A2:A100,1,0)" ], a: 0,
   e: "COUNTIF تعدّ الخلايا المطابقة لمعيار نصى، ومثال Microsoft نفسه: =COUNTIF(A2:A5,\"London\").",
   s: "Use the COUNTIF function", u: "https://support.microsoft.com/en-us/excel/get-started/use-the-countif-function-in-microsoft-excel" },

 { q: "عند نسخ الصيغة =B4*C4 من D4 إلى D5، ماذا تصبح؟", o: [
   "=B5*C5، لأن المراجع نسبية وتتغير مع موضع النسخ",
   "=B4*C4 بلا تغيير",
   "=$B$4*$C$4",
   "=B4*C5 فقط" ], a: 0,
   e: "التوثيق: المرجع النسبى يتغير عند النسخ؛ فنسخ =B4*C4 من D4 إلى D5 يعطى =B5*C5.",
   s: "Switch between relative, absolute, and mixed references", u: "https://support.microsoft.com/en-us/excel/switch-between-relative-absolute-and-mixed-references" },

 { q: "ماذا يفعل $ فى المرجع $A$1 عند نسخ الصيغة؟", o: [
   "يثبّت العمود والصف معًا فلا يتغير المرجع",
   "يثبّت الصف فقط",
   "يثبّت العمود فقط",
   "يجعل الخلية نصًا" ], a: 0,
   e: "المرجع المطلق $A$1 يحتفظ بالعمود والصف عند النسخ؛ والمرجع المختلط $A1 يثبّت العمود فقط وA$1 يثبّت الصف فقط.",
   s: "Switch between relative, absolute, and mixed references", u: "https://support.microsoft.com/en-us/excel/switch-between-relative-absolute-and-mixed-references" },

 { q: "ما وظيفة Data Validation فى Excel؟", o: [
   "تقييد نوع البيانات أو القيم التى يدخلها المستخدم فى خلية، مثل قائمة منسدلة بقيم محددة",
   "حساب المجاميع تلقائيًا",
   "تحويل الجدول إلى PivotTable",
   "حذف الصفوف المكررة" ], a: 0,
   e: "التوثيق: تُستخدم Data Validation لتقييد نوع البيانات أو القيم التى تُدخل فى خلية، مثل قائمة منسدلة.",
   s: "Apply data validation to cells", u: "https://support.microsoft.com/en-us/excel/get-started/apply-data-validation-to-cells" },

 { q: "من أين تُطبَّق Data Validation فى Excel؟", o: [
   "Data > Data Validation، ثم تبويب Settings واختيار Allow (Whole Number، Decimal، List …)",
   "Home > Format Cells",
   "Insert > Table",
   "Review > Protect Sheet" ], a: 0,
   e: "التوثيق: حدد الخلايا ثم Data > Data Validation، وفى تبويب Settings اختر تحت Allow نوع القيد (Whole Number، Decimal، List …).",
   s: "Apply data validation to cells", u: "https://support.microsoft.com/en-us/excel/get-started/apply-data-validation-to-cells" },

 { q: "قبل استخدام Remove Duplicates، ما الإجراء الصحيح؟", o: [
   "أخذ نسخة احتياطية، لأن الحذف نهائى ولا يمكن التراجع عنه بسهولة",
   "حذف كل الصيغ أولًا",
   "تحويل النطاق إلى نص",
   "إغلاق الملف وإعادة فتحه" ], a: 0,
   e: "توثيق Microsoft: عند استخدام Remove Duplicates تُحذف البيانات المكررة نهائيًا، ولذلك يُنصح بأخذ نسخة قبل التنفيذ.",
   s: "Find and remove duplicates", u: "https://support.microsoft.com/en-us/excel/find-and-remove-duplicates" },

 { q: "كيف تُبرز القيم المكررة للمراجعة قبل حذفها؟", o: [
   "Home > Conditional Formatting > Highlight Cells Rules > Duplicate Values",
   "Data > Sort",
   "Formulas > Calculate Now",
   "View > Freeze Panes" ], a: 0,
   e: "التوثيق: Conditional Formatting ثم Highlight Cells Rules ثم Duplicate Values لتظليل التكرارات ومراجعتها قبل قرار الحذف.",
   s: "Find and remove duplicates", u: "https://support.microsoft.com/en-us/excel/find-and-remove-duplicates" },

 { q: "ما المشكلة التى تعالجها TRIM فى البيانات المستوردة؟", o: [
   "المسافات الزائدة التى تجعل القيم المتطابقة تبدو مختلفة",
   "الخلايا الفارغة تمامًا",
   "الصيغ التى تحتوى أخطاء #REF!",
   "الأعمدة المخفية" ], a: 0,
   e: "Microsoft تذكر أن المسافات الزائدة والحروف غير المرئية تجعل البيانات تبدو غير نظيفة وتُفسد المطابقة؛ وTRIM/CLEAN من أدوات التنظيف الأساسية.",
   s: "Top ten ways to clean your data", u: "https://support.microsoft.com/en-us/excel/top-ten-ways-to-clean-your-data" }
 ]
});
})();
(function(){


registerBank("office", {
 id: "o2",
 title: "البريد والتواصل الكتابى",
 desc: "الوضوح والإيجاز، اللغة البسيطة بدل المصطلحات، الأرقام فى النص، والحياد اللغوى فى المراسلات.",
 minutes: 15, pass: 70,
 src: { label: "Microsoft Writing Style Guide", url: "https://learn.microsoft.com/en-us/style-guide/welcome/" },
 questions: [
 { q: "ما قاعدة «اكتب كما تتكلم» فى دليل Microsoft؟", o: [
   "تجنب المصطلحات المعقدة واللغة التقنية الزائدة، واقرأ النص بصوت عالٍ ليكون كالحوار",
   "استخدم أكبر عدد من المصطلحات التقنية لإظهار الخبرة",
   "اكتب جملك طويلة لتشمل كل التفاصيل",
   "استخدم لغة رسمية ثقيلة دائمًا" ], a: 0,
   e: "الدليل: اكتب كما تتكلم، واقرأ النص بصوت عالٍ، وتجنب المصطلحات واللغة التقنية المعقدة، ليبدو كحوار ودّى.",
   s: "Top 10 tips — Write like you speak", u: "https://learn.microsoft.com/en-us/style-guide/top-10-tips-style-voice" },

 { q: "ما المقصود بـ«أفكار أكبر وكلمات أقل»؟", o: [
   "الأقصر أفضل ما دام المعنى كاملًا",
   "حذف نصف المعلومات المهمة",
   "استخدام كلمات طويلة قليلة العدد",
   "تقسيم كل جملة إلى كلمتين" ], a: 0,
   e: "الدليل: «Shorter is always better» — الإيجاز مطلوب ما دام المعنى واصلًا.",
   s: "Top 10 tips — Use bigger ideas, fewer words", u: "https://learn.microsoft.com/en-us/style-guide/top-10-tips-style-voice" },

 { q: "لماذا يُنصح باستخدام الاختصارات مثل it's وyou'll فى المراسلات؟", o: [
   "لأنها تُضفى ودًّا وطبيعية على النص",
   "لأنها تختصر المسافة فقط",
   "لأنها إلزامية فى كل اللغات",
   "لأنها تمنع الأخطاء الإملائية" ], a: 0,
   e: "الدليل: استخدم الاختصارات مثل it's وyou'll وwe're لإضفاء الودّ (Project friendliness).",
   s: "Top 10 tips — Project friendliness", u: "https://learn.microsoft.com/en-us/style-guide/top-10-tips-style-voice" },

 { q: "كيف تُعاد صياغة رسالة تقنية غامضة مثل Invalid ID؟", o: [
   "بصياغة توضح المطلوب: You need an ID that looks like this: someone@example.com",
   "بزيادة كلمة error قبل الرسالة",
   "بإضافة رقم كود الخطأ فقط",
   "بتركها كما هى لأنها دقيقة" ], a: 0,
   e: "الدليل يعطى هذا المثال نفسه: استبدل Invalid ID بصياغة تخبر المستخدم بما يحتاجه بالضبط.",
   s: "Top 10 tips — Write like you speak", u: "https://learn.microsoft.com/en-us/style-guide/top-10-tips-style-voice" },

 { q: "كيف تُكتب الأرقام فى متن النص حسب دليل Microsoft؟", o: [
   "بالحروف من صفر إلى تسعة، وبالأرقام من 10 فأكثر",
   "بالأرقام دائمًا",
   "بالحروف دائمًا",
   "بالأرقام من صفر إلى تسعة وبالحروف بعدها" ], a: 0,
   e: "الدليل: فى متن النص تُكتب الأعداد الكاملة من zero إلى nine بالحروف، وتُستخدم الأرقام من 10 فأكثر.",
   s: "Numbers — Numerals vs. words", u: "https://learn.microsoft.com/en-us/style-guide/numbers" },

 { q: "هل تبدأ جملة برقم؟", o: [
   "لا، يُعاد صياغة الجملة بحيث لا تبدأ برقم",
   "نعم، الرقم فى البداية أوضح",
   "نعم، إذا كان الرقم أكبر من 10",
   "نعم، فى العناوين فقط" ], a: 0,
   e: "دليل Microsoft: لا تبدأ الجملة برقم (Don't start a sentence with a numeral)؛ تُعاد الصياغة بدلًا من ذلك.",
   s: "Numbers — Numerals vs. words", u: "https://learn.microsoft.com/en-us/style-guide/numbers" },

 { q: "إذا احتاج أحد عناصر القائمة رقمًا، فماذا تفعل ببقية العناصر من النوع نفسه؟", o: [
   "تستخدم الأرقام لكل العناصر من النوع نفسه للاتساق",
   "تترك الباقى بالحروف",
   "تحذف العناصر التى بلا أرقام",
   "تستخدم الحروف للجميع" ], a: 0,
   e: "الدليل: إذا احتاج عنصر واحد رقمًا، استخدم الأرقام لكل العناصر الأخرى من النوع نفسه (مثل: One article has 16 pages, one has 7 pages…).",
   s: "Numbers — Numerals vs. words", u: "https://learn.microsoft.com/en-us/style-guide/numbers" },

 { q: "عندما يظهر رقمان مختلفان فى جملة واحدة، ما القاعدة؟", o: [
   "استخدم رقمًا لأحدهما وكلمة للآخر، مثل fifteen 20-page articles",
   "استخدم الحروف للاثنين",
   "استخدم الأرقام للاثنين",
   "احذف أحدهما" ], a: 0,
   e: "الدليل: عند اجتماع رقمين يعبّران عن شيئين مختلفين، يُكتب أحدهما بالأرقام والآخر بالحروف.",
   s: "Numbers — Numerals vs. words", u: "https://learn.microsoft.com/en-us/style-guide/numbers" },

 { q: "أى بديل محايد لغويًا يذكره الدليل بدلًا من chairman؟", o: [
   "chair أو moderator",
   "boss",
   "head man",
   "manager man" ], a: 0,
   e: "دليل Microsoft للتواصل المحايد: استخدم chair أو moderator بدلًا من chairman، وأشكالًا مثل sales representative بدل salesman.",
   s: "Bias-free communication", u: "https://learn.microsoft.com/en-us/style-guide/bias-free-communication" },

 { q: "لماذا يُفضَّل تجنب التعبيرات الاصطلاحية (idioms) فى المراسلات الدولية؟", o: [
   "لأن كثيرًا من القراء ليست الإنجليزية لغتهم الأولى، وقد تُترجم التعبيرات ترجمة حرفية غير مفهومة",
   "لأنها أطول من اللازم",
   "لأنها تُعد أخطاء نحوية",
   "لأن البريد الإلكترونى لا يقبلها" ], a: 0,
   e: "دليل التواصل الدولى: من الآمن افتراض أن المحتوى سيُقرأ فى بلاد كثيرة ولقراء لغتهم الأولى ليست الإنجليزية، فتُكتب لغة واضحة قابلة للترجمة.",
   s: "Global communications", u: "https://learn.microsoft.com/en-us/style-guide/global-communications/" }
 ]
});

registerBank("office", {
 id: "o3",
 title: "إدخال البيانات ودقّتها",
 desc: "منع الأخطاء قبل حدوثها، توحيد الصيغ، التحقق من المدخلات، والتعامل الآمن مع التكرار والبيانات المستوردة.",
 minutes: 15, pass: 70,
 src: { label: "Microsoft Support — Excel", url: "https://support.microsoft.com/en-us/excel/get-started/apply-data-validation-to-cells" },
 questions: [
 { q: "ما أفضل طريقة لمنع إدخال حالة غير مسموح بها فى عمود «الحالة»؟", o: [
   "تقييد العمود بقيم محددة عبر Data Validation (قائمة منسدلة)",
   "كتابة تعليمات فى خلية مجاورة",
   "مراجعة العمود يدويًا كل يوم",
   "تلوين العمود بلون تحذيرى" ], a: 0,
   e: "توثيق Microsoft يعرض المثال نفسه: تقييد عمود بقيم حالة محددة عبر Data Validation لمنع المدخلات غير الصحيحة.",
   s: "Apply data validation to cells", u: "https://support.microsoft.com/en-us/excel/get-started/apply-data-validation-to-cells" },

 { q: "أى نوع قيد فى Data Validation يمنع إدخال كسور عشرية فى خانة عدد القطع؟", o: [
   "Whole Number",
   "Decimal",
   "Text Length",
   "Date" ], a: 0,
   e: "خيار Whole Number يقيد الخلية بقبول أعداد صحيحة فقط، أما Decimal فيسمح بالكسور.",
   s: "Apply data validation to cells", u: "https://support.microsoft.com/en-us/excel/get-started/apply-data-validation-to-cells" },

 { q: "ما الخطر الأساسى فى Remove Duplicates؟", o: [
   "أن الحذف نهائى، فيجب أخذ نسخة احتياطية قبل التنفيذ",
   "أنه يغيّر ألوان الورقة",
   "أنه يحذف الصيغ فقط",
   "أنه يعمل على عمود واحد فقط" ], a: 0,
   e: "التوثيق: البيانات المكررة تُحذف نهائيًا عند استخدام Remove Duplicates، ولذلك يُنصح بالنسخ الاحتياطى أولًا.",
   s: "Find and remove duplicates", u: "https://support.microsoft.com/en-us/excel/find-and-remove-duplicates" },

 { q: "قبل حذف التكرارات، كيف تراجعها بصريًا؟", o: [
   "بتظليلها عبر Conditional Formatting > Highlight Cells Rules > Duplicate Values",
   "بتصفيتها عبر Sort Z to A",
   "بإخفاء العمود",
   "بتحويل الجدول إلى PivotTable" ], a: 0,
   e: "Microsoft توصى بتظليل التكرارات عبر Conditional Formatting لمراجعتها وتقرير الحذف من عدمه.",
   s: "Find and remove duplicates", u: "https://support.microsoft.com/en-us/excel/find-and-remove-duplicates" },

 { q: "لماذا تُفسد المسافات الزائدة دقة مطابقة الأسماء؟", o: [
   "لأن القيمتين تبدوان مختلفتين رغم تطابقهما الظاهرى",
   "لأنها تزيد حجم الملف",
   "لأنها تُلغى الصيغ",
   "لأنها تغيّر نوع العمود" ], a: 0,
   e: "المسافات الزائدة والحروف غير المرئية تجعل البيانات تبدو غير نظيفة وتُفسد المطابقة، وتُعالج بـTRIM وCLEAN.",
   s: "Top ten ways to clean your data", u: "https://support.microsoft.com/en-us/excel/top-ten-ways-to-clean-your-data" },

 { q: "ما المشكلة الشائعة فى البيانات المستوردة من قاعدة بيانات أو ملف نصى؟", o: [
   "اختلاف الصيغة والنوع عن المطلوب، فتحتاج تنظيفًا قبل التحليل",
   "أنها لا تحتوى أرقامًا",
   "أنها تُحذف تلقائيًا",
   "أنها لا تقبل الصيغ إطلاقًا" ], a: 0,
   e: "التوثيق: لا تتحكم دائمًا فى صيغة ونوع البيانات المستوردة من قاعدة بيانات أو ملف نصى أو صفحة ويب، فتحتاج تنظيفًا قبل التحليل.",
   s: "Top ten ways to clean your data", u: "https://support.microsoft.com/en-us/excel/top-ten-ways-to-clean-your-data" },

 { q: "أى إجراء يقلل أخطاء الإدخال فى جدول يسجّل فيه أكثر من شخص؟", o: [
   "قوالب وقوائم منسدلة موحدة بدلًا من الكتابة الحرة",
   "ترك الخلايا حرة لتسهيل العمل",
   "استخدام ألوان مختلفة لكل شخص",
   "إدخال البيانات فى أعمدة متجاورة" ], a: 0,
   e: "القوائم المنسدلة وتقييد القيم عبر Data Validation تمنع الاختلافات فى الكتابة وتوحّد الصيغ بين المدخلين.",
   s: "Apply data validation to cells", u: "https://support.microsoft.com/en-us/excel/get-started/apply-data-validation-to-cells" },

 { q: "ما القيد الذى يمنع إدخال تاريخ بصيغة غير مفهومة فى عمود التواريخ؟", o: [
   "Data Validation بقيد Date مع حد أدنى وأقصى",
   "Conditional Formatting",
   "Freeze Panes",
   "Remove Duplicates" ], a: 0,
   e: "Data Validation تتيح قيد القيمة كتاريخ (Date) بحدود دنيا وعليا، فيُرفض ما ليس تاريخًا صحيحًا داخل النطاق.",
   s: "Apply data validation to cells", u: "https://support.microsoft.com/en-us/excel/get-started/apply-data-validation-to-cells" },

 { q: "فى أى حالة لا يستطيع Excel تظليل التكرارات بـConditional Formatting؟", o: [
   "فى منطقة Values داخل PivotTable",
   "فى الأعمدة المخفية",
   "فى الأوراق المحمية بكلمة سر",
   "فى الجداول المسماة" ], a: 0,
   e: "توثيق Microsoft: لا يستطيع Excel تظليل التكرارات فى منطقة Values بتقرير PivotTable.",
   s: "Find and remove duplicates — Note", u: "https://support.microsoft.com/en-us/excel/find-and-remove-duplicates" },

 { q: "بعد تنظيف بيانات مستوردة، ما الخطوة التى تثبت أن العدد الإجمالى لم يتغير خطأً؟", o: [
   "مقارنة عدد الصفوف ومجاميع الأعمدة قبل التنظيف وبعده",
   "إعادة تنسيق الألوان",
   "إضافة عمود جديد",
   "حفظ الملف بصيغة CSV" ], a: 0,
   e: "التحقق من الإجماليات وعدد الصفوف قبل وبعد التنظيف يكشف أى حذف غير مقصود، خصوصًا بعد Remove Duplicates الذى يحذف نهائيًا.",
   s: "Find and remove duplicates", u: "https://support.microsoft.com/en-us/excel/find-and-remove-duplicates" }
 ]
});
})();
(function(){


registerBank("office", {
 id: "o4",
 title: "إدارة الوقت وتتبّع المهام",
 desc: "بناء قوائم المهام، تواريخ الاستحقاق والتذكيرات، تقسيم المهمة إلى خطوات، الأهمية والوسوم، ونقل المهام بين القوائم.",
 minutes: 15, pass: 70,
 src: { label: "Microsoft Support — Microsoft To Do", url: "https://support.microsoft.com/en-us/todo/managing-tasks-in-microsoft-to-do" },
 questions: [
 { q: "من أين تُضاف مهمة جديدة فى Microsoft To Do؟", o: [
   "من حقل Add a task فى أى قائمة، ثم Enter فتُضاف أسفل القائمة",
   "من قائمة Settings فقط",
   "من شاشة البريد الإلكترونى فقط",
   "من لوحة المفاتيح بالضغط على F2" ], a: 0,
   e: "التوثيق: يمكن إنشاء مهمة من حقل + Add a task فى أى من قوائمك، وبعد كتابة العنوان والضغط على Enter تُضاف المهمة أسفل القائمة.",
   s: "Create, edit, delete, and restore tasks", u: "https://support.microsoft.com/en-us/todo/create-edit-delete-and-restore-tasks" },

 { q: "كيف تُعاد تسمية مهمة قائمة؟", o: [
   "بفتح عرض التفاصيل (detail view) ثم اختيار عنوان المهمة وتحريره",
   "بحذفها وإنشاء أخرى",
   "بتغيير اسم القائمة",
   "بسحبها إلى قائمة أخرى" ], a: 0,
   e: "التوثيق: لتغيير اسم المهمة افتح عرض التفاصيل، ثم اختر عنوان المهمة ليظهر المؤشر داخل حقل العنوان وتحرّره.",
   s: "Create, edit, delete, and restore tasks", u: "https://support.microsoft.com/en-us/todo/create-edit-delete-and-restore-tasks" },

 { q: "كيف تُحذف مهمة على الهاتف؟", o: [
   "بالسحب من اليمين إلى اليسار، أو من أيقونة سلة المهملات فى عرض التفاصيل",
   "بالضغط المزدوج على العنوان",
   "بتغيير تاريخ الاستحقاق",
   "بنقلها إلى قائمة أخرى" ], a: 0,
   e: "التوثيق: الحذف من أيقونة السلة فى عرض التفاصيل، وعلى Android وiOS بالسحب من اليمين إلى اليسار.",
   s: "Create, edit, delete, and restore tasks", u: "https://support.microsoft.com/en-us/todo/create-edit-delete-and-restore-tasks" },

 { q: "فى أى عرض يعمل الحذف الجماعى للمهام؟", o: [
   "فى List view فقط، وليس فى Grid view",
   "فى Grid view فقط",
   "فى كليهما بالتساوى",
   "فى تطبيق الهاتف فقط" ], a: 0,
   e: "التوثيق: أسرع طريقة للحذف الجماعى فى الويب أو تطبيقى Windows وMac، والحذف الجماعى مدعوم فى List view فقط وغير متاح فى Grid view.",
   s: "Create, edit, delete, and restore tasks", u: "https://support.microsoft.com/en-us/todo/create-edit-delete-and-restore-tasks" },

 { q: "ما فائدة إضافة Due date وReminder للمهمة؟", o: [
   "ربط المهمة بموعد استحقاق وتنبيه حتى لا تُنسى",
   "زيادة حجم المهمة",
   "منع تعديل المهمة بعد إنشائها",
   "حذف المهمة تلقائيًا بعد الموعد" ], a: 0,
   e: "Microsoft To Do يتيح إضافة تواريخ الاستحقاق والتذكيرات للمهام، مع التعرف الذكى على التاريخ والوقت فى نص المهمة.",
   s: "Managing Tasks in Microsoft To Do", u: "https://support.microsoft.com/en-us/todo/managing-tasks-in-microsoft-to-do" },

 { q: "لماذا تُقسَّم المهمة الكبيرة إلى Steps؟", o: [
   "لتتبع التقدم خطوة بخطوة ومعرفة ما تبقى بدقة",
   "لتقليل عدد القوائم",
   "لتغيير لون المهمة",
   "لإلغاء تاريخ الاستحقاق" ], a: 0,
   e: "To Do يتيح إضافة خطوات (steps) للمهمة، فتتابع الإنجاز جزءًا بجزء بدلًا من مهمة غامضة واحدة.",
   s: "Managing Tasks in Microsoft To Do", u: "https://support.microsoft.com/en-us/todo/managing-tasks-in-microsoft-to-do" },

 { q: "ما وظيفة Importance وTags وCategories فى تتبّع المهام؟", o: [
   "ترتيب الأولويات وتصنيف المهام لتصفيتها والعمل على الأهم أولًا",
   "زيادة مدة المهمة",
   "تحويل المهمة إلى بريد إلكترونى",
   "إخفاء المهمة عن القائمة" ], a: 0,
   e: "To Do يتيح إضافة الأهمية والملاحظات والوسوم والفئات، وهي أدوات تصنيف وتصفية تحدد ما يُعمل عليه أولًا.",
   s: "Managing Tasks in Microsoft To Do", u: "https://support.microsoft.com/en-us/todo/managing-tasks-in-microsoft-to-do" },

 { q: "كيف يُعاد تنظيم العمل عندما تتعدد المشروعات؟", o: [
   "بنقل المهام بين القوائم أو داخل القائمة نفسها بحسب المشروع",
   "بحذف المهام القديمة كلها",
   "بإنشاء حساب جديد لكل مشروع",
   "بترك كل المهام فى قائمة واحدة" ], a: 0,
   e: "To Do يتيح نقل المهام بين القوائم أو داخل القائمة نفسها، وهو ما يُستخدم لفصل المشروعات وترتيبها.",
   s: "Managing Tasks in Microsoft To Do", u: "https://support.microsoft.com/en-us/todo/managing-tasks-in-microsoft-to-do" },

 { q: "ما أفضل ممارسة عند بداية يوم العمل لتحديد ما سيُنفَّذ؟", o: [
   "مراجعة المهام المستحقة اليوم وترتيبها بحسب الأهمية والموعد، ثم تثبيت أولويات قليلة قابلة للإنجاز",
   "البدء بأسهل مهمة دائمًا",
   "تنفيذ كل المهام بالتوازى",
   "تأجيل المراجعة إلى نهاية الأسبوع" ], a: 0,
   e: "الأدوات نفسها (Due date، Importance، Steps) تخدم هذا الترتيب: تُراجع المستحق ثم تُرتَّب المهام بالأهمية والموعد قبل البدء.",
   s: "Managing Tasks in Microsoft To Do", u: "https://support.microsoft.com/en-us/todo/managing-tasks-in-microsoft-to-do" },

 { q: "كيف يُحافظ على سجل المهمة وتفاصيلها؟", o: [
   "بإضافة ملاحظات ومرفقات إلى المهمة داخل عرض التفاصيل",
   "بكتابة التفاصيل فى ورقة خارجية دائمًا",
   "بترك المهمة بلا عنوان",
   "بحذف المهمة بعد إنهائها فورًا" ], a: 0,
   e: "To Do يتيح إضافة ملاحظات وملفات إلى المهمة، فتبقى التفاصيل مرتبطة بها لا موزعة فى أماكن أخرى.",
   s: "Managing Tasks in Microsoft To Do", u: "https://support.microsoft.com/en-us/todo/managing-tasks-in-microsoft-to-do" }
 ]
});

registerBank("office", {
 id: "o5",
 title: "الإنجليزية العملية",
 desc: "الأرقام والوحدات، الصياغة المباشرة، الاختصارات، والحياد اللغوى فى الكتابة الإنجليزية للعمل.",
 minutes: 15, pass: 70,
 src: { label: "Microsoft Writing Style Guide", url: "https://learn.microsoft.com/en-us/style-guide/numbers" },
 questions: [
 { q: "Choose the correct sentence:", o: [
   "The team handled 12 tickets and three calls.",
   "The team handled twelve tickets and 3 calls.",
   "The team handled 12 tickets and 3 calls.",
   "The team handled twelve tickets and three calls." ], a: 0,
   e: "القاعدة: الأرقام من 10 فأكثر تُكتب أرقامًا (12)، ومن صفر إلى تسعة تُكتب بالحروف (three).",
   s: "Numbers — Numerals vs. words", u: "https://learn.microsoft.com/en-us/style-guide/numbers" },

 { q: "Choose the correct form:", o: [
   "five databases and 28 days",
   "5 databases and 28 days",
   "five databases and twenty-eight days",
   "5 databases and twenty-eight days" ], a: 0,
   e: "الدليل: الأعداد من صفر إلى تسعة بالحروف (five)، ومن 10 فأكثر بالأرقام (28)، وكذلك وحدات الوقت.",
   s: "Numbers — Numerals vs. words", u: "https://learn.microsoft.com/en-us/style-guide/numbers" },

 { q: "أى جملة تخالف قاعدة بدء الجملة برقم؟", o: [
   "7 steps are needed to finish the report.",
   "You need seven steps to finish the report.",
   "The report needs seven steps.",
   "There are seven steps in the report." ], a: 0,
   e: "الدليل: لا تبدأ الجملة برقم؛ تُعاد الصياغة لتبدأ بكلمة.",
   s: "Numbers — Numerals vs. words", u: "https://learn.microsoft.com/en-us/style-guide/numbers" },

 { q: "Choose the correct sentence with two different numbers:", o: [
   "We published fifteen 20-page articles.",
   "We published 15 20-page articles.",
   "We published fifteen twenty-page articles.",
   "We published fifteen 20 page articles." ], a: 0,
   e: "الدليل: عند اجتماع رقمين لشيئين مختلفين، رقم لأحدهما وكلمة للآخر: fifteen 20-page articles.",
   s: "Numbers — Numerals vs. words", u: "https://learn.microsoft.com/en-us/style-guide/numbers" },

 { q: "أى صياغة أقرب إلى أسلوب Microsoft للتواصل؟", o: [
   "You'll get a reminder the day before the meeting.",
   "You will receive a notification in advance of the meeting.",
   "Notification of meeting shall be dispatched.",
   "The system will utilize a reminder mechanism." ], a: 0,
   e: "الدليل: استخدم الاختصارات (you'll) ولغة بسيطة قريبة من الكلام، وتجنب اللغة الرسمية الثقيلة والمصطلحات (utilize).",
   s: "Top 10 tips", u: "https://learn.microsoft.com/en-us/style-guide/top-10-tips-style-voice" },

 { q: "أى كلمة تُستخدم بدلًا من manpower؟", o: [
   "workforce أو staff",
   "man power team",
   "human manpower",
   "workers man" ], a: 0,
   e: "دليل التواصل المحايد: استخدم workforce أو staff أو personnel بدلًا من manpower.",
   s: "Bias-free communication", u: "https://learn.microsoft.com/en-us/style-guide/bias-free-communication" },

 { q: "عند الإشارة إلى شخص غير محدد فى الإنجليزية، ما الأسلوب الموصى به؟", o: [
   "إعادة الصياغة بالمخاطب المباشر (you) أو بصيغة الجمع (they)",
   "استخدام he دائمًا",
   "استخدام he/she",
   "استخدام s/he" ], a: 0,
   e: "الدليل: لا تستخدم he أو she فى الإشارات العامة؛ أعد الصياغة بالمخاطب you أو بصيغة الجمع، ولا تستخدم he/she أو s/he.",
   s: "Bias-free communication", u: "https://learn.microsoft.com/en-us/style-guide/bias-free-communication" },

 { q: "أى جملة تتبع قاعدة الحياد اللغوى؟", o: [
   "A user with the right permissions can reset passwords.",
   "If the user has the right permissions, he can reset passwords.",
   "If a user has the right permissions, he/she can reset passwords.",
   "The user, he, can reset passwords." ], a: 0,
   e: "الدليل يعطى هذا المثال: تُعاد الصياغة بلا ضمير مذكر، إما بصيغة الجمع أو بتكرار الاسم/الدور.",
   s: "Bias-free communication", u: "https://learn.microsoft.com/en-us/style-guide/bias-free-communication" },

 { q: "لماذا يُنصح بقراءة البريد بصوت عالٍ قبل إرساله؟", o: [
   "لكشف الجمل الطويلة أو الغامضة التى تبدو طبيعية فى القراءة الصامتة فقط",
   "لتحسين النطق بالإنجليزية",
   "لأن البريد يُقرأ صوتيًا دائمًا",
   "لتقصير مدة الكتابة" ], a: 0,
   e: "الدليل: اقرأ نصك بصوت عالٍ؛ ما يبدو مفهومًا على الورق قد يظهر طويلًا أو غامضًا عند سماعه.",
   s: "Top 10 tips — Write like you speak", u: "https://learn.microsoft.com/en-us/style-guide/top-10-tips-style-voice" },

 { q: "أى صياغة أوضح لمستخدم غير متخصص؟", o: [
   "You need an ID that looks like this: someone@example.com",
   "Invalid ID",
   "Error 4012: credential format mismatch",
   "Authentication failure: see policy" ], a: 0,
   e: "الدليل يعطى المثال نفسه: استبدل Invalid ID بصياغة تخبر المستخدم بما يحتاجه بالضبط.",
   s: "Top 10 tips — Write like you speak", u: "https://learn.microsoft.com/en-us/style-guide/top-10-tips-style-voice" }
 ]
});
})();
(function(){
registerBank("office", {
 id: "o6",
 title: "Outlook والبريد الإلكترونى",
 desc: "حقل Bcc ومتى يُستخدم، والتعرف على رسائل التصيّد والانتحال والتعامل معها بأمان.",
 minutes: 14, pass: 70,
 src: { label: "Microsoft Support — Outlook", url: "https://support.microsoft.com/en-us/outlook/mail/show-hide-and-view-the-bcc-blind-carbon-copy-field-in-outlook-for-windows" },
 questions: [
 { q: "ماذا يحدث عند إدخال مستلم فى حقل Bcc؟", o: [
   "يستلم نسخة من الرسالة دون أن يظهر اسمه للمستلمين الآخرين",
   "لا يستلم الرسالة إطلاقًا",
   "يظهر اسمه لكل المستلمين بلون مختلف",
   "تُرسل الرسالة إليه بعد قراءة الجميع لها" ], a: 0,
   e: "توثيق Microsoft: من تُدخل اسمه فى Bcc يستلم نسخة من البريد دون أن يظهر اسمه للمستلمين الآخرين.",
   s: "Show, hide, and view the Bcc field", u: "https://support.microsoft.com/en-us/outlook/mail/show-hide-and-view-the-bcc-blind-carbon-copy-field-in-outlook-for-windows" },

 { q: "لماذا يُستخدم Bcc عند مراسلة مجموعة كبيرة لا تعرف بعضها؟", o: [
   "لحماية عناوينهم من الظهور لبقية المستلمين",
   "لإخفاء نص الرسالة عنهم",
   "لمنعهم من الرد على الرسالة",
   "لتسريع الإرسال" ], a: 0,
   e: "Bcc يخفى عناوين المستلمين عن بعضهم، وهو ما يحمى الخصوصية عند إرسال رسالة جماعية.",
   s: "Show, hide, and view the Bcc field", u: "https://support.microsoft.com/en-us/outlook/mail/show-hide-and-view-the-bcc-blind-carbon-copy-field-in-outlook-for-windows" },

 { q: "ما تعريف رسالة التصيّد (Phishing) كما يذكره Microsoft؟", o: [
   "بريد يبدو شرعيًا لكنه فى الحقيقة محاولة للحصول على معلوماتك الشخصية أو سرقة أموالك",
   "بريد دعائى من متجر معروف",
   "رسالة خطأ من خادم البريد",
   "إشعار تحديث نظام" ], a: 0,
   e: "التوثيق: رسالة التصيّد بريد يبدو شرعيًا لكنه محاولة للحصول على المعلومات الشخصية أو سرقة المال.",
   s: "Phishing and suspicious behavior in Outlook", u: "https://support.microsoft.com/en-us/outlook/mail/phishing-and-suspicious-behavior-in-outlook" },

 { q: "ما معنى أن عنوان المرسل منتحل (spoofed)؟", o: [
   "أن الرسالة تبدو من مرسل موثوق لكن عنوان المصدر مزوّر",
   "أن المرسل كتب عنوانًا طويلًا",
   "أن الرسالة أُرسلت من هاتف",
   "أن الرسالة بلا موضوع" ], a: 0,
   e: "التوثيق: بعض الرسائل الخادعة تبدو من مرسل آمن لكن لها عنوان مصدر مزوّر (spoofed) للخداع.",
   s: "Phishing and suspicious behavior in Outlook", u: "https://support.microsoft.com/en-us/outlook/mail/phishing-and-suspicious-behavior-in-outlook" },

 { q: "ماذا تفعل خاصية Spoof Intelligence فى الحماية؟", o: [
   "تتحقق من أن المرسل هو من يقول إنه هو، وتضع الرسائل الخبيثة فى البريد المزعج",
   "تحذف كل الرسائل الواردة",
   "تشفّر المرفقات تلقائيًا",
   "توقف حساب المرسل دائمًا" ], a: 0,
   e: "التوثيق: Spoof intelligence داخل Exchange Online Protection تمنع رسائل التصيّد من الوصول، وتتحقق من هوية المرسل وتضع الرسائل الخبيثة فى البريد المزعج.",
   s: "Phishing and suspicious behavior in Outlook", u: "https://support.microsoft.com/en-us/outlook/mail/phishing-and-suspicious-behavior-in-outlook" },

 { q: "إذا كانت الرسالة مشبوهة لكنها ليست خبيثة بشكل مؤكد، ماذا يفعل النظام؟", o: [
   "يعلّم المرسل كغير موثّق (unverified) لتنبيه المستخدم",
   "يحذف الرسالة فورًا",
   "يرسلها إلى المدير",
   "يعطّل حساب المستخدم" ], a: 0,
   e: "التوثيق: إذا كانت الرسالة مشبوهة وليست خبيثة، يُعلَّم المرسل كغير موثّق لتنبيه المستخدم.",
   s: "Phishing and suspicious behavior in Outlook", u: "https://support.microsoft.com/en-us/outlook/mail/phishing-and-suspicious-behavior-in-outlook" },

 { q: "أى علامة تُرجّح أن الرسالة تصيّد؟", o: [
   "طلب عاجل لكلمة المرور أو بيانات البطاقة عبر رابط فى البريد",
   "رسالة من زميل عن اجتماع الغد",
   "إشعار من نظام الشركة بلا روابط",
   "تقرير أسبوعى مرفق بصيغة PDF" ], a: 0,
   e: "الرسائل التى تطلب بيانات حساسة أو أموالًا مع إلحاح واستخدام روابط هى نمط التصيّد الذى يحذر منه التوثيق.",
   s: "Phishing and suspicious behavior in Outlook", u: "https://support.microsoft.com/en-us/outlook/mail/phishing-and-suspicious-behavior-in-outlook" },

 { q: "ما التصرف الصحيح مع مرفق غير متوقع من مرسل غير معروف؟", o: [
   "عدم فتحه، والإبلاغ عن الرسالة كمشبوهة أو مزعجة",
   "فتحه لمعرفة محتواه",
   "إعادة إرساله لزميل ليفتحه",
   "الرد على المرسل ببياناتك" ], a: 0,
   e: "التوثيق ينصح بالتعامل الحذر مع الرسائل المشبوهة واستخدام أدوات الإبلاغ عن التصيّد والبريد المزعج بدلًا من فتح المرفقات.",
   s: "Phishing and suspicious behavior in Outlook", u: "https://support.microsoft.com/en-us/outlook/mail/phishing-and-suspicious-behavior-in-outlook" },

 { q: "قبل الضغط على رابط فى بريد يبدو من بنك أو شركة، ما الخطوة الصحيحة؟", o: [
   "التحقق من عنوان المرسل الحقيقى ومن وجهة الرابط، أو الدخول للموقع بكتابة عنوانه بنفسك",
   "الضغط مباشرة لأن الرسالة تحمل شعار الشركة",
   "إعادة توجيه الرسالة لأصدقائك",
   "إرسال بياناتك لتأكيد الهوية" ], a: 0,
   e: "انتحال العنوان هو أسلوب التصيّد الأساسى، لذا يُتحقق من عنوان المصدر ويُدخل الموقع يدويًا بدلًا من اتباع الرابط.",
   s: "Phishing and suspicious behavior in Outlook", u: "https://support.microsoft.com/en-us/outlook/mail/phishing-and-suspicious-behavior-in-outlook" },

 { q: "ما فائدة إظهار حقل Bcc فى نافذة الرسالة؟", o: [
   "إتاحة إرسال نسخة لمستلم دون إظهار اسمه للبقية",
   "إخفاء موضوع الرسالة",
   "منع إرفاق الملفات",
   "تحويل الرسالة إلى مسودة" ], a: 0,
   e: "توثيق Microsoft يوضح كيفية إظهار وإخفاء حقل Bcc؛ إظهاره يتيح إضافة مستلمين بلا إظهار عناوينهم للبقية.",
   s: "Show, hide, and view the Bcc field", u: "https://support.microsoft.com/en-us/outlook/mail/show-hide-and-view-the-bcc-blind-carbon-copy-field-in-outlook-for-windows" }
 ]
});

registerBank("office", {
 id: "o7",
 title: "Word وتتبّع التغييرات",
 desc: "تشغيل Track Changes وإيقافه، دلالات علامات الحذف والإضافة والألوان، والتعامل مع مستند مُشارك للمراجعة.",
 minutes: 12, pass: 70,
 src: { label: "Microsoft Support — Word", url: "https://support.microsoft.com/en-us/word/training/track-changes-in-word" },
 questions: [
 { q: "من أين يُشغَّل Track Changes فى Word؟", o: [
   "من تبويب Review ثم Tracking ثم Track Changes",
   "من تبويب Insert ثم Table",
   "من File ثم Print",
   "من View ثم Zoom" ], a: 0,
   e: "التوثيق: من تبويب Review اختر Tracking ثم Track Changes لتشغيل التتبّع أو إيقافه.",
   s: "Track changes in Word", u: "https://support.microsoft.com/en-us/word/training/track-changes-in-word" },

 { q: "عند تشغيل Track Changes، كيف يظهر الحذف؟", o: [
   "بخط يتوسطه (strikethrough)",
   "بخط تحته خط",
   "بلون الخلفية الأصفر",
   "بخط مائل" ], a: 0,
   e: "التوثيق: عند التشغيل تُعلَّم الحذوف بخط يتوسطه، وتُعلَّم الإضافات بخط تحته خط.",
   s: "Track changes in Word", u: "https://support.microsoft.com/en-us/word/training/track-changes-in-word" },

 { q: "كيف تظهر الإضافات عند تشغيل التتبّع؟", o: [
   "بخط تحته خط",
   "بخط يتوسطه",
   "بخلفية رمادية",
   "بخط أصغر" ], a: 0,
   e: "التوثيق: الإضافات تُعلَّم بخط تحته خط (underline)، والحذوف بخط يتوسطه.",
   s: "Track changes in Word", u: "https://support.microsoft.com/en-us/word/training/track-changes-in-word" },

 { q: "كيف تُميَّز تغييرات كل مراجع عن الآخر؟", o: [
   "بألوان مختلفة لكل مؤلف",
   "بأرقام بجانب كل سطر",
   "بخطوط مختلفة الحجم",
   "بترقيم الصفحات" ], a: 0,
   e: "التوثيق: تغييرات المؤلفين المختلفين تظهر بألوان مختلفة.",
   s: "Track changes in Word", u: "https://support.microsoft.com/en-us/word/training/track-changes-in-word" },

 { q: "ماذا يحدث للجزء المعدَّل عند إيقاف Track Changes؟", o: [
   "لا يبقى مظلّلًا/معلَّمًا، فالتغييرات الجديدة لا تُسجَّل",
   "يُحذف تلقائيًا",
   "يتحول إلى تعليق",
   "يُرسل إلى المؤلف الآخر" ], a: 0,
   e: "التوثيق: عند إيقاف التتبّع لا يظل القسم معلَّمًا، أى أن التعديلات الجديدة لا تُسجَّل كتغييرات.",
   s: "Track changes in Word", u: "https://support.microsoft.com/en-us/word/training/track-changes-in-word" },

 { q: "إذا شُورك معك مستند للمراجعة ولم تستطع إيقاف Track Changes، فما الحل؟", o: [
   "احفظ نسخة من المستند أو اطلب من المرسل مشاركته مرة أخرى مع إيقاف وضع المراجعة",
   "احذف كل التعليقات",
   "غيّر صيغة الملف إلى PDF",
   "أعد تشغيل البرنامج" ], a: 0,
   e: "التوثيق: قد لا تتمكن من إيقاف التتبّع فى مستند شُورك للمراجعة؛ والحل حفظ نسخة أو طلب مشاركة جديدة بلا وضع مراجعة.",
   s: "Track changes in Word", u: "https://support.microsoft.com/en-us/word/training/track-changes-in-word" },

 { q: "لماذا يفيد Track Changes فى العمل المكتبى؟", o: [
   "لأنه يوثّق من عدّل ماذا ومتى، فيسهل قبول التعديلات أو رفضها",
   "لأنه يمنع فتح الملف",
   "لأنه يضغط حجم الملف",
   "لأنه يحوّل المستند إلى صورة" ], a: 0,
   e: "التتبّع يسجّل الإضافات والحذوفات لكل مؤلف، وهو ما يتيح مراجعة التغييرات وقبولها أو رفضها لاحقًا.",
   s: "Track changes in Word", u: "https://support.microsoft.com/en-us/word/training/track-changes-in-word" },

 { q: "قبل إرسال مستند نهائى لعميل، ما الإجراء الصحيح بخصوص التتبّع؟", o: [
   "إيقاف التتبّع ومراجعة التغييرات المعلّقة والتأكد من نظافة المستند",
   "ترك كل التغييرات ظاهرة",
   "إرسال نسخة من المسودة بلا مراجعة",
   "تحويل الملف إلى نص عادى" ], a: 0,
   e: "المستند النهائى يُرسل بعد إيقاف التتبّع ومعالجة التغييرات المعلّقة، وإلا ظهرت للمرسل إليه ملاحظات داخلية لا يُقصد إظهارها.",
   s: "Track changes in Word", u: "https://support.microsoft.com/en-us/word/training/track-changes-in-word" }
 ]
});
})();
