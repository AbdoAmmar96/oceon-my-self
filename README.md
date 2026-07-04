# Ocean Drilling & Trading — React + Vite (v7)

موقع كامل معاد تصميمه لشركة Ocean Drilling & Trading — هوية "Descend to the Source" بألوان اللوجو (كحلي المحيط + الأزرق + السماوي + رمادي الستيل)، مبني على React 18 + Vite 5 + Framer Motion، ومحتوى حقيقي 100% مستخرج من oceandrilling.co.uk.

## التشغيل

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # ينتج dist/ جاهز للرفع على أي استضافة static
npm run preview    # معاينة الـ build
```

> ملاحظة للنشر: الراوتر BrowserRouter — على الاستضافة لازم SPA fallback
> (كل المسارات → index.html). على Netlify: ملف `_redirects` بسطر
> `/* /index.html 200` — على Apache: `.htaccess` بإعادة توجيه لـ index.html.

## الصفحات

| المسار | المحتوى |
|---|---|
| `/` | Hero سينمائي + ماركيه 15 براند + عدادات + 13 فئة (strata) + 8 معدات مميزة + الخدمات الثلاثة + نبذة + الشركاء + CTA |
| `/about` | القصة + التايملاين + العدادات + القيم الستة (من صفحة Vision & Mission الأصلية) |
| `/equipment` | 12 وحدة حقيقية بصور من الكتالوج + فلاتر بالفئة + فلتر "متاح للتأجير" |
| `/services` | حفر · تجارة وتوريد · **تأجير المعدات** — بلوكات متبادلة بعمق تصاعدي |
| `/contact` | البيانات الحقيقية (لارنكا، قبرص) + فورم يفتح تطبيق البريد (بدون باك إند) |

## العناصر المميزة

- **Loader بريمة الحفر**: عداد عمق تنازلي −0000م → −3200م عند فتح الموقع
- **Depth Gauge**: HUD ثابت يمين الشاشة — البريمة بتلف مع السكرول + قراءة عمق حية (موبايل: شريط تقدم علوي)
- **Strata**: خطوط طبقات جيولوجية في الخلفيات الداكنة + مسطرة أعماق على صورة الـ hero
- أنيميشن: Framer Motion (reveals، parallax، page transitions، layout animation في فلاتر المعدات) + احترام `prefers-reduced-motion`
- **8pt grid** صارم في كل الـ spacing + خطوط الهوية المعتمدة (Archivo مع محور wdth + IBM Plex Sans/Mono)

## البيانات (`src/data/site.js`)

كل المحتوى في ملف واحد: بيانات الشركة، 13 فئة، 12 منتج (بالميتاداتا الأصلية: "Available in Peshawar, Pakistan"، "Length 9 m · Ø 2.5″–18.5″"...)، البراندات، الخدمات، القيم، الإحصائيات.

## ⚠️ مطلوب مراجعتك قبل النشر

1. **الإحصائيات** — `190+ machines` و`15+ brands` مبنية على عدّ الكتالوج الحالي (تقدير معقول، مش رقم رسمي من العميل).
2. **ساعات العمل** في صفحة Contact (Mon–Sat · 08:00–18:00 EET) — افتراض، محتاج تأكيد من العميل.
3. **وعد "quotation within one working day"** — راجعه مع العميل.
4. **اللوجو** `public/images/logo.png` منزّل من الموقع القديم (155×69) — لو في نسخة SVG أو أعلى دقة استبدله بنفس الاسم.
5. **صور الشركاء** أسماؤها partner1–4 — لو في شركاء جدد ضيفهم في `src/data/site.js`.

---

© 2026 Business Partner for Information Technology · bp-eg.com

---

# English quick reference

Full redesign for Ocean Drilling & Trading. React 18 + Vite 5 + React Router 6 + Framer Motion. Real content fetched from the live site (13 categories, 12 catalogue units with original metadata, Cyprus contact details, brand list). Signature elements: drill-bit loader with depth counter, scroll-linked depth gauge HUD, strata backgrounds, strict 8pt grid, Archivo (wdth axis) + IBM Plex type system, `prefers-reduced-motion` support. Deploy `dist/` to any static host with SPA fallback.
