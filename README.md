# دليل الجرائم والمواد القانونية الجزائرية — Android · iOS · Desktop · PWA

مصدر الحقيقة الوحيد هو `src/index.src.html` (ملف تطبيقك الأصلي). كل المنصات تُبنى منه بأمر واحد.

## هيكل المشروع
| المسار | الوظيفة |
|---|---|
| `src/index.src.html` | **تطبيقك الأصلي** — عدّل القوانين والنصوص هنا |
| `src/native.js / native.css` | زر الرجوع في أندرويد، المناطق الآمنة (النوتش)، تسجيل PWA |
| `scripts/build-web.js` | يحوّل المصدر إلى `www/` يعمل **بلا إنترنت** (Tailwind + FontAwesome + Cairo محلية) |
| `capacitor.config.json` | إعداد أندرويد/آيفون (`dz.legal.guide`) |
| `electron/main.js` | نافذة سطح المكتب |
| `tools/legal-admin.html` | منصة إعداد التحيينات ونشر `update.json` |
| `.github/workflows/` | بناء آلي: APK / iOS / Windows+Mac+Linux / PWA |

## 1) أول تشغيل
```bash
npm install
npm run icons        # يولّد الأيقونات وشاشات البداية (يتطلب python3 + pillow)
npm run serve        # تجربة محلية على http://localhost:8080
```

## 2) أندرويد (يلزم Android Studio)
```bash
npm run android:add   # مرة واحدة
npm run android       # يبني www ويزامن ويفتح Android Studio ← Run ▶ أو Build > Build APK
```
- **بدون جهاز**: Actions ← «Android APK» ← Run workflow ← نزّل `app-debug.apk` وثبّته مباشرة.
- **للنشر على Google Play** (حساب مطوّر 25$ مرة واحدة): في Android Studio اختر `Build > Generate Signed Bundle (AAB)`.
  **احفظ ملف الـkeystore وكلمة سره في مكان آمن** — فقدانه يمنعك من تحديث التطبيق نهائياً.

## 3) آيفون (يلزم جهاز Mac + Xcode)
```bash
npm run ios:add && npm run ios    # يفتح Xcode ← اختر Team ← Run
```
- النشر على App Store أو TestFlight يتطلب **Apple Developer Program (99$ سنوياً)** — لا يوجد بديل مجاني للتوزيع الرسمي.
- **بديل مجاني فوري**: نسخة PWA — افتح رابط GitHub Pages في Safari ← مشاركة ← «إضافة إلى الشاشة الرئيسية».

## 4) سطح المكتب
```bash
npm run desktop       # تشغيل مباشر
npm run dist:win      # → dist/*.exe   (نفّذه على Windows)
npm run dist:mac      # → dist/*.dmg   (على macOS)
npm run dist:linux    # → dist/*.AppImage / *.deb
```
أو من Actions ← «Desktop» ← تُبنى الأنظمة الثلاثة آلياً.

## 5) PWA (ويب قابل للتثبيت)
في GitHub: Settings ← Pages ← Source: **GitHub Actions**، ثم شغّل «PWA (GitHub Pages)».

## تحيين القوانين (بدون إعادة نشر المتجر)
نظام `update.json` داخل التطبيق يعمل كما هو على كل المنصات: أنشئ التحيين من `tools/legal-admin.html`
وانشره على مستودع `legal-updates` فيصل لجميع المستخدمين فوراً. أعد بناء التطبيق ونشره في المتاجر
فقط عندما تدمج القوانين الجديدة في `src/index.src.html` نفسه أو تغيّر الكود.

## عند تغيير المصدر
عدّل `src/index.src.html` ثم `npm run sync` (أندرويد/آيفون) أو أعد بناء سطح المكتب. لا تعدّل `www/` يدوياً (يُعاد توليده).
