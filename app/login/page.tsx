"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { completeCustomerProfile, requestCustomerOtp, verifyCustomerOtp, CUSTOMER_TOKEN_KEY, toLatinDigits } from "@/lib/api";

type Step = "phone" | "code" | "profile";
type Relation = "father" | "mother" | "neither";

export default function LoginPage() {
  const router = useRouter();
  const [step, setStep] = useState<Step>("phone");
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [fullName, setFullName] = useState("");
  const [relation, setRelation] = useState<Relation>("neither");
  const [setupToken, setSetupToken] = useState("");
  const [demoCode, setDemoCode] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function sendCode() {
    setError("");
    setBusy(true);
    try {
      const result = await requestCustomerOtp(phone);
      setDemoCode(result.demo_code ?? null);
      setStep("code");
    } catch (err) { setError(err instanceof Error ? err.message : "ارسال کد انجام نشد."); }
    finally { setBusy(false); }
  }

  async function confirmCode() {
    setError("");
    setBusy(true);
    try {
      const result = await verifyCustomerOtp(phone, code);
      if (result.profile_required) {
        setSetupToken(result.access_token);
        setStep("profile");
      } else {
        window.localStorage.setItem(CUSTOMER_TOKEN_KEY, result.access_token);
        router.replace("/profile");
      }
    } catch (err) { setError(err instanceof Error ? err.message : "کد تأیید معتبر نیست."); }
    finally { setBusy(false); }
  }

  async function saveProfile() {
    setError("");
    setBusy(true);
    try {
      const result = await completeCustomerProfile(setupToken, fullName, relation);
      window.localStorage.setItem(CUSTOMER_TOKEN_KEY, result.access_token);
      router.replace("/profile");
    } catch (err) { setError(err instanceof Error ? err.message : "ذخیره پروفایل انجام نشد."); }
    finally { setBusy(false); }
  }

  const inputClass = "w-full rounded-2xl border border-[#e6e1f2] bg-white px-4 py-3.5 text-[#29243b] outline-none focus:border-[#7965df] focus:ring-4 focus:ring-[#7965df]/10";
  const buttonClass = "w-full rounded-2xl bg-[#6d5bd0] px-5 py-3.5 font-bold text-white shadow-sm transition hover:bg-[#5846b9] disabled:cursor-not-allowed disabled:opacity-50";

  return (
    <main dir="rtl" className="min-h-screen bg-[#fffaf2] px-4 py-10 text-[#29243b]">
      <div className="mx-auto max-w-md">
        <Link href="/birthday" className="text-sm font-bold text-[#6d5bd0]">← بازگشت به صفحه جشن تولد</Link>
        <section className="mt-5 rounded-[2rem] border border-[#eee8f8] bg-white p-6 shadow-[0_16px_50px_rgba(54,39,100,0.08)] sm:p-8">
          <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#eeeaff] text-3xl">👨‍👩‍👧</div>
          <p className="text-sm font-bold text-[#8676c9]">حساب والدین</p>
          <h1 className="mt-1 text-2xl font-extrabold">{step === "profile" ? "پروفایلت رو کامل کن" : "ورود با شماره موبایل"}</h1>
          <p className="mt-2 text-sm leading-7 text-[#777184]">{step === "phone" ? "شماره موبایلت رو وارد کن تا برای ورود کد تأیید بگیری." : step === "code" ? `کد تأیید پنج‌رقمی رو برای ${phone} وارد کن.` : "برای ساخت حساب، نام و نسبت خودت با کودک رو مشخص کن."}</p>

          {step === "phone" && <div className="mt-6 space-y-4">
            <label className="block text-sm font-bold">شماره موبایل</label>
            <input className={inputClass} dir="ltr" inputMode="tel" autoComplete="tel" placeholder="09123456789" value={phone} onChange={(e) => setPhone(toLatinDigits(e.target.value).replace(/[^\d+]/g, ""))} />
            <button className={buttonClass} disabled={busy || !phone.trim()} onClick={sendCode}>{busy ? "در حال بررسی..." : "دریافت کد تأیید"}</button>
          </div>}

          {step === "code" && <div className="mt-6 space-y-4">
            <label className="block text-sm font-bold">کد تأیید</label>
            <input className={`${inputClass} text-center text-2xl tracking-[0.4em]`} dir="ltr" inputMode="numeric" maxLength={5} placeholder="•••••" value={code} onChange={(e) => setCode(toLatinDigits(e.target.value).replace(/\D/g, "").slice(0, 5))} />
            {demoCode && <p className="rounded-xl bg-[#fff6dd] px-3 py-2 text-sm text-[#8b6515]">کد آزمایشی این نسخه: <strong dir="ltr">{demoCode}</strong></p>}
            <button className={buttonClass} disabled={busy || code.length !== 5} onClick={confirmCode}>{busy ? "در حال تأیید..." : "تأیید و ادامه"}</button>
            <button className="w-full text-sm font-bold text-[#6d5bd0]" onClick={() => { setStep("phone"); setCode(""); }}>ویرایش شماره موبایل</button>
          </div>}

          {step === "profile" && <div className="mt-6 space-y-4">
            <div><label className="mb-2 block text-sm font-bold">نام و نام خانوادگی</label><input className={inputClass} value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="مثلاً سارا محمدی" autoComplete="name" /></div>
            <fieldset><legend className="mb-2 text-sm font-bold">نسبت شما با کودک چیه؟</legend><div className="grid grid-cols-3 gap-2">
              {([ ["father", "پدر", "👨"], ["mother", "مادر", "👩"], ["neither", "هیچ‌کدام", "🙂"] ] as const).map(([value, label, emoji]) => <button key={value} type="button" onClick={() => setRelation(value)} className={`rounded-2xl border p-3 text-sm font-bold transition ${relation === value ? "border-[#7965df] bg-[#eeeaff] text-[#51438e]" : "border-[#eee8f8] bg-white text-[#6e687d]"}`}><span className="mb-1 block text-xl">{emoji}</span>{label}</button>)}
            </div></fieldset>
            <button className={buttonClass} disabled={busy || fullName.trim().length < 2} onClick={saveProfile}>{busy ? "در حال ذخیره..." : "ساخت حساب و ورود"}</button>
          </div>}

          {error && <p role="alert" className="mt-4 rounded-xl bg-red-50 px-3 py-3 text-sm text-red-700">{error}</p>}
          <div className="mt-6 border-t border-[#f0edf5] pt-5 text-center text-sm text-[#777184]">
            کد رهگیری داری؟ <Link href="/track" className="font-bold text-[#6d5bd0]">بدون ورود پیگیری کن</Link>
          </div>
        </section>
        <p className="mt-4 text-center text-xs leading-6 text-[#9690a1]">این نسخه برای آزمایش از کد ثابت استفاده می‌کند و هنوز پیامک واقعی ارسال نمی‌شود.</p>
      </div>
    </main>
  );
}
