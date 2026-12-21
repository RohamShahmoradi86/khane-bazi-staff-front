"use client";

import { FormEvent, useEffect, useState } from "react";
import { BirthdayPackage, createBookingRequest, getBirthdayPackages, getUnavailableTimeSlots, toLatinDigits } from "@/lib/api";
import JalaliDatePicker from "@/components/JalaliDatePicker";
import { formatJalaliDate, todayISO } from "@/lib/jalali";

const slots = ["10:00-11:30", "12:00-13:30", "14:00-15:30", "16:00-17:30", "18:00-19:30"];
const slotLabels: Record<string, string> = {
  "10:00-11:30": "۱۰:۰۰ تا ۱۱:۳۰",
  "12:00-13:30": "۱۲:۰۰ تا ۱۳:۳۰",
  "14:00-15:30": "۱۴:۰۰ تا ۱۵:۳۰",
  "16:00-17:30": "۱۶:۰۰ تا ۱۷:۳۰",
  "18:00-19:30": "۱۸:۰۰ تا ۱۹:۳۰",
};

export default function SessionBooking({
  packageSlug,
  title,
  lead,
  hidePrice = false,
}: {
  packageSlug: string;
  title: string;
  lead: string;
  hidePrice?: boolean;
}) {
  const [pack, setPack] = useState<BirthdayPackage | null>(null);
  const [missing, setMissing] = useState(false);
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState(slots[0]);
  const [blocked, setBlocked] = useState<string[]>([]);
  const [parentName, setParentName] = useState("");
  const [phone, setPhone] = useState("");
  const [childName, setChildName] = useState("");
  const [error, setError] = useState("");
  const [reference, setReference] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getBirthdayPackages()
      .then((rows) => {
        const found = rows.find((item) => item.slug === packageSlug) || null;
        setPack(found);
        setMissing(!found);
      })
      .catch((reason) => setError(reason instanceof Error ? reason.message : "لیست سانس‌ها بارگذاری نشد."));
  }, [packageSlug]);

  useEffect(() => {
    if (!date) { setBlocked([]); return; }
    getUnavailableTimeSlots(date)
      .then((result) => {
        const nextBlocked = result.unavailable_time_slots || [];
        setBlocked(nextBlocked);
        setSlot((current) => nextBlocked.includes(current) ? (slots.find((item) => !nextBlocked.includes(item)) || current) : current);
      })
      .catch(() => setBlocked([]));
  }, [date]);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setError("");
    setReference("");
    if (!pack) { setError("این سانس هنوز در سیستم مجموعه فعال نشده است."); return; }
    if (blocked.includes(slot)) { setError("این سانس پر شده است. سانس دیگری انتخاب کن."); return; }
    setSaving(true);
    try {
      const result = await createBookingRequest({
        package_slug: pack.slug,
        event_date: date,
        time_slot: slot,
        selected_addons: [],
        parent_name: parentName,
        phone: toLatinDigits(phone),
        child_name: childName || null,
        guest_count: 1,
      });
      setReference(result.reference_code);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "ثبت سانس انجام نشد.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="rounded-[2rem] border border-[#f0d7a2] bg-white p-5 shadow-sm md:p-8">
      <p className="text-label-sm font-label-sm text-[#0f6f62]">رزرو واقعی، متصل به سامانه مجموعه</p>
      <h1 className="mt-2 text-headline-lg-mobile font-headline-lg-mobile text-[#1b2430] md:text-headline-lg md:font-headline-lg">{title}</h1>
      <p className="mt-3 max-w-2xl text-body-lg font-body-lg text-[#3e4a5a]">{lead}</p>
      {pack && (
        <p className="mt-4 rounded-2xl bg-[#fff4e8] px-4 py-3 text-body-md font-body-md text-[#9a3412]">
          {pack.name} · {pack.description}{hidePrice ? "" : ` · ${new Intl.NumberFormat("fa-IR").format(pack.price)} تومان`}
        </p>
      )}
      {missing && <p className="mt-4 rounded-2xl bg-[#fff0f2] px-4 py-3 text-body-md text-[#9c2720]">این مورد در فهرست فعال مجموعه پیدا نشد. بعد از به‌روزرسانی بک‌اند دوباره امتحان کن.</p>}
      <form className="mt-6 grid gap-4 md:grid-cols-2" onSubmit={submit}>
        <label className="grid gap-2 text-label-lg font-label-lg text-[#1b2430]">تاریخ
          <JalaliDatePicker min={todayISO()} onChange={setDate} required value={date} />
        </label>
        <label className="grid gap-2 text-label-lg font-label-lg text-[#1b2430]">سانس
          <select className="rounded-2xl border border-[#eadfce] bg-[#fffaf5] px-4 py-3" onChange={(event) => setSlot(event.target.value)} value={slot}>
            {slots.map((item) => <option disabled={blocked.includes(item)} key={item} value={item}>{slotLabels[item] || item}{blocked.includes(item) ? " · پر شده" : ""}</option>)}
          </select>
        </label>
        <label className="grid gap-2 text-label-lg font-label-lg text-[#1b2430]">نام سرپرست
          <input className="rounded-2xl border border-[#eadfce] bg-[#fffaf5] px-4 py-3" onChange={(event) => setParentName(event.target.value)} required value={parentName} />
        </label>
        <label className="grid gap-2 text-label-lg font-label-lg text-[#1b2430]">موبایل
          <input className="rounded-2xl border border-[#eadfce] bg-[#fffaf5] px-4 py-3" dir="ltr" inputMode="tel" onChange={(event) => setPhone(toLatinDigits(event.target.value))} placeholder="09123456789" required value={phone} />
        </label>
        <label className="grid gap-2 text-label-lg font-label-lg text-[#1b2430] md:col-span-2">نام کودک
          <input className="rounded-2xl border border-[#eadfce] bg-[#fffaf5] px-4 py-3" onChange={(event) => setChildName(event.target.value)} value={childName} />
        </label>
        {error && <p className="rounded-2xl bg-[#fff0f2] px-4 py-3 text-body-md text-[#9c2720] md:col-span-2">{error}</p>}
        {date && <p className="text-body-md text-[#3e4a5a] md:col-span-2">تاریخ انتخاب‌شده: {formatJalaliDate(date)}</p>}
        {reference && <p className="rounded-2xl bg-[#e7f7f1] px-4 py-3 text-body-md text-[#0f6f62] md:col-span-2">درخواست ثبت شد. کد پیگیری: <bdi dir="ltr">{reference}</bdi></p>}
        <button className="rounded-2xl bg-[#d4533e] px-5 py-3 text-label-lg font-label-lg text-white hover:bg-[#b53b28] disabled:opacity-60 md:col-span-2" disabled={saving || missing} type="submit">
          {saving ? "در حال ثبت…" : "ثبت درخواست سانس"}
        </button>
      </form>
    </section>
  );
}
