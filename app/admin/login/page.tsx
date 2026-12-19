"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { Sparkles, LockKeyhole, Mail, ArrowLeft } from "lucide-react";

const API_BASE_URL = (process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000/api/v1").replace(/\/$/, "");

export default function AdminLoginPage() {
  const router = useRouter();
  const [tenant, setTenant] = useState(process.env.NEXT_PUBLIC_TENANT_SLUG || "demo-playcenter");
  const [email, setEmail] = useState("admin@playcenter.local");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const submit = async (event: FormEvent) => {
    event.preventDefault(); setError(""); setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/admin/auth/login`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ tenant_slug: tenant, email, password }) });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        const detail = data?.detail;
        const message = typeof detail === "string" ? detail : Array.isArray(detail) ? detail.map((item: { msg?: string }) => item.msg).filter(Boolean).join("، ") : "ورود انجام نشد.";
        throw new Error(message || "ورود انجام نشد.");
      }
      localStorage.setItem("playcenter_admin_token", data.access_token);
      router.replace("/admin");
    } catch (e) { setError(e instanceof Error ? e.message : "ارتباط با سرور برقرار نشد."); }
    finally { setLoading(false); }
  };
  return <main dir="rtl" className="grid min-h-screen place-items-center bg-[#FFFCF6] px-4 py-10 text-[#29263A]">
    <div className="w-full max-w-[440px] rounded-[28px] border border-[#EEE9F5] bg-white p-7 shadow-[0_20px_80px_rgba(71,51,125,0.10)] sm:p-9">
      <div className="mb-8 text-center"><div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-[#7356D8] text-white shadow-lg shadow-[#7356D8]/20"><Sparkles size={27}/></div><h1 className="mt-4 text-2xl font-extrabold">ورود به پنل مدیریت</h1><p className="mt-2 text-sm text-[#928BA2]">مدیریت رزروها، مشتریان و عملیات خانه‌بازی</p></div>
      <form onSubmit={submit} className="space-y-4">
        <label className="block"><span className="mb-2 block text-xs font-bold text-[#716B83]">شناسه مجموعه</span><input value={tenant} onChange={e => setTenant(e.target.value)} required className="w-full rounded-xl border border-[#E8E3F0] px-4 py-3 text-sm outline-none focus:border-[#9A82E8]"/></label>
        <label className="block"><span className="mb-2 block text-xs font-bold text-[#716B83]">ایمیل مدیر</span><span className="relative block"><Mail size={17} className="absolute right-3 top-3.5 text-[#AAA3B6]"/><input type="email" value={email} onChange={e => setEmail(e.target.value)} required className="w-full rounded-xl border border-[#E8E3F0] py-3 pr-10 pl-4 text-left text-sm outline-none focus:border-[#9A82E8]" dir="ltr"/></span></label>
        <label className="block"><span className="mb-2 block text-xs font-bold text-[#716B83]">رمز عبور</span><span className="relative block"><LockKeyhole size={17} className="absolute right-3 top-3.5 text-[#AAA3B6]"/><input type="password" value={password} onChange={e => setPassword(e.target.value)} required className="w-full rounded-xl border border-[#E8E3F0] py-3 pr-10 pl-4 text-left text-sm outline-none focus:border-[#9A82E8]" dir="ltr"/></span></label>
        {error && <p className="rounded-xl bg-[#FFF0F0] px-3 py-2 text-sm text-[#B84755]">{error}</p>}
        <button disabled={loading} className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#7356D8] py-3.5 font-bold text-white transition hover:bg-[#6245C5] disabled:opacity-60">{loading ? "در حال ورود..." : "ورود به پنل"}<ArrowLeft size={17}/></button>
      </form>
      <p className="mt-6 text-center text-[11px] leading-6 text-[#A6A0B0]">حساب نمونه مخصوص اجرای محلی است. قبل از انتشار عمومی، رمز مدیر و کلید امنیتی را تغییر دهید.</p>
    </div>
  </main>;
}
