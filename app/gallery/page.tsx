import Link from "next/link";
import LegacyInteractions from "@/components/LegacyInteractions";

export default function GalleryPage() {
  return (
    <div className="bg-warm-cream text-on-surface min-h-screen flex flex-col" dir="rtl">

<header className="docked full-width top-0 sticky z-40 bg-surface-white dark:bg-inverse-surface shadow-sm dark:shadow-none">
<div className="flex justify-between items-center w-full px-space-md md:px-space-xl max-w-7xl mx-auto h-16">
<div className="flex items-center gap-space-sm">
<button aria-label="منو" className="p-2 rounded-xl text-on-surface-variant hover:bg-surface-container-low hover:text-primary active:scale-95 transition-all duration-200" id="menu-open-btn" type="button">
<span className="material-symbols-outlined">menu</span>
</button>
<span className="text-headline-sm font-headline-sm text-primary dark:text-inverse-primary tracking-tight font-extrabold">PlayCenter</span>
</div>
<a className="bg-primary-container text-on-primary-container font-label-lg text-label-lg px-space-md py-2 rounded-xl active:scale-95 transition-all duration-200 shadow-sm" href="#birthday-booking">
        رزرو جشن تولد
      </a>
</div>
</header>

<div className="fixed inset-0 bg-on-surface/40 backdrop-blur-sm z-50 hidden transition-opacity duration-200" id="drawer-backdrop"></div>
<aside className="fixed top-0 right-0 h-full w-72 bg-surface-white dark:bg-inverse-surface shadow-lg dark:shadow-none rounded-l-xl z-50 transform translate-x-full transition-transform duration-300 flex flex-col p-space-lg gap-space-sm" id="nav-drawer">
<div className="flex items-center justify-between pb-space-md mb-space-xs">
<span className="text-headline-sm font-headline-sm text-primary dark:text-inverse-primary font-extrabold">PlayCenter</span>
<button aria-label="بستن منو" className="p-2 rounded-xl text-on-surface-variant hover:bg-surface-container-low active:scale-95 transition-all duration-200" id="menu-close-btn" type="button">
<span className="material-symbols-outlined">close</span>
</button>
</div>
<nav className="flex flex-col gap-space-xs overflow-y-auto">
<Link className="flex items-center gap-space-md text-on-surface-variant dark:text-surface-variant px-space-md py-space-sm rounded-xl hover:bg-surface-container-low dark:hover:bg-surface-container-high hover:text-on-surface active:scale-95 transition-all duration-200 font-label-lg text-label-lg" href="/">
<span className="material-symbols-outlined">home</span>
<span>صفحه اصلی</span>
</Link>
<Link className="flex items-center gap-space-md text-on-surface-variant dark:text-surface-variant px-space-md py-space-sm rounded-xl hover:bg-surface-container-low dark:hover:bg-surface-container-high hover:text-on-surface active:scale-95 transition-all duration-200 font-label-lg text-label-lg" href="/services">
<span className="material-symbols-outlined">toys</span>
<span>خدمات و امکانات</span>
</Link>
<Link className="flex items-center gap-space-md text-on-surface-variant dark:text-surface-variant px-space-md py-space-sm rounded-xl hover:bg-surface-container-low dark:hover:bg-surface-container-high hover:text-on-surface active:scale-95 transition-all duration-200 font-label-lg text-label-lg" href="/birthday">
<span className="material-symbols-outlined">cake</span>
<span>جشن تولد</span>
</Link>
<Link className="flex items-center gap-space-md text-on-surface-variant dark:text-surface-variant px-space-md py-space-sm rounded-xl hover:bg-surface-container-low dark:hover:bg-surface-container-high hover:text-on-surface active:scale-95 transition-all duration-200 font-label-lg text-label-lg" href="/pricing">
<span className="material-symbols-outlined">payments</span>
<span>تعرفه‌ها</span>
</Link>
<Link className="flex items-center gap-space-md bg-primary-fixed dark:bg-primary-container text-on-primary-fixed dark:text-on-primary-container rounded-xl px-space-md py-space-sm active:scale-95 transition-all duration-200 font-label-lg text-label-lg font-bold" href="/gallery">
<span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>photo_library</span>
<span>گالری تصاویر</span>
</Link>
<Link className="flex items-center gap-space-md text-on-surface-variant dark:text-surface-variant px-space-md py-space-sm rounded-xl hover:bg-surface-container-low dark:hover:bg-surface-container-high hover:text-on-surface active:scale-95 transition-all duration-200 font-label-lg text-label-lg" href="/about">
<span className="material-symbols-outlined">info</span>
<span>درباره ما</span>
</Link>
<Link className="flex items-center gap-space-md text-on-surface-variant dark:text-surface-variant px-space-md py-space-sm rounded-xl hover:bg-surface-container-low dark:hover:bg-surface-container-high hover:text-on-surface active:scale-95 transition-all duration-200 font-label-lg text-label-lg" href="/contact">
<span className="material-symbols-outlined">call</span>
<span>تماس با ما</span>
</Link>
<Link className="flex items-center gap-space-md text-on-surface-variant dark:text-surface-variant px-space-md py-space-sm rounded-xl hover:bg-surface-container-low dark:hover:bg-surface-container-high hover:text-on-surface active:scale-95 transition-all duration-200 font-label-lg text-label-lg" href="/faq">
<span className="material-symbols-outlined">help</span>
<span>سوالات متداول</span>
</Link>
</nav>
</aside>

<main className="flex-1 w-full max-w-[390px] md:max-w-5xl sm:max-w-2xl lg:max-w-5xl mx-auto px-space-md py-space-lg">

<section className="mb-space-lg">
<div className="inline-flex items-center gap-space-xs bg-tertiary-fixed text-on-tertiary-fixed px-3 py-1 rounded-full font-label-sm text-label-sm mb-space-sm">
<span className="material-symbols-outlined text-base">photo_camera</span>
<span>لحظه‌های شاد کودکان</span>
</div>
<h1 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface mb-space-xs">
        گالری تصاویر
      </h1>
<p className="font-body-md text-body-md text-on-surface-variant">
        نگاهی به فضاهای رنگارنگ، ایمن و پرانرژی خانه بازی PlayCenter بیندازید.
      </p>
</section>

<section className="mb-space-lg -mx-space-md px-space-md overflow-x-auto no-scrollbar">
<div className="flex items-center gap-space-sm w-max pb-1" id="filter-chips">
<button className="filter-chip active bg-primary text-on-primary px-4 py-2 rounded-full font-label-lg text-label-lg transition-all duration-200 active:scale-95" data-filter="all" type="button">
          همه
        </button>
<button className="filter-chip bg-surface-white text-on-surface-variant hover:bg-surface-container-low px-4 py-2 rounded-full font-label-lg text-label-lg ambient-shadow transition-all duration-200 active:scale-95" data-filter="playground" type="button">
          فضای بازی
        </button>
<button className="filter-chip bg-surface-white text-on-surface-variant hover:bg-surface-container-low px-4 py-2 rounded-full font-label-lg text-label-lg ambient-shadow transition-all duration-200 active:scale-95" data-filter="birthday" type="button">
          جشن تولد
        </button>
<button className="filter-chip bg-surface-white text-on-surface-variant hover:bg-surface-container-low px-4 py-2 rounded-full font-label-lg text-label-lg ambient-shadow transition-all duration-200 active:scale-95" data-filter="facilities" type="button">
          امکانات
        </button>
<button className="filter-chip bg-surface-white text-on-surface-variant hover:bg-surface-container-low px-4 py-2 rounded-full font-label-lg text-label-lg ambient-shadow transition-all duration-200 active:scale-95" data-filter="cafe" type="button">
          کافه
        </button>
<button className="filter-chip bg-surface-white text-on-surface-variant hover:bg-surface-container-low px-4 py-2 rounded-full font-label-lg text-label-lg ambient-shadow transition-all duration-200 active:scale-95" data-filter="moments" type="button">
          لحظات شادی
        </button>
</div>
</section>

<section className="grid grid-cols-2 gap-space-md mb-space-xl" id="gallery-grid">

<article className="gallery-card group bg-surface-white rounded-[20px] overflow-hidden ambient-shadow cursor-pointer transition-transform duration-200 active:scale-95" data-badge="فضای بازی" data-badge-color="bg-primary-fixed text-on-primary-fixed" data-category="playground" data-title="سرزمین ماجراجویی و سرسره‌های رنگارنگ">
<div className="relative aspect-[4/5] overflow-hidden">
<img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" data-alt="A bright, cheerful modern indoor children's playground featuring multi-level soft play climbing structures, pastel purple and sunny yellow slides, and padded safety floors. Warm natural daylight streams through large windows, illuminating a clean, welcoming family entertainment center with a warm cream and vibrant pastel color palette." src="https://lh3.googleusercontent.com/aida-public/AB6AXuACz_kYA392JJjbsOPLoUBuKYoclMo12AOlN1Pogrgpukk2N4Z1igKaetqbTuytK_BjG4HlBeKntUG1gl7a5-3s128myniWYtcIBv5FtRfqUy-lUZAY-cpPmNYtjCJI9pLfK-idQlgcUoyk5gBZvlfRpOqZL43hpdsHM72JUlZBXkJpQu-WAFnULYtJtrbYPDuIlLKYVPXZAkcvM7uAKsZX2ZRVd-gQQn8XVIt-dp6o" />
<span className="absolute top-2.5 right-2.5 bg-primary-fixed/95 text-on-primary-fixed px-2.5 py-0.5 rounded-full font-label-sm text-label-sm">
            فضای بازی
          </span>
</div>
<div className="p-3">
<h2 className="font-title-md text-title-md text-on-surface line-clamp-1">سرزمین ماجراجویی</h2>
</div>
</article>

<article className="gallery-card group bg-surface-white rounded-[20px] overflow-hidden ambient-shadow cursor-pointer transition-transform duration-200 active:scale-95" data-badge="امکانات" data-badge-color="bg-fresh-mint/20 text-on-surface" data-category="facilities" data-title="استخر توپ غول‌پیکر و امن">
<div className="relative aspect-[4/5] overflow-hidden">
<img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" data-alt="A spacious indoor ball pit filled with thousands of sanitized pastel mint, sky blue, white, and sunny yellow plastic balls inside a modern kids play center. Soft ambient lighting highlights the clean, tactile environment designed for toddlers and young children to play safely." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAf7h3yxZKT-dkgeKzBruVD7kGztpaM8usIFSNYh-gMA36BwiRacgY8R1XCYOvE9Dv7qaAlh-cGKpvTjs2gBYrOWNjqXTBUFWcAOli49M6bPSgmbFkdCdcgSzdesthUUB2WMHvq1-A6sNZSTI4Q9qE6n0FNO0IHPmWD4KsizQ_iyzmw0fQ6HE9A6zP00mEJw4lTt5xNtUmvFOf2UZnR7Adl-5jkU2WsxX251Elz_HlY" />
<span className="absolute top-2.5 right-2.5 bg-fresh-mint text-on-surface px-2.5 py-0.5 rounded-full font-label-sm text-label-sm">
            امکانات
          </span>
</div>
<div className="p-3">
<h2 className="font-title-md text-title-md text-on-surface line-clamp-1">استخر توپ رنگارنگ</h2>
</div>
</article>

<article className="gallery-card group bg-surface-white rounded-[20px] overflow-hidden ambient-shadow cursor-pointer transition-transform duration-200 active:scale-95" data-badge="جشن تولد" data-badge-color="bg-secondary-fixed text-on-secondary-fixed" data-category="birthday" data-title="اتاق اختصاصی جشن تولد با تم شاد">
<div className="relative aspect-[4/5] overflow-hidden">
<img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" data-alt="A beautifully decorated private kids birthday party room inside a modern play center. Features a long child-sized table set with pastel coral, yellow, and purple partyware, balloon arches, warm fairy lights, and a joyful, inviting atmosphere on a warm cream backdrop." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCN1zYP9qvndtStKwVuk0k_lzW8pALLN9eTs21_OdvSr14InaZpe_WjUjbfb9SG1Yhk_n7XouxoVRX_M3Hz8uAv_HcyXphOaS5UxhxrWpXT48llN5dxAsoMYuawQAYHiINmmMEwP2ZsdtcKgR-CRYDN8b0wEf9goATJ5QY0drU_bE3RSAh5dFlq8JsaYbZBVBJDyO3w5hnfcb6E1M3BDw4ef-cbX31MQ1P5ubgZN2kO" />
<span className="absolute top-2.5 right-2.5 bg-secondary-fixed text-on-secondary-fixed px-2.5 py-0.5 rounded-full font-label-sm text-label-sm">
            جشن تولد
          </span>
</div>
<div className="p-3">
<h2 className="font-title-md text-title-md text-on-surface line-clamp-1">اتاق جشن تولد VIP</h2>
</div>
</article>

<article className="gallery-card group bg-surface-white rounded-[20px] overflow-hidden ambient-shadow cursor-pointer transition-transform duration-200 active:scale-95" data-badge="فضای بازی" data-badge-color="bg-primary-fixed text-on-primary-fixed" data-category="playground" data-title="ترامپولین و بخش پرش هیجان‌انگیز">
<div className="relative aspect-[4/5] overflow-hidden">
<img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" data-alt="A modern indoor trampoline zone for children with interconnected jumping mats, bright purple and sky blue safety padding, and soft foam walls. Bright, even overhead lighting creates an energetic, safe, and cheerful atmosphere for active play." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBnSxtyeYZ5VbTf3ozQM3uHCuSjNEKI4EZw_sIW8AaEZA3oswCnxzAAVJMxVWiuhFihoXJsLPgdgnmS9eyJ-toteiUJ96PTPwUWVsZoyW4kvbiG_4lycSEP7blR_fJ_ORf0LM79BYaXU44lCEM_qsAFT8hf4aIAy2gPv_ZDM46LNlLKK4aYeEs0wjBmxmx-mjRXBjCg2xEPOvzwXJvpx_vpyykzMQQoxQEAYtl5qMyS" />
<span className="absolute top-2.5 right-2.5 bg-primary-fixed/95 text-on-primary-fixed px-2.5 py-0.5 rounded-full font-label-sm text-label-sm">
            فضای بازی
          </span>
</div>
<div className="p-3">
<h2 className="font-title-md text-title-md text-on-surface line-clamp-1">منطقه پرش و ترامپولین</h2>
</div>
</article>

<article className="gallery-card group bg-surface-white rounded-[20px] overflow-hidden ambient-shadow cursor-pointer transition-transform duration-200 active:scale-95" data-badge="کافه" data-badge-color="bg-tertiary-fixed text-on-tertiary-fixed" data-category="cafe" data-title="کافه خانواده با چشم‌انداز فضای بازی">
<div className="relative aspect-[4/5] overflow-hidden">
<img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" data-alt="A cozy, modern family cafe overlooking an indoor children's playground. Features warm wooden tables, comfortable pastel seating, freshly brewed specialty coffee, and healthy kids snacks on a clean counter, bathed in soft warm light." src="https://lh3.googleusercontent.com/aida-public/AB6AXuC6suBPX40CRZB7UZmTkJxgrNp9Qrkgowfk1qzTXuSAOU2GOvSKaTAwLBVWHa7qyLfq8QtTeCn57GgOqp0wzalSJ4nnfCDBbqJa7qIvry3nrgYfEZRq_okMF1wCTkeVVeHqSSsuHASxHrJQcF_ch8jOYyj5_WjeCwvdhbdSQV_o8tGeMNWYGY2O8JeMazlyjszPdu8MlgB4U2AwzVTZAHXeykWK4FZ1oa2AZCEz8JEs" />
<span className="absolute top-2.5 right-2.5 bg-tertiary-fixed text-on-tertiary-fixed px-2.5 py-0.5 rounded-full font-label-sm text-label-sm">
            کافه
          </span>
</div>
<div className="p-3">
<h2 className="font-title-md text-title-md text-on-surface line-clamp-1">کافه دنج والدین</h2>
</div>
</article>

<article className="gallery-card group bg-surface-white rounded-[20px] overflow-hidden ambient-shadow cursor-pointer transition-transform duration-200 active:scale-95" data-badge="لحظات شادی" data-badge-color="bg-sky-blue/30 text-on-surface" data-category="moments" data-title="لحظات شاد کودکان در کارگاه خلاقیت">
<div className="relative aspect-[4/5] overflow-hidden">
<img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" data-alt="Happy young children laughing and playing together with colorful wooden blocks and art supplies in a bright, sunlit indoor play center. Soft focus background shows pastel play structures, capturing genuine joy and warmth in a clean modern aesthetic." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCEDzmzIul097ZRlv510-CrK-DFQmik3r5CdcPbvqey9qMLYOikrlqdW8EmrXcx--JdDnB2qywDQ3nl1Doz257MXy-m655Pynyw7FQVJ_eohH_Kd6qWQ8m5nl0U6B9PZnlkCxrfM8xkiGkYtp5YJZYJ9MWCWEMPYQdfCo_MNHRMUmzcd3zRRefzF0IuCpsiSjWrRbptcBl59Fe4ZquaP1u896Nn6TB9sfaVPihaJ4WB" />
<span className="absolute top-2.5 right-2.5 bg-sky-blue text-on-surface px-2.5 py-0.5 rounded-full font-label-sm text-label-sm">
            لحظات شادی
          </span>
</div>
<div className="p-3">
<h2 className="font-title-md text-title-md text-on-surface line-clamp-1">خنده‌های بی‌پایان</h2>
</div>
</article>
</section>
</main>

<div className="fixed inset-0 z-50 hidden items-center justify-center bg-on-surface/75 backdrop-blur-sm p-space-md" id="lightbox-modal">
<div className="bg-surface-white rounded-[24px] max-w-[360px] md:max-w-5xl w-full overflow-hidden ambient-shadow relative animate-fade-in">

<button aria-label="بستن پیش‌نمایش" className="absolute top-3 left-3 z-10 w-9 h-9 rounded-full bg-surface-white/90 text-on-surface flex items-center justify-center shadow-sm hover:bg-surface-container-low active:scale-95 transition-all" id="lightbox-close" type="button">
<span className="material-symbols-outlined text-xl">close</span>
</button>

<div className="relative aspect-[4/4] bg-surface-container-low">
<img className="w-full h-full object-cover" data-alt="پیش‌نمایش تصویر گالری PlayCenter" id="lightbox-img" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBHxpsYSvbCsafqeeaWd7A3L6Ob4sTNM61hFKrU2Y7uYOg1Bzxey_yl9BL8yX5OWtojLZttsU-P93YxN0PKLH0rbroQm40xDQW7MzURalceBjss7IP85wgoFrizDDCNabWcEF-BTFKZYgOT7WHokABohE1hf-Ky4_o3FMaL5u41_-7qzF176mD-O-yAd7YUjIl5TZrjC4XAB3L9B_py3QpWVkGcuEHOnCHf46HSx-Qr" />
</div>

<div className="p-space-md">
<span className="inline-block bg-primary-fixed text-on-primary-fixed px-3 py-1 rounded-full font-label-sm text-label-sm mb-space-xs" id="lightbox-badge">
          فضای بازی
        </span>
<h3 className="font-title-lg text-title-lg text-on-surface" id="lightbox-title">
          عنوان تصویر
        </h3>
</div>
</div>
</div>

<footer className="docked full-width bottom-0 bg-surface-container-low dark:bg-inverse-surface mt-auto">
<div className="w-full px-space-md md:px-space-xl py-space-xl max-w-7xl mx-auto flex flex-col gap-space-md">
<div className="flex flex-col gap-space-sm">
<span className="text-headline-sm font-headline-sm text-primary dark:text-inverse-primary font-extrabold">PlayCenter</span>
<p className="font-body-md text-body-md text-on-surface-variant">
          دنیای امن و شاد بازی، خلاقیت و جشن‌های به‌یادماندنی برای کودکان دلبند شما.
        </p>
</div>
<div className="flex flex-wrap gap-x-space-md gap-y-space-xs">
<Link className="font-body-md text-body-md text-on-surface-variant dark:text-surface-variant hover:text-primary transition-colors" href="/">صفحه اصلی</Link>
<Link className="font-body-md text-body-md text-on-surface-variant dark:text-surface-variant hover:text-primary transition-colors" href="/services">خدمات و امکانات</Link>
<Link className="font-body-md text-body-md text-on-surface-variant dark:text-surface-variant hover:text-primary transition-colors" href="/birthday">جشن تولد</Link>
<Link className="font-body-md text-body-md text-on-surface-variant dark:text-surface-variant hover:text-primary transition-colors" href="/pricing">تعرفه‌ها</Link>
<Link className="font-body-md text-body-md text-primary dark:text-inverse-primary font-bold" href="/gallery">گالری تصاویر</Link>
<Link className="font-body-md text-body-md text-on-surface-variant dark:text-surface-variant hover:text-primary transition-colors" href="/about">درباره ما</Link>
<Link className="font-body-md text-body-md text-on-surface-variant dark:text-surface-variant hover:text-primary transition-colors" href="/contact">تماس با ما</Link>
<Link className="font-body-md text-body-md text-on-surface-variant dark:text-surface-variant hover:text-primary transition-colors" href="/faq">سوالات متداول</Link>
</div>
<div className="pt-space-sm">
<p className="font-label-sm text-label-sm text-on-surface-variant">
          © ۱۴۰۳ تمامی حقوق برای PlayCenter محفوظ است.
        </p>
</div>
</div>
</footer>

<LegacyInteractions page="6" /></div>
  );
}
