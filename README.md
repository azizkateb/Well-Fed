# صفحة هبوط عيادات إرادة (ERC)

صفحة هبوط بالعربية / RTL تطابق التصميم المرجعي (نسختي سطح المكتب والجوال)، مع فورم التقاط عملاء (الاسم + رقم الجوال)، تتبّع مصدر عبر UTM، ونافذة شكر منبثقة تظهر بعد الإرسال.

## التقنيات

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** (RTL + خط Tajawal)
- **Google Sheets + Apps Script** لحفظ البيانات
- **UTM** لتتبّع مصدر كل عميل

## التصميم والاستجابة

- نسخة **سطح المكتب** (`DesktopLayout`): عمودان — النص والفورم يميناً، صورة العيادة يساراً، تظهر من `lg` وما فوق.
- نسخة **الجوال/التابلت** (`MobileLayout`): تخطيط عمودي متوسّط بخلفية العيادة الخفيفة، تظهر تحت `lg`.
- المكوّنات مشتركة وقابلة لإعادة الاستخدام: `Logo`، `LeadForm`، `FeatureItem`، `ThankYouModal`، `icons`.

## الصور (خلفيات العيادة)

- `public/clinic-desktop.png` — صورة الاستقبال لنسخة سطح المكتب.
- `public/clinic-mobile.png` — خلفية الجوال الخفيفة.
- يمكن استبدالها بصور العيادة الفعلية + الشعار الرسمي لاحقاً.

## التشغيل محلياً

```bash
npm install
cp .env.example .env.local   # ثم اضبط الروابط
npm run dev
```

افتح http://localhost:3000

## ربط Google Sheets (على حساب العميل)

1. أنشئ Google Sheet جديد من حساب العميل.
2. Extensions > Apps Script والصق محتوى `google-apps-script/Code.gs`.
3. (اختياري) اضبط `NOTIFY_EMAIL` لإشعار بريدي لكل عميل جديد.
4. Deploy > New deployment > Web app (Execute as: Me ، Access: Anyone).
5. انسخ رابط الويب أب إلى `NEXT_PUBLIC_SHEETS_WEBHOOK_URL` في `.env.local`.

> ملاحظة خصوصية: كل الربط (Sheet + الإيميل + Pixels) على حسابات العميل نفسه حفاظاً على خصوصية المرضى.

## تتبّع المصدر (UTM)

أعطِ كل منصة رابطاً مميّزاً، مثال:

```
https://your-domain.com/?utm_source=snapchat&utm_campaign=summer
https://your-domain.com/?utm_source=tiktok&utm_campaign=summer
https://your-domain.com/?utm_source=instagram&utm_campaign=summer
```

تُحفظ هذه القيم تلقائياً مع كل عميل في عمود المصدر.

## النشر (Vercel)

```bash
npm run build
```

ارفع المشروع على Vercel وأضف متغيرات البيئة من `.env.example`.

## بنية المشروع

```
src/
  app/
    layout.tsx        # RTL + خط Tajawal
    page.tsx          # يجمع نسختي سطح المكتب والجوال
    globals.css
  components/
    DesktopLayout.tsx
    MobileLayout.tsx
    Logo.tsx
    LeadForm.tsx       # الفورم + التحقق + الإرسال + النافذة
    ThankYouModal.tsx
    FeatureItem.tsx
    icons.tsx
  lib/
    utm.ts
google-apps-script/
  Code.gs
public/
  clinic-desktop.png
  clinic-mobile.png
```
