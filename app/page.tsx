import Link from "next/link";
import LegacyInteractions from "@/components/LegacyInteractions";

export default function HomePage() {
  return (
    <div className="bg-warm-cream text-on-background antialiased selection:bg-primary-fixed selection:text-on-primary-fixed" dir="rtl">

<header className="docked full-width top-0 sticky z-50 bg-surface-white/95 backdrop-blur-md shadow-sm">
<div className="flex justify-between items-center w-full px-4 py-3 max-w-7xl mx-auto">
<div className="flex items-center gap-3">
<button aria-label="باز کردن منو" className="p-2 rounded-xl text-on-surface-variant hover:bg-primary-fixed/50 hover:text-primary active:scale-95 transition-all duration-200 flex items-center justify-center" id="menu-open-btn" type="button">
<span className="material-symbols-outlined">menu</span>
</button>
<Link className="font-headline-sm text-headline-sm font-bold text-primary-container tracking-tight flex items-center gap-1.5" href="/">
<span className="w-2.5 h-2.5 rounded-full bg-[#FFCA58] inline-block"></span>
<span>پلی‌سنتر</span>
</Link>
</div>

<nav className="hidden md:flex items-center gap-6">
<Link className="font-label-lg text-label-lg text-primary-container font-bold" href="/">صفحه اصلی</Link>
<Link className="font-label-lg text-label-lg text-on-surface-variant hover:text-primary-container transition-colors" href="/services">خدمات و بازی‌ها</Link>
<Link className="font-label-lg text-label-lg text-on-surface-variant hover:text-primary-container transition-colors" href="/birthday">پکیج‌های تولد</Link>
<Link className="font-label-lg text-label-lg text-on-surface-variant hover:text-primary-container transition-colors" href="/pricing">تعرفه‌ها</Link>
<Link className="font-label-lg text-label-lg text-on-surface-variant hover:text-primary-container transition-colors" href="/gallery">گالری تصاویر</Link>
<Link className="font-label-lg text-label-lg text-on-surface-variant hover:text-primary-container transition-colors" href="/faq">سوالات متداول</Link>
</nav>
<Link className="bg-primary-container text-on-primary font-label-lg text-label-lg px-4 py-2.5 rounded-xl shadow-sm hover:bg-primary active:scale-95 transition-all duration-200 flex items-center gap-1.5" href="/birthday">
<span className="material-symbols-outlined text-[18px]">celebration</span>
<span>رزرو جشن تولد</span>
</Link>
</div>
</header>

<div className="fixed inset-0 bg-on-surface/40 backdrop-blur-sm z-50 hidden opacity-0 transition-opacity duration-300" id="drawer-backdrop"></div>
<aside className="fixed top-0 right-0 z-50 rounded-l-3xl h-full w-72 bg-surface-white shadow-xl transform translate-x-full transition-transform duration-300 ease-out" id="navigation-drawer">
<div className="flex flex-col gap-2 p-4 h-full">
<div className="flex items-center justify-between px-2 py-3 mb-2">
<span className="font-headline-sm text-headline-sm font-bold text-primary-container">پلی‌سنتر</span>
<button aria-label="بستن منو" className="p-2 rounded-xl text-on-surface-variant hover:bg-primary-fixed/40 hover:text-primary active:scale-95 transition-all duration-200" id="menu-close-btn" type="button">
<span className="material-symbols-outlined">close</span>
</button>
</div>
<nav className="flex flex-col gap-1.5 flex-1">
<Link className="drawer-link flex items-center gap-3 bg-primary-container text-on-primary rounded-xl px-4 py-3 font-bold font-label-lg text-label-lg active:scale-95 transition-all duration-200" href="/">
<span className="material-symbols-outlined">home</span>
<span>صفحه اصلی</span>
</Link>
<Link className="drawer-link flex items-center gap-3 text-on-surface-variant px-4 py-3 rounded-xl hover:bg-warm-cream hover:text-on-surface font-label-lg text-label-lg active:scale-95 transition-all duration-200" href="/services">
<span className="material-symbols-outlined">attractions</span>
<span>خدمات و بازی‌ها</span>
</Link>
<Link className="drawer-link flex items-center gap-3 text-on-surface-variant px-4 py-3 rounded-xl hover:bg-warm-cream hover:text-on-surface font-label-lg text-label-lg active:scale-95 transition-all duration-200" href="/birthday">
<span className="material-symbols-outlined">celebration</span>
<span>پکیج‌های تولد</span>
</Link>
<Link className="drawer-link flex items-center gap-3 text-on-surface-variant px-4 py-3 rounded-xl hover:bg-warm-cream hover:text-on-surface font-label-lg text-label-lg active:scale-95 transition-all duration-200" href="/pricing">
<span className="material-symbols-outlined">payments</span>
<span>تعرفه‌ها</span>
</Link>
<Link className="drawer-link flex items-center gap-3 text-on-surface-variant px-4 py-3 rounded-xl hover:bg-warm-cream hover:text-on-surface font-label-lg text-label-lg active:scale-95 transition-all duration-200" href="/gallery">
<span className="material-symbols-outlined">photo_library</span>
<span>گالری تصاویر</span>
</Link>
<Link className="drawer-link flex items-center gap-3 text-on-surface-variant px-4 py-3 rounded-xl hover:bg-warm-cream hover:text-on-surface font-label-lg text-label-lg active:scale-95 transition-all duration-200" href="/faq">
<span className="material-symbols-outlined">help</span>
<span>سوالات متداول</span>
</Link>
</nav>
<div className="p-3 bg-warm-cream rounded-2xl border border-[#FFCA58]/30">
<p className="font-label-sm text-label-sm text-on-surface-variant mb-2">رزرو سریع تلفنی</p>
<a className="flex items-center gap-2 text-primary-container font-title-md text-title-md" href="tel:02188776655">
<span className="material-symbols-outlined text-[20px]">call</span>
<span>۰۲۱-۸۸۷۷۶۶۵۵</span>
</a>
</div>
</div>
</aside>
<main className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 space-y-12 pb-16 pt-4">

<section className="relative rounded-3xl overflow-hidden bg-surface-white ambient-shadow" id="hero">

<div className="pointer-events-none absolute -bottom-12 -right-12 w-40 h-40 rounded-full bg-[#FFCA58]/20 blur-xl"></div>
<div className="pointer-events-none absolute top-1/2 -left-10 w-32 h-32 rounded-full bg-fresh-mint/15 blur-xl"></div>
<div className="grid grid-cols-1 lg:grid-cols-12 items-center relative z-10">
<div className="lg:col-span-6 p-6 md:p-10 lg:p-12 space-y-6 order-2 lg:order-1">
<div className="inline-flex items-center gap-2 bg-[#FFCA58]/25 text-on-tertiary-fixed-variant px-3.5 py-1.5 rounded-full font-label-sm text-label-sm">
<span className="material-symbols-outlined text-[16px]">auto_awesome</span>
<span>مجموعه تخصصی بازی و سرگرمی کودک</span>
</div>
<h1 className="font-display-lg-mobile text-display-lg-mobile md:font-display-lg md:text-display-lg text-on-surface">
            دنیایی از بازی، شادی و خاطره‌های قشنگ!
          </h1>
<p className="font-body-lg text-body-lg text-on-surface-variant">
            یک تجربه متفاوت از بازی و سرگرمی برای کوچولوها، در محیطی امن و پر از هیجان.
          </p>
<div className="flex flex-col sm:flex-row gap-3 pt-2">
<Link className="bg-primary-container text-on-primary font-label-lg text-label-lg px-6 py-3.5 rounded-2xl text-center shadow-sm hover:bg-primary active:scale-95 transition-all duration-200 flex items-center justify-center gap-2" href="/birthday">
<span className="material-symbols-outlined text-[20px]">celebration</span>
<span>رزرو جشن تولد</span>
</Link>
<Link className="bg-primary-fixed text-on-primary-fixed-variant font-label-lg text-label-lg px-6 py-3.5 rounded-2xl text-center hover:bg-primary-fixed-dim active:scale-95 transition-all duration-200 flex items-center justify-center gap-2" href="/services">
<span className="material-symbols-outlined text-[20px]">explore</span>
<span>آشنایی با مجموعه</span>
</Link>
</div>
</div>
<div className="lg:col-span-6 h-64 sm:h-80 lg:h-[460px] order-1 lg:order-2 relative">
<img className="w-full h-full object-cover" data-alt="A bright, modern, and colorful indoor children's playground filled with soft pastel play structures, slides, and a clean ball pit. Warm natural daylight streams through large windows onto a cream and lavender-tinted interior, creating a safe, joyful, and inviting family atmosphere with contemporary tactile design." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAWXEzBKWC1fSMUgoTrj0O7ws0Qaz7gXa2JSfIf0nVT6nqZA2A52BeiTdQoIMV4mMqv3ND_zdRWdxNTu1oDS_m3xeB_YdPCqjCjMLB5Z17L6rzLUbjdwcxvgllfSssxuMQ3PlOjkOxf-Mx5X4BRTkpQO0hjoO6lM8RAuvqvtA8fomqff3H15o5wUq-Er4Z8eiWVrYINEs-GFbwPSaftJORq6NUIEDyumoWA1BPV-P1G" />
</div>
</div>
</section>

<section aria-label="ویژگی‌های اطمینان‌بخش" className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
<div className="bg-surface-white p-4 md:p-5 rounded-3xl ambient-shadow flex flex-col items-center text-center gap-3 border-b-4 border-fresh-mint/60">
<div className="w-12 h-12 rounded-2xl bg-fresh-mint/20 text-[#116b54] flex items-center justify-center">
<span className="material-symbols-outlined">verified_user</span>
</div>
<span className="font-title-md text-title-md text-on-surface">محیط بازی ایمن</span>
</div>
<div className="bg-surface-white p-4 md:p-5 rounded-3xl ambient-shadow flex flex-col items-center text-center gap-3 border-b-4 border-[#FFCA58]/70">
<div className="w-12 h-12 rounded-2xl bg-[#FFCA58]/25 text-on-tertiary-fixed-variant flex items-center justify-center">
<span className="material-symbols-outlined">child_care</span>
</div>
<span className="font-title-md text-title-md text-on-surface">مناسب سنین مختلف</span>
</div>
<div className="bg-surface-white p-4 md:p-5 rounded-3xl ambient-shadow flex flex-col items-center text-center gap-3 border-b-4 border-[#FF8278]/60">
<div className="w-12 h-12 rounded-2xl bg-[#FF8278]/20 text-[#9c2720] flex items-center justify-center">
<span className="material-symbols-outlined">cake</span>
</div>
<span className="font-title-md text-title-md text-on-surface">فضای اختصاصی جشن تولد</span>
</div>
<div className="bg-surface-white p-4 md:p-5 rounded-3xl ambient-shadow flex flex-col items-center text-center gap-3 border-b-4 border-sky-blue/70">
<div className="w-12 h-12 rounded-2xl bg-sky-blue/25 text-[#0d5880] flex items-center justify-center">
<span className="material-symbols-outlined">support_agent</span>
</div>
<span className="font-title-md text-title-md text-on-surface">همراهی و نظارت کارکنان</span>
</div>
</section>

<section className="relative rounded-3xl bg-sky-blue/10 p-5 md:p-8 space-y-6 overflow-hidden" id="services">
<div className="pointer-events-none absolute -top-12 -left-12 w-36 h-36 rounded-full bg-sky-blue/20 blur-xl"></div>
<div className="flex flex-col md:flex-row md:items-end justify-between gap-2 relative z-10">
<div>
<span className="font-label-sm text-label-sm text-[#0d5880] bg-sky-blue/25 px-3 py-1 rounded-full">امکانات مجموعه</span>
<h2 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-on-surface mt-2">
            خدمات و فضاهای بازی
          </h2>
</div>
<p className="font-body-md text-body-md text-on-surface-variant max-w-md">
          فضاهای متنوع و استاندارد برای تخلیه انرژی، خلاقیت و شادی کودکان در کنار آرامش والدین.
        </p>
</div>
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 relative z-10">

<article className="bg-surface-white rounded-3xl overflow-hidden ambient-shadow flex flex-col">
<div className="h-48 w-full overflow-hidden">
<img className="w-full h-full object-cover" data-alt="A clean, spacious indoor ball pit filled with thousands of pastel purple, warm yellow, and white plastic balls in a modern children's play center. Soft diffused lighting highlights the playful textures and safe padded edges, matching a calm and joyful light-mode aesthetic." src="https://lh3.googleusercontent.com/aida-public/AB6AXuD0hR6-mWpoq8v8G4c68KBUaIEq8pv5UrcZ7TXAWesIW8i0hvOm7kWnfB50Q4jHDk7l1DaKXlMMGpjWXBSu0zt7kGtjG2_ja7BxHH-kVlXs0WzOyCcvxF43mvfjzP1Z5Vx__BaxQwOjB_EPRGVwsVPKa7zUb9Fz30Nii9G0e5JP-RrUyM-LDHNqsV-fWaoDr4AFDN-fhYZrpUeUNGu6oXuMV4muvMIl08B4ozXZGmaO" />
</div>
<div className="p-5 space-y-2 flex-1">
<h3 className="font-title-lg text-title-lg text-on-surface">استخر توپ</h3>
<p className="font-body-md text-body-md text-on-surface-variant">استخر توپ بزرگ و ضدعفونی‌شده با توپ‌های نرم و استاندارد برای بازی ایمن کوچولوها.</p>
</div>
</article>

<article className="bg-surface-white rounded-3xl overflow-hidden ambient-shadow flex flex-col">
<div className="h-48 w-full overflow-hidden">
<img className="w-full h-full object-cover" data-alt="A modern indoor trampoline zone for kids with padded safety walls in soft lavender and warm cream tones. Bright, even architectural lighting illuminates the bouncy mats, creating an energetic yet safe environment in a contemporary family play center." src="https://lh3.googleusercontent.com/aida-public/AB6AXuD-JdMV9XmwOXv8hYrQjZ83AG_b9NmLi53Lmc4J0xIgvPMMNXzxSoZMMcR8RHxpIafLFonJpgX7uwnmrKqGzAbbZoyVlRSYZqrrRlfQkSHO7Io7VOzVYEqkQwayU8e16ZwMZUF4ODpBKNjih2NPAmFR2Co8dRIwXrdsSStNG1XF7q410ShEHclaYqG6IW9V15v1LnLmVm14uQNkK25zqtiOAN6sMJSt-uUDypiycgbY" />
</div>
<div className="p-5 space-y-2 flex-1">
<h3 className="font-title-lg text-title-lg text-on-surface">ترامپولین</h3>
<p className="font-body-md text-body-md text-on-surface-variant">فضای پرش استاندارد با دیواره‌های محافظ نرم برای تخلیه انرژی و تقویت تعادل.</p>
</div>
</article>

<article className="bg-surface-white rounded-3xl overflow-hidden ambient-shadow flex flex-col">
<div className="h-48 w-full overflow-hidden">
<img className="w-full h-full object-cover" data-alt="An engaging indoor obstacle course and active play structure for children with soft climbing ramps, tunnels, and slides. Styled in a modern, clean palette of soft purple, yellow, and cream with bright, welcoming ambient lighting." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAtakDCS1IhT71miFj8Yf1FK9OmEN_C7RQ7411hXEdgm2ECrPWONqvd0z961r7CX9s_UHg-60a-BAoAL5ZDkWyMiIMoXNLDmNtVCIDTn8ktKbRmHNbIINo0ByS-Xz9hkgqR3Q1Jb6qzoBgUhkolah_c2qrYrsXv0RL8Q5_8mzgP0edpcu7SqSN06BHfEkej1bB2b_hodcCkZbPE1JmhgfQJgZOOdLx_gTSKFGJpLyVd" />
</div>
<div className="p-5 space-y-2 flex-1">
<h3 className="font-title-lg text-title-lg text-on-surface">بازی‌های حرکتی</h3>
<p className="font-body-md text-body-md text-on-surface-variant">مسیرهای ماجراجویی، تونل‌ها و سرسره‌های مهیج برای تقویت مهارت‌های حرکتی کودکان.</p>
</div>
</article>

<article className="bg-surface-white rounded-3xl overflow-hidden ambient-shadow flex flex-col">
<div className="h-48 w-full overflow-hidden">
<img className="w-full h-full object-cover" data-alt="A dedicated toddler soft-play area featuring cushioned geometric blocks, miniature slides, and wooden educational toys on a warm cream mat. Soft natural light fills the calm, modern space designed for young children's safety." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAR0NWDZYLr4mAbCSXPUKZgoQew41NM73Ew4Li36n5GEBFQ--jT1DKT4ZLVoeUZ7SNttuidtNBaD3wrcyFsAZsNaIV0jNApKNVwV9OcE5bITNNM77KAMhVdXo_xybQ5QVXykMHFad-_oIp7p8DqaxWptjHMEjBAURN5F5dGNFLSM2WvoB1otZYO-1OhnBoFzsyEZkXIgVybMjHNx-0n7c2GWKD08kXaC89BonMg8vPw" />
</div>
<div className="p-5 space-y-2 flex-1">
<h3 className="font-title-lg text-title-lg text-on-surface">فضای بازی کودکان</h3>
<p className="font-body-md text-body-md text-on-surface-variant">بخش اختصاصی و آرام برای خردسالان با اسباب‌بازی‌های فکری، لگو و کف‌پوش نرم.</p>
</div>
</article>

<article className="bg-surface-white rounded-3xl overflow-hidden ambient-shadow flex flex-col">
<div className="h-48 w-full overflow-hidden">
<img className="w-full h-full object-cover" data-alt="A cozy, modern parents' cafe overlooking an indoor children's playground through a clean glass partition. Comfortable seating, warm wooden tables, and soft cream and lavender accents create a relaxing spot for parents to enjoy coffee." src="https://lh3.googleusercontent.com/aida-public/AB6AXuArlIiDZsyPf9vwOm26wtZMGKXBJcGCXKFv5sWu5MJ6wScNc947EBFT6wUbi8VVOuXD5kL5JAgpjUAZYA6t3VbNMk5iGeyTHBS8am-7VNUt7MOwuMpAlAhMztVlFRt2iKsf3XcNPOxJVr7louzpqKI24nsWocZrATCLqZRHSFUFG0sg26WJFD3NvPU1xEl51r_rHzL-q31pezawQWiimcCZXXfvd0mGEmNRyCjRtwS9" />
</div>
<div className="p-5 space-y-2 flex-1">
<h3 className="font-title-lg text-title-lg text-on-surface">کافه والدین</h3>
<p className="font-body-md text-body-md text-on-surface-variant">فضای دنج با دید کامل به سالن بازی، همراه با نوشیدنی‌های گرم و سرد و میان‌وعده‌های سالم.</p>
</div>
</article>

<article className="bg-surface-white rounded-3xl overflow-hidden ambient-shadow flex flex-col">
<div className="h-48 w-full overflow-hidden">
<img className="w-full h-full object-cover" data-alt="A stylishly decorated private children's birthday party room with pastel purple and warm yellow balloon arches, a modern kid-sized dining table, and soft ambient lighting. Clean, joyful, and ready for a family celebration." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCxQ7ygeJ0dgRpQSHRGNbgM_r5x6Y-W1zuF2Yr71WaTIswQrEA1lOR-DsgzrMGJCkc08YV18zxqDcG3clcFd3C5fYGZnaZTRdDj-SXCfuFoQHrb2qd7UU1JIpj60dKDODOMI2tn2xIbI3kvjA0Bvari-A7nqhRsSLQS2oianvkZtsE82ClElZMptgtsBptG_P84UypFIo8zn30JqLmVcjZ5riWj6OMc5KcEfmE9WT9-" />
</div>
<div className="p-5 space-y-2 flex-1">
<h3 className="font-title-lg text-title-lg text-on-surface">سالن جشن تولد</h3>
<p className="font-body-md text-body-md text-on-surface-variant">اتاق‌های اختصاصی با دکوراسیون مدرن و تم‌های متنوع برای برگزاری جشن‌های به‌یادماندنی.</p>
</div>
</article>
</div>
</section>

<section className="relative bg-[#FF8278]/12 rounded-3xl p-5 md:p-8 lg:p-10 space-y-8 overflow-hidden" id="birthday">
<div className="pointer-events-none absolute -bottom-14 -right-14 w-48 h-48 rounded-full bg-[#FFCA58]/20 blur-2xl"></div>
<div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center relative z-10">
<div className="lg:col-span-6 h-64 md:h-80 rounded-3xl overflow-hidden ambient-shadow">
<img className="w-full h-full object-cover" data-alt="A festive, modern indoor birthday party room for kids featuring colorful pastel balloon garlands, a decorated cake table, and cozy seating. Warm, inviting lighting and clean cream and purple tones create a joyful, trustworthy family celebration setting." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAGFAb_c_1Ejr8yakJqCOkFbAsuMWgSwI_Gx6l3fuckp3aF02by1EI5hzNfIEpVaNrGH3xaif9q4dmzmBnzwSxgzQBgKUOgk4FzkMhcdDIS01dAVVgEQUK6vwgUuq-Qkv5dNlMJixbkP-q9S6RSyFZEcjrFbrLwCBsIf47XwFFFG7PNYw5maWGctWDChnI66vW3YdJ1IeuEohEXqQ2A9aeLzaQBOxc00YZfUGPrGRHQ" />
</div>
<div className="lg:col-span-6 space-y-4">
<span className="font-label-sm text-label-sm bg-[#FF8278]/25 text-[#9c2720] px-3 py-1 rounded-full">جشن‌های اختصاصی</span>
<h2 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-on-surface">
            جشن تولد رویایی در پلی‌سنتر
          </h2>
<p className="font-body-lg text-body-lg text-on-surface-variant">
            برگزاری صفر تا صد جشن تولد کودک شما بدون دغدغه! از دیزاین و بادکنک‌آرایی تا پذیرایی و سرگرمی مهمان‌ها، همه چیز با دقت و عشق انجام می‌شود.
          </p>
</div>
</div>

<div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 relative z-10">

<div className="bg-surface-white rounded-3xl p-6 ambient-shadow flex flex-col justify-between space-y-6">
<div className="space-y-4">
<div className="flex items-center justify-between">
<h3 className="font-headline-sm text-headline-sm text-on-surface">پکیج پایه</h3>
<span className="font-label-sm text-label-sm bg-warm-cream text-on-surface-variant px-2.5 py-1 rounded-full">قیمت نمونه</span>
</div>
<div>
<span className="font-headline-md text-headline-md text-primary-container">۴,۵۰۰,۰۰۰</span>
<span className="font-body-md text-body-md text-on-surface-variant">تومان</span>
</div>
<ul className="space-y-2.5 font-body-md text-body-md text-on-surface-variant">
<li className="flex items-center gap-2">
<span className="material-symbols-outlined text-primary-container text-[20px]">schedule</span>
<span>مدت زمان: ۲ ساعت</span>
</li>
<li className="flex items-center gap-2">
<span className="material-symbols-outlined text-primary-container text-[20px]">group</span>
<span>تعداد مهمان‌ها: تا ۱۰ کودک</span>
</li>
<li className="flex items-center gap-2">
<span className="material-symbols-outlined text-fresh-mint text-[20px]">check_circle</span>
<span>استفاده کامل از سالن بازی</span>
</li>
<li className="flex items-center gap-2">
<span className="material-symbols-outlined text-fresh-mint text-[20px]">check_circle</span>
<span>دیزاین ساده و بادکنک‌آرایی پایه</span>
</li>
</ul>
</div>
<Link className="w-full bg-primary-fixed text-on-primary-fixed-variant font-label-lg text-label-lg py-3 rounded-2xl text-center hover:bg-primary-fixed-dim active:scale-95 transition-all duration-200" href="/contact">
            رزرو پکیج
          </Link>
</div>

<div className="bg-surface-white rounded-3xl p-6 ambient-shadow ring-2 ring-primary-container flex flex-col justify-between space-y-6 relative">
<div className="space-y-4">
<div className="flex items-center justify-between">
<h3 className="font-headline-sm text-headline-sm text-primary-container">پکیج ویژه</h3>
<span className="font-label-sm text-label-sm bg-[#FFCA58]/35 text-on-tertiary-fixed-variant px-2.5 py-1 rounded-full">محبوب‌ترین • قیمت نمونه</span>
</div>
<div>
<span className="font-headline-md text-headline-md text-primary-container">۷,۸۰۰,۰۰۰</span>
<span className="font-body-md text-body-md text-on-surface-variant">تومان</span>
</div>
<ul className="space-y-2.5 font-body-md text-body-md text-on-surface-variant">
<li className="flex items-center gap-2">
<span className="material-symbols-outlined text-primary-container text-[20px]">schedule</span>
<span>مدت زمان: ۳ ساعت</span>
</li>
<li className="flex items-center gap-2">
<span className="material-symbols-outlined text-primary-container text-[20px]">group</span>
<span>تعداد مهمان‌ها: تا ۲۰ کودک</span>
</li>
<li className="flex items-center gap-2">
<span className="material-symbols-outlined text-fresh-mint text-[20px]">check_circle</span>
<span>تم اختصاصی و بادکنک‌آرایی کامل</span>
</li>
<li className="flex items-center gap-2">
<span className="material-symbols-outlined text-fresh-mint text-[20px]">check_circle</span>
<span>پذیرایی میان‌وعده برای کودکان</span>
</li>
</ul>
</div>
<Link className="w-full bg-primary-container text-on-primary font-label-lg text-label-lg py-3 rounded-2xl text-center shadow-sm hover:bg-primary active:scale-95 transition-all duration-200" href="/contact">
            رزرو پکیج
          </Link>
</div>

<div className="bg-surface-white rounded-3xl p-6 ambient-shadow flex flex-col justify-between space-y-6">
<div className="space-y-4">
<div className="flex items-center justify-between">
<h3 className="font-headline-sm text-headline-sm text-on-surface">پکیج VIP</h3>
<span className="font-label-sm text-label-sm bg-warm-cream text-on-surface-variant px-2.5 py-1 rounded-full">قیمت نمونه</span>
</div>
<div>
<span className="font-headline-md text-headline-md text-primary-container">۱۲,۵۰۰,۰۰۰</span>
<span className="font-body-md text-body-md text-on-surface-variant">تومان</span>
</div>
<ul className="space-y-2.5 font-body-md text-body-md text-on-surface-variant">
<li className="flex items-center gap-2">
<span className="material-symbols-outlined text-primary-container text-[20px]">schedule</span>
<span>مدت زمان: ۴ ساعت</span>
</li>
<li className="flex items-center gap-2">
<span className="material-symbols-outlined text-primary-container text-[20px]">group</span>
<span>تعداد مهمان‌ها: تا ۳۵ کودک</span>
</li>
<li className="flex items-center gap-2">
<span className="material-symbols-outlined text-fresh-mint text-[20px]">check_circle</span>
<span>اجاره دربست سالن + عکاسی حرفه‌ای</span>
</li>
<li className="flex items-center gap-2">
<span className="material-symbols-outlined text-fresh-mint text-[20px]">check_circle</span>
<span>پذیرایی کامل کودکان و والدین + تن‌پوش</span>
</li>
</ul>
</div>
<Link className="w-full bg-primary-fixed text-on-primary-fixed-variant font-label-lg text-label-lg py-3 rounded-2xl text-center hover:bg-primary-fixed-dim active:scale-95 transition-all duration-200" href="/contact">
            رزرو پکیج
          </Link>
</div>
</div>
</section>

<section className="space-y-6" id="pricing">
<div className="text-center max-w-2xl mx-auto space-y-2">
<span className="font-label-sm text-label-sm bg-fresh-mint/20 text-[#116b54] px-3 py-1 rounded-full">تعرفه‌های شفاف</span>
<h2 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-on-surface">
          تعرفه‌ها و ورودی
        </h2>
<p className="font-body-md text-body-md text-on-surface-variant">
          تمامی مبالغ به صورت قیمت نمونه درج شده‌اند. ورود یک نفر همراه (والدین) رایگان است.
        </p>
</div>
<div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
<div className="bg-surface-white rounded-3xl p-6 ambient-shadow space-y-4">
<div className="w-12 h-12 rounded-2xl bg-primary-fixed text-primary-container flex items-center justify-center">
<span className="material-symbols-outlined">confirmation_number</span>
</div>
<h3 className="font-title-lg text-title-lg text-on-surface">ورودی عادی</h3>
<p className="font-body-md text-body-md text-on-surface-variant">استفاده از تمامی فضاهای بازی در روزهای شنبه تا چهارشنبه</p>
<div className="pt-2">
<span className="font-headline-md text-headline-md text-primary-container">۲۲۰,۰۰۰</span>
<span className="font-body-md text-body-md text-on-surface-variant">تومان (قیمت نمونه)</span>
</div>
</div>
<div className="bg-surface-white rounded-3xl p-6 ambient-shadow space-y-4">
<div className="w-12 h-12 rounded-2xl bg-[#FFCA58]/25 text-on-tertiary-fixed-variant flex items-center justify-center">
<span className="material-symbols-outlined">timer</span>
</div>
<h3 className="font-title-lg text-title-lg text-on-surface">تعرفه ساعتی</h3>
<p className="font-body-md text-body-md text-on-surface-variant">مناسب برای بازی‌های کوتاه‌مدت (به ازای هر یک ساعت)</p>
<div className="pt-2">
<span className="font-headline-md text-headline-md text-primary-container">۱۴۰,۰۰۰</span>
<span className="font-body-md text-body-md text-on-surface-variant">تومان (قیمت نمونه)</span>
</div>
</div>
<div className="bg-surface-white rounded-3xl p-6 ambient-shadow space-y-4">
<div className="w-12 h-12 rounded-2xl bg-[#FF8278]/20 text-[#9c2720] flex items-center justify-center">
<span className="material-symbols-outlined">event_available</span>
</div>
<h3 className="font-title-lg text-title-lg text-on-surface">ایام تعطیل</h3>
<p className="font-body-md text-body-md text-on-surface-variant">روزهای پنج‌شنبه، جمعه و تعطیلات رسمی با برنامه‌های شاد</p>
<div className="pt-2">
<span className="font-headline-md text-headline-md text-primary-container">۲۸۰,۰۰۰</span>
<span className="font-body-md text-body-md text-on-surface-variant">تومان (قیمت نمونه)</span>
</div>
</div>
</div>
</section>

<section className="bg-fresh-mint/10 rounded-3xl p-5 md:p-8 space-y-6" id="gallery">
<div className="flex items-center justify-between">
<div>
<span className="font-label-sm text-label-sm bg-fresh-mint/25 text-[#116b54] px-3 py-1 rounded-full">تور تصویری</span>
<h2 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-on-surface mt-2">
            گالری تصاویر
          </h2>
</div>
</div>
<div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-5">
<div className="rounded-3xl overflow-hidden aspect-square ambient-shadow bg-surface-white">
<img className="w-full h-full object-cover" data-alt="Wide view of a modern indoor children's playground with pastel purple and yellow play structures, soft padded flooring, and bright natural lighting." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBvUiIfOvv8Q7XSVQEZQMrf3GxIrbZxKjWMJNar8tm6p4ej5xxfnGZs5qvbLvxCUoRXV54kiW51TtTEHuPk0P2SgS8qWOgv-4Idkp8dH7SYMtLf5mXdEZTmycJY3qCwkQ9ybwneDNutuXA4dLJOjGndX2TxYnFQyTW5B5NHNGNOq2Auyn8ipjHHOSPw4JTF_liPbiyGxOTUhPNeAVvpFbvvtV2quGEVdaZK1-cAx-R-" />
</div>
<div className="rounded-3xl overflow-hidden aspect-square ambient-shadow bg-surface-white">
<img className="w-full h-full object-cover" data-alt="Close-up of a clean, vibrant indoor ball pit with pastel balls and soft padded walls in a contemporary kids play center." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBIdDQ-J4dmVcP6-RUVLByrkRqoBZ9TIZ_VTqRIEx-WGTjC7kdvAHp6BgXt9iBWOC_ZosMk5q27gzL1e8m1FfLpY1OazQpturs46hAcFwZsx6OF2mE0t6cgxWeHAOACAPAN4Aud-DOz1ChPQhmwcqjbLVF6m-etnfHhKGUU8-QsGmX4QuUcrTyuwAaWCpOBi8xKwxMTfx8NK-BqVRjhTYHZtUKqk_4EZ3isqYYTGlsU" />
</div>
<div className="rounded-3xl overflow-hidden aspect-square ambient-shadow bg-surface-white">
<img className="w-full h-full object-cover" data-alt="Smooth, colorful indoor slides leading into a soft landing mat inside a bright, modern family entertainment center." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAmhBWLGz3B40bJm6G5sxF-CEdXozp56jEExDfeIKmvG9aZXWr9ORNhEBuQ0sy0rumfiw_8U6OGzKEkj30eEFWhwSDj7M-UxstGEMgaCQtL6W47fS-oSPAgzDI3qjByT0v5bVT0x1NtoaA32THlQXPGdrP1Mh4ytp0BOM3c-J6L_HYHylUouMOe0K2kYza4pHuwycC7kwJeprmQFmCvm5KJlEV4QztngACK6VjUUPdN" />
</div>
<div className="rounded-3xl overflow-hidden aspect-square ambient-shadow bg-surface-white">
<img className="w-full h-full object-cover" data-alt="Kids' indoor trampoline area with padded safety barriers in soft lavender and cream tones under bright architectural lighting." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCjIaTDhszcLKsquCLF3yIhEd--NtmwkaZVt9AnxHynnJXhyKbBgFQ7ZksjHDoXmFnfnYOgX1V40lSRTy-s3jk_ZG8bEnKexbgf1rWCctpGgjHxQyXUw5Sj5N0IC9GncIbkTBWK2MVKQ-k1HTybVW1lOD2-NbQUckmyFmtjcYEugrhH_JCijX9SDg6GbnbQ2p5PKZ_fbGXyw_6lH4MuR1uEAupyrDPh6EGZbAjqaOVr" />
</div>
<div className="rounded-3xl overflow-hidden aspect-square ambient-shadow bg-surface-white">
<img className="w-full h-full object-cover" data-alt="Decorated children's birthday party room with pastel balloon arch, festive table setting, and warm ambient lighting." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCR27nKek8MjByZSU9diUaZQcojIBcO0zk1pw8xU8c5UJtflgNkBBsFRP5RfM2tLZy5-cYLN1k068Hj19QwTIMea64vOK5D-gNvtVh9p9w0esiw_82LdgUHojmsVuYM90_3BLPpLVlqlAOaixjYk2S9bJ9xGSdyuOQN54h0IUkm0FK5HZ3rojskG53hp06GsSa8Q4iQ2aICHENgNtI7D01GdgO7T8ncDIDAzg-h30PW" />
</div>
<div className="rounded-3xl overflow-hidden aspect-square ambient-shadow bg-surface-white">
<img className="w-full h-full object-cover" data-alt="Modern parents' cafe lounge with comfortable seating, warm wood accents, and a clear view of the children's play area." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBWriF38z-sjKo4ebWvsuH9ISQ3M4TuxRGZt-rkjV-0e6E3cz4L87NiqY4L9v7ChayMlZ6rmOmIDPlsxZM30gccP0B3hf-uGjbcyXndfcUiMpiSj24bEzG07iX1e3MvRMy4CFPUeQlKiiMIKgH4-Eu14HIw8sD4XEF-dV6xU69vCg__IZCiiTka8H9DNlcvge3EnPjln8674TaxmybQTw5LujjqNwn7ZbemXrXcAV5z" />
</div>
</div>
</section>

<section className="bg-[#FFCA58]/15 rounded-3xl p-5 md:p-8 space-y-6" id="testimonials">
<div className="space-y-2">
<span className="font-label-sm text-label-sm bg-[#FFCA58]/35 text-on-tertiary-fixed-variant px-3 py-1 rounded-full">نمونه نمایشی</span>
<h2 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-on-surface">
          دیدگاه والدین — نمونه نمایشی
        </h2>
</div>
<div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
<article className="bg-surface-white rounded-3xl p-6 ambient-shadow space-y-4">
<div className="flex items-center justify-between">
<div className="flex items-center gap-1 text-[#FFCA58]">
<span className="material-symbols-outlined text-[20px]" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
<span className="material-symbols-outlined text-[20px]" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
<span className="material-symbols-outlined text-[20px]" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
<span className="material-symbols-outlined text-[20px]" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
<span className="material-symbols-outlined text-[20px]" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
</div>
<span className="font-label-sm text-label-sm text-on-surface-variant bg-warm-cream px-2.5 py-0.5 rounded-full">نمونه نمایشی</span>
</div>
<p className="font-body-md text-body-md text-on-surface-variant">
            «محیط بسیار تمیز و امنی دارد. پسرم عاشق استخر توپ و ترامپولین است و من هم با خیال راحت در کافه استراحت می‌کنم.»
          </p>
<div className="font-title-md text-title-md text-on-surface">مادر آرتین (۵ ساله)</div>
</article>
<article className="bg-surface-white rounded-3xl p-6 ambient-shadow space-y-4">
<div className="flex items-center justify-between">
<div className="flex items-center gap-1 text-[#FFCA58]">
<span className="material-symbols-outlined text-[20px]" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
<span className="material-symbols-outlined text-[20px]" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
<span className="material-symbols-outlined text-[20px]" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
<span className="material-symbols-outlined text-[20px]" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
<span className="material-symbols-outlined text-[20px]" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
</div>
<span className="font-label-sm text-label-sm text-on-surface-variant bg-warm-cream px-2.5 py-0.5 rounded-full">نمونه نمایشی</span>
</div>
<p className="font-body-md text-body-md text-on-surface-variant">
            «تولد دخترم را با پکیج ویژه در پلی‌سنتر برگزار کردیم. برخورد کارکنان و دیزاین سالن فوق‌العاده بود.»
          </p>
<div className="font-title-md text-title-md text-on-surface">پدر سارینا (۶ ساله)</div>
</article>
<article className="bg-surface-white rounded-3xl p-6 ambient-shadow space-y-4">
<div className="flex items-center justify-between">
<div className="flex items-center gap-1 text-[#FFCA58]">
<span className="material-symbols-outlined text-[20px]" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
<span className="material-symbols-outlined text-[20px]" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
<span className="material-symbols-outlined text-[20px]" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
<span className="material-symbols-outlined text-[20px]" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
<span className="material-symbols-outlined text-[20px]" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
</div>
<span className="font-label-sm text-label-sm text-on-surface-variant bg-warm-cream px-2.5 py-0.5 rounded-full">نمونه نمایشی</span>
</div>
<p className="font-body-md text-body-md text-on-surface-variant">
            «نظارت مربی‌ها روی بازی بچه‌ها خیلی خوب است و وسایل بازی کاملاً استاندارد و ایمن هستند.»
          </p>
<div className="font-title-md text-title-md text-on-surface">مادر کیان (۴ ساله)</div>
</article>
</div>
</section>

<section className="space-y-6 max-w-3xl mx-auto" id="faq">
<div className="text-center space-y-2">
<span className="font-label-sm text-label-sm bg-primary-fixed text-primary-container px-3 py-1 rounded-full">پاسخ به پرسش‌ها</span>
<h2 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-on-surface">
          سوالات متداول
        </h2>
</div>
<div className="space-y-3" id="faq-accordion">
<div className="bg-surface-white rounded-2xl ambient-shadow overflow-hidden">
<button className="faq-trigger w-full flex items-center justify-between p-5 text-right font-title-md text-title-md text-on-surface" type="button">
<span>کودکان از چه سنی می‌توانند از مجموعه استفاده کنند؟</span>
<span className="material-symbols-outlined text-primary-container transition-transform duration-200">expand_more</span>
</button>
<div className="faq-content hidden px-5 pb-5 font-body-md text-body-md text-on-surface-variant">
            مجموعه پلی‌سنتر برای کودکان ۱ تا ۱۰ سال طراحی شده است و بخش اختصاصی خردسالان نیز برای زیر ۳ سال در نظر گرفته شده است.
          </div>
</div>
<div className="bg-surface-white rounded-2xl ambient-shadow overflow-hidden">
<button className="faq-trigger w-full flex items-center justify-between p-5 text-right font-title-md text-title-md text-on-surface" type="button">
<span>آیا والدین می‌توانند در مجموعه حضور داشته باشند؟</span>
<span className="material-symbols-outlined text-primary-container transition-transform duration-200">expand_more</span>
</button>
<div className="faq-content hidden px-5 pb-5 font-body-md text-body-md text-on-surface-variant">
            بله، حضور یک نفر همراه برای هر کودک رایگان است و والدین می‌توانند در کافه مجموعه با دید کامل به سالن بازی حضور داشته باشند.
          </div>
</div>
<div className="bg-surface-white rounded-2xl ambient-shadow overflow-hidden">
<button className="faq-trigger w-full flex items-center justify-between p-5 text-right font-title-md text-title-md text-on-surface" type="button">
<span>برای جشن تولد چگونه رزرو کنیم؟</span>
<span className="material-symbols-outlined text-primary-container transition-transform duration-200">expand_more</span>
</button>
<div className="faq-content hidden px-5 pb-5 font-body-md text-body-md text-on-surface-variant">
            از طریق تماس تلفنی یا پیام در واتساپ می‌توانید تاریخ مورد نظر و پکیج دلخواه خود را به سادگی رزرو کنید.
          </div>
</div>
<div className="bg-surface-white rounded-2xl ambient-shadow overflow-hidden">
<button className="faq-trigger w-full flex items-center justify-between p-5 text-right font-title-md text-title-md text-on-surface" type="button">
<span>آیا امکان سفارش خوراکی وجود دارد؟</span>
<span className="material-symbols-outlined text-primary-container transition-transform duration-200">expand_more</span>
</button>
<div className="faq-content hidden px-5 pb-5 font-body-md text-body-md text-on-surface-variant">
            بله، کافه مجموعه انواع نوشیدنی‌های گرم و سرد، کیک و میان‌وعده‌های سالم مناسب کودکان و بزرگسالان را ارائه می‌دهد.
          </div>
</div>
<div className="bg-surface-white rounded-2xl ambient-shadow overflow-hidden">
<button className="faq-trigger w-full flex items-center justify-between p-5 text-right font-title-md text-title-md text-on-surface" type="button">
<span>ساعات کاری مجموعه چیست؟</span>
<span className="material-symbols-outlined text-primary-container transition-transform duration-200">expand_more</span>
</button>
<div className="faq-content hidden px-5 pb-5 font-body-md text-body-md text-on-surface-variant">
            همه‌روزه حتی روزهای تعطیل از ساعت ۱۰ صبح تا ۱۰ شب پذیرای شما و کوچولوهای عزیز هستیم.
          </div>
</div>
<div className="bg-surface-white rounded-2xl ambient-shadow overflow-hidden">
<button className="faq-trigger w-full flex items-center justify-between p-5 text-right font-title-md text-title-md text-on-surface" type="button">
<span>آیا رزرو قبلی الزامی است؟</span>
<span className="material-symbols-outlined text-primary-container transition-transform duration-200">expand_more</span>
</button>
<div className="faq-content hidden px-5 pb-5 font-body-md text-body-md text-on-surface-variant">
            برای استفاده عادی از سالن بازی نیازی به رزرو نیست، اما برای برگزاری جشن تولد رزرو قبلی الزامی است.
          </div>
</div>
</div>
</section>

<section className="bg-surface-white rounded-3xl p-6 md:p-8 ambient-shadow" id="contact">
<div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
<div className="lg:col-span-6 space-y-5">
<span className="font-label-sm text-label-sm bg-primary-fixed text-primary-container px-3 py-1 rounded-full">ارتباط با ما</span>
<h2 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-on-surface">
            موقعیت مکانی و تماس
          </h2>
<div className="space-y-3 font-body-md text-body-md text-on-surface-variant">
<div className="flex items-start gap-3">
<span className="material-symbols-outlined text-primary-container">location_on</span>
<span>تهران، خیابان ولیعصر، نبش خیابان بهار، پلاک ۱۲۴ (آدرس نمونه)</span>
</div>
<div className="flex items-center gap-3">
<span className="material-symbols-outlined text-primary-container">call</span>
<span>۰۲۱-۸۸۷۷۶۶۵۵</span>
</div>
<div className="flex items-center gap-3">
<span className="material-symbols-outlined text-primary-container">schedule</span>
<span>همه‌روزه از ساعت ۱۰:۰۰ تا ۲۲:۰۰</span>
</div>
</div>
<div className="flex flex-wrap gap-3 pt-2">
<a className="bg-primary-container text-on-primary font-label-lg text-label-lg px-5 py-3 rounded-2xl flex items-center gap-2 hover:bg-primary active:scale-95 transition-all duration-200" href="#">
<span className="material-symbols-outlined text-[20px]">chat</span>
<span>واتساپ</span>
</a>
<a className="bg-primary-fixed text-on-primary-fixed-variant font-label-lg text-label-lg px-5 py-3 rounded-2xl flex items-center gap-2 hover:bg-primary-fixed-dim active:scale-95 transition-all duration-200" href="#">
<span className="material-symbols-outlined text-[20px]">photo_camera</span>
<span>اینستاگرام</span>
</a>
</div>
</div>
<div className="lg:col-span-6 h-64 md:h-80 rounded-3xl overflow-hidden bg-warm-cream">
<img className="w-full h-full object-cover" data-alt="A clean, modern illustrated city map view of Tehran showing main streets and a prominent purple location pin marking the PlayCenter indoor children's playground." data-location="تهران" src="https://lh3.googleusercontent.com/aida-public/AB6AXuABR3S59DH7t_IGjXkFR98yRYqHdeBqDF2R9rTXXm0z5zJBhUY4Vk5BBBxHSIyRM9jWVfVyivhWL46dN_ufqtR0Lt8S6g2ts07jpLhOO9e6vIcHmTPVwVWsD0RVzj1lYWm3VTlBD9ZZdvqMAPVCP-YcsJmEOeAs32wO3rvmjDazRrT7EdKnf9JxAyUDDe4QN7DgEy1mIes2Uok53U-7w0lnfKF8-js3FyoNPnz4Mfui" />
</div>
</div>
</section>
</main>

<footer className="docked full-width bottom-0 bg-surface-container-low">
<div className="flex flex-col gap-6 px-4 py-8 w-full max-w-7xl mx-auto">
<div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
<div className="space-y-2">
<span className="font-headline-sm text-headline-sm font-bold text-primary-container">پلی‌سنتر</span>
<p className="font-body-md text-body-md text-on-surface-variant">
            مجموعه تخصصی بازی، شادی و برگزاری جشن تولد کودکان در محیطی ایمن و مدرن.
          </p>
</div>
<div className="flex flex-wrap gap-x-6 gap-y-2">
<Link className="font-body-md text-body-md text-primary-container font-bold" href="/">صفحه اصلی</Link>
<Link className="font-body-md text-body-md text-on-surface-variant hover:text-primary-container transition-colors duration-200" href="/services">خدمات و بازی‌ها</Link>
<Link className="font-body-md text-body-md text-on-surface-variant hover:text-primary-container transition-colors duration-200" href="/birthday">پکیج‌های تولد</Link>
<Link className="font-body-md text-body-md text-on-surface-variant hover:text-primary-container transition-colors duration-200" href="/pricing">تعرفه‌ها</Link>
<Link className="font-body-md text-body-md text-on-surface-variant hover:text-primary-container transition-colors duration-200" href="/gallery">گالری تصاویر</Link>
<Link className="font-body-md text-body-md text-on-surface-variant hover:text-primary-container transition-colors duration-200" href="/contact">تماس با ما</Link>
</div>
<div className="space-y-1 font-body-md text-body-md text-on-surface-variant">
<p>تلفن تماس: ۰۲۱-۸۸۷۷۶۶۵۵</p>
<p>ساعات کاری: ۱۰:۰۰ الی ۲۲:۰۰</p>
</div>
</div>
<div className="pt-4 text-center md:text-right font-label-sm text-label-sm text-on-surface-variant">
        © ۱۴۰۳ پلی‌سنتر. تمامی حقوق محفوظ است.
      </div>
</div>
</footer>

<LegacyInteractions page="3" /></div>
  );
}
