"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import SiteMenu from "@/components/SiteMenu";
import SessionBooking from "@/components/SessionBooking";

function PlayBooking() {
  const zone = useSearchParams().get("zone");
  const active = zone === "move";
  return (
    <SessionBooking
      lead={active
        ? "ترامپولین و مسیر حرکتی برای کودکانی که می‌خواهند انرژی‌شان را در یک سانس مشخص خالی کنند. ظرفیت همان سانس در سامانه چک می‌شود."
        : "استخر توپ و فضای نرم خردسالان. بعد از ثبت، کد پیگیری می‌گیری و مجموعه ظرفیت را تأیید می‌کند."}
      packageSlug={active ? "play-move" : "play-ball"}
      title={active ? "سانس بازی حرکتی" : "سانس استخر توپ"}
    />
  );
}

export default function PlayPage() {
  return (
    <div className="min-h-screen bg-[#fff6ec] text-[#1b2430]" dir="rtl">
      <SiteMenu />
      <main className="mx-auto max-w-3xl space-y-4 px-4 py-8">
        <div className="flex gap-2">
          <Link className="rounded-full bg-white px-4 py-2 text-label-lg font-label-lg" href="/play">استخر توپ</Link>
          <Link className="rounded-full bg-[#e7f4ff] px-4 py-2 text-label-lg font-label-lg text-[#145a94]" href="/play?zone=move">بازی حرکتی</Link>
        </div>
        <Suspense fallback={<p>در حال آماده‌سازی فرم سانس…</p>}>
          <PlayBooking />
        </Suspense>
      </main>
    </div>
  );
}
