"use client";

import Link from "next/link";
import { FormEvent, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  BookingAddon,
  BirthdayPackage,
  CUSTOMER_TOKEN_KEY,
  createBookingRequest,
  getBirthdayPackages,
  getBookingAddons,
  getCustomerMe,
  getUnavailableTimeSlots,
  parseCount,
  toLatinDigits,
} from "@/lib/api";
import { birthdayPackageCards, getBirthdayPackageCard } from "@/lib/packages";
import JalaliDatePicker from "@/components/JalaliDatePicker";
import { formatJalaliDate, todayISO } from "@/lib/jalali";

const slots = ["۱۰:۰۰ تا ۱۳:۰۰", "۱۴:۰۰ تا ۱۷:۰۰", "۱۷:۳۰ تا ۲۰:۳۰", "۲۰:۳۰ تا ۲۳:۳۰"];
const toFa = (value: number) => value.toLocaleString("fa-IR");
const THEME_PREFIX = "theme-";

export default function BirthdayBooking() {
  const searchParams = useSearchParams();
  const requestedSlug = searchParams.get("package");
  const [step, setStep] = useState(1);
  const [packages, setPackages] = useState<BirthdayPackage[]>([]);
  const [addons, setAddons] = useState<BookingAddon[]>([]);
  const [slug, setSlug] = useState(getBirthdayPackageCard(requestedSlug).slug);
  const [date, setDate] = useState("");
  const [time, setTime] = useState(slots[1]);
  const [blocked, setBlocked] = useState<string[]>([]);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [themeSlug, setThemeSlug] = useState("theme-classic");
  const [parentName, setParentName] = useState("");
  const [phone, setPhone] = useState("");
  const [childName, setChildName] = useState("");
  const [age, setAge] = useState("");
  const [guests, setGuests] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [reference, setReference] = useState("");

  const card = getBirthdayPackageCard(slug);
  const livePackage = packages.find((item) => item.slug === slug) || null;
  const themeAddons = useMemo(() => addons.filter((item) => item.slug.startsWith(THEME_PREFIX)), [addons]);
  const extraAddons = useMemo(() => addons.filter((item) => !item.slug.startsWith(THEME_PREFIX)), [addons]);
  const selectedTheme = themeAddons.find((item) => item.slug === themeSlug) || null;
  const addonTotal = useMemo(
    () => extraAddons.filter((item) => selectedAddons.includes(item.slug)).reduce((sum, item) => sum + item.price, 0) + (selectedTheme?.price || 0),
    [extraAddons, selectedAddons, selectedTheme],
  );
  const total = (livePackage?.price || 0) + addonTotal;
  const chosenAddonSlugs = selectedTheme ? [selectedTheme.slug, ...selectedAddons] : selectedAddons;

  useEffect(() => {
    const next = getBirthdayPackageCard(requestedSlug).slug;
    setSlug(next);
  }, [requestedSlug]);

  useEffect(() => {
    Promise.all([getBirthdayPackages(), getBookingAddons()])
      .then(([packageRows, addonRows]) => {
        setPackages(packageRows.filter((item) => birthdayPackageCards.some((cardItem) => cardItem.slug === item.slug)));
        setAddons(addonRows);
        const firstTheme = addonRows.find((item) => item.slug.startsWith(THEME_PREFIX));
        if (firstTheme) setThemeSlug((current) => addonRows.some((item) => item.slug === current) ? current : firstTheme.slug);
      })
      .catch((reason) => setError(reason instanceof Error ? reason.message : "فهرست پکیج‌ها بارگذاری نشد."));
  }, []);

  useEffect(() => {
    const token = window.localStorage.getItem(CUSTOMER_TOKEN_KEY);
    if (!token) return;
    getCustomerMe(token).then((profile) => {
      setParentName((current) => current || profile.full_name);
      setPhone((current) => current || profile.phone);
    }).catch(() => undefined);
  }, []);

  useEffect(() => {
    if (!date) { setBlocked([]); return; }
    getUnavailableTimeSlots(date)
      .then((result) => {
        const nextBlocked = result.unavailable_time_slots || [];
        setBlocked(nextBlocked);
        setTime((current) => nextBlocked.includes(current) ? (slots.find((item) => !nextBlocked.includes(item)) || "") : current);
      })
      .catch(() => setBlocked([]));
  }, [date]);

  function goNext() {
    setError("");
    if (step === 1 && !livePackage) { setError("این پکیج الان در سامانه فعال نیست."); return; }
    if (step === 2 && !date) { setError("تاریخ جشن را انتخاب کن."); return; }
    if (step === 2 && !time) { setError("سانس زمانی را انتخاب کن."); return; }
    if (step === 3 && themeAddons.length > 0 && !selectedTheme) { setError("تم جشن را انتخاب کن."); return; }
    if (step === 4) {
      if (!parentName.trim() || !phone.trim()) { setError("نام والد و شماره موبایل را وارد کن."); return; }
      const guestCount = guests ? parseCount(guests) : null;
      if (guestCount !== null && livePackage && guestCount > livePackage.max_children) {
        setError(`تعداد مهمان این پکیج حداکثر ${toFa(livePackage.max_children)} کودک است.`);
        return;
      }
    }
    setStep((current) => Math.min(5, current + 1));
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    setError("");
    if (!livePackage) { setError("پکیج انتخاب‌شده معتبر نیست."); return; }
    setSaving(true);
    try {
      const guestCount = guests ? parseCount(guests) : null;
      const result = await createBookingRequest({
        package_slug: livePackage.slug,
        event_date: date,
        time_slot: time,
        selected_addons: chosenAddonSlugs,
        parent_name: parentName.trim(),
        phone: toLatinDigits(phone),
        child_name: childName.trim() || null,
        child_age: age.trim() || null,
        guest_count: guestCount,
        notes: notes.trim() || null,
      });
      setReference(result.reference_code);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "ثبت درخواست انجام نشد.");
    } finally {
      setSaving(false);
    }
  }

  if (reference) {
    return (
      <section className="rounded-[2rem] bg-white p-6 text-center shadow-sm md:p-8">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#e7f7f1] text-[#0f6f62]">
          <span className="material-symbols-outlined text-[36px]">check_circle</span>
        </div>
        <h1 className="mt-4 text-headline-sm font-headline-sm">درخواست جشن ثبت شد</h1>
        <p className="mt-2 text-body-md text-[#3e4a5a]">برای هماهنگی نهایی باهات تماس می‌گیریم.</p>
        <p className="mt-3 text-body-md">کد پیگیری: <bdi className="font-bold text-[#9a3412]" dir="ltr">{reference}</bdi></p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <Link className="rounded-2xl bg-[#d4533e] px-5 py-3 text-white" href="/track">پیگیری با کد</Link>
          <Link className="rounded-2xl bg-[#fff1e4] px-5 py-3 text-[#9a3412]" href="/profile">پنل والدین</Link>
        </div>
      </section>
    );
  }

  return (
    <section className="rounded-[2rem] bg-white p-5 shadow-sm md:p-8">
      <p className="text-label-sm font-label-sm text-[#9a3412]">رزرو جشن تولد</p>
      <h1 className="mt-2 text-headline-lg-mobile font-headline-lg-mobile md:text-headline-lg md:font-headline-lg">برنامه‌ریزی جشن {card.name}</h1>
      <p className="mt-2 text-body-md text-[#3e4a5a]">موارد همین پکیج در رزرو لحاظ می‌شود. مبلغ نهایی بعد از تکمیل اطلاعات و قبل از ثبت نمایش داده می‌شود.</p>
      <div className="mt-5 h-2 overflow-hidden rounded-full bg-[#fff1e4]">
        <div className="h-full rounded-full bg-[#d4533e] transition-all" style={{ width: `${step * 20}%` }} />
      </div>
      <p className="mt-2 text-label-sm text-[#6b5420]">مرحله {toFa(step)} از ۵</p>

      <form className="mt-6 space-y-5" onSubmit={step === 5 ? submit : (event) => { event.preventDefault(); goNext(); }}>
        {step === 1 && (
          <div className="space-y-4">
            <div className="grid gap-3 md:grid-cols-3">
              {birthdayPackageCards.map((item) => (
                <button
                  className={`rounded-2xl border p-4 text-right ${slug === item.slug ? "border-[#d4533e] bg-[#fff1e4]" : "border-[#f0d7a2] bg-[#fffaf5]"}`}
                  key={item.slug}
                  onClick={() => setSlug(item.slug)}
                  type="button"
                >
                  <p className="font-bold">{item.name}</p>
                  <p className="mt-1 text-sm text-[#3e4a5a]">{item.duration} · {item.guests}</p>
                </button>
              ))}
            </div>
            <div className="rounded-2xl bg-[#fff8e8] p-4">
              <h2 className="font-title-md font-title-md">در این رزرو لحاظ می‌شود</h2>
              <ul className="mt-3 space-y-2 text-body-md text-[#3e4a5a]">
                {card.includes.map((item) => (
                  <li className="flex items-center gap-2" key={item}>
                    <span className="material-symbols-outlined text-[20px] text-[#0f6f62]">check_circle</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="grid gap-4 md:grid-cols-2">
            <label className="grid gap-2 text-label-lg font-label-lg">تاریخ جشن
              <JalaliDatePicker min={todayISO()} onChange={setDate} required value={date} />
            </label>
            <div className="grid gap-2">
              <p className="text-label-lg font-label-lg">سانس زمانی</p>
              <div className="grid grid-cols-2 gap-2">
                {slots.map((item) => (
                  <button
                    className={`rounded-2xl px-3 py-3 text-sm ${time === item ? "bg-[#d4533e] text-white" : "bg-[#fff1e4] text-[#9a3412]"} disabled:opacity-50`}
                    disabled={blocked.includes(item)}
                    key={item}
                    onClick={() => setTime(item)}
                    type="button"
                  >
                    {item}{blocked.includes(item) ? " · پر" : ""}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-5">
            <div className="space-y-3">
              <h2 className="font-title-md font-title-md">انتخاب تم تولد</h2>
              <p className="text-body-md text-[#3e4a5a]">هر تم مقدار مشخصی به قیمت جشن اضافه می‌کند.</p>
              {themeAddons.map((item) => (
                <button
                  className={`flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-right ${themeSlug === item.slug ? "border-[#d4533e] bg-[#fff1e4]" : "border-[#f0d7a2] bg-[#fffaf5]"}`}
                  key={item.slug}
                  onClick={() => setThemeSlug(item.slug)}
                  type="button"
                >
                  <span>
                    <span className="block font-bold">{item.name}</span>
                    <span className="mt-1 block text-sm text-[#3e4a5a]">{item.description}</span>
                  </span>
                  <span className="shrink-0 text-sm font-bold text-[#9a3412]">
                    {item.price > 0 ? `+ ${toFa(item.price)} تومان` : "بدون هزینه اضافه"}
                  </span>
                </button>
              ))}
              {selectedTheme && (
                <p className="rounded-2xl bg-[#fff8e8] px-4 py-3 text-body-md text-[#9a3412]">
                  با انتخاب {selectedTheme.name}، {selectedTheme.price > 0 ? `${toFa(selectedTheme.price)} تومان به قیمت اضافه می‌شود.` : "هزینه اضافه‌ای به قیمت جشن نمی‌آید."}
                </p>
              )}
            </div>
            <div className="space-y-3">
              <p className="text-body-md text-[#3e4a5a]">اگر مورد اضافه‌ای می‌خواهی انتخاب کن. قیمت این موارد در مرحله آخر نمایش داده می‌شود.</p>
              {extraAddons.map((item) => (
                <label className="flex cursor-pointer items-center justify-between rounded-2xl bg-[#fffaf5] px-4 py-3" key={item.slug}>
                  <span>{item.name}</span>
                  <input
                    checked={selectedAddons.includes(item.slug)}
                    onChange={(event) => setSelectedAddons((current) => event.target.checked ? [...current, item.slug] : current.filter((slugItem) => slugItem !== item.slug))}
                    type="checkbox"
                  />
                </label>
              ))}
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="grid gap-4 md:grid-cols-2">
            <label className="grid gap-2">نام والدین
              <input className="rounded-2xl border border-[#eadfce] bg-[#fffaf5] px-4 py-3" onChange={(event) => setParentName(event.target.value)} required value={parentName} />
            </label>
            <label className="grid gap-2">شماره موبایل
              <input className="rounded-2xl border border-[#eadfce] bg-[#fffaf5] px-4 py-3" dir="ltr" onChange={(event) => setPhone(toLatinDigits(event.target.value))} required value={phone} />
            </label>
            <label className="grid gap-2">نام کودک
              <input className="rounded-2xl border border-[#eadfce] bg-[#fffaf5] px-4 py-3" onChange={(event) => setChildName(event.target.value)} value={childName} />
            </label>
            <label className="grid gap-2">سن کودک
              <input className="rounded-2xl border border-[#eadfce] bg-[#fffaf5] px-4 py-3" onChange={(event) => setAge(event.target.value)} value={age} />
            </label>
            <label className="grid gap-2 md:col-span-2">تعداد مهمان‌ها
              <input className="rounded-2xl border border-[#eadfce] bg-[#fffaf5] px-4 py-3" inputMode="numeric" onChange={(event) => setGuests(event.target.value)} value={guests} />
            </label>
            <label className="grid gap-2 md:col-span-2">توضیحات
              <textarea className="rounded-2xl border border-[#eadfce] bg-[#fffaf5] px-4 py-3" onChange={(event) => setNotes(event.target.value)} rows={3} value={notes} />
            </label>
          </div>
        )}

        {step === 5 && (
          <div className="space-y-3 rounded-2xl bg-[#fff8e8] p-4 text-body-md">
            <p>پکیج: <b>{card.name}</b></p>
            <ul className="list-disc pr-5 text-[#3e4a5a]">
              {card.includes.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <p>زمان: <b>{formatJalaliDate(date)} · {time}</b></p>
            <p>تم جشن: <b>{selectedTheme ? `${selectedTheme.name} (${selectedTheme.price > 0 ? `+ ${toFa(selectedTheme.price)} تومان` : "بدون هزینه اضافه"})` : "انتخاب نشده"}</b></p>
            <p>خدمات اضافه: <b>{selectedAddons.length ? extraAddons.filter((item) => selectedAddons.includes(item.slug)).map((item) => item.name).join("، ") : "ندارد"}</b></p>
            <p>نام والد: <b>{parentName}</b></p>
            <p className="text-title-md font-title-md text-[#9a3412]">مبلغ قابل پرداخت: {toFa(total)} تومان</p>
          </div>
        )}

        {error && <p className="rounded-2xl bg-[#fff0f2] px-4 py-3 text-[#9c2720]" role="alert">{error}</p>}

        <div className="flex gap-2">
          {step > 1 && <button className="w-1/3 rounded-2xl bg-[#fff1e4] py-3 text-[#9a3412]" onClick={() => { setError(""); setStep((current) => current - 1); }} type="button">قبلی</button>}
          <button className="flex-1 rounded-2xl bg-[#d4533e] py-3 text-white disabled:opacity-60" disabled={saving} type="submit">
            {step === 5 ? (saving ? "در حال ثبت..." : "ثبت درخواست رزرو") : "مرحله بعد"}
          </button>
        </div>
      </form>
    </section>
  );
}
