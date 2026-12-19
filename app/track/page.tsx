"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { toLatinDigits, trackBooking, type BookingTracking } from "@/lib/api";

const formatDate = (value: string) => new Intl.DateTimeFormat("fa-IR-u-ca-persian", { year: "numeric", month: "long", day: "numeric" }).format(new Date(`${value}T12:00:00`));
const statusStyles: Record<string, string> = { pending: "bg-amber-50 text-amber-800", confirmed: "bg-emerald-50 text-emerald-800", rejected: "bg-red-50 text-red-700", cancelled: "bg-slate-100 text-slate-700" };

export default function TrackPage() {
  const [code, setCode] = useState("");
  const [result, setResult] = useState<BookingTracking | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => { const params = new URLSearchParams(window.location.search); const initial = params.get("code"); if (initial) { setCode(initial); void search(initial); } }, []);

  async function search(value = code) {
    const cleaned = toLatinDigits(value).trim().toUpperCase();
    if (!cleaned) { setError("کد رهگیری رو وارد کن."); return; }
    setLoading(true); setError(""); setResult(null);
    try { setResult(await trackBooking(cleaned)); }
    catch (err) { setError(err instanceof Error ? err.message : "پیگیری انجام نشد."); }
    finally { setLoading(false); }
  }

  function submit(event: FormEvent<HTMLFormElement>) { event.preventDefault(); void search(); }

  return <main dir="rtl" className="min-h-screen bg-[#fffaf2] px-4 py-10 text-[#29243b]">
    <div className="mx-auto max-w-xl">
      <div className="flex items-center justify-between"><Link href="/birthday" className="text-sm font-bold text-[#6d5bd0]">← صفحه اصلی</Link><Link href="/login" className="text-sm font-bold text-[#6d5bd0]">ورود والدین</Link></div>
      <section className="mt-6 rounded-[2rem] border border-[#eee8f8] bg-white p-6 shadow-[0_16px_50px_rgba(54,39,100,0.08)] sm:p-8">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#eeeaff] text-3xl">🔎</div>
        <h1 className="mt-4 text-2xl font-extrabold">پیگیری درخواست جشن تولد</h1>
        <p className="mt-2 text-sm leading-7 text-[#777184]">کد رهگیری‌ای که بعد از ثبت درخواست دریافت کردی وارد کن. برای این روش نیازی به ورود یا ساخت حساب نیست.</p>
        <form onSubmit={submit} className="mt-6 space-y-3"><label className="block text-sm font-bold">کد رهگیری</label><input className="w-full rounded-2xl border border-[#e6e1f2] bg-white px-4 py-4 text-center font-extrabold tracking-widest text-[#29243b] outline-none focus:border-[#7965df] focus:ring-4 focus:ring-[#7965df]/10" dir="ltr" placeholder="PC-261213-ABC123" value={code} onChange={(e) => setCode(toLatinDigits(e.target.value).toUpperCase())} /><button disabled={loading || !code.trim()} className="w-full rounded-2xl bg-[#6d5bd0] px-5 py-3.5 font-bold text-white disabled:opacity-50">{loading ? "در حال دریافت وضعیت..." : "پیگیری درخواست"}</button></form>
        {error && <p role="alert" className="mt-4 rounded-xl bg-red-50 px-3 py-3 text-sm text-red-700">{error}</p>}
        {result && <article className="mt-6 rounded-3xl border border-[#e7e1f3] bg-[#faf8ff] p-5"><div className="flex flex-wrap items-start justify-between gap-3"><div><p className="text-xs text-[#8a8497]">کد رهگیری</p><p className="mt-1 font-extrabold tracking-wide" dir="ltr">{result.reference_code}</p></div><span className={`rounded-full px-3 py-1.5 text-xs font-bold ${statusStyles[result.status] || "bg-slate-100 text-slate-700"}`}>{result.status_label}</span></div><div className="mt-5 grid grid-cols-2 gap-4 text-sm"><div><p className="text-xs text-[#8a8497]">پکیج انتخابی</p><p className="mt-1 font-bold">{result.package_name}</p></div><div><p className="text-xs text-[#8a8497]">تاریخ جشن</p><p className="mt-1 font-bold">{formatDate(result.event_date)}</p></div><div><p className="text-xs text-[#8a8497]">سانس</p><p className="mt-1 font-bold">{result.time_slot}</p></div><div><p className="text-xs text-[#8a8497]">مبلغ برآوردی</p><p className="mt-1 font-bold">{result.total_estimated.toLocaleString("fa-IR")} تومان</p></div></div><p className="mt-5 border-t border-[#e9e3f4] pt-3 text-xs leading-6 text-[#777184]">آخرین بروزرسانی وضعیت: {new Intl.DateTimeFormat("fa-IR-u-ca-persian", { dateStyle: "medium", timeStyle: "short" }).format(new Date(result.updated_at))}</p></article>}
      </section>
      <p className="mt-5 text-center text-xs text-[#9690a1]">کد رهگیری را نزد خودت نگه دار؛ هر شخصی که این کد را داشته باشد می‌تواند وضعیت کلی درخواست را ببیند.</p>
    </div>
  </main>;
}
