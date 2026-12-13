import Link from "next/link";
import LegacyInteractions from "@/components/LegacyInteractions";

export default function AboutPage() {
  return (
    <div className="bg-warm-cream text-on-surface min-h-screen flex flex-col max-w-md md:max-w-5xl mx-auto relative overflow-x-hidden" dir="rtl">

<header className="docked full-width top-0 sticky z-40 shadow-sm dark:shadow-none bg-surface-white dark:bg-inverse-surface">
<div className="flex justify-between items-center w-full px-space-md md:px-space-xl max-w-7xl mx-auto h-16">
<div className="flex items-center gap-space-sm">
<button aria-label="منو" className="p-space-sm rounded-xl text-on-surface-variant dark:text-surface-variant hover:bg-surface-container-low dark:hover:bg-surface-container-high hover:text-primary dark:hover:text-inverse-primary active:scale-95 transition-all duration-200 flex items-center justify-center" data-icon="menu" id="menu-toggle-btn" type="button">
<span className="material-symbols-outlined">menu</span>
</button>
<span className="text-headline-sm font-headline-sm text-primary dark:text-inverse-primary font-extrabold tracking-tight">PlayCenter</span>
</div>
<Link className="bg-primary-container text-on-primary-container text-label-lg font-label-lg px-space-md py-space-sm rounded-xl active:scale-95 transition-all duration-200 shadow-sm" href="/birthday">
        رزرو جشن تولد
      </Link>
</div>
</header>

<div className="fixed inset-0 bg-on-surface/40 backdrop-blur-sm z-50 hidden transition-opacity duration-200" id="drawer-overlay"></div>
<aside className="fixed top-0 right-0 z-50 docked h-full rounded-l-xl shadow-lg dark:shadow-none bg-surface-white dark:bg-inverse-surface flex flex-col w-72 p-space-lg gap-space-sm translate-x-full transition-transform duration-300" id="navigation-drawer">
<div className="flex items-center justify-between pb-space-md">
<span className="text-headline-sm font-headline-sm text-primary dark:text-inverse-primary font-extrabold">PlayCenter</span>
<button aria-label="بستن منو" className="p-space-xs rounded-xl text-on-surface-variant hover:bg-surface-container-low active:scale-95 transition-all duration-200 flex items-center justify-center" data-icon="close" id="drawer-close-btn" type="button">
<span className="material-symbols-outlined">close</span>
</button>
</div>
<nav className="flex flex-col gap-space-xs overflow-y-auto">
<Link className="flex items-center gap-space-md text-label-lg font-label-lg text-on-surface-variant dark:text-surface-variant px-space-md py-space-sm rounded-xl hover:bg-surface-container-low dark:hover:bg-surface-container-high hover:text-on-surface dark:hover:text-inverse-on-surface active:scale-95 transition-all duration-200" data-icon="home" href="/">
<span className="material-symbols-outlined">home</span>
<span>صفحه اصلی</span>
</Link>
<Link className="flex items-center gap-space-md text-label-lg font-label-lg text-on-surface-variant dark:text-surface-variant px-space-md py-space-sm rounded-xl hover:bg-surface-container-low dark:hover:bg-surface-container-high hover:text-on-surface dark:hover:text-inverse-on-surface active:scale-95 transition-all duration-200" data-icon="toys" href="/services">
<span className="material-symbols-outlined">toys</span>
<span>خدمات و امکانات</span>
</Link>
<Link className="flex items-center gap-space-md text-label-lg font-label-lg text-on-surface-variant dark:text-surface-variant px-space-md py-space-sm rounded-xl hover:bg-surface-container-low dark:hover:bg-surface-container-high hover:text-on-surface dark:hover:text-inverse-on-surface active:scale-95 transition-all duration-200" data-icon="cake" href="/birthday">
<span className="material-symbols-outlined">cake</span>
<span>جشن تولد</span>
</Link>
<Link className="flex items-center gap-space-md text-label-lg font-label-lg text-on-surface-variant dark:text-surface-variant px-space-md py-space-sm rounded-xl hover:bg-surface-container-low dark:hover:bg-surface-container-high hover:text-on-surface dark:hover:text-inverse-on-surface active:scale-95 transition-all duration-200" data-icon="payments" href="/pricing">
<span className="material-symbols-outlined">payments</span>
<span>تعرفه‌ها</span>
</Link>
<Link className="flex items-center gap-space-md text-label-lg font-label-lg text-on-surface-variant dark:text-surface-variant px-space-md py-space-sm rounded-xl hover:bg-surface-container-low dark:hover:bg-surface-container-high hover:text-on-surface dark:hover:text-inverse-on-surface active:scale-95 transition-all duration-200" data-icon="photo_library" href="/gallery">
<span className="material-symbols-outlined">photo_library</span>
<span>گالری تصاویر</span>
</Link>
<Link className="flex items-center gap-space-md text-label-lg font-label-lg bg-primary-fixed dark:bg-primary-container text-on-primary-fixed dark:text-on-primary-container rounded-xl px-space-md py-space-sm font-bold active:scale-95 transition-all duration-200" data-icon="info" href="/about">
<span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>info</span>
<span>درباره ما</span>
</Link>
<Link className="flex items-center gap-space-md text-label-lg font-label-lg text-on-surface-variant dark:text-surface-variant px-space-md py-space-sm rounded-xl hover:bg-surface-container-low dark:hover:bg-surface-container-high hover:text-on-surface dark:hover:text-inverse-on-surface active:scale-95 transition-all duration-200" data-icon="call" href="/contact">
<span className="material-symbols-outlined">call</span>
<span>تماس با ما</span>
</Link>
<Link className="flex items-center gap-space-md text-label-lg font-label-lg text-on-surface-variant dark:text-surface-variant px-space-md py-space-sm rounded-xl hover:bg-surface-container-low dark:hover:bg-surface-container-high hover:text-on-surface dark:hover:text-inverse-on-surface active:scale-95 transition-all duration-200" data-icon="help" href="/faq">
<span className="material-symbols-outlined">help</span>
<span>سوالات متداول</span>
</Link>
</nav>
</aside>

<main className="flex-1 px-space-md py-space-lg flex flex-col gap-space-xl">

<section className="flex flex-col gap-space-md">
<div className="inline-flex items-center gap-space-xs bg-tertiary-fixed text-on-tertiary-fixed px-space-md py-space-xs rounded-full w-fit">
<span className="material-symbols-outlined text-label-lg" data-icon="celebration">celebration</span>
<span className="font-label-sm text-label-sm">درباره PlayCenter</span>
</div>
<h1 className="font-display-lg-mobile text-display-lg-mobile text-on-surface">
        خانه‌ای گرم برای بازی، خلاقیت و لبخند کودکان
      </h1>
<p className="font-body-lg text-body-lg text-on-surface-variant">
        در PlayCenter باور داریم که بازی، زیباترین راه برای کشف دنیا و رشد مهارت‌های اجتماعی و حرکتی کودکان است. ما فضایی سرپوشیده، شاد و مدرن طراحی کرده‌ایم تا کوچولوها با آزادی و امنیت کامل بازی کنند و خانواده‌ها با آرامش خاطر از لحظات خود لذت ببرند.
      </p>
<div className="rounded-xl overflow-hidden ambient-shadow bg-surface-white">
<img className="w-full h-52 object-cover" data-alt="A bright, joyful modern indoor children's playground with soft pastel play structures, colorful ball pit, and warm natural lighting. Cheerful families and happy children playing safely in a clean, spacious environment. The visual style blends warm cream surfaces with vibrant accents of primary purple, sunny yellow, fresh mint, and bright coral, creating an inviting and premium family entertainment atmosphere." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBDnlW2o2lSj9xSaGKb8chiCCxoNO3ZOY9clS4HumRWbhUvu7s3Uf0xn067ua3HlrBxutyWmvH-_0OOX51jLQylB58eo_I_y2qh3HP4ep1vGc177J48125_XJIVpj5iH1WmeFHDgRIme-Zs3hkgldNy_TYkR4ntS5rMHqLBOmr4lI8R_zMcKkGqUSdjtNRmVxkN9TGpTHqtNh9LQ4NHFjXmBW33YSAhm12ahkzC8fEF" />
</div>
</section>

<section className="bg-primary-container text-on-primary-container rounded-xl p-space-lg ambient-shadow relative overflow-hidden">
<div className="flex flex-col gap-space-sm relative z-10">
<div className="flex items-center gap-space-sm">
<span className="material-symbols-outlined text-tertiary-fixed" data-icon="favorite" style={{fontVariationSettings: "'FILL' 1"}}>favorite</span>
<span className="font-label-lg text-label-lg text-primary-fixed">ماموریت و ارزش‌های ما</span>
</div>
<h2 className="font-headline-lg-mobile text-headline-lg-mobile text-on-primary">
          «برای کوچولوها، دنیایی از شادی؛ برای شما، خیالی آسوده»
        </h2>
<p className="font-body-md text-body-md text-on-primary-container">
          هدف ما ایجاد تعادل میان هیجان بازی‌های کودکانه و استانداردهای بالای ایمنی و بهداشت است؛ جایی که هر جزئیات با عشق و دقت برای آسایش خانواده شما انتخاب شده است.
        </p>
</div>
</section>

<section className="flex flex-col gap-space-md">
<div className="flex flex-col gap-space-xs">
<h2 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface">چرا خانواده‌ها PlayCenter را انتخاب می‌کنند؟</h2>
<p className="font-body-md text-body-md text-on-surface-variant">ترکیبی از فضای استاندارد، سرگرمی‌های متنوع و احترام به آرامش والدین</p>
</div>
<div className="grid grid-cols-2 gap-space-md">

<div className="bg-surface-white rounded-xl p-space-md ambient-shadow flex flex-col gap-space-sm">
<div className="w-10 h-10 rounded-xl bg-fresh-mint/20 text-on-surface flex items-center justify-center" data-icon="child_care">
<span className="material-symbols-outlined">child_care</span>
</div>
<h3 className="font-title-lg text-title-lg text-on-surface">تفکیک سنی هوشمند</h3>
<p className="font-body-md text-body-md text-on-surface-variant">فضاهای مجزا برای نوپایان و کودکان بزرگ‌تر جهت بازی ایمن‌تر.</p>
</div>

<div className="bg-surface-white rounded-xl p-space-md ambient-shadow flex flex-col gap-space-sm">
<div className="w-10 h-10 rounded-xl bg-tertiary-fixed text-on-tertiary-fixed flex items-center justify-center" data-icon="local_cafe">
<span className="material-symbols-outlined">local_cafe</span>
</div>
<h3 className="font-title-lg text-title-lg text-on-surface">استراحت والدین</h3>
<p className="font-body-md text-body-md text-on-surface-variant">کافه و نشیمن دنج با دید کامل به محوطه بازی کودکان.</p>
</div>

<div className="col-span-2 bg-surface-container-low rounded-xl p-space-md ambient-shadow flex items-center gap-space-md">
<div className="w-12 h-12 shrink-0 rounded-xl bg-sky-blue/25 text-on-surface flex items-center justify-center" data-icon="verified_user">
<span className="material-symbols-outlined">verified_user</span>
</div>
<div className="flex flex-col gap-space-xs">
<h3 className="font-title-lg text-title-lg text-on-surface">نظارت همیشگی و مربیان همراه</h3>
<p className="font-body-md text-body-md text-on-surface-variant">حضور فعال همکاران آموزش‌دیده در تمام بخش‌ها برای راهنمایی و مراقبت از کودکان.</p>
</div>
</div>
</div>
</section>

<section className="flex flex-col gap-space-md">
<div className="flex flex-col gap-space-xs">
<h2 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface">فضا و امکانات مجموعه</h2>
<p className="font-body-md text-body-md text-on-surface-variant">نگاهی نزدیک به محیط واقعی بازی و سرگرمی</p>
</div>
<div className="flex flex-col gap-space-md">
<div className="bg-surface-white rounded-xl overflow-hidden ambient-shadow">
<img className="w-full h-44 object-cover" data-alt="Real-life photograph of a clean, sunlit indoor soft-play zone with pastel climbing structures, padded floors, and wooden sensory toys. Warm cream walls, bright coral and sunny yellow accents, and cheerful modern architecture designed for young children. High-key natural lighting, inviting and safe atmosphere." src="https://lh3.googleusercontent.com/aida-public/AB6AXuD08h0-bBNFyTnCKYF1BpMYBoySepcbJ0n06M2l5dGohvPTwcP0yIHCVT5ELGAxeJ6xIlW-PbospKXnpf0ou-hwCVnYxwh-AKygTBNxzVTv43ciFhS66vKKuJJbiVjcZZ-mtCXF6XCrg6PT-ZtPXVkOngOO_QvYioUpowQnwSEQh4z7tpK7E1LJl8AdHLDdCybyCqsiDE5noyv01BnbxDj8nfEF51c6E-1gg-j4Hygl" />
<div className="p-space-md flex flex-col gap-space-xs">
<div className="flex items-center justify-between">
<h3 className="font-title-lg text-title-lg text-on-surface">محوطه بازی نرم و حرکتی</h3>
<span className="bg-primary-fixed text-on-primary-fixed font-label-sm text-label-sm px-space-sm py-space-xs rounded-full">۱ تا ۶ سال</span>
</div>
<p className="font-body-md text-body-md text-on-surface-variant">
              سرسره‌های ایمن، استخر توپ و مسیرهای حرکتی نرم برای تقویت تعادل و تخلیه انرژی کودکان.
            </p>
</div>
</div>
<div className="bg-surface-white rounded-xl overflow-hidden ambient-shadow">
<img className="w-full h-44 object-cover" data-alt="Real-life photograph of a cozy, modern parent lounge and cafe overlooking an indoor children's play area. Comfortable seating, warm wooden tables, soft ambient lighting, and a clean light-mode palette of warm cream, white, and subtle purple and mint accents. Parents relaxing with coffee while watching their kids play." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCiHvtXDKgG4PbMwqteVassJ1Ko5qmJnmiGTHVAtFzey1OKrqFlsre2QEEp0xfUUmR2yUTBuu1gSnLTWyOkglfV1ftDCXKloAAxFfCHLR1H7AouOSkzvCc0WSCvVvNFmztHUGbVRf-PF-7s1ff8WuyLqE4iuqVtBvbW5ZNWPRvFqv6wImxUVgYyfdnG4ouSFUXBykjuCxbs6EdhsdiCtEQGZp83boUzl0zCeBSyYh56" />
<div className="p-space-md flex flex-col gap-space-xs">
<div className="flex items-center justify-between">
<h3 className="font-title-lg text-title-lg text-on-surface">فضای نشیمن و کافه خانواده</h3>
<span className="bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm px-space-sm py-space-xs rounded-full">آرامش والدین</span>
</div>
<p className="font-body-md text-body-md text-on-surface-variant">
              محیطی آرام با نوشیدنی‌های تازه و میان‌وعده‌های سالم، همراه با دید مستقیم به تمام بخش‌های بازی.
            </p>
</div>
</div>
</div>
</section>

<section className="bg-surface-white rounded-xl p-space-lg ambient-shadow flex flex-col gap-space-md">
<div className="flex items-center gap-space-sm">
<div className="w-10 h-10 rounded-xl bg-fresh-mint/20 text-on-surface flex items-center justify-center" data-icon="sanitizer">
<span className="material-symbols-outlined">sanitizer</span>
</div>
<h2 className="font-headline-sm text-headline-sm text-on-surface">ایمنی و بهداشت؛ خط قرمز ما</h2>
</div>
<p className="font-body-md text-body-md text-on-surface-variant">
        سلامت کودکان مهم‌ترین اولویت ماست. تمامی تجهیزات و سطوح بازی با برنامه‌ریزی دقیق و مواد ضدعفونی‌کننده ایمن برای کودکان تمیز می‌شوند.
      </p>
<ul className="flex flex-col gap-space-sm">
<li className="flex items-start gap-space-sm">
<span className="material-symbols-outlined text-fresh-mint shrink-0" data-icon="check_circle">check_circle</span>
<span className="font-body-md text-body-md text-on-surface">ضدعفونی روزانه و مستمر اسباب‌بازی‌ها، استخر توپ و سطوح پرتماس</span>
</li>
<li className="flex items-start gap-space-sm">
<span className="material-symbols-outlined text-fresh-mint shrink-0" data-icon="check_circle">check_circle</span>
<span className="font-body-md text-body-md text-on-surface">کف‌پوش‌های ضربه‌گیر و لبه‌های گرد و ایمن در تمام سازه‌ها</span>
</li>
<li className="flex items-start gap-space-sm">
<span className="material-symbols-outlined text-fresh-mint shrink-0" data-icon="check_circle">check_circle</span>
<span className="font-body-md text-body-md text-on-surface">الزام پوشیدن جوراب تمیز در محوطه بازی و تهویه مطبوع استاندارد</span>
</li>
</ul>
</section>

<section className="flex flex-col gap-space-md">
<div className="flex flex-col gap-space-xs">
<h2 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface">تیم همراه PlayCenter</h2>
<p className="font-body-md text-body-md text-on-surface-variant">افرادی که با لبخند و مسئولیت‌پذیری میزبان فرزندان شما هستند</p>
</div>
<div className="grid grid-cols-2 gap-space-md">

<div className="bg-surface-white rounded-xl p-space-md ambient-shadow flex flex-col items-center text-center gap-space-sm">
<img className="w-20 h-20 rounded-full object-cover" data-alt="Warm, friendly portrait of a female preschool play supervisor wearing a neat purple polo shirt, smiling gently in a bright, modern indoor play center. Soft natural lighting, warm cream background, cheerful and trustworthy family-friendly aesthetic." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBG85HoHwTRHKFb1d_suRQeUEz0p8etmHqBUPwM9qWGd_p89wejEmBzb7xWdKdLvSWFTgeNKRfbrdrbbsnaMw5mUYGlw6YPdhZs5og02gshgX8fcBd6RKl1LYkatRwEmdd-lS25X4NIckKw-wTNIWrtMTT7PqZryPSKjk4qnnt8Oclu8Wc8XqhvoXfQU93GUuQKnlyaJZ68CSQ-kTYhIzd79KrDWDGyyaZWf9F7MES4" />
<div className="flex flex-col gap-space-xs">
<h3 className="font-title-md text-title-md text-on-surface">نام عضو تیم (جایگاه نمونه)</h3>
<span className="font-label-sm text-label-sm text-primary">سرپرست بخش بازی و مربیان</span>
</div>
</div>

<div className="bg-surface-white rounded-xl p-space-md ambient-shadow flex flex-col items-center text-center gap-space-sm">
<img className="w-20 h-20 rounded-full object-cover" data-alt="Friendly, approachable portrait of a male customer experience and safety coordinator in a clean, modern indoor children's playground. Bright light-mode lighting, soft warm cream and pastel background, wearing a neat casual uniform with a warm smile." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDAp_vi9v2z-0cJy_yM6EDwbSG3udEYhRoq3sT8zdPJKyTgBCCIhS9EwliAZa01Pmx0GV_fxwle2klzbZfRy3NMoc_Vq0DtfQxcmIHCeCpx2rRDUO7ibQmmbyGgjXiANxNM8wgkbGl-Popp80xVOHV9W2u49ZOO-Kp0ktjNTPLuL_HOYUoFEjlb4hDbKE7KPARLleXZdmj8g5gu44RYuho3lN0DmlIdSyqJ7qJNBZ5u" />
<div className="flex flex-col gap-space-xs">
<h3 className="font-title-md text-title-md text-on-surface">نام عضو تیم (جایگاه نمونه)</h3>
<span className="font-label-sm text-label-sm text-primary">مسئول پذیرش و هماهنگی جشن‌ها</span>
</div>
</div>
</div>
</section>
</main>

<footer className="docked full-width bottom-0 bg-surface-container-low dark:bg-inverse-surface mt-space-lg">
<div className="w-full px-space-md md:px-space-xl py-space-xl max-w-7xl mx-auto flex flex-col gap-space-lg">
<div className="flex flex-col gap-space-xs">
<span className="text-headline-sm font-headline-sm text-primary dark:text-inverse-primary font-extrabold">PlayCenter</span>
<p className="text-body-md font-body-md text-on-surface-variant dark:text-surface-variant">
          برای کوچولوها، دنیایی از شادی؛ برای شما، خیالی آسوده
        </p>
</div>
<div className="grid grid-cols-2 gap-space-sm">
<Link className="text-body-md font-body-md text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-inverse-primary active:scale-95 transition-all duration-200" href="/">صفحه اصلی</Link>
<Link className="text-body-md font-body-md text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-inverse-primary active:scale-95 transition-all duration-200" href="/services">خدمات و امکانات</Link>
<Link className="text-body-md font-body-md text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-inverse-primary active:scale-95 transition-all duration-200" href="/birthday">جشن تولد</Link>
<Link className="text-body-md font-body-md text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-inverse-primary active:scale-95 transition-all duration-200" href="/pricing">تعرفه‌ها</Link>
<Link className="text-body-md font-body-md text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-inverse-primary active:scale-95 transition-all duration-200" href="/gallery">گالری تصاویر</Link>
<Link className="text-body-md font-body-md text-primary dark:text-inverse-primary font-bold active:scale-95 transition-all duration-200" href="/about">درباره ما</Link>
<Link className="text-body-md font-body-md text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-inverse-primary active:scale-95 transition-all duration-200" href="/contact">تماس با ما</Link>
<Link className="text-body-md font-body-md text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-inverse-primary active:scale-95 transition-all duration-200" href="/faq">سوالات متداول</Link>
</div>
<div className="pt-space-md text-label-sm font-label-sm text-on-surface-variant dark:text-surface-variant">
        © ۱۴۰۳ تمامی حقوق برای PlayCenter محفوظ است.
      </div>
</div>
</footer>

<LegacyInteractions page="9" /></div>
  );
}
