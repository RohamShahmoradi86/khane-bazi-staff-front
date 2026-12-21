"use client";

import { useEffect, useState } from "react";
import { getCafeMenu, CafeMenuItem } from "@/lib/api";

const money = (value: number) => `${new Intl.NumberFormat("fa-IR").format(value)} تومان`;

const cafePhotos: Record<string, string> = {
  "DRK-001": "/cafe/water.jpg",
  "DRK-002": "/cafe/juice.jpg",
  "FD-001": "/cafe/sandwich.jpg",
  "SNK-001": "/cafe/fries.jpg",
  "DSR-001": "/cafe/cupcake.jpg",
};

const namePhotos: Record<string, string> = {
  "آب معدنی": cafePhotos["DRK-001"],
  "آبمیوه طبیعی": cafePhotos["DRK-002"],
  "ساندویچ پنیر": cafePhotos["FD-001"],
  "سیب‌زمینی سرخ‌کرده": cafePhotos["SNK-001"],
  "کاپ‌کیک": cafePhotos["DSR-001"],
};

const categoryPhotos: Record<string, string> = {
  "نوشیدنی": cafePhotos["DRK-002"],
  "غذا": cafePhotos["FD-001"],
  "میان‌وعده": cafePhotos["SNK-001"],
  "دسر": cafePhotos["DSR-001"],
};

function cafePhoto(item: CafeMenuItem) {
  return (item.sku && cafePhotos[item.sku]) || namePhotos[item.name] || categoryPhotos[item.category] || cafePhotos["DSR-001"];
}

export default function CafePage() {
  const [items, setItems] = useState<CafeMenuItem[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    getCafeMenu().then(setItems).catch((reason) => setError(reason instanceof Error ? reason.message : "منو بارگذاری نشد."));
  }, []);

  const groups = items.reduce<Record<string, CafeMenuItem[]>>((acc, item) => {
    (acc[item.category] ||= []).push(item);
    return acc;
  }, {});

  return (
    <div className="min-h-screen bg-[#fff6ec] text-[#1b2430]" dir="rtl">
      <main className="mx-auto max-w-3xl px-4 py-8">
        <p className="text-label-sm font-label-sm text-[#0f6f62]">کافه والدین</p>
        <h1 className="mt-2 text-headline-lg font-headline-lg">منوی کافه، همان فهرست صندوق</h1>
        <p className="mt-3 text-body-lg font-body-lg text-[#3e4a5a]">این قیمت‌ها از کالاهای فعال بوفه می‌آیند. صندوق‌دار همان اقلام را به حساب کودک حاضر اضافه می‌کند.</p>
        {error && <p className="mt-4 rounded-2xl bg-[#fff0f2] px-4 py-3 text-[#9c2720]">{error}</p>}
        <div className="mt-6 space-y-6">
          {Object.entries(groups).map(([category, rows]) => (
            <section className="rounded-[1.6rem] bg-white p-5" key={category}>
              <h2 className="text-title-lg font-title-lg text-[#9a3412]">{category}</h2>
              <ul className="mt-3 divide-y divide-[#f3e6d4]">
                {rows.map((item) => (
                  <li className="flex items-center justify-between gap-3 py-3" key={item.id}>
                    <span className="flex items-center gap-3">
                      <img alt={item.name} className="h-12 w-12 rounded-2xl object-cover" src={cafePhoto(item)} />
                      <span className="text-body-lg font-body-lg">{item.name}</span>
                    </span>
                    <b className="text-[#0f6f62]">{item.in_stock ? money(item.price) : "ناموجود"}</b>
                  </li>
                ))}
              </ul>
            </section>
          ))}
          {!error && items.length === 0 && <p className="text-body-md text-[#3e4a5a]">هنوز قلم فعالی در منو نیست.</p>}
        </div>
      </main>
    </div>
  );
}
