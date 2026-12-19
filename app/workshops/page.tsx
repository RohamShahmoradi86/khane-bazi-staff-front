import SiteMenu from "@/components/SiteMenu";
import SessionBooking from "@/components/SessionBooking";

const days = [
  { day: "شنبه", title: "نقاشی با رنگ انگشتی", age: "۳ تا ۶ سال" },
  { day: "دوشنبه", title: "سفال نرم", age: "۵ تا ۸ سال" },
  { day: "چهارشنبه", title: "نمایش عروسکی", age: "۴ تا ۱۰ سال" },
];

export default function WorkshopsPage() {
  return (
    <div className="min-h-screen bg-[#fff6ec] text-[#1b2430]" dir="rtl">
      <SiteMenu />
      <main className="mx-auto grid max-w-5xl gap-6 px-4 py-8 lg:grid-cols-5">
        <section className="rounded-[1.6rem] bg-white p-5 lg:col-span-2">
          <p className="text-label-sm font-label-sm text-[#145a94]">تقویم ثابت هفته</p>
          <h1 className="mt-2 text-headline-sm font-headline-sm">کارگاه‌های خلاقیت</h1>
          <ul className="mt-4 space-y-3">
            {days.map((item) => (
              <li className="rounded-2xl bg-[#e7f4ff] px-4 py-3" key={item.day}>
                <b>{item.day}</b>
                <p className="text-body-md font-body-md text-[#145a94]">{item.title} · {item.age}</p>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-body-md font-body-md text-[#3e4a5a]">رنگ‌ها غیرسمی‌اند و مربی هنر کودک در سالن می‌ماند. ثبت‌نام از فرم کنار صفحه در سامانه ذخیره می‌شود.</p>
        </section>
        <div className="lg:col-span-3">
          <SessionBooking
            lead="یک جای خالی در سانس کارگاه را برای کودک نگه می‌داریم. اگر آن ساعت پر باشد، فرم همان را نشان می‌دهد."
            packageSlug="workshop-art"
            title="ثبت‌نام کارگاه"
          />
        </div>
      </main>
    </div>
  );
}
