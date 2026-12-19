"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { Sparkles, LockKeyhole, Mail, ArrowLeft, ShieldCheck } from "lucide-react";
import { apiUrl } from "@/lib/api";

export default function StaffLoginPage() {
  const router = useRouter();
  const [tenant, setTenant] = useState(process.env.NEXT_PUBLIC_TENANT_SLUG || "demo-playcenter");
  const [email, setEmail] = useState("admin@playcenter.local");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (event: FormEvent) => {
    event.preventDefault(); setError(""); setLoading(true);
    try {
      const response = await fetch(apiUrl("/admin/auth/login"), {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tenant_slug: tenant, email, password }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        const detail = data?.detail;
        const message = typeof detail === "string" ? detail : Array.isArray(detail) ? detail.map((item: { msg?: string }) => item.msg).filter(Boolean).join("، ") : "اطلاعات ورود صحیح نیست.";
        throw new Error(message || "اطلاعات ورود صحیح نیست.");
      }
      localStorage.setItem("playcenter_admin_token", data.access_token);
      router.replace("/");
    } catch (e) {
      setError(e instanceof TypeError ? "ارتباط با سرور برقرار نشد. آدرس API و روشن بودن بک‌اند را بررسی کن." : e instanceof Error ? e.message : "ورود انجام نشد.");
    }
    finally { setLoading(false); }
  };

  return <main className="login-screen" dir="rtl">
    <section className="login-card">
      <div className="brand-mark"><Sparkles size={25}/></div>
      <p className="eyebrow">PLAYCENTER · STAFF</p>
      <h1>ورود به پنل پذیرش</h1>
      <p className="login-copy">برای ثبت ورود کودکان، مدیریت تایمر و تسویه صندوق وارد حساب پرسنل شوید.</p>
      <form className="login-form" onSubmit={submit}>
        <label>شناسه مجموعه<input value={tenant} onChange={e => setTenant(e.target.value)} required /></label>
        <label>ایمیل حساب پرسنل<span className="field-icon"><Mail size={17}/><input type="email" value={email} onChange={e => setEmail(e.target.value)} required dir="ltr" /></span></label>
        <label>رمز عبور<span className="field-icon"><LockKeyhole size={17}/><input type="password" value={password} onChange={e => setPassword(e.target.value)} required dir="ltr" /></span></label>
        {error && <div className="error-message">{error}</div>}
        <button className="primary-button full-button" disabled={loading}>{loading ? "در حال ورود…" : "ورود به پنل"}<ArrowLeft size={17}/></button>
      </form>
      <div className="login-security"><ShieldCheck size={17}/> دسترسی به اطلاعات کودکان فقط برای کاربران واردشده مجاز است.</div>
    </section>
  </main>;
}
