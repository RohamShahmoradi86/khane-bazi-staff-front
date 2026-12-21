"use client";

import { useMemo, useState } from "react";
import {
  JALALI_MONTHS,
  JALALI_WEEKDAYS,
  formatJalaliDate,
  isoFromJalali,
  jalaliFromISO,
  jalaliMonthLength,
  todayISO,
  toFaDigits,
  weekdayIndexSaturdayFirst,
} from "@/lib/jalali";

type Props = {
  value: string;
  onChange: (iso: string) => void;
  min?: string;
  required?: boolean;
};

export default function JalaliDatePicker({ value, onChange, min, required = false }: Props) {
  const selected = value ? jalaliFromISO(value) : null;
  const today = jalaliFromISO(todayISO());
  const [open, setOpen] = useState(false);
  const [viewYear, setViewYear] = useState(selected?.jy || today?.jy || 1404);
  const [viewMonth, setViewMonth] = useState(selected?.jm || today?.jm || 1);

  const days = useMemo(() => {
    const length = jalaliMonthLength(viewYear, viewMonth);
    const firstISO = isoFromJalali(viewYear, viewMonth, 1);
    const offset = weekdayIndexSaturdayFirst(firstISO);
    return { length, offset };
  }, [viewYear, viewMonth]);

  function shiftMonth(delta: number) {
    let nextMonth = viewMonth + delta;
    let nextYear = viewYear;
    if (nextMonth < 1) {
      nextMonth = 12;
      nextYear -= 1;
    } else if (nextMonth > 12) {
      nextMonth = 1;
      nextYear += 1;
    }
    setViewYear(nextYear);
    setViewMonth(nextMonth);
  }

  function pick(day: number) {
    const iso = isoFromJalali(viewYear, viewMonth, day);
    if (min && iso < min) return;
    onChange(iso);
    setOpen(false);
  }

  return (
    <div className="relative">
      <button
        aria-expanded={open}
        className="flex w-full items-center justify-between rounded-2xl border border-[#eadfce] bg-[#fffaf5] px-4 py-3 text-right"
        onClick={() => {
          const current = value ? jalaliFromISO(value) : jalaliFromISO(todayISO());
          if (current) {
            setViewYear(current.jy);
            setViewMonth(current.jm);
          }
          setOpen((currentOpen) => !currentOpen);
        }}
        type="button"
      >
        <span>{value ? formatJalaliDate(value) : "انتخاب تاریخ شمسی"}</span>
        <span className="material-symbols-outlined text-[#9a3412]">calendar_month</span>
      </button>
      {required && <input className="sr-only" required tabIndex={-1} value={value} readOnly />}
      {open && (
        <div className="absolute z-30 mt-2 w-full min-w-[280px] rounded-3xl border border-[#f0d7a2] bg-white p-3 shadow-lg">
          <div className="mb-3 flex items-center justify-between">
            <button className="rounded-xl bg-[#fff1e4] px-3 py-1 text-[#9a3412]" onClick={() => shiftMonth(-1)} type="button">ماه قبل</button>
            <p className="font-bold text-[#9a3412]">{JALALI_MONTHS[viewMonth - 1]} {toFaDigits(viewYear)}</p>
            <button className="rounded-xl bg-[#fff1e4] px-3 py-1 text-[#9a3412]" onClick={() => shiftMonth(1)} type="button">ماه بعد</button>
          </div>
          <div className="mb-1 grid grid-cols-7 gap-1 text-center text-xs text-[#6b5420]">
            {JALALI_WEEKDAYS.map((day) => <span key={day}>{day}</span>)}
          </div>
          <div className="grid grid-cols-7 gap-1">
            {Array.from({ length: days.offset }).map((_, index) => <span key={`empty-${index}`} />)}
            {Array.from({ length: days.length }).map((_, index) => {
              const day = index + 1;
              const iso = isoFromJalali(viewYear, viewMonth, day);
              const disabled = Boolean(min && iso < min);
              const active = value === iso;
              return (
                <button
                  className={`rounded-xl py-2 text-sm ${active ? "bg-[#d4533e] text-white" : "bg-[#fffaf5] text-[#1b2430]"} disabled:opacity-35`}
                  disabled={disabled}
                  key={iso}
                  onClick={() => pick(day)}
                  type="button"
                >
                  {toFaDigits(day)}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
