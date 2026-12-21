"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  CUSTOMER_TOKEN_KEY, createCustomerTelegramLink, customerPhotoUrl, getCustomerBookings, getCustomerChildren, getCustomerMe, getCustomerMoments, getCustomerTelegramStatus,
  type CustomerBooking, type CustomerChild, type CustomerMoment, type CustomerProfile, type CustomerTelegramLink,
} from "@/lib/api";

const relationLabels = { father: "پدر", mother: "مادر", neither: "هیچ‌کدام" };
const statusStyles: Record<string, string> = { pending: "bg-amber-50 text-amber-800", confirmed: "bg-emerald-50 text-emerald-800", rejected: "bg-red-50 text-red-700", cancelled: "bg-slate-100 text-slate-700" };
const formatDate = (value: string) => new Intl.DateTimeFormat("fa-IR-u-ca-persian", { year: "numeric", month: "long", day: "numeric" }).format(new Date(`${value}T12:00:00`));
const formatMoney = (value: number) => `${value.toLocaleString("fa-IR")} تومان`;
const formatDateTime = (value: string) => new Intl.DateTimeFormat("fa-IR-u-ca-persian", { year: "numeric", month: "long", day: "numeric", hour: "2-digit", minute: "2-digit" }).format(new Date(value));

export default function ProfilePage() {
  const router = useRouter();
  const [profile, setProfile] = useState<CustomerProfile | null>(null);
  const [bookings, setBookings] = useState<CustomerBooking[]>([]);
  const [children, setChildren] = useState<CustomerChild[]>([]);
  const [moments, setMoments] = useState<CustomerMoment[]>([]);
  const [telegram, setTelegram] = useState<CustomerTelegramLink | null>(null);
  const [telegramBusy, setTelegramBusy] = useState(false);
  const [telegramError, setTelegramError] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const token = window.localStorage.getItem(CUSTOMER_TOKEN_KEY);
    if (!token) { router.replace("/login"); return; }
    Promise.all([getCustomerMe(token), getCustomerBookings(token), getCustomerChildren(token), getCustomerMoments(token), getCustomerTelegramStatus(token)])
      .then(([me, items, kids, happyMoments, telegramStatus]) => { setProfile(me); setBookings(items); setChildren(kids); setMoments(happyMoments); setTelegram(telegramStatus); })
      .catch((err) => {
        const status = err instanceof Error ? (err as Error & { status?: number }).status : undefined;
        if (status === 401 || status === 403) {
          window.localStorage.removeItem(CUSTOMER_TOKEN_KEY);
          router.replace("/login");
          return;
        }
        setError(err instanceof Error ? err.message : "دریافت اطلاعات انجام نشد.");
      })
      .finally(() => setLoading(false));
  }, [router]);

  function logout() { window.localStorage.removeItem(CUSTOMER_TOKEN_KEY); router.replace("/login"); }

  async function openTelegramBot() {
    const token = window.localStorage.getItem(CUSTOMER_TOKEN_KEY);
    if (!token) { router.replace("/login"); return; }
    setTelegramBusy(true); setTelegramError("");
    try {
      const link = await createCustomerTelegramLink(token);
      setTelegram(link);
      if (link.bot_url) window.open(link.bot_url, "_blank", "noopener,noreferrer");
    } catch (err) {
      setTelegramError(err instanceof Error ? err.message : "ورود به بات تلگرام انجام نشد.");
    } finally {
      setTelegramBusy(false);
    }
  }

  return <main dir="rtl" className="min-h-screen bg-[#fffaf2] px-4 py-8 text-[#29243b]">
    <div className="mx-auto max-w-3xl">
      <div className="flex items-center justify-between"><Link href="/" className="text-sm font-bold text-[#9a3412]">← صفحه اصلی</Link><button onClick={logout} className="rounded-xl border border-[#e7e1ef] bg-white px-4 py-2 text-sm font-bold">خروج از حساب</button></div>
      <header className="mt-6 rounded-[2rem] bg-gradient-to-l from-[#6d5bd0] to-[#9686e8] p-6 text-white shadow-lg"><p className="text-sm text-white/80">پنل والدین</p><h1 className="mt-1 text-2xl font-extrabold">پروفایل و درخواست‌های من</h1>{profile && <p className="mt-3 text-sm text-white/90">خوش اومدی، {profile.full_name}</p>}</header>
      {loading ? <p className="py-10 text-center text-[#777184]">در حال دریافت اطلاعات...</p> : error ? <p role="alert" className="mt-5 rounded-2xl bg-red-50 p-4 text-red-700">{error} <Link href="/login" className="font-bold underline">ورود دوباره</Link></p> : profile && <>
        <section className="mt-5 rounded-3xl border border-[#eee8f8] bg-white p-5 shadow-sm"><h2 className="text-lg font-extrabold">اطلاعات حساب</h2><div className="mt-4 grid gap-3 sm:grid-cols-3"><div className="rounded-2xl bg-[#faf8ff] p-3"><p className="text-xs text-[#8a8497]">نام</p><p className="mt-1 font-bold">{profile.full_name}</p></div><div className="rounded-2xl bg-[#faf8ff] p-3"><p className="text-xs text-[#8a8497]">شماره موبایل</p><p className="mt-1 font-bold" dir="ltr">{profile.phone}</p></div><div className="rounded-2xl bg-[#faf8ff] p-3"><p className="text-xs text-[#8a8497]">نسبت با کودک</p><p className="mt-1 font-bold">{relationLabels[profile.relationship_type]}</p></div></div></section>
        <section className="mt-5 rounded-3xl border border-[#eee8f8] bg-white p-5 shadow-sm">
          <h2 className="text-lg font-extrabold">بات تلگرام خانواده</h2>
          <p className="mt-2 text-sm leading-7 text-[#777184]">بعد از ورود به بات، شماره همین حساب را به اشتراک بگذارید. اگر شماره با ورود سایت یکی باشد، عکس لبخند کودک فقط برای خانواده خودتان ارسال می‌شود.</p>
          <p className="mt-2 text-sm font-bold text-[#51438e]">{telegram?.linked || profile.telegram_linked ? "بات تلگرام به این حساب وصل است." : "بات تلگرام هنوز به این حساب وصل نشده است."}</p>
          <button onClick={openTelegramBot} disabled={telegramBusy} className="mt-4 rounded-xl bg-[#229ED9] px-4 py-3 text-sm font-bold text-white disabled:opacity-60">{telegramBusy ? "در حال ساخت لینک ورود..." : "ورود به بات تلگرام"}</button>
          {telegramError && <p role="alert" className="mt-3 rounded-2xl bg-red-50 p-3 text-sm text-red-700">{telegramError}</p>}
        </section>
        <section className="mt-5">
          <div className="mb-3 flex items-center justify-between"><h2 className="text-xl font-extrabold">لحظه‌های شادی کوچولو</h2><span className="rounded-full bg-[#eeeaff] px-3 py-1 text-sm font-bold text-[#51438e]">{moments.length.toLocaleString("fa-IR")} عکس</span></div>
          {moments.length === 0 ? <div className="rounded-3xl border border-dashed border-[#dcd5ec] bg-white p-8 text-center"><div className="text-4xl">😊</div><p className="mt-3 font-bold">هنوز عکس لبخندی از سالن نرسیده.</p><p className="mt-2 text-sm text-[#777184]">وقتی کوچولوی شما در خانه‌بازی بخندد، عکسش همین‌جا می‌آید و پیام «کوچولوی شما خوشحاله» برایتان ثبت می‌شود.</p></div> : <div className="grid gap-3 sm:grid-cols-2">{moments.map((moment) => <MomentCard key={moment.id} moment={moment} token={window.localStorage.getItem(CUSTOMER_TOKEN_KEY) || ""} />)}</div>}
        </section>
        <section className="mt-5">
          <div className="mb-3 flex items-center justify-between"><h2 className="text-xl font-extrabold">فعالیت کودکان</h2><span className="rounded-full bg-[#eeeaff] px-3 py-1 text-sm font-bold text-[#51438e]">{children.length.toLocaleString("fa-IR")} پرونده</span></div>
          {children.length === 0 ? <div className="rounded-3xl border border-dashed border-[#dcd5ec] bg-white p-8 text-center"><p className="font-bold">هنوز پرونده کودکی برای این شماره ثبت نشده.</p></div> : <div className="space-y-3">{children.map((child) => <article key={child.id} className="rounded-3xl border border-[#eee8f8] bg-white p-5 shadow-sm"><h3 className="font-extrabold">{child.name}</h3><p className="mt-1 text-xs text-[#8a8497]">{child.share_moments_consent ? "ارسال عکس لبخند با رضایت شما فعال است." : "ارسال عکس لبخند هنوز فعال نشده است."}</p><div className="mt-3 space-y-2">{child.activities.length ? child.activities.map((item) => <div key={item.id} className="rounded-2xl bg-[#faf8ff] px-3 py-2"><p className="text-sm font-bold">{item.title}</p><p className="mt-1 text-xs text-[#8a8497]">{formatDateTime(item.created_at)}{item.detail ? ` · ${item.detail}` : ""}</p></div>) : <p className="text-sm text-[#777184]">هنوز فعالیتی ثبت نشده است.</p>}</div></article>)}</div>}
        </section>
        <section className="mt-5"><div className="mb-3 flex items-center justify-between"><h2 className="text-xl font-extrabold">پیگیری درخواست‌های تولد</h2><span className="rounded-full bg-[#eeeaff] px-3 py-1 text-sm font-bold text-[#51438e]">{bookings.length.toLocaleString("fa-IR")} درخواست</span></div>
          {bookings.length === 0 ? <div className="rounded-3xl border border-dashed border-[#dcd5ec] bg-white p-8 text-center"><div className="text-4xl">🎂</div><p className="mt-3 font-bold">هنوز درخواستی با این شماره ثبت نشده.</p><Link href="/birthday#booking-wizard" className="mt-4 inline-flex rounded-xl bg-[#6d5bd0] px-4 py-3 text-sm font-bold text-white">ثبت درخواست جشن تولد</Link></div> : <div className="space-y-3">{bookings.map((item) => <article key={item.id} className="rounded-3xl border border-[#eee8f8] bg-white p-5 shadow-sm"><div className="flex flex-wrap items-start justify-between gap-3"><div><p className="text-xs text-[#8a8497]">کد رهگیری</p><p className="mt-1 font-extrabold tracking-wide" dir="ltr">{item.reference_code}</p></div><span className={`rounded-full px-3 py-1.5 text-xs font-bold ${statusStyles[item.status] || "bg-slate-100 text-slate-700"}`}>{item.status_label}</span></div><div className="mt-4 grid grid-cols-2 gap-3 text-sm sm:grid-cols-3"><div><p className="text-xs text-[#8a8497]">پکیج</p><p className="mt-1 font-bold">{item.package_name}</p></div><div><p className="text-xs text-[#8a8497]">تاریخ جشن</p><p className="mt-1 font-bold">{formatDate(item.event_date)}</p></div><div><p className="text-xs text-[#8a8497]">سانس</p><p className="mt-1 font-bold">{item.time_slot}</p></div></div><div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#f0edf5] pt-3"><span className="text-sm font-extrabold text-[#51438e]">{formatMoney(item.total_estimated)}</span><Link href={`/track?code=${encodeURIComponent(item.reference_code)}`} className="text-sm font-bold text-[#6d5bd0] underline underline-offset-4">جزئیات پیگیری</Link></div></article>)}</div>}
        </section>
      </>}
      <div className="mt-6 text-center"><Link href="/track" className="text-sm font-bold text-[#6d5bd0]">پیگیری یک درخواست با کد رهگیری</Link></div>
    </div>
  </main>;
}

function MomentCard({ moment, token }: { moment: CustomerMoment; token: string }) {
  const [src, setSrc] = useState<string | null>(null);
  useEffect(() => {
    let cancelled = false;
    let objectUrl: string | null = null;
    customerPhotoUrl(token, moment.photo_url).then((url) => {
      if (!url) return;
      if (cancelled) URL.revokeObjectURL(url);
      else { objectUrl = url; setSrc(url); }
    });
    return () => { cancelled = true; if (objectUrl) URL.revokeObjectURL(objectUrl); };
  }, [moment.photo_url, token]);
  return <article className="overflow-hidden rounded-3xl border border-[#eee8f8] bg-white shadow-sm">
    <div className="grid h-48 place-items-center bg-[#faf8ff]">{src ? <img src={src} alt={`لبخند ${moment.child_name}`} className="h-full w-full object-cover"/> : <span className="text-3xl">😊</span>}</div>
    <div className="p-4"><p className="text-sm font-extrabold text-[#0f8f72]">{moment.message}</p><p className="mt-1 font-bold">{moment.child_name}</p><p className="mt-1 text-xs text-[#8a8497]">{formatDateTime(moment.created_at)}</p></div>
  </article>;
}
