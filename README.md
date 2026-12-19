# منصة التدريب — نماذج اختبارات مجابة

موقع ثابت (HTML/CSS/JS بلا خطوة بناء) يعمل على GitHub Pages، ويعمل بلا إنترنت بعد أول زيارة (PWA).

## الصفحات
- `index.html` — لوحة: تقدّمك، أفضل نتائجك، آخر المحاولات، الأقسام، وزر امتحان شامل.
- `section.html?id=<section>` — نماذج قسم واحد مع أفضل نتيجة لكل نموذج.
- `exam.html?section=<section>&bank=<bank>` — محرّك الاختبار (مؤقّت، خريطة أسئلة، نتيجة فورية).
- `exam.html?mode=study` — مراجعة الإجابات لكل الأسئلة.
- `exam.html?mode=all` — امتحان شامل: ٢٠ سؤالًا عشوائية من كل الأقسام.
- `exam.html?mode=wrong&a=<attemptId>` — إعادة الأسئلة الخاطئة فقط من محاولة سابقة.
- `result.html?a=<attemptId>` — النتيجة ومراجعة كل سؤال.
- `certificate.html?a=<attemptId>` — شهادة قابلة للطباعة (A4).
- `search.html?q=…` — بحث فورى فى كل الأسئلة، و`search.html?view=bookmarks` للمحفوظات.

## البنية
```
index.html · section.html · exam.html · result.html · certificate.html · search.html
style.css · app.js          محرّك الموقع (لا يُعدَّل عند إضافة محتوى)
sections.js                 فهرس الأقسام (العنوان، الوصف، الأيقونة، ملف البيانات)
cns.js · office.js          بنوك الأسئلة، كل قسم فى ملف مستقل
manifest.webmanifest · sw.js · icon-*.png   تثبيت على الهاتف وعمل بلا إنترنت
plex-*.woff2                خط IBM Plex Sans Arabic مستضاف محليًا
```

## إضافة قسم جديد
1. أنشئ ملفًا مثل `new-section.js`:
```js
registerBank("<id>", {
  id: "b1", title: "اسم النموذج", desc: "وصف مختصر",
  minutes: 20, pass: 70,
  src: { label: "المرجع", url: "https://…" },
  questions: [
    { q: "نص السؤال", o: ["أ","ب","ج","د"], a: 0, e: "الشرح", s: "موضع المرجع", u: "https://…" }
  ]
});
```
2. أضف سطرًا فى `sections.js` بالمعرّف نفسه واسم الملف الجديد (وأيقونة من مجموعة الأيقونات فى `app.js`).

لا يحتاج المحرّك أى تعديل. الخيارات تُخلط فى كل محاولة، والنتائج والمحفوظات تُخزَّن فى `localStorage`
(`train.attempts.v2` و`train.bookmarks.v1`) ببنية تسمح بإضافة حسابات وتقدّم لاحقًا.

## المصادر
كل سؤال مذكور معه موضع مرجعه: FAA AIM (الفصل الأول، والفصل الرابع، و4-3، و5-1-11)،
Microsoft Support (Excel، Microsoft To Do، Outlook، Word)، وMicrosoft Writing Style Guide.
