"use client";

import Link from "next/link";
import { useState } from "react";

const links = [
  { href: "/", label: "صفحه اصلی", icon: "home" },
  { href: "/services", label: "خدمات و بازی‌ها", icon: "attractions" },
  { href: "/play", label: "رزرو ورود به خانه بازی", icon: "sports_gymnastics" },
  { href: "/birthday", label: "پکیج‌های تولد", icon: "celebration" },
  { href: "/profile", label: "پنل والدین", icon: "family_restroom" },
  { href: "/cafe", label: "منوی کافه", icon: "local_cafe" },
  { href: "/workshops", label: "کارگاه‌ها", icon: "palette" },
  { href: "/visit", label: "امکانات خانواده", icon: "emoji_people" },
  { href: "/gallery", label: "گالری تصاویر", icon: "photo_library" },
  { href: "/faq", label: "سوالات متداول", icon: "help" },
];

export default function SiteMenu() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 shadow-sm backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-3 px-4 py-3">
          <div className="flex items-center gap-3">
            <button
              aria-expanded={open}
              aria-label="باز کردن منو"
              className="flex items-center justify-center rounded-xl bg-[#fff1e4] p-2 text-[#9a3412] transition hover:bg-[#ffd7b0]"
              onClick={() => setOpen(true)}
              type="button"
            >
              <span className="material-symbols-outlined">menu</span>
            </button>
            <Link className="flex items-center gap-1.5 text-headline-sm font-headline-sm font-bold text-[#9a3412]" href="/">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#e8a317]" />
              <span>پلی‌سنتر</span>
            </Link>
          </div>
          <nav className="hidden items-center gap-5 lg:flex">
            <Link className="text-label-lg font-label-lg text-[#9a3412]" href="/">صفحه اصلی</Link>
            <Link className="text-label-lg font-label-lg text-[#3e4a5a] hover:text-[#9a3412]" href="/services">امکانات</Link>
            <Link className="text-label-lg font-label-lg text-[#3e4a5a] hover:text-[#9a3412]" href="/play">ورود به خانه بازی</Link>
            <Link className="text-label-lg font-label-lg text-[#3e4a5a] hover:text-[#9a3412]" href="/birthday">تولد</Link>
            <Link className="text-label-lg font-label-lg text-[#3e4a5a] hover:text-[#9a3412]" href="/profile">پنل والدین</Link>
          </nav>
          <div className="flex items-center gap-2">
            <Link className="hidden rounded-xl bg-[#fff1e4] px-3 py-2.5 text-label-lg font-label-lg text-[#9a3412] sm:inline-flex" href="/profile">
              پنل والدین
            </Link>
            <Link className="flex items-center gap-1.5 rounded-xl bg-[#d4533e] px-4 py-2.5 text-label-lg font-label-lg text-white shadow-sm hover:bg-[#b53b28]" href="/play">
              <span className="material-symbols-outlined text-[18px]">sports_gymnastics</span>
              <span>رزرو ورود</span>
            </Link>
          </div>
        </div>
      </header>
      <button
        aria-label="بستن منو"
        className={`fixed inset-0 z-[60] bg-[#1b2430]/45 backdrop-blur-sm transition ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
        onClick={close}
        type="button"
      />
      <aside className={`fixed top-0 right-0 z-[70] h-full w-80 max-w-[88vw] rounded-l-3xl bg-white shadow-xl transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-full"}`}>
        <div className="flex h-full flex-col gap-2 p-4">
          <div className="mb-2 flex items-center justify-between px-2 py-3">
            <span className="text-headline-sm font-headline-sm font-bold text-[#9a3412]">منوی پلی‌سنتر</span>
            <button aria-label="بستن منو" className="rounded-xl p-2 text-[#3e4a5a] hover:bg-[#fff1e4]" onClick={close} type="button">
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>
          <nav className="flex flex-1 flex-col gap-1 overflow-y-auto">
            {links.map((item) => (
              <Link className="flex items-center gap-3 rounded-xl px-4 py-3 text-label-lg font-label-lg text-[#1b2430] hover:bg-[#fff6ec]" href={item.href} key={item.href} onClick={close}>
                <span className="material-symbols-outlined text-[#d4533e]">{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>
          <div className="rounded-2xl border border-[#f0d7a2] bg-[#fff8e8] p-3">
            <p className="mb-2 text-label-sm font-label-sm text-[#6b5420]">رزرو سریع تلفنی</p>
            <a className="flex items-center gap-2 text-title-md font-title-md text-[#9a3412]" href="tel:02188776655">
              <span className="material-symbols-outlined text-[20px]">call</span>
              <span>۰۲۱-۸۸۷۷۶۶۵۵</span>
            </a>
          </div>
        </div>
      </aside>
    </>
  );
}
