/* قسم هندسة الاتصالات والملاحة الجوية — بنك الأسئلة. أضف نموذجًا جديدًا بـregisterBank("cns", {...}) */
(function(){
registerBank("cns", {
 id: "c1",
 title: "الاتصالات الجوية وإجراءات الاتصال",
 desc: "ATIS وUNICOM، تقنية الإرسال، صيغة الاتصال الأول، الأبجدية الصوتية والأرقام، الأوقات، وإجراءات تعطل الإرسال والاستقبال.",
 minutes: 20, pass: 70,
 src: { label: "FAA AIM (Aeronautical Information Manual)", url: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/" },
 questions: [
 { q: "ما الغرض الأساسى من خدمة ATIS؟", o: [
   "بث مستمر لمعلومات روتينية غير خاضعة للتحكم، لتخفيف ازدحام التردد وتقليل الحمل عن المراقب",
   "تسجيل مخالفات الطيران داخل المطار",
   "تحديد أولوية الطائرات فى الاقتراب",
   "إصدار تعليمات الإقلاع والهبوط بدلًا من برج المراقبة" ], a: 0,
   e: "AIM يذكر أن الغرض تحسين فاعلية المراقب وتخفيف ازدحام التردد بأتمتة البث المتكرر للمعلومات الأساسية الروتينية، لا إصدار تعليمات تحكم.",
   s: "AIM 4-1-13 §1", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap4_section_1.html" },

 { q: "على أى تردد يُبَثّ ATIS عادةً؟", o: [
   "تردد VHF مخصص، أو الجزء الصوتى لـ NAVAID محلى",
   "تردد HF عالى القدرة",
   "تردد UHF عسكرى فقط",
   "تردد DME نفسه" ], a: 0,
   e: "AIM: المعلومات تُبَثّ على تردد VHF مخصص أو على الجزء الصوتى لـ NAVAID محلى.",
   s: "AIM 4-1-13 §1", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap4_section_1.html" },

 { q: "ما حجم الخدمة المحمى (protected service volume) لبث ATIS للوصول (arrival)؟", o: [
   "من 20 إلى 60 NM من موقع ATIS وبحد أقصى 25,000 ft AGL",
   "5 NM وبحد أقصى 100 ft AGL",
   "100 NM وبحد أقصى 10,000 ft AGL",
   "10 NM وبحد أقصى 3,000 ft AGL" ], a: 0,
   e: "AIM: عادةً 20–60 NM وبحد أقصى 25,000 ft AGL لـ arrival ATIS، أما departure ATIS فلا يتجاوز 5 NM و100 ft AGL.",
   s: "AIM 4-1-13 §1", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap4_section_1.html" },

 { q: "ما الحد الأقصى لحجم الخدمة المحمى لبث ATIS للمغادرة (departure)؟", o: [
   "5 NM و100 ft AGL",
   "20 NM و25,000 ft AGL",
   "60 NM و10,000 ft AGL",
   "لا يوجد حد محدد" ], a: 0,
   e: "AIM: فى حالة departure ATIS لا يمكن أن يتجاوز حجم الخدمة المحمى 5 NM و100 ft AGL.",
   s: "AIM 4-1-13 §1", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap4_section_1.html" },

 { q: "أى عنصر يرد ضمن معلومات ATIS؟", o: [
   "الحرف الصوتى (phonetic letter code) ووقت آخر نشرة طقس بتوقيت UTC",
   "أرقام هواتف المطار الأرضية",
   "أسماء المراقبين المناوبين",
   "قائمة الرحلات المقدمة" ], a: 0,
   e: "AIM يسرد ضمن معلومات ATIS: اسم المطار، الحرف الصوتى، وقت آخر نشرة طقس (UTC)، ثم بيانات الطقس.",
   s: "AIM 4-1-13 §2", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap4_section_1.html" },

 { q: "ما التردد المخصص UNICOM للمطارات التى بها برج مراقبة أو FSS داخل المطار؟", o: [
   "122.950 MHz", "122.900 MHz", "123.450 MHz", "121.500 MHz" ], a: 0,
   e: "جدول AIM يخصص 122.950 للمطارات التى بها برج مراقبة أو FSS فى المطار.",
   s: "AIM 4-1-11 TBL 4-1-11", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap4_section_1.html" },

 { q: "لماذا يُخصص تردد MULTICOM 122.900؟", o: [
   "للأنشطة الموسمية أو الطارئة أو البحث والإنقاذ، وللمطارات التى لا يوجد بها برج ولا FSS ولا UNICOM",
   "للاتصال بأبراج المراقبة الكبرى فقط",
   "لطوارئ الطائرات فى الجو",
   "للاستعلام عن حالة الطقس" ], a: 0,
   e: "AIM: 122.900 مخصص للأنشطة الموسمية أو الطارئة أو SAR، وللمطارات بلا برج أو FSS أو UNICOM.",
   s: "AIM 4-1-11 TBL 4-1-11", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap4_section_1.html" },

 { q: "ما أول قاعدة فى تقنية الإرسال (Radio Technique)؟", o: [
   "استمع قبل أن تُرسل (Listen before you transmit)",
   "ارفع الصوت إلى أقصى درجة",
   "ابدأ الكلام فور الضغط على زر الإرسال",
   "استخدم أطول صياغة ممكنة لتجنب الالتباس" ], a: 0,
   e: "AIM: استمع قبل الإرسال؛ فإن كان أحدهم يتكلم فإرسالك لن يصل وسيُشوّش على مستقبليه.",
   s: "AIM 4-2-2", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap4_section_2.html" },

 { q: "ماذا تفعل مباشرة بعد تغيير التردد؟", o: [
   "توقف، تستمع، وتتأكد أن التردد خالٍ قبل الإرسال",
   "ترسل نداءك ثلاث مرات متتالية",
   "ترفع المايك بعيدًا عن الفم",
   "تنتقل إلى تردد الطوارئ" ], a: 0,
   e: "AIM: إذا غيّرت التردد للتو، توقف واستمع وتأكد أن التردد خالٍ.",
   s: "AIM 4-2-2", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap4_section_2.html" },

 { q: "ما الوضع الصحيح للمايك عند الإرسال؟", o: [
   "قريب جدًا من الشفتين، بنبرة عادية، مع وقفة قصيرة بعد الضغط لضمان وصول أول كلمة",
   "على مسافة متر من الفم",
   "ملامس للصدر لتقليل الضوضاء",
   "بعيد عن الفم لإبراز الصوت" ], a: 0,
   e: "AIM: المايك قريب جدًا من الشفتين، ووقفة قصيرة بعد الضغط، ثم حديث بنبرة عادية.",
   s: "AIM 4-2-2", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap4_section_2.html" },

 { q: "أى ترتيب يطابق صيغة الاتصال الأول (initial contact)؟", o: [
   "اسم الجهة، تعريف الطائرة الكامل، الموقع على سطح المطار، نوع الرسالة أو الطلب، وكلمة Over عند الحاجة",
   "الطلب أولًا ثم اسم الجهة ثم رقم الرحلة",
   "تعريف الطائرة ثم السؤال ثم اسم الجهة",
   "اسم الجهة ثم الطلب ثم تعريف الطائرة" ], a: 0,
   e: "AIM يسرد الترتيب: اسم الجهة، تعريف الطائرة الكامل، الموقع إن كانت على سطح المطار، نوع الرسالة أو الطلب، وOver عند الحاجة.",
   s: "AIM 4-2-3", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap4_section_2.html" },

 { q: "أى أبجدية صوتية تُستخدم فى الاتصالات الجوية؟", o: [
   "أبجدية ICAO الصوتية (Alfa, Bravo, Charlie …)",
   "أبجدية عسكرية قديمة (Able, Baker, Charlie …)",
   "أبجدية لاتينية بلا كلمات",
   "الأرقام فقط دون حروف" ], a: 0,
   e: "AIM: تُستخدم أبجدية ICAO الصوتية عند الحاجة لتهجئة الحروف أو الأسماء المتشابهة.",
   s: "AIM 4-2-7", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap4_section_2.html" },

 { q: "كيف يُنطق الرقم 10,000 فى الاتصال الجوى؟", o: [
   "one zero thousand", "ten thousand", "one zero zero zero zero", "a thousand ten" ], a: 0,
   e: "AIM: الأرقام فوق 9,900 تُنطق بفصل الأرقام قبل كلمة thousand، مثلًا 10,000 = one zero thousand.",
   s: "AIM 4-2-8 §2", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap4_section_2.html" },

 { q: "كيف يُنطق 13,500؟", o: [
   "one three thousand five hundred",
   "thirteen thousand five hundred",
   "one three five zero zero",
   "thirteen five hundred" ], a: 0,
   e: "AIM: 13,500 = one three thousand five hundred (فصل الأرقام قبل thousand ثم المئات).",
   s: "AIM 4-2-8 §2", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap4_section_2.html" },

 { q: "كيف تُنطق النقطة العشرية فى الترددات؟", o: [
   "POINT حسب FAA، وDECIMAL حسب ICAO، وFAA تحترم استخدام العسكريين لكلمة DECIMAL",
   "DOT دائمًا",
   "COMMA دائمًا",
   "DECIMAL فقط، ويُرفض غيرها" ], a: 0,
   e: "AIM: النقطة تُنطق POINT (مثلًا one two two point one)، وإجراءات ICAO تشترط DECIMAL، وFAA تحترم ذلك من الطائرات العسكرية.",
   s: "AIM 4-2-8 §5", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap4_section_2.html" },

 { q: "كيف يُنطق الارتفاع 12,500 ft والارتفاع FL190؟", o: [
   "one two thousand five hundred / Flight Level One Niner Zero",
   "twelve five hundred / one nine zero",
   "one two five zero zero / Flight Level One Hundred Ninety",
   "twelve thousand five / one nine thousand" ], a: 0,
   e: "AIM: أقل من 18,000 ft تُنطق أرقام الآلاف ثم المئات؛ وعند FL180 وأعلى تُقال Flight Level ثم أرقام المستوى منفصلة.",
   s: "AIM 4-2-9", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap4_section_2.html" },

 { q: "كيف تُنطق السرعة 250 عقدة و Mach 0.64؟", o: [
   "two five zero knots / Mach point six four",
   "two hundred fifty knots / Mach zero point six four",
   "two five zero / Mach six four",
   "two five zero knots / Mach sixty four" ], a: 0,
   e: "AIM: أرقام السرعة منفصلة ثم كلمة KNOTS، ورقم Mach يُسبق بكلمة Mach ثم point والأرقام منفصلة.",
   s: "AIM 4-2-11", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap4_section_2.html" },

 { q: "أى وقت تُشغّل به FAA عملياتها، وكيف يُشار إلى الوقت المحلى؟", o: [
   "UTC دائمًا، ويُشار للوقت المحلى بكلمة local أو ما يعادلها، وكلمة Zulu تدل على UTC",
   "التوقيت المحلى دائمًا",
   "توقيت جرينتش مع حذف كلمة local",
   "توقيت المطار المحلى فقط" ], a: 0,
   e: "AIM: FAA تستخدم UTC لكل العمليات، ويجب ذكر local أو ما يعادلها عند إعطاء وقت محلى، وZulu تدل على UTC.",
   s: "AIM 4-2-12", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap4_section_2.html" },

 { q: "إذا تعطل مستقبل الطائرة، كيف تُتحكم فى الهبوط؟", o: [
   "بالإشارات الضوئية من البرج، مع البقاء خارج أو فوق Class D surface area حتى تحديد اتجاه الحركة",
   "بالإرسال على 121.5 MHz فقط",
   "بالهبوط المباشر دون إخطار البرج",
   "بالاتصال بخدمة FSS للتحكم" ], a: 0,
   e: "AIM: عند تعطل المستقبل يبقى الطيار خارج أو فوق Class D surface area حتى يحدد اتجاه حركة المرور، ثم يطلب التحكم بالإشارات الضوئية.",
   s: "AIM 4-2-13", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap4_section_2.html" },

 { q: "ما تردد الطوارئ VHF الذى يُراقَب (guarded) فى الرحلات الطويلة فوق الماء؟", o: [
   "121.5 MHz", "122.9 MHz", "243.0 MHz", "118.0 MHz" ], a: 0,
   e: "AIM: يجب مراقبة تردد الطوارئ 121.5 MHz باستمرار فى الرحلات الطويلة فوق الماء، خصوصًا قرب حدود الـFIR.",
   s: "AIM 5-1-11", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap5_section_1.html" }
 ]
});
})();
(function(){
registerBank("cns", {
 id: "c2",
 title: "أعطال الملاحة الجوية (NAVAIDs)",
 desc: "NDB، VOR، TACAN، DME، ILS بنهاياته (localizer / glide slope / markers)، وأحجام الخدمة.",
 minutes: 20, pass: 70,
 src: { label: "FAA AIM الفصل الأول", url: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap1_section_1.html" },
 questions: [
 { q: "فى أى نطاق ترددات تعمل NDB؟", o: [
   "190–535 kHz محليًا، و190–1750 kHz حسب ICAO Annex 10",
   "108.0–117.95 MHz",
   "329.15–335.00 MHz",
   "960–1215 MHz" ], a: 0,
   e: "AIM: NDB تعمل عادةً فى 190–535 kHz، وحسب ICAO Annex 10 بين 190 و1750 kHz، بحاملة مستمرة وتضمين 400 أو 1020 Hz.",
   s: "AIM 1-1-2 §1", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap1_section_1.html" },

 { q: "ما Compass Locator؟", o: [
   "راديو بيكُن يُستخدم مع علامات ILS (markers)",
   "جهاز استقبال DME مثبت على الطائرة",
   "هوائى VOR دوّار",
   "وحدة قياس المسافة فى TACAN" ], a: 0,
   e: "AIM: عندما يُستخدم الراديو بيكُن مع علامات ILS يُسمى Compass Locator.",
   s: "AIM 1-1-2 §2", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap1_section_1.html" },

 { q: "ما نطاق ترددات VOR؟", o: [
   "108.0–117.95 MHz",
   "118.0–136.975 MHz",
   "329.15–335.00 MHz",
   "190–535 kHz" ], a: 0,
   e: "AIM: VOR تعمل داخل نطاق 108.0 إلى 117.95 MHz، وتخضع لقيود خط النظر، ومداها يتغير مع ارتفاع جهاز الاستقبال.",
   s: "AIM 1-1-3 §1", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap1_section_1.html" },

 { q: "ماذا تعنى اللاحقة W فى تصنيف VORW؟", o: [
   "محطة VOR بلا إرسال صوتى (without voice)",
   "محطة تعمل بقدرة منخفضة",
   "محطة تحت الصيانة",
   "محطة مخصصة للطيران العسكرى" ], a: 0,
   e: "AIM: VORs بدون قدرة صوتية يُشار إليها بالحرف W فى تصنيف الفئة (VORW).",
   s: "AIM 1-1-3 §2", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap1_section_1.html" },

 { q: "ما الطريقة الإيجابية الوحيدة للتعرف على VOR؟", o: [
   "شيفرة مورس للتعريف أو التعريف الصوتى المسجل بكلمة VOR",
   "الاستماع إلى محادثات FSS على التردد",
   "قراءة شدة الإشارة على الجهاز",
   "مقارنة التردد بجدول المطارات" ], a: 0,
   e: "AIM: الطريقة الإيجابية الوحيدة هى شيفرة مورس أو التعريف الصوتى المسجل الذى يرد فيه اسم المحطة متبوعًا بكلمة VOR؛ ولا يُعتمد على محادثات FSS.",
   s: "AIM 1-1-3 §3", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap1_section_1.html" },

 { q: "ما الشيفرة التى قد تبثها المحطة أثناء الصيانة؟", o: [
   "شيفرة T-E-S-T",
   "شيفرة SOS",
   "شيفرة 1200",
   "شيفرة IDENT متكررة" ], a: 0,
   e: "AIM: أثناء الصيانة قد تبث المحطة شيفرة T-E-S-T أو تُزال الشيفرة.",
   s: "AIM 1-1-3 §3", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap1_section_1.html" },

 { q: "ما دقة محاذاة المسار (course alignment) فى VOR؟", o: [
   "فى حدود ± درجة واحدة",
   "فى حدود ± 5 درجات",
   "فى حدود ± 10 درجات",
   "فى حدود ± 0.1 درجة" ], a: 0,
   e: "AIM: دقة محاذاة المسار فى VOR ممتازة، وتقارب ± درجة واحدة.",
   s: "AIM 1-1-3 §5a", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap1_section_1.html" },

 { q: "ما VORTAC؟", o: [
   "منشأة تجمع VOR المدنى مع TACAN العسكرى",
   "رادار اقتراب دقيق",
   "نظام هبوط آلى",
   "شبكة أقمار ملاحة" ], a: 0,
   e: "AIM: FAA دمجت منشآت TACAN مع برنامج VOR/DME المدنى، والمنشآت المدمجة تُسمى VORTACs.",
   s: "AIM 1-1-5 §1", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap1_section_1.html" },

 { q: "كيف يعمل DME لقياس المسافة؟", o: [
   "يُرسل نبضات مزدوجة من الطائرة (interrogation)، ويردّ المحطة الأرضية بنبضات بنفس التباعد على تردد مختلف، ويُحوَّل زمن الرحلة ذهابًا وعودة إلى مسافة",
   "يقيس زاوية الوصول من الهوائى الدوّار",
   "يقارن شدة الإشارتين الأرضية والجوية",
   "يعتمد على ساعة دقيقة داخل الطائرة فقط" ], a: 0,
   e: "AIM: الطائرة ترسل interrogation، والمحطة (transponder) تردّ بنبضات مزدوجة بنفس التباعد على تردد مختلف، ويُترجم الزمن إلى مسافة بالأميال البحرية.",
   s: "AIM 1-1-7 §1", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap1_section_1.html" },

 { q: "ما نطاق ترددات DME حسب ICAO Annex 10؟", o: [
   "960–1215 MHz",
   "108.0–117.95 MHz",
   "329.15–335.00 MHz",
   "190–1750 kHz" ], a: 0,
   e: "AIM: نطاق ترددات DME وفق ICAO Annex 10 من 960 MHz إلى 1215 MHz.",
   s: "AIM 1-1-7 §3", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap1_section_1.html" },

 { q: "أى نوع مسافة يعطيها DME؟", o: [
   "مسافة slant range لا المسافة الأفقية الحقيقية",
   "المسافة الأفقية بدقة تامة",
   "الارتفاع الحقيقى فوق سطح البحر",
   "المسافة على طول المسار المنحنى" ], a: 0,
   e: "AIM: المعلومات التى يعطيها DME هى slant range وليست المسافة الأفقية الفعلية؛ ومداه حتى 199 NM ودقته أفضل من نصف ميل أو 3% أيهما أكبر.",
   s: "AIM 1-1-7 §2", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap1_section_1.html" },

 { q: "كيف تُميَّز هويات VOR/DME المشتركة صوتيًا؟", o: [
   "VOR بشيفرة مُضمَّنة على 1020 Hz، وDME/TACAN على 1350 Hz، وشيفرة DME تُرسل مرة لكل ثلاث أو أربع مرات من شيفرة VOR",
   "كلاهما على 1020 Hz بالتساوى",
   "DME على 400 Hz وVOR على 1020 Hz",
   "لا تُرسل شيفرة لـDME إطلاقًا" ], a: 0,
   e: "AIM: تعريف VOR أو localizer بشيفرة على 1020 Hz، وتعريف TACAN/DME على 1350 Hz، ويُرسل تعريف DME مرة لكل ثلاث أو أربع مرات من تعريف VOR.",
   s: "AIM 1-1-7 §6", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap1_section_1.html" },

 { q: "ما المكونات الأساسية لنظام ILS؟", o: [
   "Localizer وGlide slope وOuter Marker، مع Inner Marker عند استخدامات Category II/III",
   "VOR وDME وNDB",
   "رادار أولى ورادار ثانوى",
   "TACAN وDME فقط" ], a: 0,
   e: "AIM: مكونات ILS الأساسية هى localizer وglide slope وOuter Marker، ويُضاف Inner Marker عند إجراءات Category II أو III.",
   s: "AIM 1-1-9 §1b", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap1_section_1.html" },

 { q: "ما نطاق ترددات localizer وعدد قنوات ILS؟", o: [
   "40 قناة داخل 108.10–111.95 MHz",
   "20 قناة داخل 118.00–136.97 MHz",
   "40 قناة داخل 329.15–335.00 MHz",
   "10 قنوات داخل 75 MHz" ], a: 0,
   e: "AIM: جهاز localizer يعمل على واحدة من 40 قناة ILS داخل 108.10 إلى 111.95 MHz، وتُضبط عرض المسار على 700 قدم عند بداية المدرج.",
   s: "AIM 1-1-9 §2a", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap1_section_1.html" },

 { q: "ما عرض مسار localizer عند بداية المدرج (threshold)؟", o: [
   "700 قدم من full scale fly-left إلى full scale fly-right",
   "1,000 قدم",
   "250 قدم",
   "1,250 قدم" ], a: 0,
   e: "AIM: يُضبط localizer على عرض مسار 700 قدم عند بداية المدرج من أقصى يسار إلى أقصى يمين.",
   s: "AIM 1-1-9 §2b", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap1_section_1.html" },

 { q: "ما تغطية localizer القياسية (SSV)؟", o: [
   "18 NM داخل 10 درجات على كل جانب من المسار، ومن 10 إلى 35 درجة على نصف قطر 10 NM",
   "10 NM داخل 45 درجة على كل جانب",
   "40 NM داخل 10 درجات فقط",
   "5 NM داخل 90 درجة" ], a: 0,
   e: "AIM: التغطية إلى 18 NM داخل 10 درجات على جانبى المسار، ومن 10 إلى 35 درجة على نصف قطر 10 NM، بين 1,000 قدم فوق أعلى تضاريس و4,500 قدم فوق موقع الهوائى.",
   s: "AIM 1-1-9 §2e", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap1_section_1.html" },

 { q: "كيف يُعرَّف localizer صوتيًا؟", o: [
   "ثلاثة حروف بشيفرة مورس تسبقها حرف I",
   "حرفان ثم رقم",
   "كلمة VOR متبوعة باسم المحطة",
   "شيفرة T-E-S-T" ], a: 0,
   e: "AIM: تعريف localizer بشيفرة مورس دولية من ثلاثة حروف تسبقها حرف I (مثل I-DIA) على تردد الـlocalizer.",
   s: "AIM 1-1-9 §2d", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap1_section_1.html" },

 { q: "أين يُثبَّت جهاز glide slope وما عرض شعاعه؟", o: [
   "بين 750 و1,250 قدمًا من نهاية المدرج، وبإزاحة 250–650 قدمًا عن خط المنتصف، وعرض الشعاع 1.4 درجة رأسيًا",
   "فى نهاية المدرج البعيدة، وعرض الشعاع 5 درجات",
   "على البرج، وعرض الشعاع 10 درجات",
   "على مسافة 3,000 قدم، وعرض الشعاع 0.5 درجة" ], a: 0,
   e: "AIM: جهاز glide slope يعمل داخل 329.15–335.00 MHz، ويُثبَّت بين 750 و1,250 قدمًا من نهاية المدرج وبإزاحة 250–650 قدمًا عن خط المنتصف، بعرض شعاع 1.4 درجة.",
   s: "AIM 1-1-9 §4a-b", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap1_section_1.html" },

 { q: "عند الطيران على back course بدون قدرة reverse sensing، كيف تُصحَّح الإزاحة؟", o: [
   "بالتوجيه بعيدًا عن الإبرة (fly away from the needle)",
   "بالتوجيه نحو الإبرة دائمًا",
   "بتجاهل الإبرة والاعتماد على DME",
   "بخفض السرعة والانتظار" ], a: 0,
   e: "AIM: بدون reverse sensing يجب التوجيه عكس اتجاه انحراف الإبرة (الطيران بعيدًا عن الإبرة) عند back course، وكذلك عند الطيران خارجًا على front course.",
   s: "AIM 1-1-9 §2c", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap1_section_1.html" },

 { q: "ما الفرق الجوهرى بين LDA وlocalizer كامل؟", o: [
   "LDA ليس جزءًا من ILS كامل، ومسارُه غير محاذٍ للمدرج؛ وتُنشر straight-in minima فقط إذا لم تتجاوز الزاوية 30 درجة",
   "LDA يعمل على UHF فقط",
   "LDA يعطى مسافة بدلًا من مسار",
   "LDA هو نفسه SDF بلا فرق" ], a: 0,
   e: "AIM: LDA مقارب فى الدقة للـlocalizer لكنه ليس جزءًا من ILS كامل، ومساره غير محاذٍ للمدرج؛ straight-in minima فقط عند عدم تجاوز 30 درجة، وفوق ذلك circling فقط.",
   s: "AIM 1-1-9 §3", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap1_section_1.html" }
 ]
});
})();
(function(){
registerBank("cns", {
 id: "c3",
 title: "المراقبة الرادارية وADS-B",
 desc: "مبادئ الرادار، ATCRBS وMode C، رادارات ASR/ARSR، PAR، ASDE-X، خدمات TIS/TIS-B، وADS-B ورموز الـtransponder.",
 minutes: 20, pass: 70,
 src: { label: "FAA AIM الفصل الرابع", url: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap4_section_5.html" },
 questions: [
 { q: "كيف يحدد الرادار مدى الجسم واتجاهه؟", o: [
   "المدى بقياس زمن ذهاب الموجة وعودتها بسرعة الضوء، والاتجاه من موضع الهوائى الدوّار لحظة استقبال الصدى",
   "المدى من شدة الصدى، والاتجاه من تردد الصدى",
   "المدى من فرق الطور، والاتجاه من الاستقطاب",
   "المدى من زمن نبضة الإرسال، والاتجاه من ارتفاع الهوائى" ], a: 0,
   e: "AIM: المدى يُقاس بزمن رحلة الموجة ذهابًا وعودة بسرعة الضوء، والاتجاه يُحدد من موضع الهوائى الدوّار عند استقبال الجزء المنعكس.",
   s: "AIM 4-5-1 §1a", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap4_section_5.html" },

 { q: "ما تأثير الانحناء غير الطبيعى للموجات (anomalous propagation / ducting)؟", o: [
   "ظهور أصداء زائدة على الشاشة إذا انحنى الشعاع نحو الأرض، ونقص مدى الكشف إذا انحنى لأعلى، ويُعالج عادةً بالـMTI والرادار الثانوى",
   "زيادة دقة قياس الارتفاع",
   "إلغاء الحاجة إلى transponder",
   "تحويل الرادار إلى رادار دوبلر" ], a: 0,
   e: "AIM: الانحناء قد يُظهر blips زائدة أو يقلل المدى، ويُعالج باستخدام beacon radar وإلغاء الأهداف الثابتة أو بطيئة الحركة بـMTI.",
   s: "AIM 4-5-1 §2a(ii)", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap4_section_5.html" },

 { q: "ماذا يحدث عندما تصطدم طاقة الرادار بأجسام كثيفة؟", o: [
   "تنعكس وتُعرض فتحجب أهدافًا على نفس المدى وتُضعف أو تُلغى عرض الأهداف الأبعد",
   "تزداد قوة الأهداف البعيدة",
   "يتحول الرادار تلقائيًا إلى النمط الثانوى",
   "تُلغى الحاجة إلى MTI" ], a: 0,
   e: "AIM: الانعكاس عن الأجسام الكثيفة (سحب كثيفة، أمطار، تضاريس) يحجب أهدافًا على نفس المدى ويُضعف ما بعدها؛ وbeacon radar وMTI يعالجان ذلك.",
   s: "AIM 4-5-1 §2a(iii)", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap4_section_5.html" },

 { q: "ما المكونات الثلاثة الرئيسية لنظام ATCRBS؟", o: [
   "Interrogator أرضى، وTransponder جوى، وRadarscope للمراقب",
   "Localizer وGlide slope وMarker",
   "VOR وDME وTACAN",
   "هوائى إرسال، ومستقبل، وحاسوب طيران" ], a: 0,
   e: "AIM: ATCRBS (الرادار الثانوى) يتكون من interrogator أرضى يمسح بالتزامن مع الرادار الأولى، وtransponder جوى يردّ، وradarscope يعرض الردود مع الأصداء الأولية.",
   s: "AIM 4-5-2 §1", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap4_section_5.html" },

 { q: "ما ميزة ردود الـtransponder على الصدى الأولى؟", o: [
   "أقوى بكثير ومستقلة عن الصدى الأولى، وتعطى تعزيزًا للهدف وتحديدًا سريعًا وعرضًا مميزًا للشيفرات المختارة",
   "أضعف لكنها أدق فى الارتفاع",
   "تعمل فقط داخل مدى 10 أميال",
   "تحتاج رادارًا أوليًا للعمل" ], a: 0,
   e: "AIM: ردود transponder أقوى بكثير من الصدى الأولى، ومزايا ATCRBS تشمل تعزيز الهدف والتحديد السريع والعرض المميز للشيفرات.",
   s: "AIM 4-5-2 §1b-2", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap4_section_5.html" },

 { q: "ما وظيفة الـdecoder فى تجهيزات ATCRBS الأرضية؟", o: [
   "تمكين المراقب من تخصيص شيفرات transponder منفصلة، واستقبال معلومات الارتفاع من Mode C",
   "تحويل التردد من VHF إلى UHF",
   "قياس سرعة الطائرة الأرضية",
   "توليد إشارات ILS" ], a: 0,
   e: "AIM: الـdecoder يتيح تخصيص شيفرات منفصلة لكل طائرة، وهو مصمم أيضًا لاستقبال معلومات الارتفاع من Mode C.",
   s: "AIM 4-5-2 §3", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap4_section_5.html" },

 { q: "ما الفرق بين ASR وARSR؟", o: [
   "ASR رادار قصير المدى للمنطقة الطرفية حول المطار، وARSR رادار بعيد المدى لتغطية مساحات واسعة",
   "ASR للارتفاعات العالية وARSR للمطارات الصغيرة",
   "ASR عسكرى وARSR مدنى",
   "كلاهما يعمل على 1090 MHz فقط" ], a: 0,
   e: "AIM: رادارات المراقبة نوعان: ASR لتغطية قصيرة المدى حول المطار، وARSR لمسافات طويلة وتغطية مساحات واسعة.",
   s: "AIM 4-5-3 §1", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap4_section_5.html" },

 { q: "لأى غرض صُمم رادار PAR وما مداه وزواياه؟", o: [
   "معين هبوط يعرض المدى والسمت والارتفاع، بمدى 10 أميال وسمت 20 درجة وارتفاع 7 درجات",
   "رادار مراقبة سطح المطار بمدى 200 قدم",
   "رادار طقس بمدى 100 ميل",
   "رادار ثانوى يغطى 360 درجة" ], a: 0,
   e: "AIM: PAR معين هبوط (لا لترتيب الطائرات)، بهوائيين أحدهما يمسح رأسيًا والآخر أفقيًا، والمدى محدود بـ10 أميال والسمت 20 درجة والارتفاع 7 درجات.",
   s: "AIM 4-5-4", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap4_section_5.html" },

 { q: "ما مدى تغطية ASDE-X/ASSC فوق سطح المطار؟", o: [
   "سطح المطار والفراغ الجوى حتى 200 قدم فوق السطح، ويشمل رادارًا أوليًا يكشف الطائرات غير المجهزة بـtransponder",
   "حتى 10,000 قدم فوق السطح",
   "5 أميال حول المطار فقط",
   "المدارج فقط دون الممرات" ], a: 0,
   e: "AIM: ASDE-X/ASSC نظام مراقبة سطح متعدد المستشعرات، تغطيته سطح المطار وحتى 200 قدم فوقه، ويشمل رادارًا أوليًا يكشف الطائرات غير المجهزة أو المعطلة الـtransponder.",
   s: "AIM 4-5-5", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap4_section_5.html" },

 { q: "ما حدود خدمة TIS للطائرة العميلة؟", o: [
   "حتى 8 طائرات دخيلة داخل 7 NM أفقيًا و+3,500/−3,000 قدم رأسيًا",
   "حتى 20 طائرة داخل 20 NM",
   "حتى 4 طائرات داخل 40 NM",
   "بلا حدود مدى" ], a: 0,
   e: "AIM: TIS يعطى موقعًا تقديريًا وارتفاعًا واتجاهًا لما يصل إلى 8 طائرات دخيلة داخل 7 NM أفقيًا و+3,500/−3,000 قدم رأسيًا.",
   s: "AIM 4-5-6 §1", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap4_section_5.html" },

 { q: "ما TIS-B؟", o: [
   "بث معلومات مرور مشتقة من أنظمة المراقبة الأرضية إلى الطائرات المجهزة بـADS-B (1090ES أو UAT) من محطات أرضية",
   "خدمة طقس عبر الأقمار الصناعية",
   "نظام هبوط يعمل على 1090 MHz",
   "بديل رادار أولى بلا محطات أرضية" ], a: 0,
   e: "AIM: TIS-B بث معلومات مرور مشتقة من مستشعرات المراقبة الأرضية إلى الطائرات المجهزة بـADS-B، ويتطلب جهاز إرسال/استقبال ADS-B وشاشة CDTI وتغطية محطة أرضية.",
   s: "AIM 4-5-8", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap4_section_5.html" },

 { q: "كيف تحدد طائرات ADS-B موقعها؟", o: [
   "باستخدام GNSS على متن الطائرة، ويُبث الموقع مع معلومات إضافية بمعدل يقارب مرة كل ثانية",
   "بقياس زمن وصول إشارات المحطات الأرضية",
   "بمقارنة شدة إشارة الرادار الأولى",
   "بحساب المسافة من DME" ], a: 0,
   e: "AIM: إلكترونيات ADS-B على الطائرة تحدد الموقع بـGNSS وتبثه مع معلومات إضافية إلى المحطات الأرضية بمعدل يقارب مرة كل ثانية.",
   s: "AIM 4-5-7 §1a", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap4_section_5.html" },

 { q: "على أى ترددات تعمل ADS-B فى الولايات المتحدة؟", o: [
   "978 MHz لـUAT و1090 MHz لـ1090ES، و1090 مرتبط أيضًا بـMode A/C/S",
   "118–137 MHz فقط",
   "329.15–335.00 MHz",
   "960–1215 MHz فقط" ], a: 0,
   e: "AIM: ADS-B تعمل على 978 MHz (UAT) أو 1090 MHz (1090ES)، و1090 مرتبط بعمليات Mode A وC وS ويحمل رسائل extended squitter.",
   s: "AIM 4-5-7 §1b", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap4_section_5.html" },

 { q: "أى تجهيز يلزم عمومًا للطيران عند 18,000 قدم وأعلى (Class A)؟", o: [
   "1090ES، أما من لا يطير فوق 18,000 قدم فيجوز له UAT أو 1090ES",
   "UAT فقط",
   "Mode C فقط",
   "لا يلزم شىء فوق Class A" ], a: 0,
   e: "AIM: عمومًا من يطير عند 18,000 قدم وأعلى (Class A) يجب أن يحمل 1090ES، ومن لا يطير فوق هذا الارتفاع يجوز له UAT أو 1090ES.",
   s: "AIM 4-5-7 §1d", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap4_section_5.html" },

 { q: "كم عدد الشيفرات المنفصلة (discrete codes) المتاحة فى نظام ATCRBS؟", o: [
   "4096 شيفرة، وتُعبَّر برقم من أربعة أرقام مثل TWO ONE ZERO TWO",
   "1024 شيفرة",
   "64 شيفرة",
   "100 شيفرة" ], a: 0,
   e: "AIM: لاستخدام إحدى الشيفرات المنفصلة الـ4096 يُستخدم رقم من أربعة أرقام، مثل code 2102 تُنطق TWO ONE ZERO TWO.",
   s: "AIM 4-1-20 §Transponder/ADS-B Code Designation", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap4_section_1.html" },

 { q: "ما الشيفرة القياسية للطيران VFR، وما شيفرة الطوارئ؟", o: [
   "1200 للـVFR، و7700 للطوارئ",
   "1203 للـVFR، و7500 للطوارئ",
   "7000 للـVFR، و7600 للطوارئ",
   "2000 للـVFR، و7777 للطوارئ" ], a: 0,
   e: "AIM: تُضبط الشيفرة على 1200 للـVFR إلا إذا وجهت ATC غير ذلك، و7700 هى شيفرة الطوارئ (SQUAWK MAYDAY).",
   s: "AIM 4-1-20", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap4_section_1.html" },

 { q: "لماذا تُتجنب الشيفرات 7500 و7600 و7700 عند التغيير الروتينى للشيفرة؟", o: [
   "لأنها تُطلق إنذارات كاذبة لحظية فى التجهيزات الآلية، فيُغيَّر مثلًا من 2700 إلى 7200 عبر 2200 أولًا",
   "لأنها تُغلق الـtransponder",
   "لأنها تُغير نطاق التردد",
   "لأنها تُلزم الطائرة بالهبوط" ], a: 0,
   e: "AIM: يجب تجنب المرور العابر على 7500 أو 7600 أو 7700 لأنه يُسبب إنذارات كاذبة فى التجهيزات الآلية، ويُستبدل التغيير المباشر بتغيير وسيط.",
   s: "AIM 4-1-20 §Code Changes", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap4_section_1.html" },

 { q: "كيف يُرسل الارتفاع فى Mode C؟", o: [
   "بتحويل الارتفاع إلى معلومات رقمية بخطوات 100 قدم، والمشفّرات مضبوطة على الضغط القياسى وتُصحَّح محليًا فى تجهيزات المراقبة",
   "بخطوات 10 أقدام وبضغط محلى داخل الطائرة",
   "بقياس الارتفاع فوق الأرض بواسطة الرادار",
   "بإرسال الارتفاع كنص عبر CPDLC" ], a: 0,
   e: "AIM: النظام يحوّل الارتفاع بخطوات 100 قدم إلى معلومات رقمية تُرسل إلى تجهيزات المراقبة؛ والمشفّرات مضبوطة على الضغط القياسى والتجهيزات تطبق تصحيح الضغط المحلى قبل العرض.",
   s: "AIM 4-1-20 §Automatic Altitude Reporting", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap4_section_1.html" },

 { q: "ما المقصود بـMode C Veil؟", o: [
   "داخل 30 ميلًا من مطار Class B الأساسى وتحت 10,000 قدم MSL",
   "داخل 10 أميال من أى مطار وتحت 3,000 قدم",
   "فوق 18,000 قدم فقط",
   "حول المطارات العسكرية بمدى 60 ميلًا" ], a: 0,
   e: "AIM: عمومًا تُلزم اللوائح بـMode C وADS-B Out داخل 30 ميلًا من مطار Class B الأساسى وتحت 10,000 قدم MSL، وهو ما يُعرف بـMode C Veil.",
   s: "AIM 4-1-20 §Mode C Requirements", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap4_section_1.html" },

 { q: "متى يُستخدم زر IDENT فى الـtransponder؟", o: [
   "فقط عند طلب ATC، لأن تجهيزات الـtransponder وADS-B لا تُشغَّل إلا كما تحدد ATC",
   "فى كل اتصال أول مع أى جهة",
   "عند كل تغيير للشيفرة",
   "عند دخول Class D فقط" ], a: 0,
   e: "AIM: يجب تشغيل ميزة IDENT فقط عند طلب ATC، ولا تُستخدم من تلقاء الطيار.",
   s: "AIM 4-1-20 §IDENT Feature", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap4_section_1.html" }
 ]
});
})();
(function(){
registerBank("cns", {
 id: "c4",
 title: "خدمات الحركة الجوية وإجراءات البرج",
 desc: "خدمات FSS، تنبيه السلامة، مساعدة الرادار للطائرات VFR، إشارات المرور الضوئية، إجراءات التاكسى وGate Hold.",
 minutes: 20, pass: 70,
 src: { label: "FAA AIM 4-1 و4-3", url: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap4_section_3.html" },
 questions: [
 { q: "أى الخدمات تقدمها Flight Service Station (FSS)؟", o: [
   "إحاطات الطيارين، معالجة خطط الرحلات، إرشادات أثناء الرحلة، خدمات البحث والإنقاذ، ومساعدة الطائرات التائهة أو فى حالة طوارئ",
   "إصدار تصاريح الإقلاع والهبوط بدلًا من البرج",
   "التحكم الرادارى فى الاقتراب النهائى",
   "صيانة أجهزة الملاحة الأرضية" ], a: 0,
   e: "AIM: FSS تقدم إحاطات الطيارين ومعالجة خطط الرحلات وإرشادات الرحلة وخدمات البحث والإنقاذ ومساعدة الطائرات التائهة أو الطارئة، وتُمرّر تصاريح ATC وتعالج NOTAMs وتبث الطقس والمعلومات.",
   s: "AIM 4-1-3", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap4_section_1.html" },

 { q: "هل تُسجَّل المكالمات اللاسلكية والهاتفية التشغيلية مع تجهيزات ATC؟", o: [
   "نعم، قد تُراقَب وتُسجَّل لأغراض مثل تحقيقات الحوادث والوقاية منها والبحث والإنقاذ والتدريب والتقييم",
   "لا، التسجيل ممنوع تمامًا",
   "نعم، لأغراض تجارية فقط",
   "فقط مكالمات الطوارئ" ], a: 0,
   e: "AIM: المكالمات على الراديو وخطوط ATC الهاتفية التشغيلية قد تُراقَب وتُسجَّل لاستخدامات تشغيلية مثل تحقيقات الحوادث والوقاية منها وSAR والتدريب وتقييم الأنظمة.",
   s: "AIM 4-1-4", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap4_section_1.html" },

 { q: "متى يُصدر المراقب تنبيه سلامة (Safety Alert)؟", o: [
   "عندما يدرك أن طائرة تحت تحكمه فى ارتفاع يشكل، فى تقديره، قربًا غير آمن من التضاريس أو العوائق أو طائرة أخرى",
   "عند كل تغيير فى الارتفاع المطلوب",
   "عند تأخر الطائرة عن موعد الوصول",
   "عند تغيير تردد الاتصال" ], a: 0,
   e: "AIM: تنبيه السلامة يُصدر إذا أدرك المراقب أن الطائرة فى ارتفاع يقترب بشكل غير آمن من التضاريس أو العوائق أو طائرة أخرى، ولا يمكن إلزام المراقب بإصاده دائمًا، والقرار بعد التنبيه للطيار.",
   s: "AIM 4-1-16", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap4_section_1.html" },

 { q: "ما شروط تقديم مساعدة الرادار (vectors) لطائرة VFR؟", o: [
   "أن تتصل الطائرة بالتجهيز ويجب أن تكون داخل تغطية الرادار وقادرة على التعريف الرادارى، والمساعدة إرشادية والطيار مسؤول عن سلامة الطيران",
   "أن تكون الطائرة على خطة IFR",
   "أن تكون الطائرة داخل Class A فقط",
   "أن يطلب الطيار تسجيل المحادثة" ], a: 0,
   e: "AIM: تُقدَّم المساعدة إذا كانت الطائرة قادرة على الاتصال وداخل تغطية الرادار ويمكن تعريفها راداريًا؛ والإرشاد إرشادى بطبيعته ومسؤولية الطيران الآمن تبقى للطيار.",
   s: "AIM 4-1-17", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap4_section_1.html" },

 { q: "ما الخدمات الرادارية الأساسية التى تقدمها كل تجهيزات الرادار للطائرات VFR؟", o: [
   "تنبيهات السلامة، والإرشادات المرورية، والتوجيه الرادارى المحدود حسب سعة العمل، والترتيب (sequencing) حيث توجد إجراءات",
   "فصل رادارى كامل وتصاريح IFR",
   "تحديد مسار الهبوط النهائى إلزاميًا",
   "إلغاء الحاجة إلى الاتصال اللاسلكى" ], a: 0,
   e: "AIM: الخدمات الأساسية للطائرات VFR هى تنبيهات السلامة والإرشادات المرورية والتوجيه المحدود والترتيب حيث توجد إجراءات أو اتفاقات محلية.",
   s: "AIM 4-1-18", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap4_section_1.html" },

 { q: "ما برنامج Tower En Route Control (TEC)؟", o: [
   "برنامج يربط مناطق Approach Control عبر مسارات محددة من هيكل الطرق الجوية، ويُطبَّق عمومًا للطائرات غير النفاثة عند 10,000 قدم وأقل",
   "برنامج لطائرات النقل النفاثة فوق 30,000 قدم",
   "برنامج للتحكم فى الحركة على سطح المطار فقط",
   "برنامج طقس للمطارات الصغيرة" ], a: 0,
   e: "AIM: TEC يربط مناطق مراقبة الاقتراب بشبكة مسارات محددة داخل هيكل الطرق الجوية، ويُطبَّق عمومًا للطائرات غير النفاثة عند 10,000 قدم وأقل، مع استثناءات تاريخية لبعض المدن.",
   s: "AIM 4-1-19", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap4_section_1.html" },

 { q: "ماذا تعنى الإشارة الضوئية الخضراء الثابتة (Steady green) للطائرة فى الجو؟", o: [
   "مسموح بالهبوط",
   "مسموح بالتاكسى",
   "العودة للهبوط ثم انتظار إشارة أخرى",
   "المطار غير آمن، لا تهبط" ], a: 0,
   e: "جدول إشارات البرج: الأخضر الثابت للطائرة فى الجو = Cleared to land، وللطائرة على الأرض = Cleared for takeoff، وللمركبات = Cleared to cross/proceed/go.",
   s: "AIM 4-3-13 TBL 4-3-13", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap4_section_3.html" },

 { q: "ماذا تعنى الإشارة الخضراء المتقطعة (Flashing green) للطائرة على الأرض؟", o: [
   "مسموح بالتاكسى",
   "مسموح بالهبوط",
   "توقف فورًا",
   "ارجع إلى نقطة البداية" ], a: 0,
   e: "الجدول: الأخضر المتقطع للطائرة على الأرض = Cleared for taxi، وللطائرة فى الجو = Return for landing (تتبعها إشارة خضراء ثابتة فى الوقت المناسب).",
   s: "AIM 4-3-13 TBL 4-3-13", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap4_section_3.html" },

 { q: "ماذا تعنى الإشارة الحمراء الثابتة للطائرة فى الجو؟", o: [
   "أعطِ الأولوية لطائرات أخرى وواصل الدوران",
   "اهبط فورًا",
   "المطار غير آمن، لا تهبط",
   "تاكسى إلى المسار" ], a: 0,
   e: "الجدول: الأحمر الثابت للطائرة فى الجو = Give way to other aircraft and continue circling، وعلى الأرض = STOP.",
   s: "AIM 4-3-13 TBL 4-3-13", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap4_section_3.html" },

 { q: "ماذا تعنى الإشارة الحمراء المتقطعة للطائرة فى الجو؟", o: [
   "المطار غير آمن، لا تهبط",
   "تاكسى بعيدًا عن المسار",
   "توقف عن الحركة",
   "ارجع لنقطة البداية" ], a: 0,
   e: "الجدول: الأحمر المتقطع للطائرة فى الجو = Airport unsafe, do not land، وللطائرة على الأرض = Taxi clear of the runway in use.",
   s: "AIM 4-3-13 TBL 4-3-13", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap4_section_3.html" },

 { q: "ماذا تعنى الإشارة البيضاء المتقطعة للطائرة على الأرض؟", o: [
   "ارجع إلى نقطة البداية فى المطار",
   "مسموح بالهبوط",
   "توقف عن الحركة",
   "استخدم أقصى درجات الحذر" ], a: 0,
   e: "الجدول: الأبيض المتقطع = Return to starting point on airport للمركبات والطائرات على الأرض، ولا ينطبق على الطائرات فى الجو.",
   s: "AIM 4-3-13 TBL 4-3-13", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap4_section_3.html" },

 { q: "ماذا تعنى الإشارة الحمراء والخضراء بالتبادل؟", o: [
   "استخدم أقصى درجات الحذر",
   "مسموح بالهبوط",
   "توقف نهائيًا",
   "ارجع إلى نقطة البداية" ], a: 0,
   e: "الجدول: الأحمر والأخضر بالتبادل = Exercise extreme caution، وتنطبق على المركبات والطائرات على الأرض وفى الجو.",
   s: "AIM 4-3-13 TBL 4-3-13", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap4_section_3.html" },

 { q: "ما حدود ما يمكن إبلاغه بالإشارات الضوئية؟", o: [
   "الموافقة أو الرفض لما يعتزم الطيار فعله فقط، ولا تُنقل معلومات تفسيرية إلا بإشارة التحذير العامة",
   "تعليمات تفصيلية كاملة مثل الترددات والارتفاعات",
   "نصوص تصاريح IFR كاملة",
   "أى معلومة يطلبها الطيار" ], a: 0,
   e: "AIM: الإشارات تنقل الموافقة أو الرفض على الفعل المتوقع فقط، ولا تُنقل معلومات إضافية أو تفسيرية إلا بإشارة General Warning التى تنبّه الطيار للانتباه.",
   s: "AIM 4-3-13", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap4_section_3.html" },

 { q: "كيف يؤكد الطيار استلام الإشارات الضوئية نهارًا وليلًا؟", o: [
   "نهارًا بتحريك الـailerons أو الـrudder، وليلًا بإضاءة أنوار الهبوط أو الملاحة وميضًا",
   "نهارًا بإضاءة الأنوار، وليلًا بتحريك الدفة",
   "بالإرسال على 121.5 MHz فى الحالتين",
   "لا يلزم أى تأكيد" ], a: 0,
   e: "AIM: التأكيد نهارًا بتحريك الـailerons أو الـrudder، وليلًا بوميض أنوار الهبوط أو الملاحة.",
   s: "AIM 4-3-13", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap4_section_3.html" },

 { q: "مع من يتصل طيار الطائرة المغادرة قبل تشغيل المحركات؟", o: [
   "مع برج المراقبة على تردد Ground Control أو Clearance Delivery للحصول على وقت التشغيل والتاكسى أو التصريح",
   "مع FSS على تردد الطوارئ",
   "مع مركز ARTCC مباشرة",
   "مع شركة الوقود" ], a: 0,
   e: "AIM: على طيارى الطائرات المغادرة الاتصال بالبرج على تردد ground control/clearance delivery قبل تشغيل المحركات، والبقاء على التردد أثناء التاكسى والتشغيل التجريبى.",
   s: "AIM 4-3-14", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap4_section_3.html" },

 { q: "متى تُطبَّق إجراءات Gate Hold؟", o: [
   "عندما تتجاوز تأخيرات المغادرة أو يُتوقع أن تتجاوز 15 دقيقة",
   "عندما تتجاوز التأخيرات 60 دقيقة فقط",
   "فى الأحوال الجوية السيئة فقط",
   "عند طلب الطيار ذلك" ], a: 0,
   e: "AIM: تُطبَّق إجراءات gate hold كلما تجاوزت تأخيرات المغادرة أو كان يُتوقع أن تتجاوز 15 دقيقة، ويتصل الطيارون بـground control أو clearance delivery قبل تشغيل المحركات.",
   s: "AIM 4-3-15", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap4_section_3.html" },

 { q: "ما القاعدة الأساسية قبل تحريك طائرة على منطقة الحركة (movement area)؟", o: [
   "الحصول على موافقة مسبقة، وذكر موقعك على المطار عند طلب تعليمات التاكسى",
   "التحرك فورًا ثم إبلاغ البرج",
   "الانتظار حتى يناديك البرج",
   "طلب موافقة FSS" ], a: 0,
   e: "AIM: يجب الحصول على موافقة قبل تحريك الطائرة أو المركبة إلى منطقة الحركة أثناء عمل البرج، وذكر الموقع دائمًا عند طلب تعليمات التاكسى.",
   s: "AIM 4-3-18", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap4_section_3.html" },

 { q: "متى يعتبر مراقب البرج طائرة turbine-powered جاهزة للإقلاع؟", o: [
   "عندما تصل إلى المدرج أو منطقة التسخين، إلا إذا أبلغ الطيار بغير ذلك",
   "عند إقلاعها فعليًا",
   "بعد 10 دقائق من تشغيل المحركات",
   "عند طلبها التصريح مرتين" ], a: 0,
   e: "AIM: يعتبر المراقب الطائرة turbine-powered جاهزة للإقلاع عند وصولها إلى المدرج أو warm-up block إلا إذا أُبلغ بغير ذلك.",
   s: "AIM 4-3-15", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap4_section_3.html" },

 { q: "عندما تكون الرؤية الرسمية 3 أو 4 أميال فى Class D، ما التصرف الحكيم للطائرة VFR؟", o: [
   "الابتعاد عن منطقة الاقتراب، لأن الحدود الجوية حد أدنى والهامش الأكبر حكمة",
   "الطيران داخل منطقة الاقتراب لأن ذلك مسموح",
   "إلغاء خطة IFR فورًا",
   "طلب تصريح IFR من البرج" ], a: 0,
   e: "AIM: الطيران VFR فى Class B/C/D/E عند رؤية 3–4 أميال ليس ممنوعًا، لكن حسن التقدير يقتضى الابتعاد عن منطقة الاقتراب؛ الحدود الجوية هى حد أدنى.",
   s: "AIM 4-3-16", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap4_section_3.html" },

 { q: "كيف يجذب الطيار انتباه البرج ليلًا؟", o: [
   "بتشغيل نور الهبوط وتاكسى الطائرة إلى موضع بعيد عن المدرج النشط ليكون النور مرئيًا للبرج",
   "بإضاءة أنوار الكابينة الداخلية",
   "بالإرسال المتكرر على تردد الطوارئ",
   "بإيقاف المحركات" ], a: 0,
   e: "AIM: بين الغروب والشروق، يشغّل الطيار نور الهبوط ويتاكسى إلى موضع بعيد عن المدرج النشط ليكون النور مرئيًا للبرج، ويبقى النور حتى استلام الإشارة المناسبة.",
   s: "AIM 4-3-13", u: "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap4_section_3.html" }
 ]
});
})();
