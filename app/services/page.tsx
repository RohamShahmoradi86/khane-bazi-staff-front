import Link from "next/link";
import LegacyInteractions from "@/components/LegacyInteractions";

export default function ServicesPage() {
  return (
    <div className="bg-warm-cream text-on-surface antialiased selection:bg-primary-fixed selection:text-on-primary-fixed" dir="rtl">
<header className="sticky top-0 z-40 w-full bg-surface-white dark:bg-inverse-surface shadow-sm dark:shadow-none">
<div className="flex justify-between items-center w-full px-space-md md:px-space-xl max-w-7xl mx-auto h-16">
<div className="flex items-center gap-space-sm">
<button aria-label="منو" className="p-2 rounded-xl text-on-surface-variant hover:bg-surface-container-low hover:text-primary active:scale-95 transition-all duration-200" id="menu-open-btn" type="button">
<span className="material-symbols-outlined" data-icon="menu">menu</span>
</button>
<Link className="text-headline-sm font-headline-sm text-primary dark:text-inverse-primary tracking-tight" href="/">PlayCenter</Link>
</div>
<a className="inline-flex items-center gap-1.5 bg-primary-container text-on-primary px-space-md py-2 rounded-xl font-label-lg text-label-lg shadow-sm hover:bg-primary active:scale-95 transition-all duration-200" href="#birthday-hall">
<span>رزرو جشن تولد</span>
</a>
</div>
</header>
<div className="fixed inset-0 z-50 bg-on-surface/40 backdrop-blur-xs hidden transition-opacity duration-300 opacity-0" id="drawer-backdrop"></div>
<aside className="fixed top-0 right-0 z-50 h-full w-72 bg-surface-white dark:bg-inverse-surface shadow-lg dark:shadow-none rounded-l-xl transform translate-x-full transition-transform duration-300 ease-out flex flex-col p-space-lg gap-space-sm" id="navigation-drawer">
<div className="flex items-center justify-between pb-space-md">
<span className="text-headline-sm font-headline-sm text-primary dark:text-inverse-primary">PlayCenter</span>
<button aria-label="بستن منو" className="p-2 rounded-xl text-on-surface-variant hover:bg-surface-container-low active:scale-95 transition-all duration-200" id="menu-close-btn" type="button">
<span className="material-symbols-outlined">close</span>
</button>
</div>
<nav className="flex flex-col gap-space-xs overflow-y-auto">
<Link className="flex items-center gap-space-md text-on-surface-variant dark:text-surface-variant px-space-md py-space-sm rounded-xl hover:bg-surface-container-low dark:hover:bg-surface-container-high hover:text-on-surface dark:hover:text-inverse-on-surface active:scale-95 transition-all duration-200 font-label-lg text-label-lg" href="/">
<span className="material-symbols-outlined" data-icon="home">home</span>
<span>صفحه اصلی</span>
</Link>
<Link className="flex items-center gap-space-md bg-primary-fixed dark:bg-primary-container text-on-primary-fixed dark:text-on-primary-container rounded-xl px-space-md py-space-sm font-label-lg text-label-lg active:scale-95 transition-all duration-200" href="/services">
<span className="material-symbols-outlined" data-icon="toys" style={{fontVariationSettings: "'FILL' 1"}}>toys</span>
<span>خدمات و امکانات</span>
</Link>
<a className="flex items-center gap-space-md text-on-surface-variant dark:text-surface-variant px-space-md py-space-sm rounded-xl hover:bg-surface-container-low dark:hover:bg-surface-container-high hover:text-on-surface dark:hover:text-inverse-on-surface active:scale-95 transition-all duration-200 font-label-lg text-label-lg" href="#birthday-hall">
<span className="material-symbols-outlined" data-icon="cake">cake</span>
<span>جشن تولد</span>
</a>
<Link className="flex items-center gap-space-md text-on-surface-variant dark:text-surface-variant px-space-md py-space-sm rounded-xl hover:bg-surface-container-low dark:hover:bg-surface-container-high hover:text-on-surface dark:hover:text-inverse-on-surface active:scale-95 transition-all duration-200 font-label-lg text-label-lg" href="/pricing">
<span className="material-symbols-outlined" data-icon="payments">payments</span>
<span>تعرفه‌ها</span>
</Link>
<Link className="flex items-center gap-space-md text-on-surface-variant dark:text-surface-variant px-space-md py-space-sm rounded-xl hover:bg-surface-container-low dark:hover:bg-surface-container-high hover:text-on-surface dark:hover:text-inverse-on-surface active:scale-95 transition-all duration-200 font-label-lg text-label-lg" href="/gallery">
<span className="material-symbols-outlined" data-icon="photo_library">photo_library</span>
<span>گالری تصاویر</span>
</Link>
<Link className="flex items-center gap-space-md text-on-surface-variant dark:text-surface-variant px-space-md py-space-sm rounded-xl hover:bg-surface-container-low dark:hover:bg-surface-container-high hover:text-on-surface dark:hover:text-inverse-on-surface active:scale-95 transition-all duration-200 font-label-lg text-label-lg" href="/about">
<span className="material-symbols-outlined" data-icon="info">info</span>
<span>درباره ما</span>
</Link>
<Link className="flex items-center gap-space-md text-on-surface-variant dark:text-surface-variant px-space-md py-space-sm rounded-xl hover:bg-surface-container-low dark:hover:bg-surface-container-high hover:text-on-surface dark:hover:text-inverse-on-surface active:scale-95 transition-all duration-200 font-label-lg text-label-lg" href="/contact">
<span className="material-symbols-outlined" data-icon="call">call</span>
<span>تماس با ما</span>
</Link>
<Link className="flex items-center gap-space-md text-on-surface-variant dark:text-surface-variant px-space-md py-space-sm rounded-xl hover:bg-surface-container-low dark:hover:bg-surface-container-high hover:text-on-surface dark:hover:text-inverse-on-surface active:scale-95 transition-all duration-200 font-label-lg text-label-lg" href="/faq">
<span className="material-symbols-outlined" data-icon="help">help</span>
<span>سوالات متداول</span>
</Link>
</nav>
</aside>
<main className="max-w-md md:max-w-5xl mx-auto w-full">
<section className="bg-warm-cream px-space-md pt-space-lg pb-space-md">
<div className="inline-flex items-center gap-1.5 bg-fresh-mint/20 text-on-surface px-3 py-1 rounded-full font-label-sm text-label-sm mb-space-sm">
<span className="material-symbols-outlined text-fresh-mint text-base" style={{fontVariationSettings: "'FILL' 1"}}>verified_user</span>
<span>استاندارد ایمنی و بهداشت روزانه</span>
</div>
<h1 className="font-display-lg-mobile text-display-lg-mobile text-on-surface mb-space-sm">
        دنیای شاد بازی و آرامش خانواده
      </h1>
<p className="font-body-md text-body-md text-on-surface-variant mb-space-md">
        تمامی فضاهای PlayCenter با تمرکز بر خلاقیت، تحرک ایمن کودکان و آسایش کامل والدین طراحی شده‌اند.
      </p>
<div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
<a className="shrink-0 bg-surface-white text-on-surface px-3.5 py-2 rounded-full font-label-sm text-label-sm shadow-sm hover:bg-primary-fixed transition-colors" href="#ball-pit">استخر توپ</a>
<a className="shrink-0 bg-surface-white text-on-surface px-3.5 py-2 rounded-full font-label-sm text-label-sm shadow-sm hover:bg-primary-fixed transition-colors" href="#trampoline">ترامپولین</a>
<a className="shrink-0 bg-surface-white text-on-surface px-3.5 py-2 rounded-full font-label-sm text-label-sm shadow-sm hover:bg-primary-fixed transition-colors" href="#birthday-hall">جشن تولد</a>
<a className="shrink-0 bg-surface-white text-on-surface px-3.5 py-2 rounded-full font-label-sm text-label-sm shadow-sm hover:bg-primary-fixed transition-colors" href="#parents-cafe">کافه والدین</a>
<a className="shrink-0 bg-surface-white text-on-surface px-3.5 py-2 rounded-full font-label-sm text-label-sm shadow-sm hover:bg-primary-fixed transition-colors" href="#family-amenities">امکانات رفاهی</a>
<a className="shrink-0 bg-surface-white text-on-surface px-3.5 py-2 rounded-full font-label-sm text-label-sm shadow-sm hover:bg-primary-fixed transition-colors" href="#special-experiences">تجربه‌های ویژه</a>
</div>
</section>
<section className="bg-surface-white px-space-md py-space-lg" id="ball-pit">
<div className="bg-warm-cream rounded-3xl overflow-hidden shadow-[0_8px_24px_rgba(41,38,58,0.06)]">
<div className="relative h-52 w-full">
<img className="w-full h-full object-cover" data-alt="A bright, joyful indoor children's playground featuring a large pastel-colored ball pit with soft mint, sky blue, and sunny yellow balls. Happy young children are playing safely on padded foam mats under warm, natural-looking ambient lighting. The aesthetic is modern, clean, and tactile, matching a warm cream and white color palette." src="https://lh3.googleusercontent.com/aida-public/AB6AXuC6AQwwM9chMwQ18PnsSTwBKwfqHCYUnt5mcu3GcggLdRawtxhkI_eHw8xoWuh4Xe0pWoSMr2XGr-tEF6CWRfyM8JNEb0C6f73G7speukyWQW__zGTx3vBLrSdx0EhMSZmKTNTcTv6PxlL43bJDC_Zi2ApYmnspQNjM7qsWEn6uJzb5q1EtmZPtW4tjCG86re5MdlDb2eEbgLN95InqrZ8dABKTPyUXi7cM2_U1Estc" />
<div className="absolute top-3 right-3 bg-tertiary-fixed text-on-tertiary-fixed px-3 py-1 rounded-full font-label-sm text-label-sm shadow-sm">
            ۱ تا ۶ سال
          </div>
</div>
<div className="p-space-md">
<h2 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface mb-2">
            فضای بازی کودکان و استخر توپ
          </h2>
<p className="font-body-md text-body-md text-on-surface-variant mb-space-md">
            محیطی رنگارنگ با کف‌پوش‌های ضربه‌گیر، سرسره‌های ایمن و هزاران توپ استاندارد برای تقویت مهارت‌های حرکتی و حسی کودکان.
          </p>
<div className="flex items-start gap-2 bg-fresh-mint/15 p-3 rounded-xl mb-space-md">
<span className="material-symbols-outlined text-fresh-mint text-xl shrink-0">health_and_safety</span>
<span className="font-label-sm text-label-sm text-on-surface">
              ضدعفونی کامل توپ‌ها و سطوح در پایان هر سانس با نظارت مداوم مربیان متخصص.
            </span>
</div>
<Link className="w-full inline-flex justify-center items-center gap-2 bg-primary-container text-on-primary py-3 px-space-md rounded-2xl font-label-lg text-label-lg hover:bg-primary active:scale-95 transition-all duration-200" href="/play">
<span>رزرو سانس بازی</span>
<span className="material-symbols-outlined text-lg">arrow_back</span>
</Link>
</div>
</div>
</section>
<section className="bg-warm-cream px-space-md py-space-lg" id="trampoline">
<div className="bg-surface-white rounded-3xl overflow-hidden shadow-[0_8px_24px_rgba(41,38,58,0.06)]">
<div className="relative h-52 w-full">
<img className="w-full h-full object-cover" data-alt="A modern indoor trampoline park and active play zone for kids, featuring padded purple and sky blue safety mats, climbing walls, and soft foam pits. Energetic children are jumping joyfully in a bright, sunlit, and clean family entertainment center with a cheerful, modern aesthetic." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCuXFQ4xL5mitrss-0PhHKhpZBLQahVwOGZ3RmAXso_kNFdMCb_3kM-bfL8_tQymwqcAExmN5kJKXcaixNKewJNNpW3_Ksd5JzAKjSOvxf2enO8ukdnennYHeK0DPGYWV7vYQoF-qIE5WxamMXnDDR3EKFNVMILdNxDh2okYr2jZduC6R-rCGo4YMBXgNLeXYQhKKJvNL7feb5q623L3Bo0SW_XC0WPlfQzCgjhKskU" />
<div className="absolute top-3 right-3 bg-sky-blue text-on-surface px-3 py-1 rounded-full font-label-sm text-label-sm shadow-sm">
            ۴ تا ۱۲ سال
          </div>
</div>
<div className="p-space-md">
<h2 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface mb-2">
            ترامپولین و بازی‌های حرکتی
          </h2>
<p className="font-body-md text-body-md text-on-surface-variant mb-space-md">
            مجموعه‌ای هیجان‌انگیز از تشک‌های پرش استاندارد، دیوار صخره‌نوردی نرم و مسیرهای چابکی برای تخلیه انرژی مثبت کودکان.
          </p>
<div className="flex items-start gap-2 bg-sky-blue/15 p-3 rounded-xl mb-space-md">
<span className="material-symbols-outlined text-primary text-xl shrink-0">shield</span>
<span className="font-label-sm text-label-sm text-on-surface">
              تورهای محافظ سرتاسری، استفاده الزامی از جوراب‌های ضدلغزش و حضور ناظر ایمنی.
            </span>
</div>
<Link className="w-full inline-flex justify-center items-center gap-2 bg-primary-container text-on-primary py-3 px-space-md rounded-2xl font-label-lg text-label-lg hover:bg-primary active:scale-95 transition-all duration-200" href="/play?zone=move">
<span>مشاهده سانس‌های حرکتی</span>
<span className="material-symbols-outlined text-lg">arrow_back</span>
</Link>
</div>
</div>
</section>
<section className="bg-surface-white px-space-md py-space-lg" id="birthday-hall">
<div className="bg-warm-cream rounded-3xl overflow-hidden shadow-[0_8px_24px_rgba(41,38,58,0.06)]">
<div className="relative h-52 w-full">
<img className="w-full h-full object-cover" data-alt="A stylish, festive private kids birthday party room inside a modern play center. Decorated with pastel balloons in coral, sunny yellow, mint, and lavender, a clean wooden table set for children, and warm ambient lighting. Cheerful, premium, and inviting family atmosphere." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBXtYTHw-EPjs_BdUWpFhoeZSwhKINtYdgH69iBvtSKWokmO4tdhq56cZTvGJFZkF6OVR_LmvFqRlsSQZ0nGP4MgRzNEdxAMD2HvGGOc3VwX0HVzpgabZr1hqP5xdEr-ScMgsxYLO86OgqjTDGFp2M20vZnrB_ER29hqtjj9WObOu6HXOqrPhOja48ntNbbWFjd6bPZA2joGg7ZT5QbbI0XPWLiRmJgbSPyX23qOXd9" />
<div className="absolute top-3 right-3 bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full font-label-sm text-label-sm shadow-sm">
            ۱ تا ۱۲ سال
          </div>
</div>
<div className="p-space-md">
<h2 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface mb-2">
            سالن اختصاصی جشن تولد
          </h2>
<p className="font-body-md text-body-md text-on-surface-variant mb-space-md">
            برگزاری جشن‌های به‌یادماندنی با تم‌های اختصاصی، عکاسی حرفه‌ای، پذیرایی کامل و دسترسی اختصاصی مهمانان به فضای بازی.
          </p>
<div className="flex items-start gap-2 bg-fresh-mint/15 p-3 rounded-xl mb-space-md">
<span className="material-symbols-outlined text-fresh-mint text-xl shrink-0">celebration</span>
<span className="font-label-sm text-label-sm text-on-surface">
              حضور مجری و مربی اختصاصی برای سرگرمی کودکان و مدیریت کامل مراسم بدون دغدغه والدین.
            </span>
</div>
<Link className="w-full inline-flex justify-center items-center gap-2 bg-secondary-container text-on-secondary-container py-3 px-space-md rounded-2xl font-label-lg text-label-lg hover:bg-secondary-fixed-dim active:scale-95 transition-all duration-200" href="/birthday">
<span>استعلام و رزرو جشن تولد</span>
<span className="material-symbols-outlined text-lg">cake</span>
</Link>
</div>
</div>
</section>
<section className="bg-warm-cream px-space-md py-space-lg" id="parents-cafe">
<div className="bg-surface-white rounded-3xl overflow-hidden shadow-[0_8px_24px_rgba(41,38,58,0.06)]">
<div className="relative h-52 w-full">
<img className="w-full h-full object-cover" data-alt="A cozy, modern parents lounge and cafe overlooking an indoor kids playground through a clear glass partition. Comfortable cream and wood seating, warm lighting, fresh specialty coffee and healthy snacks on a minimalist table. Peaceful, warm, and upscale family-friendly design." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBGd6sn-LfiEjUFRPsjMFLqKlfwTNANCTRrigPoDpwNVS_99bG7jAzveGw3O8ldQpmrp7Z4f1ddmbTHahtvoJbobaBC9rCJUeeZuZnp_eEf-yrBsVkfhM4mmKzC2f0sNkgx3JlHnSl8Swh9WdUcc5F9vxX04yWpuCT88KuG-Q6ABcC9Uh2tryG_rF3s35RtZYvLZ_9ZBZngSHfBy3seKAHTmirWSSQ39fPi-zo-wqpw" />
<div className="absolute top-3 right-3 bg-primary-fixed text-on-primary-fixed px-3 py-1 rounded-full font-label-sm text-label-sm shadow-sm">
            مخصوص والدین و خانواده
          </div>
</div>
<div className="p-space-md">
<h2 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface mb-2">
            کافه والدین و پذیرایی
          </h2>
<p className="font-body-md text-body-md text-on-surface-variant mb-space-md">
            فضایی آرام با دید مستقیم به محوطه بازی، منوی متنوع نوشیدنی‌های گرم و سرد، میان‌وعده‌های سالم کودکان و اینترنت پرسرعت.
          </p>
<div className="flex items-start gap-2 bg-sky-blue/15 p-3 rounded-xl mb-space-md">
<span className="material-symbols-outlined text-primary text-xl shrink-0">visibility</span>
<span className="font-label-sm text-label-sm text-on-surface">
              دید کامل به محوطه بازی از طریق دیوارهای شیشه‌ای عایق صدا و نمایشگرهای نظارتی.
            </span>
</div>
<Link className="w-full inline-flex justify-center items-center gap-2 bg-primary-fixed text-on-primary-fixed py-3 px-space-md rounded-2xl font-label-lg text-label-lg hover:bg-primary-fixed-dim active:scale-95 transition-all duration-200" href="/cafe">
<span>مشاهده منوی کافه</span>
<span className="material-symbols-outlined text-lg">local_cafe</span>
</Link>
</div>
</div>
</section>
<section className="bg-surface-white px-space-md py-space-lg" id="family-amenities">
<div className="bg-warm-cream rounded-3xl overflow-hidden shadow-[0_8px_24px_rgba(41,38,58,0.06)]">
<div className="relative h-52 w-full">
<img className="w-full h-full object-cover" data-alt="A spotless, modern family care and baby changing room in a premium indoor play center. Soft warm cream walls, pastel mint accents, comfortable nursing chair, clean changing station, and stroller parking area. Bright, hygienic, and welcoming atmosphere." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDd4pOU8EKAWnQRi82-b_W05A8EuimjqcrwPK86o7TTLZ9EUPuWRP4GMLKv9xuEj4zLIL8ecSOjbcXKg1XlnCSWncckqy3hPbLsRrtfwuUYwUJA8kj1TLfwG2oIlxYxTfwyjSLUuuxdaDI1GhXNTX8JCet2TFMW3u_KWTVuTkMD_DqkLttrX1tcm0PdQ7bez3yGfx4nCYOeyMGiCUNobiRGJxq1J0iCdU3KvBosze72" />
<div className="absolute top-3 right-3 bg-fresh-mint text-on-surface px-3 py-1 rounded-full font-label-sm text-label-sm shadow-sm">
            تمامی سنین
          </div>
</div>
<div className="p-space-md">
<h2 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface mb-2">
            امکانات رفاهی خانواده
          </h2>
<p className="font-body-md text-body-md text-on-surface-variant mb-space-md">
            اتاق مادر و کودک مجهز، سرویس‌های بهداشتی استاندارد کودک، کمدهای امانات هوشمند، پارکینگ کالسکه و آسانسور اختصاصی.
          </p>
<div className="flex items-start gap-2 bg-fresh-mint/15 p-3 rounded-xl mb-space-md">
<span className="material-symbols-outlined text-fresh-mint text-xl shrink-0">clean_hands</span>
<span className="font-label-sm text-label-sm text-on-surface">
              تهویه مطبوع مداوم، نظافت ساعتی سرویس‌ها و دسترسی کامل برای کالسکه و ویلچر.
            </span>
</div>
<Link className="w-full inline-flex justify-center items-center gap-2 bg-primary-fixed text-on-primary-fixed py-3 px-space-md rounded-2xl font-label-lg text-label-lg hover:bg-primary-fixed-dim active:scale-95 transition-all duration-200" href="/visit">
<span>اطلاعات دسترسی و پارکینگ</span>
<span className="material-symbols-outlined text-lg">family_restroom</span>
</Link>
</div>
</div>
</section>
<section className="bg-warm-cream px-space-md py-space-lg" id="special-experiences">
<div className="bg-surface-white rounded-3xl overflow-hidden shadow-[0_8px_24px_rgba(41,38,58,0.06)]">
<div className="relative h-52 w-full">
<img className="w-full h-full object-cover" data-alt="A creative children's art and sensory workshop inside a bright, modern play center. Kids are engaged in painting and crafting with safe, colorful materials at a low wooden table, guided by a smiling instructor. Warm cream and pastel accents, cheerful and inspiring mood." src="https://lh3.googleusercontent.com/aida-public/AB6AXuD9s6U9X7OakikDlZ355Wyq7IbF5qPqtJUNOlfOF-RvcvUNcJHrHzny-FzRRVSvGIDVFMPqGzldNUZ_fZJA02MOmtAJlAZtA0rTkFhPInCrCxaI5ZIOgWU1HMA5z06wd0Xl1i89H7YDvCFz3WQm4nQO-n1R6WAPksnvYYHEC7q6JfNVIBhhZ6pFHk1QnCp9KvAC488ymzjpnENbDqwOUFt6svdraQ-HbVz7a5mdKLuy" />
<div className="absolute top-3 right-3 bg-tertiary-fixed text-on-tertiary-fixed px-3 py-1 rounded-full font-label-sm text-label-sm shadow-sm">
            ۳ تا ۱۰ سال
          </div>
</div>
<div className="p-space-md">
<h2 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface mb-2">
            تجربه‌های ویژه و کارگاه‌های خلاقیت
          </h2>
<p className="font-body-md text-body-md text-on-surface-variant mb-space-md">
            کارگاه‌های هفتگی نقاشی، سفالگری، نمایش عروسکی و بازی‌های حسی-حرکتی با هدف رشد خلاقیت و مهارت‌های اجتماعی کودکان.
          </p>
<div className="flex items-start gap-2 bg-sky-blue/15 p-3 rounded-xl mb-space-md">
<span className="material-symbols-outlined text-primary text-xl shrink-0">palette</span>
<span className="font-label-sm text-label-sm text-on-surface">
              استفاده از رنگ‌ها و متریال کاملاً غیرسمی و قابل شستشو زیر نظر مربیان هنر کودک.
            </span>
</div>
<Link className="w-full inline-flex justify-center items-center gap-2 bg-primary-container text-on-primary py-3 px-space-md rounded-2xl font-label-lg text-label-lg hover:bg-primary active:scale-95 transition-all duration-200" href="/workshops">
<span>تقویم کارگاه‌های ویژه</span>
<span className="material-symbols-outlined text-lg">event</span>
</Link>
</div>
</div>
</section>
</main>
<footer className="bg-surface-container-low dark:bg-inverse-surface w-full bottom-0">
<div className="w-full px-space-md md:px-space-xl py-space-xl max-w-7xl mx-auto">
<div className="flex flex-col gap-space-md">
<span className="text-headline-sm font-headline-sm text-primary dark:text-inverse-primary">PlayCenter</span>
<div className="grid grid-cols-2 gap-space-sm">
<Link className="text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-inverse-primary font-body-md text-body-md transition-colors" href="/">صفحه اصلی</Link>
<Link className="text-primary dark:text-inverse-primary font-bold font-body-md text-body-md transition-colors" href="/services">خدمات و امکانات</Link>
<a className="text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-inverse-primary font-body-md text-body-md transition-colors" href="#birthday-hall">جشن تولد</a>
<Link className="text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-inverse-primary font-body-md text-body-md transition-colors" href="/pricing">تعرفه‌ها</Link>
<Link className="text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-inverse-primary font-body-md text-body-md transition-colors" href="/gallery">گالری تصاویر</Link>
<Link className="text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-inverse-primary font-body-md text-body-md transition-colors" href="/about">درباره ما</Link>
<Link className="text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-inverse-primary font-body-md text-body-md transition-colors" href="/contact">تماس با ما</Link>
<Link className="text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-inverse-primary font-body-md text-body-md transition-colors" href="/faq">سوالات متداول</Link>
</div>
<p className="font-body-md text-body-md text-on-surface-variant pt-space-sm">
          © ۱۴۰۳ تمامی حقوق برای PlayCenter محفوظ است.
        </p>
</div>
</div>
</footer>

<LegacyInteractions page="5" /></div>
  );
}
