import Link from "next/link";
import LegacyInteractions from "@/components/LegacyInteractions";

export default function BirthdayPage() {
  return (
    <div className="bg-warm-cream text-on-surface antialiased selection:bg-primary-fixed selection:text-on-primary-fixed" dir="rtl">

<div className="max-w-[390px] md:max-w-5xl mx-auto min-h-screen bg-warm-cream relative flex flex-col">

<header className="sticky top-0 z-40 docked full-width bg-surface-white dark:bg-inverse-surface shadow-sm dark:shadow-none h-16 flex items-center">
<div className="flex justify-between items-center w-full px-space-md md:px-space-xl max-w-7xl mx-auto">
<div className="flex items-center gap-space-sm">
<button aria-label="منو" className="p-2 -mr-2 rounded-full text-on-surface-variant hover:bg-surface-container-low hover:text-primary active:scale-95 transition-all duration-200" id="menu-open-btn" type="button">
<span className="material-symbols-outlined">menu</span>
</button>
<span className="text-headline-sm font-headline-sm text-primary dark:text-inverse-primary tracking-tight">PlayCenter</span>
</div>
<div className="flex items-center gap-2">
<a className="hidden sm:inline-flex text-label-sm font-label-sm text-on-surface-variant px-2 py-1.5 rounded-full hover:bg-surface-container-low" href="/track">پیگیری درخواست</a>
<Link className="text-label-sm font-label-sm text-primary dark:text-inverse-primary font-bold bg-primary-fixed px-3 py-1.5 rounded-full hover:bg-surface-container-high active:scale-95 transition-all duration-200" href="/profile">حساب والدین</Link>
<a className="text-label-sm font-label-sm text-primary dark:text-inverse-primary font-bold bg-primary-fixed px-3 py-1.5 rounded-full hover:bg-surface-container-high active:scale-95 transition-all duration-200" href="#booking-wizard">رزرو تولد</a>
</div>
</div>
</header>

<div className="fixed inset-0 bg-on-surface/40 z-50 hidden opacity-0 transition-opacity duration-200" id="drawer-backdrop"></div>
<aside className="fixed top-0 right-0 h-full z-50 docked rounded-l-xl bg-surface-white dark:bg-inverse-surface shadow-lg dark:shadow-none transform translate-x-full transition-transform duration-300 flex flex-col w-72 p-space-lg gap-space-sm" id="nav-drawer">
<div className="flex items-center justify-between pb-space-md mb-space-xs">
<span className="text-headline-sm font-headline-sm text-primary dark:text-inverse-primary">PlayCenter</span>
<button aria-label="بستن منو" className="p-1.5 rounded-full text-on-surface-variant hover:bg-surface-container-low active:scale-95 transition-all duration-200" id="menu-close-btn" type="button">
<span className="material-symbols-outlined">close</span>
</button>
</div>
<nav className="flex flex-col gap-space-xs">
<Link className="flex items-center gap-3 text-label-lg font-label-lg text-on-surface-variant dark:text-surface-variant px-space-md py-space-sm rounded-xl hover:bg-surface-container-low dark:hover:bg-surface-container-high hover:text-on-surface active:scale-95 transition-all duration-200" href="/">
<span className="material-symbols-outlined">home</span>
<span>صفحه اصلی</span>
</Link>
<Link className="flex items-center gap-3 text-label-lg font-label-lg text-on-surface-variant dark:text-surface-variant px-space-md py-space-sm rounded-xl hover:bg-surface-container-low dark:hover:bg-surface-container-high hover:text-on-surface active:scale-95 transition-all duration-200" href="/services">
<span className="material-symbols-outlined">toys</span>
<span>خدمات و امکانات</span>
</Link>
<Link className="flex items-center gap-3 text-label-lg font-label-lg bg-primary-fixed dark:bg-primary-container text-on-primary-fixed dark:text-on-primary-container rounded-xl px-space-md py-space-sm active:scale-95 transition-all duration-200" href="/birthday">
<span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>cake</span>
<span>جشن تولد</span>
</Link>
<Link className="flex items-center gap-3 text-label-lg font-label-lg text-on-surface-variant dark:text-surface-variant px-space-md py-space-sm rounded-xl hover:bg-surface-container-low dark:hover:bg-surface-container-high hover:text-on-surface active:scale-95 transition-all duration-200" href="/pricing">
<span className="material-symbols-outlined">payments</span>
<span>تعرفه‌ها</span>
</Link>
<Link className="flex items-center gap-3 text-label-lg font-label-lg text-on-surface-variant dark:text-surface-variant px-space-md py-space-sm rounded-xl hover:bg-surface-container-low dark:hover:bg-surface-container-high hover:text-on-surface active:scale-95 transition-all duration-200" href="/gallery">
<span className="material-symbols-outlined">photo_library</span>
<span>گالری تصاویر</span>
</Link>
<Link className="flex items-center gap-3 text-label-lg font-label-lg text-on-surface-variant dark:text-surface-variant px-space-md py-space-sm rounded-xl hover:bg-surface-container-low dark:hover:bg-surface-container-high hover:text-on-surface active:scale-95 transition-all duration-200" href="/about">
<span className="material-symbols-outlined">info</span>
<span>درباره ما</span>
</Link>
<Link className="flex items-center gap-3 text-label-lg font-label-lg text-on-surface-variant dark:text-surface-variant px-space-md py-space-sm rounded-xl hover:bg-surface-container-low dark:hover:bg-surface-container-high hover:text-on-surface active:scale-95 transition-all duration-200" href="/contact">
<span className="material-symbols-outlined">call</span>
<span>تماس با ما</span>
</Link>
<Link className="flex items-center gap-3 text-label-lg font-label-lg text-on-surface-variant dark:text-surface-variant px-space-md py-space-sm rounded-xl hover:bg-surface-container-low dark:hover:bg-surface-container-high hover:text-on-surface active:scale-95 transition-all duration-200" href="/faq">
<span className="material-symbols-outlined">help</span>
<span>سوالات متداول</span>
</Link>
<Link className="flex items-center gap-3 text-label-lg font-label-lg text-on-surface-variant px-space-md py-space-sm rounded-xl hover:bg-surface-container-low" href="/profile"><span className="material-symbols-outlined">account_circle</span><span>ورود والدین</span></Link>
<Link className="flex items-center gap-3 text-label-lg font-label-lg text-on-surface-variant px-space-md py-space-sm rounded-xl hover:bg-surface-container-low" href="/track"><span className="material-symbols-outlined">manage_search</span><span>پیگیری با کد رهگیری</span></Link>
</nav>
</aside>

<main className="flex-1 flex flex-col gap-space-xl pb-space-xl">

<section className="px-space-md pt-space-md">
<div className="bg-surface-white rounded-3xl overflow-hidden ambient-shadow">
<div className="relative h-56 w-full">
<img className="w-full h-full object-cover" data-alt="A joyful indoor children's birthday party at a modern, sunlit play center. Happy young children wearing pastel party hats gather around a colorful table with a whimsical birthday cake, surrounded by soft purple, coral, mint green, and sunny yellow balloons. Bright, warm natural lighting creates a cheerful, welcoming atmosphere with clean architectural lines, soft rounded play structures in the background, and a warm cream aesthetic." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAcAROyy6U4O4atCUEyLXRn2y5H7-3CWH3mRXkZYcV0DSgrA3mSzHpLadhNhg86Vu_ubGLknHd4-SOQDSgXag4yF6c0d8MTd3xmMb8sKD2oRVpnDFPI7yi4YxQbI8GDl5DF4v5pszOKveSdfBdn0i40Z1IXHxacgaYLtZTzHjzivE2vsMjxtqA-iBX0HQBDUC0KuYpoWMRT8sYeGsICnFNQ25yBGoGEcJWa5E6y7lH9" />
<div className="absolute top-3 right-3 bg-tertiary-fixed text-on-tertiary-fixed px-3 py-1 rounded-full text-label-sm font-label-sm flex items-center gap-1 shadow-sm">
<span className="material-symbols-outlined text-[16px]" style={{fontVariationSettings: "'FILL' 1"}}>celebration</span>
<span>جشن‌های اختصاصی</span>
</div>
</div>
<div className="p-space-lg flex flex-col gap-space-sm text-right">
<h1 className="font-display-lg-mobile text-display-lg-mobile text-on-surface">
              یه تولد رؤیایی برای کوچولوت بساز!
            </h1>
<p className="font-body-md text-body-md text-on-surface-variant">
              همه‌چیز برای یه جشن پر از شادی، خنده و خاطره‌های قشنگ
            </p>
<div className="pt-space-sm">
<a className="w-full inline-flex items-center justify-center gap-2 bg-primary-container text-on-primary font-label-lg text-label-lg py-3.5 px-space-lg rounded-2xl shadow-sm hover:bg-primary active:scale-95 transition-all duration-200" href="#booking-wizard">
<span>شروع برنامه‌ریزی تولد</span>
<span className="material-symbols-outlined text-[20px]">arrow_downward</span>
</a>
</div>
</div>
</div>
</section>

<section className="flex flex-col gap-space-md" id="packages">
<div className="px-space-md flex items-center justify-between">
<div>
<h2 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface">پکیج‌های جشن تولد</h2>
<p className="font-body-md text-body-md text-on-surface-variant">مقایسه و انتخاب بهترین پکیج</p>
</div>
<span className="bg-surface-container text-primary px-2.5 py-1 rounded-full font-label-sm text-label-sm">۳ پکیج</span>
</div>
<div className="flex gap-space-md overflow-x-auto px-space-md pb-2 no-scrollbar snap-x snap-mandatory">

<div className="min-w-[280px] snap-center bg-surface-white rounded-3xl p-space-lg ambient-shadow flex flex-col justify-between gap-space-md">
<div className="flex flex-col gap-space-sm">
<div className="flex items-center justify-between">
<span className="font-title-lg text-title-lg text-on-surface">پکیج پایه</span>
<span className="bg-sky-blue/20 text-on-surface px-2.5 py-0.5 rounded-full font-label-sm text-label-sm">قیمت نمونه</span>
</div>
<div className="flex items-baseline gap-1">
<span className="font-headline-md text-headline-md text-primary">۲,۵۰۰,۰۰۰</span>
<span className="font-label-sm text-label-sm text-on-surface-variant">تومان</span>
</div>
<div className="flex items-center gap-3 text-on-surface-variant font-label-sm text-label-sm bg-surface-container-low p-2.5 rounded-xl">
<span className="flex items-center gap-1"><span className="material-symbols-outlined text-[16px] text-primary">group</span> تا ۱۰ کودک</span>
<span className="flex items-center gap-1"><span className="material-symbols-outlined text-[16px] text-primary">schedule</span> ۲ ساعت</span>
</div>
<ul className="flex flex-col gap-2 pt-1 font-body-md text-body-md text-on-surface-variant">
<li className="flex items-center gap-2"><span className="material-symbols-outlined text-[18px] text-fresh-mint">check_circle</span><span>ورودی فضای بازی برای کودکان</span></li>
<li className="flex items-center gap-2"><span className="material-symbols-outlined text-[18px] text-fresh-mint">check_circle</span><span>میز اختصاصی کیک و پذیرایی</span></li>
<li className="flex items-center gap-2"><span className="material-symbols-outlined text-[18px] text-fresh-mint">check_circle</span><span>بادکنک‌آرایی ساده</span></li>
</ul>
</div>
<button className="w-full py-3 px-4 rounded-2xl bg-primary-fixed text-on-primary-fixed font-label-lg text-label-lg hover:bg-surface-container-high active:scale-95 transition-all duration-200" type="button" data-action="select-package" data-package-slug="basic" data-package-name="پکیج پایه" data-price="2500000">
              انتخاب این پکیج
            </button>
</div>

<div className="min-w-[280px] snap-center bg-surface-white rounded-3xl p-space-lg ambient-shadow ring-2 ring-primary-container flex flex-col justify-between gap-space-md relative">
<div className="absolute -top-3 left-6 bg-secondary-container text-on-secondary-container px-3 py-0.5 rounded-full font-label-sm text-label-sm shadow-sm">
              محبوب‌ترین
            </div>
<div className="flex flex-col gap-space-sm">
<div className="flex items-center justify-between">
<span className="font-title-lg text-title-lg text-on-surface">پکیج ویژه</span>
<span className="bg-tertiary-fixed text-on-tertiary-fixed px-2.5 py-0.5 rounded-full font-label-sm text-label-sm">قیمت نمونه</span>
</div>
<div className="flex items-baseline gap-1">
<span className="font-headline-md text-headline-md text-primary">۴,۲۰۰,۰۰۰</span>
<span className="font-label-sm text-label-sm text-on-surface-variant">تومان</span>
</div>
<div className="flex items-center gap-3 text-on-surface-variant font-label-sm text-label-sm bg-surface-container-low p-2.5 rounded-xl">
<span className="flex items-center gap-1"><span className="material-symbols-outlined text-[16px] text-primary">group</span> تا ۲۰ کودک</span>
<span className="flex items-center gap-1"><span className="material-symbols-outlined text-[16px] text-primary">schedule</span> ۳ ساعت</span>
</div>
<ul className="flex flex-col gap-2 pt-1 font-body-md text-body-md text-on-surface-variant">
<li className="flex items-center gap-2"><span className="material-symbols-outlined text-[18px] text-fresh-mint">check_circle</span><span>تم کامل تولد و بادکنک‌آرایی</span></li>
<li className="flex items-center gap-2"><span className="material-symbols-outlined text-[18px] text-fresh-mint">check_circle</span><span>مربی بازی و سرگرمی اختصاصی</span></li>
<li className="flex items-center gap-2"><span className="material-symbols-outlined text-[18px] text-fresh-mint">check_circle</span><span>پذیرایی نوشیدنی و میان‌وعده</span></li>
</ul>
</div>
<button className="w-full py-3 px-4 rounded-2xl bg-primary-container text-on-primary font-label-lg text-label-lg hover:bg-primary active:scale-95 transition-all duration-200" type="button" data-action="select-package" data-package-slug="special" data-package-name="پکیج ویژه" data-price="4200000">
              انتخاب این پکیج
            </button>
</div>

<div className="min-w-[280px] snap-center bg-surface-white rounded-3xl p-space-lg ambient-shadow flex flex-col justify-between gap-space-md">
<div className="flex flex-col gap-space-sm">
<div className="flex items-center justify-between">
<span className="font-title-lg text-title-lg text-on-surface">پکیج VIP</span>
<span className="bg-fresh-mint/20 text-on-surface px-2.5 py-0.5 rounded-full font-label-sm text-label-sm">قیمت نمونه</span>
</div>
<div className="flex items-baseline gap-1">
<span className="font-headline-md text-headline-md text-primary">۶,۸۰۰,۰۰۰</span>
<span className="font-label-sm text-label-sm text-on-surface-variant">تومان</span>
</div>
<div className="flex items-center gap-3 text-on-surface-variant font-label-sm text-label-sm bg-surface-container-low p-2.5 rounded-xl">
<span className="flex items-center gap-1"><span className="material-symbols-outlined text-[16px] text-primary">group</span> تا ۳۰ کودک</span>
<span className="flex items-center gap-1"><span className="material-symbols-outlined text-[16px] text-primary">schedule</span> ۴ ساعت</span>
</div>
<ul className="flex flex-col gap-2 pt-1 font-body-md text-body-md text-on-surface-variant">
<li className="flex items-center gap-2"><span className="material-symbols-outlined text-[18px] text-fresh-mint">check_circle</span><span>اجاره اختصاصی کل سالن</span></li>
<li className="flex items-center gap-2"><span className="material-symbols-outlined text-[18px] text-fresh-mint">check_circle</span><span>عکاسی حرفه‌ای و نمایش عروسکی</span></li>
<li className="flex items-center gap-2"><span className="material-symbols-outlined text-[18px] text-fresh-mint">check_circle</span><span>کیک اختصاصی و پکیج هدیه</span></li>
</ul>
</div>
<button className="w-full py-3 px-4 rounded-2xl bg-primary-fixed text-on-primary-fixed font-label-lg text-label-lg hover:bg-surface-container-high active:scale-95 transition-all duration-200" type="button" data-action="select-package" data-package-slug="vip" data-package-name="پکیج VIP" data-price="6800000">
              انتخاب این پکیج
            </button>
</div>
</div>
</section>

<section className="px-space-md flex flex-col gap-space-md">
<div className="flex items-center justify-between">
<h2 className="font-headline-sm text-headline-sm text-on-surface">خدمات جانبی و سفارشی‌سازی</h2>
<span className="bg-tertiary-fixed text-on-tertiary-fixed px-2.5 py-0.5 rounded-full font-label-sm text-label-sm">گزینه‌های نمونه</span>
</div>
<div className="grid grid-cols-2 gap-3">
<div className="bg-surface-white rounded-2xl p-3.5 ambient-shadow flex items-center gap-3">
<div className="w-10 h-10 rounded-xl bg-secondary-fixed text-on-secondary-fixed-variant flex items-center justify-center shrink-0">
<span className="material-symbols-outlined">cake</span>
</div>
<div>
<p className="font-label-lg text-label-lg text-on-surface">کیک تولد</p>
<p className="font-label-sm text-label-sm text-on-surface-variant">طراحی دلخواه</p>
</div>
</div>
<div className="bg-surface-white rounded-2xl p-3.5 ambient-shadow flex items-center gap-3">
<div className="w-10 h-10 rounded-xl bg-primary-fixed text-on-primary-fixed flex items-center justify-center shrink-0">
<span className="material-symbols-outlined">auto_awesome</span>
</div>
<div>
<p className="font-label-lg text-label-lg text-on-surface">دکوراسیون</p>
<p className="font-label-sm text-label-sm text-on-surface-variant">تم‌های متنوع</p>
</div>
</div>
<div className="bg-surface-white rounded-2xl p-3.5 ambient-shadow flex items-center gap-3">
<div className="w-10 h-10 rounded-xl bg-sky-blue/25 text-on-surface flex items-center justify-center shrink-0">
<span className="material-symbols-outlined">photo_camera</span>
</div>
<div>
<p className="font-label-lg text-label-lg text-on-surface">عکاسی</p>
<p className="font-label-sm text-label-sm text-on-surface-variant">ثبت لحظه‌ها</p>
</div>
</div>
<div className="bg-surface-white rounded-2xl p-3.5 ambient-shadow flex items-center gap-3">
<div className="w-10 h-10 rounded-xl bg-fresh-mint/25 text-on-surface flex items-center justify-center shrink-0">
<span className="material-symbols-outlined">restaurant</span>
</div>
<div>
<p className="font-label-lg text-label-lg text-on-surface">پذیرایی</p>
<p className="font-label-sm text-label-sm text-on-surface-variant">فینگرفود و نوشیدنی</p>
</div>
</div>
<div className="col-span-2 bg-surface-white rounded-2xl p-3.5 ambient-shadow flex items-center gap-3">
<div className="w-10 h-10 rounded-xl bg-tertiary-fixed text-on-tertiary-fixed flex items-center justify-center shrink-0">
<span className="material-symbols-outlined">chair</span>
</div>
<div>
<p className="font-label-lg text-label-lg text-on-surface">چیدمان ویژه</p>
<p className="font-label-sm text-label-sm text-on-surface-variant">میز VIP والدین و جایگاه اختصاصی</p>
</div>
</div>
</div>
</section>

<section className="px-space-md">
<div className="rounded-3xl bg-[#eeeaff] border border-[#ded7ff] p-4 md:p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
<div><h2 className="font-title-lg text-title-lg text-[#392c70]">درخواستت رو راحت‌تر پیگیری کن</h2><p className="text-sm leading-6 text-[#5e5485] mt-1">با شماره موبایلت وارد حساب شو و همه درخواست‌های تولدت رو یک‌جا ببین؛ یا فقط با کد رهگیری وضعیت یک درخواست رو بررسی کن.</p></div>
<div className="flex flex-wrap gap-2"><Link href="/profile" className="rounded-xl bg-[#6d5bd0] text-white px-4 py-2.5 text-sm font-bold">ورود / ساخت حساب</Link><Link href="/track" className="rounded-xl bg-white text-[#51448f] border border-[#d8d0ff] px-4 py-2.5 text-sm font-bold">پیگیری با کد</Link></div>
</div>
</section>

<section className="px-space-md flex flex-col gap-space-md" id="booking-wizard">
<div className="bg-surface-white rounded-3xl p-space-lg ambient-shadow flex flex-col gap-space-lg">
<div className="flex items-center justify-between">
<h2 className="font-headline-sm text-headline-sm text-on-surface">فرم رزرو جشن تولد</h2>
<span className="bg-primary-fixed text-on-primary-fixed px-3 py-1 rounded-full font-label-sm text-label-sm" id="step-badge">مرحله ۱ از ۵</span>
</div>

<div className="w-full bg-surface-container-low h-2 rounded-full overflow-hidden">
<div className="bg-primary-container h-full rounded-full transition-all duration-300" id="progress-bar" style={{width: "20%"}}></div>
</div>

<div className="step-panel flex flex-col gap-space-md" id="step-1">
<p className="font-title-md text-title-md text-on-surface">پکیج مورد نظرت رو انتخاب کن:</p>
<div className="flex flex-col gap-3">
<label className="cursor-pointer bg-surface-container-low has-[:checked]:bg-primary-fixed has-[:checked]:ring-2 has-[:checked]:ring-primary-container rounded-2xl p-4 flex items-center justify-between transition-all">
<div className="flex items-center gap-3">
<input className="text-primary-container focus:ring-primary-container" data-package-slug="basic" data-price="2500000" data-max-children="10" name="pkg" type="radio" value="پکیج پایه" data-action="update-package" />
<div>
<p className="font-label-lg text-label-lg text-on-surface package-name">پکیج پایه</p>
<p className="font-label-sm text-label-sm text-on-surface-variant package-description">تا ۱۰ کودک • ۲ ساعت</p>
</div>
</div>
<span className="font-label-lg text-label-lg text-primary package-price">۲,۵۰۰,۰۰۰ تومان</span>
</label>
<label className="cursor-pointer bg-surface-container-low has-[:checked]:bg-primary-fixed has-[:checked]:ring-2 has-[:checked]:ring-primary-container rounded-2xl p-4 flex items-center justify-between transition-all">
<div className="flex items-center gap-3">
<input defaultChecked={true} className="text-primary-container focus:ring-primary-container" data-package-slug="special" data-price="4200000" data-max-children="20" name="pkg" type="radio" value="پکیج ویژه" data-action="update-package" />
<div>
<p className="font-label-lg text-label-lg text-on-surface package-name">پکیج ویژه</p>
<p className="font-label-sm text-label-sm text-on-surface-variant package-description">تا ۲۰ کودک • ۳ ساعت</p>
</div>
</div>
<span className="font-label-lg text-label-lg text-primary package-price">۴,۲۰۰,۰۰۰ تومان</span>
</label>
<label className="cursor-pointer bg-surface-container-low has-[:checked]:bg-primary-fixed has-[:checked]:ring-2 has-[:checked]:ring-primary-container rounded-2xl p-4 flex items-center justify-between transition-all">
<div className="flex items-center gap-3">
<input className="text-primary-container focus:ring-primary-container" data-package-slug="vip" data-price="6800000" data-max-children="30" name="pkg" type="radio" value="پکیج VIP" data-action="update-package" />
<div>
<p className="font-label-lg text-label-lg text-on-surface package-name">پکیج VIP</p>
<p className="font-label-sm text-label-sm text-on-surface-variant package-description">تا ۳۰ کودک • ۴ ساعت</p>
</div>
</div>
<span className="font-label-lg text-label-lg text-primary package-price">۶,۸۰۰,۰۰۰ تومان</span>
</label>
</div>
<button className="w-full py-3.5 rounded-2xl bg-primary-container text-on-primary font-label-lg text-label-lg hover:bg-primary active:scale-95 transition-all duration-200" type="button" data-action="go-step" data-step="2">
              مرحله بعد: انتخاب تاریخ و ساعت
            </button>
</div>

<div className="step-panel hidden flex-col gap-space-md" id="step-2">
<div>
<p className="font-title-md text-title-md text-on-surface mb-2">تاریخ جشن:</p>
<input id="input-event-date" type="date" className="w-full rounded-2xl border-outline-variant/40 bg-surface-white font-body-md text-body-md focus:border-primary-container focus:ring-primary-container px-4 py-3" aria-label="تاریخ جشن" />
<p className="font-label-sm text-label-sm text-on-surface-variant mt-2">تاریخ را انتخاب کن؛ نمایش تاریخ در خلاصه به تقویم شمسی تبدیل می‌شود.</p>
</div>
<div>
<p className="font-title-md text-title-md text-on-surface mb-2">سانس زمانی:</p>
<div className="grid grid-cols-2 gap-2.5">
<button className="time-btn py-3 px-3 rounded-2xl bg-fresh-mint/20 text-on-surface font-label-lg text-label-lg ring-1 ring-fresh-mint transition-all" type="button" data-action="select-time" data-value="۱۰:۰۰ تا ۱۳:۰۰">
                  ۱۰:۰۰ تا ۱۳:۰۰
                </button>
<button className="time-btn py-3 px-3 rounded-2xl bg-primary-container text-on-primary font-label-lg text-label-lg transition-all" type="button" data-action="select-time" data-value="۱۴:۰۰ تا ۱۷:۰۰">
                  ۱۴:۰۰ تا ۱۷:۰۰
                </button>
<button className="time-btn py-3 px-3 rounded-2xl bg-fresh-mint/20 text-on-surface font-label-lg text-label-lg ring-1 ring-fresh-mint transition-all" type="button" data-action="select-time" data-value="۱۷:۳۰ تا ۲۰:۳۰">
                  ۱۷:۳۰ تا ۲۰:۳۰
                </button>
<button className="time-btn py-3 px-3 rounded-2xl bg-fresh-mint/20 text-on-surface font-label-lg text-label-lg ring-1 ring-fresh-mint transition-all" type="button" data-action="select-time" data-value="۲۰:۳۰ تا ۲۳:۳۰">
                  ۲۰:۳۰ تا ۲۳:۳۰
                </button>
</div>
</div>
<div className="bg-sky-blue/20 text-on-surface p-3 rounded-2xl flex items-start gap-2 font-label-sm text-label-sm">
<span className="material-symbols-outlined text-[18px] text-primary shrink-0">info</span>
<span>تأیید نهایی زمان انتخاب‌شده پس از بررسی ظرفیت توسط تیم PlayCenter انجام می‌شود.</span>
</div>
<div className="flex gap-2">
<button className="w-1/3 py-3.5 rounded-2xl bg-surface-container-low text-on-surface-variant font-label-lg text-label-lg active:scale-95 transition-all" type="button" data-action="go-step" data-step="1">قبلی</button>
<button className="w-2/3 py-3.5 rounded-2xl bg-primary-container text-on-primary font-label-lg text-label-lg active:scale-95 transition-all" type="button" data-action="go-step" data-step="3">مرحله بعد: خدمات اضافی</button>
</div>
</div>

<div className="step-panel hidden flex-col gap-space-md" id="step-3">
<p className="font-title-md text-title-md text-on-surface">خدمات اضافی مورد نیازت رو انتخاب کن:</p>
<div className="flex flex-col gap-2.5">
<label className="addon-option cursor-pointer bg-surface-container-low rounded-2xl p-3.5 flex items-center justify-between">
<div className="flex items-center gap-3">
<input className="addon-check rounded-md text-primary-container focus:ring-primary-container" data-addon-slug="cake" data-price="850000" type="checkbox" value="کیک تولد اختصاصی" data-action="calculate-total" />
<span className="font-label-lg text-label-lg text-on-surface addon-name">کیک تولد اختصاصی</span>
</div>
<span className="font-label-sm text-label-sm text-primary addon-price">۸۵۰,۰۰۰ تومان</span>
</label>
<label className="addon-option cursor-pointer bg-surface-container-low rounded-2xl p-3.5 flex items-center justify-between">
<div className="flex items-center gap-3">
<input className="addon-check rounded-md text-primary-container focus:ring-primary-container" data-addon-slug="decoration" data-price="1200000" type="checkbox" value="دکوراسیون و بادکنک‌آرایی" data-action="calculate-total" />
<span className="font-label-lg text-label-lg text-on-surface addon-name">دکوراسیون و بادکنک‌آرایی</span>
</div>
<span className="font-label-sm text-label-sm text-primary addon-price">۱,۲۰۰,۰۰۰ تومان</span>
</label>
<label className="addon-option cursor-pointer bg-surface-container-low rounded-2xl p-3.5 flex items-center justify-between">
<div className="flex items-center gap-3">
<input className="addon-check rounded-md text-primary-container focus:ring-primary-container" data-addon-slug="photography" data-price="1500000" type="checkbox" value="عکاسی و فیلم‌برداری" data-action="calculate-total" />
<span className="font-label-lg text-label-lg text-on-surface addon-name">عکاسی و فیلم‌برداری</span>
</div>
<span className="font-label-sm text-label-sm text-primary addon-price">۱,۵۰۰,۰۰۰ تومان</span>
</label>
<label className="addon-option cursor-pointer bg-surface-container-low rounded-2xl p-3.5 flex items-center justify-between">
<div className="flex items-center gap-3">
<input className="addon-check rounded-md text-primary-container focus:ring-primary-container" data-addon-slug="catering" data-price="950000" type="checkbox" value="پذیرایی ویژه مهمان‌ها" data-action="calculate-total" />
<span className="font-label-lg text-label-lg text-on-surface addon-name">پذیرایی ویژه مهمان‌ها</span>
</div>
<span className="font-label-sm text-label-sm text-primary addon-price">۹۵۰,۰۰۰ تومان</span>
</label>
</div>
<div className="bg-primary-fixed p-4 rounded-2xl flex items-center justify-between">
<span className="font-label-lg text-label-lg text-on-primary-fixed">مجموع برآورد هزینه:</span>
<span className="font-headline-sm text-headline-sm text-primary" id="estimated-total">۴,۲۰۰,۰۰۰ تومان</span>
</div>
<div className="flex gap-2">
<button className="w-1/3 py-3.5 rounded-2xl bg-surface-container-low text-on-surface-variant font-label-lg text-label-lg active:scale-95 transition-all" type="button" data-action="go-step" data-step="2">قبلی</button>
<button className="w-2/3 py-3.5 rounded-2xl bg-primary-container text-on-primary font-label-lg text-label-lg active:scale-95 transition-all" type="button" data-action="go-step" data-step="4">مرحله بعد: اطلاعات تماس</button>
</div>
</div>

<div className="step-panel hidden flex-col gap-space-md" id="step-4">
<p className="font-title-md text-title-md text-on-surface">اطلاعات والدین و کوچولو:</p>
<div className="flex flex-col gap-3">
<div>
<label className="block font-label-sm text-label-sm text-on-surface-variant mb-1">نام والدین *</label>
<input className="w-full rounded-2xl border-outline-variant/40 bg-surface-white font-body-md text-body-md focus:border-primary-container focus:ring-primary-container" id="input-parent" placeholder="مثلاً: سارا محمدی" type="text" />
</div>
<div>
<label className="block font-label-sm text-label-sm text-on-surface-variant mb-1">شماره موبایل *</label>
<input className="w-full rounded-2xl border-outline-variant/40 bg-surface-white font-body-md text-body-md focus:border-primary-container focus:ring-primary-container text-right" id="input-phone" placeholder="۰۹۱۲۳۴۵۶۷۸۹" type="tel" />
</div>
<div className="grid grid-cols-2 gap-3">
<div>
<label className="block font-label-sm text-label-sm text-on-surface-variant mb-1">نام کودک (اختیاری)</label>
<input className="w-full rounded-2xl border-outline-variant/40 bg-surface-white font-body-md text-body-md focus:border-primary-container focus:ring-primary-container" id="input-child" placeholder="مثلاً: آوا" type="text" />
</div>
<div>
<label className="block font-label-sm text-label-sm text-on-surface-variant mb-1">سن کودک</label>
<input className="w-full rounded-2xl border-outline-variant/40 bg-surface-white font-body-md text-body-md focus:border-primary-container focus:ring-primary-container" id="input-age" placeholder="مثلاً: ۶ سال" type="text" />
</div>
</div>
<div>
<label className="block font-label-sm text-label-sm text-on-surface-variant mb-1">تعداد مهمان‌ها</label>
<input className="w-full rounded-2xl border-outline-variant/40 bg-surface-white font-body-md text-body-md focus:border-primary-container focus:ring-primary-container" id="input-guests" placeholder="مثلاً: ۱۵" min="1" max="500" inputMode="numeric" type="number" />
</div>
<div>
<label className="block font-label-sm text-label-sm text-on-surface-variant mb-1">توضیحات</label>
<textarea className="w-full rounded-2xl border-outline-variant/40 bg-surface-white font-body-md text-body-md focus:border-primary-container focus:ring-primary-container" id="input-notes" placeholder="اگر تم خاص یا نکته‌ای هست بنویسید..." rows={2}></textarea>
</div>
</div>
<div className="flex gap-2">
<button className="w-1/3 py-3.5 rounded-2xl bg-surface-container-low text-on-surface-variant font-label-lg text-label-lg active:scale-95 transition-all" type="button" data-action="go-step" data-step="3">قبلی</button>
<button className="w-2/3 py-3.5 rounded-2xl bg-primary-container text-on-primary font-label-lg text-label-lg active:scale-95 transition-all" type="button" data-action="go-step" data-step="5">بازبینی نهایی</button>
</div>
</div>

<p className="hidden rounded-xl bg-red-50 text-red-700 p-3 text-sm" id="booking-error" role="alert"></p>
<div className="step-panel hidden flex-col gap-space-md" id="step-5">
<p className="font-title-md text-title-md text-on-surface">خلاصه درخواست رزرو:</p>
<div className="bg-surface-container-low rounded-2xl p-4 flex flex-col gap-3 font-body-md text-body-md">
<div className="flex items-center justify-between">
<span className="text-on-surface-variant">پکیج: <strong className="text-on-surface" id="rev-pkg">پکیج ویژه</strong></span>
<button className="text-primary font-label-sm text-label-sm" type="button" data-action="go-step" data-step="1">ویرایش</button>
</div>
<div className="flex items-center justify-between">
<span className="text-on-surface-variant">زمان: <strong className="text-on-surface" id="rev-datetime">۱۹ اردیبهشت • ۱۴:۰۰ تا ۱۷:۰۰</strong></span>
<button className="text-primary font-label-sm text-label-sm" type="button" data-action="go-step" data-step="2">ویرایش</button>
</div>
<div className="flex items-center justify-between">
<span className="text-on-surface-variant">خدمات اضافی: <strong className="text-on-surface" id="rev-addons">ندارد</strong></span>
<button className="text-primary font-label-sm text-label-sm" type="button" data-action="go-step" data-step="3">ویرایش</button>
</div>
<div className="flex items-center justify-between">
<span className="text-on-surface-variant">مبلغ برآوردی: <strong className="text-primary" id="rev-total">۴,۲۰۰,۰۰۰ تومان</strong></span>
</div>
</div>
<div className="flex gap-2">
<button className="w-1/3 py-3.5 rounded-2xl bg-surface-container-low text-on-surface-variant font-label-lg text-label-lg active:scale-95 transition-all" type="button" data-action="go-step" data-step="4">قبلی</button>
<button className="w-2/3 py-3.5 rounded-2xl bg-secondary-container text-on-secondary-container font-label-lg text-label-lg shadow-sm active:scale-95 transition-all" type="button" data-action="submit-reservation">
                ثبت درخواست رزرو
              </button>
</div>
</div>

<div className="hidden flex-col items-center text-center gap-space-md py-space-md" id="success-card">
<div className="w-16 h-16 rounded-full bg-fresh-mint/25 text-on-surface flex items-center justify-center">
<span className="material-symbols-outlined text-[36px] text-fresh-mint" style={{fontVariationSettings: "'FILL' 1"}}>check_circle</span>
</div>
<h3 className="font-headline-sm text-headline-sm text-on-surface">
              درخواستت با موفقیت ثبت شد! برای هماهنگی نهایی باهات تماس می‌گیریم.
            </h3>
<p className="font-label-md text-on-surface-variant">کد پیگیری: <strong id="reservation-reference" className="text-primary" dir="ltr"></strong></p>
<a href="/track" className="text-sm font-bold text-primary underline underline-offset-4">پیگیری درخواست با کد رهگیری</a>
<a href="/profile" className="text-sm font-bold text-primary underline underline-offset-4">ورود به حساب و مشاهده همه درخواست‌ها</a>
<button className="mt-2 py-3 px-6 rounded-2xl bg-primary-fixed text-on-primary-fixed font-label-lg text-label-lg active:scale-95 transition-all" type="button" data-action="reset-wizard">
              ثبت رزرو جدید
            </button>
</div>
</div>
</section>
</main>

<footer className="docked full-width bottom-0 bg-surface-container-low dark:bg-inverse-surface">
<div className="w-full px-space-md md:px-space-xl py-space-xl max-w-7xl mx-auto flex flex-col gap-space-md">
<span className="text-headline-sm font-headline-sm text-primary dark:text-inverse-primary">PlayCenter</span>
<div className="grid grid-cols-2 gap-y-2 gap-x-4 text-body-md font-body-md">
<Link className="text-on-surface-variant dark:text-surface-variant hover:text-primary transition-colors" href="/">صفحه اصلی</Link>
<Link className="text-on-surface-variant dark:text-surface-variant hover:text-primary transition-colors" href="/services">خدمات و امکانات</Link>
<Link className="text-primary dark:text-inverse-primary font-bold" href="/birthday">جشن تولد</Link>
<Link className="text-on-surface-variant dark:text-surface-variant hover:text-primary transition-colors" href="/pricing">تعرفه‌ها</Link>
<Link className="text-on-surface-variant dark:text-surface-variant hover:text-primary transition-colors" href="/gallery">گالری تصاویر</Link>
<Link className="text-on-surface-variant dark:text-surface-variant hover:text-primary transition-colors" href="/about">درباره ما</Link>
<Link className="text-on-surface-variant dark:text-surface-variant hover:text-primary transition-colors" href="/contact">تماس با ما</Link>
<Link className="text-on-surface-variant dark:text-surface-variant hover:text-primary transition-colors" href="/faq">سوالات متداول</Link>
</div>
<p className="text-body-md font-body-md text-on-surface-variant pt-2">
          © ۱۴۰۳ تمامی حقوق برای PlayCenter محفوظ است.
        </p>
</div>
</footer>
</div>

<LegacyInteractions page="4" /></div>
  );
}
