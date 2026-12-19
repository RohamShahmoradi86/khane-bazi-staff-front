import Link from "next/link";
import LegacyInteractions from "@/components/LegacyInteractions";

export default function ContactPage() {
  return (
    <div className="bg-warm-cream text-on-surface min-h-screen flex flex-col" dir="rtl">
<header className="sticky top-0 z-40 w-full bg-surface-white dark:bg-inverse-surface shadow-sm dark:shadow-none">
<div className="flex justify-between items-center w-full px-space-md md:px-space-xl max-w-7xl mx-auto h-16">
<div className="flex items-center gap-space-sm">
<button aria-label="باز کردن منو" className="p-space-sm rounded-xl text-on-surface-variant hover:bg-surface-container-low hover:text-primary active:scale-95 transition-all duration-200" id="menu-toggle" type="button">
<span className="material-symbols-outlined" data-icon="menu">menu</span>
</button>
<Link className="text-headline-sm font-headline-sm text-primary dark:text-inverse-primary tracking-tight" href="/">PlayCenter</Link>
</div>
<a className="bg-primary-fixed text-on-primary-fixed font-label-lg text-label-lg px-space-md py-space-sm rounded-full hover:bg-primary-fixed-dim active:scale-95 transition-all duration-200" href="#birthday-banner">
        رزرو جشن تولد
      </a>
</div>
</header>
<div className="fixed inset-0 z-50 bg-on-surface/40 backdrop-blur-sm hidden transition-opacity duration-200" id="drawer-backdrop"></div>
<aside className="fixed top-0 right-0 z-50 h-full w-72 bg-surface-white dark:bg-inverse-surface shadow-lg dark:shadow-none rounded-l-xl transform translate-x-full transition-transform duration-300 flex flex-col p-space-lg gap-space-sm" id="nav-drawer">
<div className="flex items-center justify-between pb-space-md">
<span className="text-headline-sm font-headline-sm text-primary dark:text-inverse-primary">PlayCenter</span>
<button aria-label="بستن منو" className="p-space-sm rounded-xl text-on-surface-variant hover:bg-surface-container-low active:scale-95 transition-all duration-200" id="drawer-close" type="button">
<span className="material-symbols-outlined" data-icon="close">close</span>
</button>
</div>
<nav className="flex flex-col gap-space-xs overflow-y-auto">
<Link className="flex items-center gap-space-md text-on-surface-variant dark:text-surface-variant px-space-md py-space-sm rounded-xl hover:bg-surface-container-low dark:hover:bg-surface-container-high hover:text-on-surface active:scale-95 transition-all duration-200" href="/">
<span className="material-symbols-outlined" data-icon="home">home</span>
<span className="font-label-lg text-label-lg">صفحه اصلی</span>
</Link>
<Link className="flex items-center gap-space-md text-on-surface-variant dark:text-surface-variant px-space-md py-space-sm rounded-xl hover:bg-surface-container-low dark:hover:bg-surface-container-high hover:text-on-surface active:scale-95 transition-all duration-200" href="/services">
<span className="material-symbols-outlined" data-icon="toys">toys</span>
<span className="font-label-lg text-label-lg">خدمات و امکانات</span>
</Link>
<Link className="flex items-center gap-space-md text-on-surface-variant dark:text-surface-variant px-space-md py-space-sm rounded-xl hover:bg-surface-container-low dark:hover:bg-surface-container-high hover:text-on-surface active:scale-95 transition-all duration-200" href="/birthday">
<span className="material-symbols-outlined" data-icon="cake">cake</span>
<span className="font-label-lg text-label-lg">جشن تولد</span>
</Link>
<Link className="flex items-center gap-space-md text-on-surface-variant dark:text-surface-variant px-space-md py-space-sm rounded-xl hover:bg-surface-container-low dark:hover:bg-surface-container-high hover:text-on-surface active:scale-95 transition-all duration-200" href="/pricing">
<span className="material-symbols-outlined" data-icon="payments">payments</span>
<span className="font-label-lg text-label-lg">تعرفه‌ها</span>
</Link>
<Link className="flex items-center gap-space-md text-on-surface-variant dark:text-surface-variant px-space-md py-space-sm rounded-xl hover:bg-surface-container-low dark:hover:bg-surface-container-high hover:text-on-surface active:scale-95 transition-all duration-200" href="/gallery">
<span className="material-symbols-outlined" data-icon="photo_library">photo_library</span>
<span className="font-label-lg text-label-lg">گالری تصاویر</span>
</Link>
<Link className="flex items-center gap-space-md text-on-surface-variant dark:text-surface-variant px-space-md py-space-sm rounded-xl hover:bg-surface-container-low dark:hover:bg-surface-container-high hover:text-on-surface active:scale-95 transition-all duration-200" href="/about">
<span className="material-symbols-outlined" data-icon="info">info</span>
<span className="font-label-lg text-label-lg">درباره ما</span>
</Link>
<Link className="flex items-center gap-space-md bg-primary-fixed dark:bg-primary-container text-on-primary-fixed dark:text-on-primary-container rounded-xl px-space-md py-space-sm active:scale-95 transition-all duration-200" href="/contact">
<span className="material-symbols-outlined" data-icon="call" style={{fontVariationSettings: "'FILL' 1"}}>call</span>
<span className="font-label-lg text-label-lg">تماس با ما</span>
</Link>
<Link className="flex items-center gap-space-md text-on-surface-variant dark:text-surface-variant px-space-md py-space-sm rounded-xl hover:bg-surface-container-low dark:hover:bg-surface-container-high hover:text-on-surface active:scale-95 transition-all duration-200" href="/faq">
<span className="material-symbols-outlined" data-icon="help">help</span>
<span className="font-label-lg text-label-lg">سوالات متداول</span>
</Link>
</nav>
</aside>
<main className="flex-1 w-full max-w-[390px] md:max-w-5xl mx-auto px-space-md py-space-lg flex flex-col gap-space-lg">
<section className="flex flex-col gap-space-xs">
<div className="inline-flex items-center gap-space-xs self-start bg-primary-fixed text-on-primary-fixed px-space-md py-space-xs rounded-full">
<span className="material-symbols-outlined text-primary" data-icon="support_agent" style={{fontSize: "16px"}}>support_agent</span>
<span className="font-label-sm text-label-sm">پاسخگویی همه‌روزه</span>
</div>
<h1 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface mt-space-xs">تماس با ما</h1>
<p className="font-body-md text-body-md text-on-surface-variant">
        همیشه خوشحال می‌شویم صدای شما را بشنویم، به سوالاتتان پاسخ دهیم و میزبان شادی‌های خانوادگی شما باشیم.
      </p>
</section>
<section className="grid grid-cols-2 gap-space-md">
<div className="bg-surface-white rounded-xl p-space-md ambient-shadow flex flex-col gap-space-sm">
<div className="w-10 h-10 rounded-xl bg-primary-fixed text-primary flex items-center justify-center">
<span className="material-symbols-outlined" data-icon="call">call</span>
</div>
<h2 className="font-title-md text-title-md text-on-surface">شماره تماس</h2>
<div className="flex flex-col gap-space-xs font-body-md text-body-md text-on-surface-variant" dir="ltr">
<a className="text-right hover:text-primary transition-colors" href="tel:02188776655">۰۲۱-۸۸۷۷۶۶۵۵</a>
<a className="text-right hover:text-primary transition-colors" href="tel:09123456789">۰۹۱۲-۳۴۵۶۷۸۹</a>
</div>
</div>
<div className="bg-surface-white rounded-xl p-space-md ambient-shadow flex flex-col gap-space-sm">
<div className="w-10 h-10 rounded-xl bg-tertiary-fixed text-tertiary flex items-center justify-center">
<span className="material-symbols-outlined" data-icon="schedule">schedule</span>
</div>
<h2 className="font-title-md text-title-md text-on-surface">ساعات کاری</h2>
<div className="flex flex-col gap-space-xs font-body-md text-body-md text-on-surface-variant">
<span>شنبه تا پنج‌شنبه: ۱۰ تا ۲۲</span>
<span>جمعه‌ها: ۱۰ تا ۲۳</span>
</div>
</div>
<div className="col-span-2 bg-surface-white rounded-xl p-space-md ambient-shadow flex items-start gap-space-md">
<div className="w-10 h-10 rounded-xl bg-fresh-mint/20 text-on-surface flex items-center justify-center shrink-0">
<span className="material-symbols-outlined" data-icon="location_on">location_on</span>
</div>
<div className="flex flex-col gap-space-xs">
<h2 className="font-title-md text-title-md text-on-surface">آدرس مجموعه</h2>
<p className="font-body-md text-body-md text-on-surface-variant">
            تهران، شهرک غرب، بلوار دادمان، خیابان فلامک شمالی، پلاک ۲۴، مجموعه بازی PlayCenter
          </p>
</div>
</div>
</section>
<section className="relative rounded-xl overflow-hidden ambient-shadow bg-surface-white">
<div className="relative h-48 w-full">
<img className="w-full h-full object-cover" data-alt="A clean, modern illustrated street map of a family-friendly neighborhood in Tehran, Iran, featuring soft warm cream roads, pastel mint parks, and a cheerful purple location pin marking PlayCenter indoor playground. The lighting is bright and airy, matching a light-mode UI aesthetic with gentle rounded visual elements." data-location="Tehran, Iran" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDzg8RXTQpP66SAZsY6-DjnRnrFKSI7A2D79DVqAUF0ANUED--7QtPCGnjpvyHK7u_XXjx6cLNoRW2pAkwF9D-DJO_A0JTWubiRmlaZEtcCHt5kJUYlEvrVGQdHS_ff-06uSAqyo93Q492pgbWU1ZryuHlOxg9pT_4kw7psZT5Fpg2KNb67J4Nu6u9TeEmlQpJSeZ-dvioOGAFUasaZDZ825rkDpX8DsPfz8UrCs-nV" />
<div className="absolute inset-0 bg-gradient-to-t from-on-surface/40 via-transparent to-transparent"></div>
<a className="absolute bottom-space-md right-space-md bg-surface-white text-primary font-label-lg text-label-lg px-space-md py-space-sm rounded-full ambient-shadow flex items-center gap-space-xs active:scale-95 transition-all duration-200" href="https://maps.google.com/?q=%D8%AA%D9%87%D8%B1%D8%A7%D9%86%D8%8C+%D8%B4%D9%87%D8%B1%DA%A9+%D8%BA%D8%B1%D8%A8%D8%8C+%D8%A8%D9%84%D9%88%D8%A7%D8%B1+%D8%AF%D8%A7%D8%AF%D9%85%D8%A7%D9%86%D8%8C+%D8%AE%DB%8C%D8%A7%D8%A8%D8%A7%D9%86+%D9%81%D9%84%D8%A7%D9%85%DA%A9+%D8%B4%D9%85%D8%A7%D9%84%DB%8C%D8%8C+%D9%BE%D9%84%D8%A7%DA%A9+%DB%B2%DB%B4" target="_blank" rel="noreferrer">
<span className="material-symbols-outlined" data-icon="directions" style={{fontSize: "18px"}}>directions</span>
<span>مسیریابی روی نقشه</span>
</a>
</div>
</section>
<section className="bg-surface-white rounded-xl p-space-lg ambient-shadow flex flex-col gap-space-md">
<div className="flex flex-col gap-space-xs">
<h2 className="font-headline-sm text-headline-sm text-on-surface">ارسال پیام به ما</h2>
<p className="font-body-md text-body-md text-on-surface-variant">فرم زیر را پر کنید تا همکاران ما در کوتاه‌ترین زمان با شما تماس بگیرند.</p>
</div>
<form className="flex flex-col gap-space-md" id="contact-form">
<div className="flex flex-col gap-space-xs">
<label className="font-label-lg text-label-lg text-on-surface" htmlFor="full-name">نام و نام خانوادگی</label>
<input className="w-full bg-warm-cream border border-outline-variant/60 rounded-xl px-space-md py-space-sm font-body-md text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-primary" id="full-name" placeholder="مثلاً: سارا محمدی" required={true} type="text" />
</div>
<div className="flex flex-col gap-space-xs">
<label className="font-label-lg text-label-lg text-on-surface" htmlFor="phone">شماره تماس</label>
<input className="w-full bg-warm-cream border border-outline-variant/60 rounded-xl px-space-md py-space-sm font-body-md text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-primary text-right" id="phone" placeholder="۰۹۱۲۳۴۵۶۷۸۹" required={true} type="tel" />
</div>
<div className="flex flex-col gap-space-xs">
<label className="font-label-lg text-label-lg text-on-surface" htmlFor="subject">موضوع</label>
<select className="w-full bg-warm-cream border border-outline-variant/60 rounded-xl px-space-md py-space-sm font-body-md text-body-md text-on-surface focus:border-primary focus:ring-primary" id="subject">
<option value="general">سوالات عمومی و تعرفه‌ها</option>
<option value="birthday">مشاوره و رزرو جشن تولد</option>
<option value="feedback">پیشنهاد و انتقاد</option>
<option value="cooperation">همکاری با PlayCenter</option>
</select>
</div>
<div className="flex flex-col gap-space-xs">
<label className="font-label-lg text-label-lg text-on-surface" htmlFor="message">پیام</label>
<textarea className="w-full bg-warm-cream border border-outline-variant/60 rounded-xl px-space-md py-space-sm font-body-md text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-primary resize-none" id="message" placeholder="پیام خود را اینجا بنویسید..." required={true} rows={4}></textarea>
</div>
<button className="w-full bg-primary-container text-on-primary-container font-label-lg text-label-lg py-space-md rounded-xl hover:bg-primary active:scale-95 transition-all duration-200 flex items-center justify-center gap-space-sm" type="submit">
<span>ارسال پیام</span>
<span className="material-symbols-outlined" data-icon="send" style={{fontSize: "18px"}}>send</span>
</button>
</form>
<div className="hidden rounded-xl bg-red-50 text-red-700 p-3 text-sm" id="contact-error" role="alert"></div>
<div className="hidden bg-fresh-mint/20 text-on-surface rounded-xl p-space-md flex items-center gap-space-sm" id="form-success">
<span className="material-symbols-outlined text-primary" data-icon="check_circle">check_circle</span>
<span className="font-body-md text-body-md">پیام شما با موفقیت ثبت شد! به‌زودی با شما تماس می‌گیریم.</span>
</div>
</section>
<section className="grid grid-cols-2 gap-space-md">
<a className="bg-surface-white rounded-xl p-space-md ambient-shadow flex items-center gap-space-sm hover:bg-surface-container-low active:scale-95 transition-all duration-200" href="#">
<div className="w-10 h-10 rounded-full bg-secondary-fixed text-secondary flex items-center justify-center shrink-0">
<span className="material-symbols-outlined" data-icon="photo_camera">photo_camera</span>
</div>
<div className="flex flex-col">
<span className="font-title-md text-title-md text-on-surface">اینستاگرام</span>
<span className="font-label-sm text-label-sm text-on-surface-variant" dir="ltr">@playcenter.ir</span>
</div>
</a>
<a className="bg-surface-white rounded-xl p-space-md ambient-shadow flex items-center gap-space-sm hover:bg-surface-container-low active:scale-95 transition-all duration-200" href="#">
<div className="w-10 h-10 rounded-full bg-fresh-mint/20 text-on-surface flex items-center justify-center shrink-0">
<span className="material-symbols-outlined" data-icon="chat">chat</span>
</div>
<div className="flex flex-col">
<span className="font-title-md text-title-md text-on-surface">واتساپ</span>
<span className="font-label-sm text-label-sm text-on-surface-variant">پاسخگویی سریع</span>
</div>
</a>
</section>
<section className="bg-tertiary-fixed rounded-xl p-space-lg ambient-shadow flex flex-col gap-space-md relative overflow-hidden" id="birthday-banner">
<div className="flex items-start justify-between gap-space-md">
<div className="flex flex-col gap-space-xs">
<span className="inline-flex items-center gap-space-xs self-start bg-surface-white/80 text-on-tertiary-fixed px-space-sm py-space-xs rounded-full font-label-sm text-label-sm">
            پیشنهاد ویژه خانواده‌ها
          </span>
<h2 className="font-headline-sm text-headline-sm text-on-tertiary-fixed mt-space-xs">
            جشن تولد رویایی فرزندتان را رزرو کنید!
          </h2>
<p className="font-body-md text-body-md text-on-tertiary-fixed-variant">
            تم‌های شاد، پذیرایی کامل و فضای اختصاصی بازی برای یک روز فراموش‌نشدنی.
          </p>
</div>
<div className="w-12 h-12 rounded-xl bg-surface-white/90 text-tertiary flex items-center justify-center shrink-0">
<span className="material-symbols-outlined" data-icon="cake" style={{fontSize: "28px"}}>cake</span>
</div>
</div>
<Link className="w-full bg-primary-container text-on-primary-container font-label-lg text-label-lg py-space-md rounded-xl text-center hover:bg-primary active:scale-95 transition-all duration-200" href="/birthday">
        رزرو جشن تولد
      </Link>
</section>
</main>
<footer className="w-full bg-surface-container-low dark:bg-inverse-surface mt-space-xl">
<div className="w-full px-space-md md:px-space-xl py-space-xl max-w-7xl mx-auto flex flex-col gap-space-lg">
<div className="flex items-center justify-between">
<span className="text-headline-sm font-headline-sm text-primary dark:text-inverse-primary">PlayCenter</span>
<span className="font-label-sm text-label-sm text-on-surface-variant">دنیای شادی و بازی کودکان</span>
</div>
<nav className="grid grid-cols-2 gap-space-sm">
<Link className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors" href="/">صفحه اصلی</Link>
<Link className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors" href="/services">خدمات و امکانات</Link>
<Link className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors" href="/birthday">جشن تولد</Link>
<Link className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors" href="/pricing">تعرفه‌ها</Link>
<Link className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors" href="/gallery">گالری تصاویر</Link>
<Link className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors" href="/about">درباره ما</Link>
<Link className="font-body-md text-body-md text-primary font-bold" href="/contact">تماس با ما</Link>
<Link className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors" href="/faq">سوالات متداول</Link>
</nav>
<p className="font-label-sm text-label-sm text-on-surface-variant text-center pt-space-md">
        © ۱۴۰۳ تمامی حقوق برای PlayCenter محفوظ است.
      </p>
</div>
</footer>

<LegacyInteractions page="8" /></div>
  );
}
