"use client";

import { Suspense } from "react";
import BirthdayBooking from "@/components/BirthdayBooking";

export default function BirthdayReservePage() {
  return (
    <div className="min-h-screen bg-[#fff6ec] text-[#1b2430]" dir="rtl">
      <main className="mx-auto max-w-3xl px-4 py-8">
        <Suspense fallback={<p>در حال آماده‌سازی فرم رزرو جشن…</p>}>
          <BirthdayBooking />
        </Suspense>
      </main>
    </div>
  );
}
