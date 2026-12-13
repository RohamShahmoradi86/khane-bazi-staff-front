# PlayCenter Frontend

فرانت‌اند مستقل PlayCenter با Next.js 15، React 19، TypeScript و Tailwind CSS.

## راه‌اندازی

```bash
cp .env.local.example .env.local
npm install
npm run dev
```

سایت: `http://localhost:3000`
پنل مدیریت: `http://localhost:3000/admin/login`

## اتصال به بک‌اند

مقدار `NEXT_PUBLIC_API_BASE_URL` در `.env.local` باید به آدرس API و مسیر نسخه آن اشاره کند:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000/api/v1
NEXT_PUBLIC_TENANT_SLUG=demo-playcenter
```

بک‌اند مستقل در پوشه/ریپوی `playcenter-backend` اجرا می‌شود. در توسعه محلی، ابتدا بک‌اند و PostgreSQL را اجرا کن.

## دستورات مفید

```bash
npm run dev        # توسعه
npm run typecheck  # بررسی TypeScript
npm run build      # ساخت نسخه Production
npm run start      # اجرای نسخه Production پس از build
```

## نکات

- `node_modules/` و `.next/` را وارد Git نکن.
- `.env.local` محرمانه/محلی است؛ فقط `.env.local.example` را commit کن.
- توکن پنل در نسخه فعلی در `localStorage` نگهداری می‌شود؛ پیش از انتشار عمومی، بهتر است احراز هویت به Cookie امن و HttpOnly منتقل شود.


## حساب والدین و پیگیری تولد

- ورود/ساخت حساب: `/login`
- پروفایل و فهرست درخواست‌ها: `/profile`
- پیگیری عمومی بدون ورود: `/track`
- آدرس API در `.env.local` باید `http://localhost:8000/api/v1` باشد. پس از تغییر env، سرور Next.js را کامل متوقف و دوباره اجرا کنید.
- توکن حساب در `localStorage` مرورگر نگهداری می‌شود؛ این روش برای دموی محلی است. پیش از استفاده عمومی، احراز هویت production با OTP واقعی و کوکی امن HttpOnly جایگزین شود.
