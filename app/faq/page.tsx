import Link from "next/link";
import LegacyInteractions from "@/components/LegacyInteractions";

export default function FaqPage() {
  return (
    <div className="bg-warm-cream text-on-surface min-h-screen flex flex-col" dir="rtl">

<header className="sticky top-0 z-40 w-full bg-surface-white shadow-sm">
<div className="flex justify-between items-center w-full px-space-md md:px-space-xl max-w-7xl mx-auto h-16">
<div className="flex items-center gap-space-sm">
<button aria-label="منو" className="p-space-sm rounded-xl text-on-surface-variant hover:bg-surface-container-low hover:text-primary active:scale-95 transition-all duration-200 flex items-center justify-center" id="menuBtn">
<span className="material-symbols-outlined">menu</span>
</button>
<Link className="text-headline-sm font-headline-sm text-primary tracking-tight" href="/">PlayCenter</Link>
</div>
<Link className="bg-primary-container text-on-primary-container font-label-lg text-label-lg px-space-md py-space-sm rounded-xl hover:bg-primary active:scale-95 transition-all duration-200" href="/birthday">رزرو جشن تولد</Link>
</div>
</header>

<div className="fixed inset-0 z-50 bg-on-surface/40 backdrop-blur-xs hidden transition-opacity duration-200" id="drawerOverlay"></div>
<aside className="fixed top-0 right-0 z-50 h-full w-72 bg-surface-white shadow-lg rounded-l-xl p-space-lg flex flex-col gap-space-sm transform translate-x-full transition-transform duration-300" id="navDrawer">
<div className="flex items-center justify-between pb-space-md mb-space-sm">
<span className="text-headline-sm font-headline-sm text-primary">PlayCenter</span>
<button aria-label="بستن منو" className="p-space-sm rounded-xl text-on-surface-variant hover:bg-surface-container-low active:scale-95 transition-all duration-200 flex items-center justify-center" id="closeDrawerBtn">
<span className="material-symbols-outlined">close</span>
</button>
</div>
<nav className="flex flex-col gap-space-xs overflow-y-auto">
<Link className="flex items-center gap-space-md text-label-lg font-label-lg text-on-surface-variant px-space-md py-space-sm rounded-xl hover:bg-surface-container-low hover:text-on-surface active:scale-95 transition-all duration-200" href="/">
<span className="material-symbols-outlined">home</span>
<span>صفحه اصلی</span>
</Link>
<Link className="flex items-center gap-space-md text-label-lg font-label-lg text-on-surface-variant px-space-md py-space-sm rounded-xl hover:bg-surface-container-low hover:text-on-surface active:scale-95 transition-all duration-200" href="/services">
<span className="material-symbols-outlined">toys</span>
<span>خدمات و امکانات</span>
</Link>
<Link className="flex items-center gap-space-md text-label-lg font-label-lg text-on-surface-variant px-space-md py-space-sm rounded-xl hover:bg-surface-container-low hover:text-on-surface active:scale-95 transition-all duration-200" href="/birthday">
<span className="material-symbols-outlined">cake</span>
<span>جشن تولد</span>
</Link>
<Link className="flex items-center gap-space-md text-label-lg font-label-lg text-on-surface-variant px-space-md py-space-sm rounded-xl hover:bg-surface-container-low hover:text-on-surface active:scale-95 transition-all duration-200" href="/pricing">
<span className="material-symbols-outlined">payments</span>
<span>تعرفه‌ها</span>
</Link>
<Link className="flex items-center gap-space-md text-label-lg font-label-lg text-on-surface-variant px-space-md py-space-sm rounded-xl hover:bg-surface-container-low hover:text-on-surface active:scale-95 transition-all duration-200" href="/gallery">
<span className="material-symbols-outlined">photo_library</span>
<span>گالری تصاویر</span>
</Link>
<Link className="flex items-center gap-space-md text-label-lg font-label-lg text-on-surface-variant px-space-md py-space-sm rounded-xl hover:bg-surface-container-low hover:text-on-surface active:scale-95 transition-all duration-200" href="/about">
<span className="material-symbols-outlined">info</span>
<span>درباره ما</span>
</Link>
<Link className="flex items-center gap-space-md text-label-lg font-label-lg text-on-surface-variant px-space-md py-space-sm rounded-xl hover:bg-surface-container-low hover:text-on-surface active:scale-95 transition-all duration-200" href="/contact">
<span className="material-symbols-outlined">call</span>
<span>تماس با ما</span>
</Link>
<Link className="flex items-center gap-space-md text-label-lg font-label-lg bg-primary-fixed text-on-primary-fixed rounded-xl px-space-md py-space-sm font-bold active:scale-95 transition-all duration-200" href="/faq">
<span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>help</span>
<span>سوالات متداول</span>
</Link>
</nav>
</aside>

<main className="flex-1 w-full max-w-md md:max-w-5xl mx-auto px-space-md py-space-lg flex flex-col gap-space-lg">

<section className="flex flex-col gap-space-sm pt-space-xs">
<div className="inline-flex items-center gap-space-xs self-start bg-tertiary-fixed text-on-tertiary-fixed px-3 py-1 rounded-full">
<span className="material-symbols-outlined text-base">help</span>
<span className="font-label-sm text-label-sm">پشتیبانی و راهنما</span>
</div>
<h1 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface">سوالات متداول</h1>
<p className="font-body-md text-body-md text-on-surface-variant">پاسخ پرسش‌های رایج درباره قوانین ورود، تعرفه‌ها، رده‌های سنی و رزرو جشن تولد در PlayCenter.</p>
</section>

<section>
<div className="relative flex items-center bg-surface-white rounded-xl ambient-shadow border border-outline-variant/40 focus-within:border-primary transition-colors">
<span className="material-symbols-outlined text-on-surface-variant pr-space-md">search</span>
<input className="w-full bg-transparent border-none focus:ring-0 py-3.5 px-space-sm font-body-md text-body-md text-on-surface placeholder:text-outline" id="faqSearch" placeholder="جستجو در سوالات (مثلاً: جوراب، تولد، تعرفه...)" type="text" />
<button aria-label="پاک کردن جستجو" className="hidden pl-space-md text-on-surface-variant hover:text-primary" id="clearSearchBtn">
<span className="material-symbols-outlined text-xl">close</span>
</button>
</div>
</section>

<section className="-mx-space-md px-space-md">
<div className="flex items-center gap-space-sm overflow-x-auto no-scrollbar pb-space-xs" id="categoryChips">
<button className="chip-btn shrink-0 px-space-md py-space-sm rounded-full font-label-lg text-label-lg bg-primary-container text-on-primary-container transition-all active:scale-95" data-category="all">
          همه موارد
        </button>
<button className="chip-btn shrink-0 px-space-md py-space-sm rounded-full font-label-lg text-label-lg bg-surface-white text-on-surface-variant ambient-shadow hover:bg-surface-container-low transition-all active:scale-95" data-category="entry">
          قوانین ورود
        </button>
<button className="chip-btn shrink-0 px-space-md py-space-sm rounded-full font-label-lg text-label-lg bg-surface-white text-on-surface-variant ambient-shadow hover:bg-surface-container-low transition-all active:scale-95" data-category="age">
          رده‌های سنی
        </button>
<button className="chip-btn shrink-0 px-space-md py-space-sm rounded-full font-label-lg text-label-lg bg-surface-white text-on-surface-variant ambient-shadow hover:bg-surface-container-low transition-all active:scale-95" data-category="pricing">
          تعرفه‌ها
        </button>
<button className="chip-btn shrink-0 px-space-md py-space-sm rounded-full font-label-lg text-label-lg bg-surface-white text-on-surface-variant ambient-shadow hover:bg-surface-container-low transition-all active:scale-95" data-category="birthday">
          جشن تولد
        </button>
<button className="chip-btn shrink-0 px-space-md py-space-sm rounded-full font-label-lg text-label-lg bg-surface-white text-on-surface-variant ambient-shadow hover:bg-surface-container-low transition-all active:scale-95" data-category="booking">
          رزرو و لغو رزرو
        </button>
<button className="chip-btn shrink-0 px-space-md py-space-sm rounded-full font-label-lg text-label-lg bg-surface-white text-on-surface-variant ambient-shadow hover:bg-surface-container-low transition-all active:scale-95" data-category="cafe">
          کافه و پذیرایی
        </button>
<button className="chip-btn shrink-0 px-space-md py-space-sm rounded-full font-label-lg text-label-lg bg-surface-white text-on-surface-variant ambient-shadow hover:bg-surface-container-low transition-all active:scale-95" data-category="safety">
          نکات ایمنی
        </button>
</div>
</section>

<section className="flex flex-col gap-space-md" id="faqList">

<div className="accordion-item open bg-surface-white rounded-xl ambient-shadow p-space-md transition-all" data-category="entry">
<button className="accordion-trigger w-full flex items-center justify-between gap-space-sm text-right">
<div className="flex flex-col gap-1">
<span className="self-start px-2.5 py-0.5 rounded-full bg-fresh-mint/20 text-on-surface font-label-sm text-label-sm">قوانین ورود</span>
<h2 className="font-title-md text-title-md text-on-surface">آیا پوشیدن جوراب برای کودکان و والدین الزامی است؟</h2>
</div>
<span className="material-symbols-outlined accordion-icon text-primary shrink-0">expand_more</span>
</button>
<div className="accordion-content">
<div className="accordion-inner">
<p className="pt-space-sm mt-space-sm border-t border-surface-variant/60 font-body-md text-body-md text-on-surface-variant">
              بله، به دلیل حفظ بهداشت و سلامت کودکان، ورود به محوطه بازی برای کودکان و همراهان تنها با جوراب تمیز امکان‌پذیر است. در صورت نیاز می‌توانید جوراب‌های استاندارد و ضدلغزش را از پذیرش PlayCenter تهیه کنید.
            </p>
</div>
</div>
</div>

<div className="accordion-item bg-surface-white rounded-xl ambient-shadow p-space-md transition-all" data-category="age">
<button className="accordion-trigger w-full flex items-center justify-between gap-space-sm text-right">
<div className="flex flex-col gap-1">
<span className="self-start px-2.5 py-0.5 rounded-full bg-sky-blue/25 text-on-surface font-label-sm text-label-sm">رده‌های سنی</span>
<h2 className="font-title-md text-title-md text-on-surface">بازی‌های PlayCenter مناسب چه رده‌های سنی است؟</h2>
</div>
<span className="material-symbols-outlined accordion-icon text-primary shrink-0">expand_more</span>
</button>
<div className="accordion-content">
<div className="accordion-inner">
<p className="pt-space-sm mt-space-sm border-t border-surface-variant/60 font-body-md text-body-md text-on-surface-variant">
              فضای بازی ما برای کودکان ۱ تا ۱۰ سال طراحی شده است. بخش سافت‌پلی و استخر توپ ویژه خردسالان (۱ تا ۳ سال) از بخش ماجراجویی و سرسره‌های بزرگتر (۴ تا ۱۰ سال) تفکیک شده است تا ایمنی کامل برقرار باشد.
            </p>
</div>
</div>
</div>

<div className="accordion-item bg-surface-white rounded-xl ambient-shadow p-space-md transition-all" data-category="pricing">
<button className="accordion-trigger w-full flex items-center justify-between gap-space-sm text-right">
<div className="flex flex-col gap-1">
<span className="self-start px-2.5 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">تعرفه‌ها</span>
<h2 className="font-title-md text-title-md text-on-surface">تعرفه ورودی ساعتی و روزانه چگونه محاسبه می‌شود؟</h2>
</div>
<span className="material-symbols-outlined accordion-icon text-primary shrink-0">expand_more</span>
</button>
<div className="accordion-content">
<div className="accordion-inner">
<p className="pt-space-sm mt-space-sm border-t border-surface-variant/60 font-body-md text-body-md text-on-surface-variant">
              تعرفه‌ها به صورت سانس‌های ۱ ساعته، ۲ ساعته و بلیت نامحدود روزانه ارائه می‌شوند. ورود یک نفر والدین همراه کودک رایگان است و برای همراهان اضافه هزینه ورودی کافه محاسبه می‌گردد.
            </p>
</div>
</div>
</div>

<div className="accordion-item bg-surface-white rounded-xl ambient-shadow p-space-md transition-all" data-category="birthday">
<button className="accordion-trigger w-full flex items-center justify-between gap-space-sm text-right">
<div className="flex flex-col gap-1">
<span className="self-start px-2.5 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm">جشن تولد</span>
<h2 className="font-title-md text-title-md text-on-surface">پکیج‌های جشن تولد شامل چه خدماتی هستند؟</h2>
</div>
<span className="material-symbols-outlined accordion-icon text-primary shrink-0">expand_more</span>
</button>
<div className="accordion-content">
<div className="accordion-inner">
<p className="pt-space-sm mt-space-sm border-t border-surface-variant/60 font-body-md text-body-md text-on-surface-variant">
              پکیج‌های تولد شامل سالن اختصاصی، تم و دکوراسیون انتخابی، مربی بازی و سرگرمی، استفاده از تمام امکانات شهربازی برای مهمانان کودک، و منوی پذیرایی ویژه است. امکان سفارش کیک و عکاسی حرفه‌ای نیز وجود دارد.
            </p>
</div>
</div>
</div>

<div className="accordion-item bg-surface-white rounded-xl ambient-shadow p-space-md transition-all" data-category="booking">
<button className="accordion-trigger w-full flex items-center justify-between gap-space-sm text-right">
<div className="flex flex-col gap-1">
<span className="self-start px-2.5 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed font-label-sm text-label-sm">رزرو و لغو رزرو</span>
<h2 className="font-title-md text-title-md text-on-surface">شرایط تغییر زمان یا لغو رزرو سانس و تولد چیست؟</h2>
</div>
<span className="material-symbols-outlined accordion-icon text-primary shrink-0">expand_more</span>
</button>
<div className="accordion-content">
<div className="accordion-inner">
<p className="pt-space-sm mt-space-sm border-t border-surface-variant/60 font-body-md text-body-md text-on-surface-variant">
              رزرو سانس‌های عادی تا ۶ ساعت قبل از شروع قابل تغییر یا لغو با بازگشت کامل وجه است. برای رزروهای جشن تولد، امکان تغییر تاریخ تا ۷۲ ساعت پیش از مراسم بدون جریمه فراهم می‌باشد.
            </p>
</div>
</div>
</div>

<div className="accordion-item bg-surface-white rounded-xl ambient-shadow p-space-md transition-all" data-category="cafe">
<button className="accordion-trigger w-full flex items-center justify-between gap-space-sm text-right">
<div className="flex flex-col gap-1">
<span className="self-start px-2.5 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">کافه و پذیرایی</span>
<h2 className="font-title-md text-title-md text-on-surface">آیا می‌توانیم خوراکی و نوشیدنی از بیرون همراه داشته باشیم؟</h2>
</div>
<span className="material-symbols-outlined accordion-icon text-primary shrink-0">expand_more</span>
</button>
<div className="accordion-content">
<div className="accordion-inner">
<p className="pt-space-sm mt-space-sm border-t border-surface-variant/60 font-body-md text-body-md text-on-surface-variant">
              به جز غذای کمکی نوزادان و بطری آب، ورود خوراکی از بیرون مجاز نیست. کافه PlayCenter انواع نوشیدنی‌های گرم و سرد، میان‌وعده‌های سالم و غذاهای محبوب کودکان را با بهترین کیفیت ارائه می‌دهد.
            </p>
</div>
</div>
</div>

<div className="accordion-item bg-surface-white rounded-xl ambient-shadow p-space-md transition-all" data-category="safety">
<button className="accordion-trigger w-full flex items-center justify-between gap-space-sm text-right">
<div className="flex flex-col gap-1">
<span className="self-start px-2.5 py-0.5 rounded-full bg-fresh-mint/20 text-on-surface font-label-sm text-label-sm">نکات ایمنی</span>
<h2 className="font-title-md text-title-md text-on-surface">نظارت و ایمنی کودکان در محوطه بازی چگونه انجام می‌شود؟</h2>
</div>
<span className="material-symbols-outlined accordion-icon text-primary shrink-0">expand_more</span>
</button>
<div className="accordion-content">
<div className="accordion-inner">
<p className="pt-space-sm mt-space-sm border-t border-surface-variant/60 font-body-md text-body-md text-on-surface-variant">
              تمامی تجهیزات دارای پوشش فوم ضربه‌گیر استاندارد هستند و به صورت روزانه ضدعفونی می‌شوند. همچنین مربیان آموزش‌دیده در تمام بخش‌ها حضور دارند و دستبندهای هوشمند ورود و خروج، امنیت کودکان را تضمین می‌کنند.
            </p>
</div>
</div>
</div>

<div className="hidden bg-surface-white rounded-xl ambient-shadow p-space-lg text-center flex-col items-center gap-space-sm" id="emptyState">
<span className="material-symbols-outlined text-4xl text-outline">search_off</span>
<p className="font-title-md text-title-md text-on-surface">نتیجه‌ای یافت نشد</p>
<p className="font-body-md text-body-md text-on-surface-variant">عبارت دیگری را جستجو کنید یا دسته‌بندی «همه موارد» را انتخاب نمایید.</p>
</div>
</section>

<section className="bg-primary-fixed rounded-xl p-space-lg flex flex-col gap-space-md ambient-shadow mt-space-xs">
<div className="flex items-start gap-space-sm">
<div className="w-11 h-11 rounded-xl bg-primary-container text-on-primary-container flex items-center justify-center shrink-0">
<span className="material-symbols-outlined">support_agent</span>
</div>
<div className="flex flex-col gap-1">
<h3 className="font-title-lg text-title-lg text-on-primary-fixed">هنوز سوالی دارید؟</h3>
<p className="font-body-md text-body-md text-on-primary-fixed-variant">تیم پشتیبانی ما آماده پاسخگویی به شما و هماهنگی جشن تولد فرزندتان است.</p>
</div>
</div>
<div className="flex flex-col gap-space-sm">
<Link className="w-full bg-primary-container text-on-primary-container font-label-lg text-label-lg py-3 px-space-md rounded-xl flex items-center justify-center gap-space-sm hover:bg-primary active:scale-95 transition-all duration-200" href="/contact">
<span className="material-symbols-outlined text-xl">call</span>
<span>تماس با پشتیبانی</span>
</Link>
<Link className="w-full bg-secondary-container text-on-secondary-container font-label-lg text-label-lg py-3 px-space-md rounded-xl flex items-center justify-center gap-space-sm hover:opacity-90 active:scale-95 transition-all duration-200" href="/birthday">
<span className="material-symbols-outlined text-xl">cake</span>
<span>رزرو جشن تولد</span>
</Link>
</div>
</section>
</main>

<footer className="w-full bg-surface-container-low mt-space-xl">
<div className="w-full px-space-md md:px-space-xl py-space-xl max-w-7xl mx-auto flex flex-col gap-space-lg">
<div className="flex flex-col gap-space-sm">
<span className="text-headline-sm font-headline-sm text-primary">PlayCenter</span>
<p className="font-body-md text-body-md text-on-surface-variant">مرکز تخصصی بازی، شادی و جشن‌های کودکانه با استانداردهای بین‌المللی ایمنی.</p>
</div>
<div className="grid grid-cols-2 gap-space-sm">
<Link className="font-body-md text-body-md text-on-surface-variant hover:text-primary active:scale-95 transition-all duration-200" href="/">صفحه اصلی</Link>
<Link className="font-body-md text-body-md text-on-surface-variant hover:text-primary active:scale-95 transition-all duration-200" href="/services">خدمات و امکانات</Link>
<Link className="font-body-md text-body-md text-on-surface-variant hover:text-primary active:scale-95 transition-all duration-200" href="/birthday">جشن تولد</Link>
<Link className="font-body-md text-body-md text-on-surface-variant hover:text-primary active:scale-95 transition-all duration-200" href="/pricing">تعرفه‌ها</Link>
<Link className="font-body-md text-body-md text-on-surface-variant hover:text-primary active:scale-95 transition-all duration-200" href="/gallery">گالری تصاویر</Link>
<Link className="font-body-md text-body-md text-on-surface-variant hover:text-primary active:scale-95 transition-all duration-200" href="/about">درباره ما</Link>
<Link className="font-body-md text-body-md text-on-surface-variant hover:text-primary active:scale-95 transition-all duration-200" href="/contact">تماس با ما</Link>
<Link className="font-body-md text-body-md text-primary font-bold hover:text-primary active:scale-95 transition-all duration-200" href="/faq">سوالات متداول</Link>
</div>
<div className="pt-space-md border-t border-outline-variant/40">
<p className="font-body-md text-body-md text-on-surface-variant">© ۱۴۰۳ تمامی حقوق برای PlayCenter محفوظ است.</p>
</div>
</div>
</footer>

<LegacyInteractions page="10" /></div>
  );
}
