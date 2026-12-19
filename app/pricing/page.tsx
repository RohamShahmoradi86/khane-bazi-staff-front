import Link from "next/link";
import LegacyInteractions from "@/components/LegacyInteractions";

export default function PricingPage() {
  return (
    <div className="bg-warm-cream text-on-surface antialiased min-h-screen flex flex-col" dir="rtl">

<header className="sticky top-0 z-40 w-full bg-surface-white shadow-sm">
<div className="flex justify-between items-center w-full px-space-md md:px-space-xl max-w-7xl mx-auto h-16">
<div className="flex items-center gap-space-sm">
<button aria-label="منو" className="p-space-sm rounded-xl text-on-surface-variant hover:bg-surface-container-low hover:text-primary active:scale-95 transition-all duration-200 flex items-center justify-center" id="menu-open-btn" type="button">
<span className="material-symbols-outlined">menu</span>
</button>
<Link className="font-headline-sm text-headline-sm font-extrabold tracking-tight text-primary" href="/">PlayCenter</Link>
</div>
<a className="bg-primary-container text-on-primary-container font-label-lg text-label-lg px-space-md py-space-sm rounded-xl active:scale-95 transition-all duration-200 hover:bg-primary" href="#birthday-packages">
        رزرو جشن تولد
      </a>
</div>
</header>

<div className="fixed inset-0 bg-on-surface/40 z-50 hidden transition-opacity duration-200" id="drawer-backdrop"></div>
<aside className="fixed top-0 right-0 z-50 h-full w-72 bg-surface-white shadow-lg rounded-l-xl transform translate-x-full transition-transform duration-300 flex flex-col p-space-lg gap-space-sm" id="navigation-drawer">
<div className="flex items-center justify-between pb-space-md mb-space-sm">
<span className="font-headline-sm text-headline-sm text-primary">PlayCenter</span>
<button aria-label="بستن منو" className="p-space-xs rounded-xl text-on-surface-variant hover:bg-surface-container-low active:scale-95 transition-all duration-200" id="menu-close-btn" type="button">
<span className="material-symbols-outlined">close</span>
</button>
</div>
<nav className="flex flex-col gap-space-xs overflow-y-auto">
<Link className="flex items-center gap-space-md text-on-surface-variant px-space-md py-space-sm rounded-xl hover:bg-surface-container-low hover:text-on-surface active:scale-95 transition-all duration-200 font-label-lg text-label-lg" href="/">
<span className="material-symbols-outlined">home</span>
<span>صفحه اصلی</span>
</Link>
<Link className="flex items-center gap-space-md text-on-surface-variant px-space-md py-space-sm rounded-xl hover:bg-surface-container-low hover:text-on-surface active:scale-95 transition-all duration-200 font-label-lg text-label-lg" href="/services">
<span className="material-symbols-outlined">toys</span>
<span>خدمات و امکانات</span>
</Link>
<Link className="flex items-center gap-space-md text-on-surface-variant px-space-md py-space-sm rounded-xl hover:bg-surface-container-low hover:text-on-surface active:scale-95 transition-all duration-200 font-label-lg text-label-lg" href="/birthday">
<span className="material-symbols-outlined">cake</span>
<span>جشن تولد</span>
</Link>
<Link aria-current="page" className="flex items-center gap-space-md bg-primary-fixed text-on-primary-fixed rounded-xl px-space-md py-space-sm font-label-lg text-label-lg font-bold active:scale-95 transition-all duration-200" href="/pricing">
<span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>payments</span>
<span>تعرفه‌ها</span>
</Link>
<Link className="flex items-center gap-space-md text-on-surface-variant px-space-md py-space-sm rounded-xl hover:bg-surface-container-low hover:text-on-surface active:scale-95 transition-all duration-200 font-label-lg text-label-lg" href="/gallery">
<span className="material-symbols-outlined">photo_library</span>
<span>گالری تصاویر</span>
</Link>
<Link className="flex items-center gap-space-md text-on-surface-variant px-space-md py-space-sm rounded-xl hover:bg-surface-container-low hover:text-on-surface active:scale-95 transition-all duration-200 font-label-lg text-label-lg" href="/about">
<span className="material-symbols-outlined">info</span>
<span>درباره ما</span>
</Link>
<Link className="flex items-center gap-space-md text-on-surface-variant px-space-md py-space-sm rounded-xl hover:bg-surface-container-low hover:text-on-surface active:scale-95 transition-all duration-200 font-label-lg text-label-lg" href="/contact">
<span className="material-symbols-outlined">call</span>
<span>تماس با ما</span>
</Link>
<Link className="flex items-center gap-space-md text-on-surface-variant px-space-md py-space-sm rounded-xl hover:bg-surface-container-low hover:text-on-surface active:scale-95 transition-all duration-200 font-label-lg text-label-lg" href="/faq">
<span className="material-symbols-outlined">help</span>
<span>سوالات متداول</span>
</Link>
</nav>
</aside>

<main className="flex-1 w-full max-w-md md:max-w-5xl mx-auto px-space-md py-space-lg flex flex-col gap-space-xl">

<section className="bg-surface-white rounded-xl p-space-lg ambient-shadow flex flex-col gap-space-md relative overflow-hidden">
<div className="inline-flex items-center gap-space-xs self-start bg-tertiary-fixed text-on-tertiary-fixed px-space-md py-space-xs rounded-full font-label-sm text-label-sm">
<span className="material-symbols-outlined text-base" style={{fontVariationSettings: "'FILL' 1"}}>verified</span>
<span>تعرفه‌های شفاف ۱۴۰۳</span>
</div>
<h1 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface">
        تعرفه‌ها و پکیج‌های بازی
      </h1>
<p className="font-body-md text-body-md text-on-surface-variant">
        تمامی قیمت‌ها با هدف شفافیت کامل و بدون هزینه‌های پنهان طراحی شده‌اند تا با خیال راحت بهترین انتخاب را برای شادی فرزندتان داشته باشید.
      </p>
<div className="flex flex-wrap gap-space-sm pt-space-xs">
<a className="bg-primary-fixed text-on-primary-fixed px-space-md py-space-xs rounded-full font-label-sm text-label-sm hover:bg-primary-container hover:text-on-primary-container transition-colors" href="#hourly-pricing">
          ورودی ساعتی
        </a>
<a className="bg-secondary-fixed text-on-secondary-fixed px-space-md py-space-xs rounded-full font-label-sm text-label-sm hover:bg-secondary-container hover:text-on-secondary-container transition-colors" href="#birthday-packages">
          پکیج‌های تولد
        </a>
<a className="bg-fresh-mint/25 text-on-surface px-space-md py-space-xs rounded-full font-label-sm text-label-sm hover:bg-fresh-mint/40 transition-colors" href="#addons">
          خدمات اضافه
        </a>
</div>
</section>

<section className="flex flex-col gap-space-md" id="hourly-pricing">
<div className="flex flex-col gap-space-xs">
<h2 className="font-headline-sm text-headline-sm text-on-surface">ورودی عادی و تعرفه ساعتی</h2>
<p className="font-body-md text-body-md text-on-surface-variant">تعرفه حضور در سالن بازی بر اساس روز هفته</p>
</div>

<div className="bg-surface-container p-space-xs rounded-xl grid grid-cols-2 gap-space-xs">
<button className="py-space-sm px-space-sm rounded-lg font-label-lg text-label-lg bg-primary-container text-on-primary-container transition-all duration-200" id="btn-weekday" type="button">
          روزهای عادی
        </button>
<button className="py-space-sm px-space-sm rounded-lg font-label-lg text-label-lg text-on-surface-variant hover:text-on-surface transition-all duration-200" id="btn-holiday" type="button">
          ایام تعطیل و آخر هفته
        </button>
</div>

<div className="flex flex-col gap-space-md">

<div className="bg-surface-white rounded-xl p-space-lg ambient-shadow flex items-center justify-between gap-space-md">
<div className="flex items-center gap-space-md">
<div className="w-12 h-12 rounded-xl bg-primary-fixed text-primary flex items-center justify-center shrink-0">
<span className="material-symbols-outlined">schedule</span>
</div>
<div>
<h3 className="font-title-md text-title-md text-on-surface font-bold">ساعت اول بازی</h3>
<p className="font-label-sm text-label-sm text-on-surface-variant">دسترسی کامل به تمام وسایل</p>
</div>
</div>
<div className="text-left shrink-0">
<span className="font-headline-sm text-headline-sm text-primary block" id="price-first-hour">۱۸۰,۰۰۰</span>
<span className="font-label-sm text-label-sm text-on-surface-variant">تومان</span>
</div>
</div>

<div className="bg-surface-white rounded-xl p-space-lg ambient-shadow flex items-center justify-between gap-space-md">
<div className="flex items-center gap-space-md">
<div className="w-12 h-12 rounded-xl bg-sky-blue/25 text-on-surface flex items-center justify-center shrink-0">
<span className="material-symbols-outlined">more_time</span>
</div>
<div>
<h3 className="font-title-md text-title-md text-on-surface font-bold">هر ساعت اضافه</h3>
<p className="font-label-sm text-label-sm text-on-surface-variant">محاسبه پس از ساعت اول</p>
</div>
</div>
<div className="text-left shrink-0">
<span className="font-headline-sm text-headline-sm text-primary block" id="price-extra-hour">۱۲۰,۰۰۰</span>
<span className="font-label-sm text-label-sm text-on-surface-variant">تومان</span>
</div>
</div>

<div className="bg-surface-white rounded-xl p-space-lg ambient-shadow flex items-center justify-between gap-space-md">
<div className="flex items-center gap-space-md">
<div className="w-12 h-12 rounded-xl bg-fresh-mint/25 text-on-surface flex items-center justify-center shrink-0">
<span className="material-symbols-outlined">all_inclusive</span>
</div>
<div>
<h3 className="font-title-md text-title-md text-on-surface font-bold">بلیت تمام‌روز</h3>
<p className="font-label-sm text-label-sm text-on-surface-variant">بازی نامحدود در طول روز</p>
</div>
</div>
<div className="text-left shrink-0">
<span className="font-headline-sm text-headline-sm text-primary block" id="price-full-day">۴۵۰,۰۰۰</span>
<span className="font-label-sm text-label-sm text-on-surface-variant">تومان</span>
</div>
</div>
</div>

<div className="bg-fresh-mint/20 rounded-xl p-space-md flex items-center gap-space-sm">
<span className="material-symbols-outlined text-on-surface">family_restroom</span>
<span className="font-label-sm text-label-sm text-on-surface">همراهی یک والد به ازای هر کودک کاملاً رایگان است.</span>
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
<div className="flex items-baseline gap-space-xs">
<span className="font-display-lg-mobile text-display-lg-mobile text-on-surface">۴,۵۰۰,۰۰۰</span>
<span className="font-body-md text-body-md text-on-surface-variant">تومان</span>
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
<Link className="block w-full py-space-md rounded-xl bg-surface-container text-center text-primary font-label-lg text-label-lg hover:bg-primary-fixed active:scale-95 transition-all duration-200" href="/birthday">
            انتخاب پکیج پایه
          </Link>
</article>

<article className="bg-primary-container text-on-primary-container rounded-xl p-space-lg ambient-shadow-lg flex flex-col gap-space-md relative">
<div className="flex items-center justify-between">
<span className="bg-tertiary-fixed text-on-tertiary-fixed px-space-md py-space-xs rounded-full font-label-sm text-label-sm font-bold">پکیج ویژه • محبوب‌ترین</span>
<span className="font-label-sm text-label-sm text-on-primary-container/80">تا ۱۵ کودک</span>
</div>
<div className="flex items-baseline gap-space-xs">
<span className="font-display-lg-mobile text-display-lg-mobile text-on-primary">۷,۸۰۰,۰۰۰</span>
<span className="font-body-md text-body-md text-on-primary-container/80">تومان</span>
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
<Link className="block w-full py-space-md rounded-xl bg-tertiary-fixed text-center text-on-tertiary-fixed font-label-lg text-label-lg font-bold hover:bg-tertiary-fixed-dim active:scale-95 transition-all duration-200" href="/birthday">
            رزرو پکیج ویژه
          </Link>
</article>

<article className="bg-surface-white rounded-xl p-space-lg ambient-shadow flex flex-col gap-space-md">
<div className="flex items-center justify-between">
<span className="bg-secondary-container text-on-secondary-container px-space-md py-space-xs rounded-full font-label-sm text-label-sm font-bold">پکیج VIP</span>
<span className="font-label-sm text-label-sm text-on-surface-variant">تا ۲۵ کودک</span>
</div>
<div className="flex items-baseline gap-space-xs">
<span className="font-display-lg-mobile text-display-lg-mobile text-on-surface">۱۲,۵۰۰,۰۰۰</span>
<span className="font-body-md text-body-md text-on-surface-variant">تومان</span>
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
<Link className="block w-full py-space-md rounded-xl bg-secondary-container text-center text-on-secondary-container font-label-lg text-label-lg font-bold hover:bg-secondary-fixed-dim active:scale-95 transition-all duration-200" href="/birthday">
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
