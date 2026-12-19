import Link from "next/link";
import SiteMenu from "@/components/SiteMenu";

const items = [
  { title: "اتاق مادر و کودک", text: "صندلی شیردهی، میز تعویض و سینک کوتاه، کنار سرویس همکف.", tone: "bg-[#e7f7f1] text-[#0f6f62]" },
  { title: "پارکینگ کالسکه", text: "جای کالسکه کنار ورودی است و مسیر تا سالن بدون پله است.", tone: "bg-[#fff4d6] text-[#8a5a00]" },
  { title: "دسترسی ویلچر", text: "آسانسور تا سالن بازی و عرض درها برای ویلچر و کالسکه باز است.", tone: "bg-[#e7f4ff] text-[#145a94]" },
  { title: "پارکینگ خودرو", text: "پارکینگ مجموعه در حیاط پشتی است. ورود از کوچه شرقی، ظرفیت حدود بیست خودرو.", tone: "bg-[#fff1e8] text-[#9a3412]" },
];

export default function VisitPage() {
  return (
    <div className="min-h-screen bg-[#fff6ec] text-[#1b2430]" dir="rtl">
      <SiteMenu />
      <main className="mx-auto max-w-4xl px-4 py-8">
        <p className="text-label-sm font-label-sm text-[#9a3412]">قبل از آمدن</p>
        <h1 className="mt-2 text-headline-lg font-headline-lg">امکانات رفاهی خانواده</h1>
        <p className="mt-3 max-w-2xl text-body-lg font-body-lg text-[#3e4a5a]">همه‌روزه از ۱۰ تا ۲۲ باز است. یک همراه برای هر کودک رایگان است و از کافه سالن بازی دیده می‌شود.</p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {items.map((item) => (
            <article className={`rounded-[1.5rem] p-5 ${item.tone}`} key={item.title}>
              <h2 className="text-title-lg font-title-lg">{item.title}</h2>
              <p className="mt-2 text-body-md font-body-md">{item.text}</p>
            </article>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <a className="rounded-2xl bg-[#d4533e] px-5 py-3 text-white" href="tel:02188776655">تماس برای هماهنگی دسترسی</a>
          <Link className="rounded-2xl bg-white px-5 py-3 text-[#9a3412]" href="/contact">پیام به مجموعه</Link>
        </div>
      </main>
    </div>
  );
}
