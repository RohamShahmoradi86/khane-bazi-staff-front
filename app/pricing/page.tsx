import Link from "next/link";
import LegacyInteractions from "@/components/LegacyInteractions";

export default function PricingPage() {
  return (
    <div className="bg-warm-cream text-on-surface antialiased min-h-screen flex flex-col" dir="rtl">

<main className="flex-1 w-full max-w-md md:max-w-5xl mx-auto px-space-md py-space-lg flex flex-col gap-space-xl">

<section className="bg-surface-white rounded-xl p-space-lg ambient-shadow flex flex-col gap-space-md relative overflow-hidden">
<div className="inline-flex items-center gap-space-xs self-start bg-tertiary-fixed text-on-tertiary-fixed px-space-md py-space-xs rounded-full font-label-sm text-label-sm">
<span className="material-symbols-outlined text-base" style={{fontVariationSettings: "'FILL' 1"}}>verified</span>
<span>تعرفه‌های شفاف ۱۴۰۳</span>
</div>
<h1 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface">
        ورود به خانه بازی و پکیج‌های تولد
      </h1>
<p className="font-body-md text-body-md text-on-surface-variant">
        برای بازی کودک یک رزرو ورود کافی است. قیمت پکیج تولد بعد از تکمیل اطلاعات رزرو نمایش داده می‌شود.
      </p>
<div className="flex flex-wrap gap-space-sm pt-space-xs">
<a className="bg-primary-fixed text-on-primary-fixed px-space-md py-space-xs rounded-full font-label-sm text-label-sm hover:bg-primary-container hover:text-on-primary-container transition-colors" href="#playhouse-entry">
          ورود به خانه بازی
        </a>
<a className="bg-secondary-fixed text-on-secondary-fixed px-space-md py-space-xs rounded-full font-label-sm text-label-sm hover:bg-secondary-container hover:text-on-secondary-container transition-colors" href="#birthday-packages">
          پکیج‌های تولد
        </a>
<a className="bg-fresh-mint/25 text-on-surface px-space-md py-space-xs rounded-full font-label-sm text-label-sm hover:bg-fresh-mint/40 transition-colors" href="#addons">
          خدمات اضافه
        </a>
</div>
</section>

<section className="flex flex-col gap-space-md" id="playhouse-entry">
<div className="bg-surface-white rounded-xl p-space-lg ambient-shadow flex flex-col gap-space-md">
<h2 className="font-headline-sm text-headline-sm text-on-surface">ورود به خانه بازی</h2>
<p className="font-body-md text-body-md text-on-surface-variant">با یک رزرو، کودک از استخر توپ، ترامپولین و بازی‌های حرکتی استفاده می‌کند. همراهی یک والد برای هر کودک رایگان است.</p>
<Link className="block w-full py-space-md rounded-xl bg-primary-container text-center text-on-primary font-label-lg text-label-lg" href="/play">رزرو ورود به خانه بازی</Link>
</div>
</section>

<section className="flex flex-col gap-space-md" id="birthday-packages">
<div className="flex flex-col gap-space-xs">
<h2 className="font-headline-sm text-headline-sm text-on-surface">پکیج‌های جشن تولد</h2>
<p className="font-body-md text-body-md text-on-surface-variant">مقایسه و انتخاب بهترین پکیج برای یک روز فراموش‌نشدنی</p>
</div>
<div className="flex flex-col gap-space-lg">

<article className="bg-surface-white rounded-xl p-space-lg ambient-shadow flex flex-col gap-space-md">
<div className="flex items-center justify-between">
<span className="bg-tertiary-fixed text-on-tertiary-fixed px-space-md py-space-xs rounded-full font-label-sm text-label-sm">پکیج پایه</span>
<span className="font-label-sm text-label-sm text-on-surface-variant">تا ۱۰ کودک</span>
</div>
<ul className="flex flex-col gap-space-sm font-body-md text-body-md text-on-surface-variant">
<li className="flex items-center gap-space-sm">
<span className="material-symbols-outlined text-fresh-mint text-lg">check_circle</span>
<span>۲ ساعت استفاده از سالن بازی و اتاق تولد</span>
</li>
<li className="flex items-center gap-space-sm">
<span className="material-symbols-outlined text-fresh-mint text-lg">check_circle</span>
<span>میز و صندلی چیدمان شده و بادکنک‌آرایی ساده</span>
</li>
<li className="flex items-center gap-space-sm">
<span className="material-symbols-outlined text-fresh-mint text-lg">check_circle</span>
<span>پذیرایی نوشیدنی و میوه فصل</span>
</li>
</ul>
<Link className="block w-full py-space-md rounded-xl bg-surface-container text-center text-primary font-label-lg text-label-lg hover:bg-primary-fixed active:scale-95 transition-all duration-200" href="/birthday/reserve?package=basic">
            انتخاب پکیج پایه
          </Link>
</article>

<article className="bg-primary-container text-on-primary-container rounded-xl p-space-lg ambient-shadow-lg flex flex-col gap-space-md relative">
<div className="flex items-center justify-between">
<span className="bg-tertiary-fixed text-on-tertiary-fixed px-space-md py-space-xs rounded-full font-label-sm text-label-sm font-bold">پکیج ویژه • محبوب‌ترین</span>
<span className="font-label-sm text-label-sm text-on-primary-container/80">تا ۱۵ کودک</span>
</div>
<ul className="flex flex-col gap-space-sm font-body-md text-body-md text-on-primary-container">
<li className="flex items-center gap-space-sm">
<span className="material-symbols-outlined text-tertiary-fixed text-lg">check_circle</span>
<span>۳ ساعت سالن بازی به همراه مجری و مربی اختصاصی</span>
</li>
<li className="flex items-center gap-space-sm">
<span className="material-symbols-outlined text-tertiary-fixed text-lg">check_circle</span>
<span>تم تولد اختصاصی و بادکنک‌آرایی حرفه‌ای</span>
</li>
<li className="flex items-center gap-space-sm">
<span className="material-symbols-outlined text-tertiary-fixed text-lg">check_circle</span>
<span>کیک ۲ کیلویی سفارشی و عکاسی دیجیتال</span>
</li>
</ul>
<Link className="block w-full py-space-md rounded-xl bg-tertiary-fixed text-center text-on-tertiary-fixed font-label-lg text-label-lg font-bold hover:bg-tertiary-fixed-dim active:scale-95 transition-all duration-200" href="/birthday/reserve?package=special">
            رزرو پکیج ویژه
          </Link>
</article>

<article className="bg-surface-white rounded-xl p-space-lg ambient-shadow flex flex-col gap-space-md">
<div className="flex items-center justify-between">
<span className="bg-secondary-container text-on-secondary-container px-space-md py-space-xs rounded-full font-label-sm text-label-sm font-bold">پکیج VIP</span>
<span className="font-label-sm text-label-sm text-on-surface-variant">تا ۲۵ کودک</span>
</div>
<ul className="flex flex-col gap-space-sm font-body-md text-body-md text-on-surface-variant">
<li className="flex items-center gap-space-sm">
<span className="material-symbols-outlined text-secondary-container text-lg">check_circle</span>
<span>۴ ساعت قرق کامل سالن اختصاصی</span>
</li>
<li className="flex items-center gap-space-sm">
<span className="material-symbols-outlined text-secondary-container text-lg">check_circle</span>
<span>عکاسی، فیلم‌برداری و کلیپ یادگاری</span>
</li>
<li className="flex items-center gap-space-sm">
<span className="material-symbols-outlined text-secondary-container text-lg">check_circle</span>
<span>کیک ۳ کیلویی، پذیرایی کامل، گریم کودک و نمایش عروسکی</span>
</li>
</ul>
<Link className="block w-full py-space-md rounded-xl bg-secondary-container text-center text-on-secondary-container font-label-lg text-label-lg font-bold hover:bg-secondary-fixed-dim active:scale-95 transition-all duration-200" href="/birthday/reserve?package=vip">
            رزرو پکیج VIP
          </Link>
</article>
</div>
</section>

<section className="flex flex-col gap-space-md" id="addons">
<div className="flex flex-col gap-space-xs">
<h2 className="font-headline-sm text-headline-sm text-on-surface">خدمات اضافه</h2>
<p className="font-body-md text-body-md text-on-surface-variant">امکانات جانبی قابل افزودن به ورودی عادی یا پکیج تولد</p>
</div>
<div className="grid grid-cols-2 gap-space-md">
<div className="bg-surface-white rounded-xl p-space-md ambient-shadow flex flex-col gap-space-sm">
<div className="w-10 h-10 rounded-xl bg-secondary-fixed text-on-secondary-fixed flex items-center justify-center">
<span className="material-symbols-outlined">palette</span>
</div>
<h3 className="font-label-lg text-label-lg text-on-surface font-bold">گریم کودک</h3>
<span className="font-body-md text-body-md text-primary font-bold">۱۵۰,۰۰۰ تومان</span>
</div>
<div className="bg-surface-white rounded-xl p-space-md ambient-shadow flex flex-col gap-space-sm">
<div className="w-10 h-10 rounded-xl bg-tertiary-fixed text-on-tertiary-fixed flex items-center justify-center">
<span className="material-symbols-outlined">footprint</span>
</div>
<h3 className="font-label-lg text-label-lg text-on-surface font-bold">جوراب ضدلغزش</h3>
<span className="font-body-md text-body-md text-primary font-bold">۸۵,۰۰۰ تومان</span>
</div>
<div className="bg-surface-white rounded-xl p-space-md ambient-shadow flex flex-col gap-space-sm">
<div className="w-10 h-10 rounded-xl bg-sky-blue/25 text-on-surface flex items-center justify-center">
<span className="material-symbols-outlined">person_add</span>
</div>
<h3 className="font-label-lg text-label-lg text-on-surface font-bold">همراه اضافه</h3>
<span className="font-body-md text-body-md text-primary font-bold">۹۰,۰۰۰ تومان</span>
</div>
<div className="bg-surface-white rounded-xl p-space-md ambient-shadow flex flex-col gap-space-sm">
<div className="w-10 h-10 rounded-xl bg-primary-fixed text-on-primary-fixed flex items-center justify-center">
<span className="material-symbols-outlined">photo_camera</span>
</div>
<h3 className="font-label-lg text-label-lg text-on-surface font-bold">عکاسی (۱۰ فریم)</h3>
<span className="font-body-md text-body-md text-primary font-bold">۶۵۰,۰۰۰ تومان</span>
</div>
</div>
</section>

<section className="flex flex-col gap-space-md" id="pricing-faq">
<div className="flex flex-col gap-space-xs">
<h2 className="font-headline-sm text-headline-sm text-on-surface">سوالات متداول قیمت‌گذاری</h2>
<p className="font-body-md text-body-md text-on-surface-variant">پاسخ به پرسش‌های پرتکرار درباره هزینه‌ها</p>
</div>
<div className="flex flex-col gap-space-sm">
<div className="faq-item bg-surface-white rounded-xl ambient-shadow overflow-hidden">
<button className="faq-trigger w-full p-space-md flex items-center justify-between text-right gap-space-sm" type="button">
<span className="font-title-md text-title-md text-on-surface">آیا برای همراهی والدین هزینه دریافت می‌شود؟</span>
<span className="material-symbols-outlined text-primary transition-transform duration-200">expand_more</span>
</button>
<div className="faq-content hidden px-space-md pb-space-md font-body-md text-body-md text-on-surface-variant">
            خیر؛ همراهی یک نفر از والدین برای هر کودک کاملاً رایگان است. برای همراهان بیشتر، هزینه ورودی همراه اضافه محاسبه می‌گردد.
          </div>
</div>
<div className="faq-item bg-surface-white rounded-xl ambient-shadow overflow-hidden">
<button className="faq-trigger w-full p-space-md flex items-center justify-between text-right gap-space-sm" type="button">
<span className="font-title-md text-title-md text-on-surface">شرایط کنسلی یا تغییر زمان رزرو تولد چیست؟</span>
<span className="material-symbols-outlined text-primary transition-transform duration-200">expand_more</span>
</button>
<div className="faq-content hidden px-space-md pb-space-md font-body-md text-body-md text-on-surface-variant">
            تا ۷۲ ساعت پیش از مراسم می‌توانید بدون جریمه تاریخ جشن را جابه‌جا کنید یا مبلغ بیعانه را به طور کامل دریافت نمایید.
          </div>
</div>
<div className="faq-item bg-surface-white rounded-xl ambient-shadow overflow-hidden">
<button className="faq-trigger w-full p-space-md flex items-center justify-between text-right gap-space-sm" type="button">
<span className="font-title-md text-title-md text-on-surface">آیا تخفیف گروهی برای مهدکودک‌ها وجود دارد؟</span>
<span className="material-symbols-outlined text-primary transition-transform duration-200">expand_more</span>
</button>
<div className="faq-content hidden px-space-md pb-space-md font-body-md text-body-md text-on-surface-variant">
            بله، برای گروه‌های بالای ۱۰ کودک در روزهای عادی هفته تا ۲۵٪ تخفیف ویژه در نظر گرفته می‌شود.
          </div>
</div>
</div>
</section>
</main>

<footer className="w-full bg-surface-container-low mt-space-xl">
<div className="w-full px-space-md md:px-space-xl py-space-xl max-w-7xl mx-auto flex flex-col gap-space-lg">
<div className="flex flex-col gap-space-xs">
<span className="font-headline-sm text-headline-sm text-primary">PlayCenter</span>
<p className="font-body-md text-body-md text-on-surface-variant">دنیای امن و شاد بازی و سرگرمی برای کودکان</p>
</div>
<div className="grid grid-cols-2 gap-space-sm font-body-md text-body-md">
<Link className="text-on-surface-variant hover:text-primary active:scale-95 transition-all duration-200" href="/">صفحه اصلی</Link>
<Link className="text-on-surface-variant hover:text-primary active:scale-95 transition-all duration-200" href="/services">خدمات و امکانات</Link>
<Link className="text-on-surface-variant hover:text-primary active:scale-95 transition-all duration-200" href="/birthday">جشن تولد</Link>
<Link className="text-primary font-bold hover:text-primary active:scale-95 transition-all duration-200" href="/pricing">تعرفه‌ها</Link>
<Link className="text-on-surface-variant hover:text-primary active:scale-95 transition-all duration-200" href="/gallery">گالری تصاویر</Link>
<Link className="text-on-surface-variant hover:text-primary active:scale-95 transition-all duration-200" href="/about">درباره ما</Link>
<Link className="text-on-surface-variant hover:text-primary active:scale-95 transition-all duration-200" href="/contact">تماس با ما</Link>
<Link className="text-on-surface-variant hover:text-primary active:scale-95 transition-all duration-200" href="/faq">سوالات متداول</Link>
</div>
<div className="pt-space-md font-label-sm text-label-sm text-on-surface-variant">
        © ۱۴۰۳ تمامی حقوق برای PlayCenter محفوظ است.
      </div>
</div>
</footer>

<LegacyInteractions page="7" /></div>
  );
}
