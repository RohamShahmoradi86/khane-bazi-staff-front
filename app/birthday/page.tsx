import Link from "next/link";
import { birthdayPackageCards } from "@/lib/packages";

export default function BirthdayPage() {
  return (
    <div className="min-h-screen bg-[#fff6ec] text-[#1b2430]" dir="rtl">
      <main className="mx-auto max-w-7xl space-y-10 px-4 py-8 md:px-6">
        <section className="overflow-hidden rounded-3xl bg-white shadow-sm">
          <div className="grid items-center lg:grid-cols-2">
            <div className="space-y-4 p-6 md:p-10">
              <span className="inline-flex rounded-full bg-[#fff1e4] px-3 py-1 text-label-sm font-label-sm text-[#9a3412]">جشن تولد کوچولو</span>
              <h1 className="text-display-lg-mobile font-display-lg-mobile md:text-display-lg md:font-display-lg">یه روز پر از خنده برای تولد کوچولوت</h1>
              <p className="text-body-lg font-body-lg text-[#3e4a5a]">
                پکیج را انتخاب کن تا همان موارد داخل کارت، در صفحه رزرو جشن لحاظ شود. قیمت بعد از تکمیل اطلاعات و قبل از ثبت نمایش داده می‌شود.
              </p>
              <Link className="inline-flex rounded-2xl bg-[#d4533e] px-5 py-3 text-white" href="/birthday/reserve?package=special">شروع رزرو جشن</Link>
            </div>
            <img
              alt="سالن جشن تولد کودک با بادکنک‌های رنگی"
              className="h-64 w-full object-cover lg:h-full"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAcAROyy6U4O4atCUEyLXRn2y5H7-3CWH3mRXkZYcV0DSgrA3mSzHpLadhNhg86Vu_ubGLknHd4-SOQDSgXag4yF6c0d8MTd3xmMb8sKD2oRVpnDFPI7yi4YxQbI8GDl5DF4v5pszOKveSdfBdn0i40Z1IXHxacgaYLtZTzHjzivE2vsMjxtqA-iBX0HQBDUC0KuYpoWMRT8sYeGsICnFNQ25yBGoGEcJWa5E6y7lH9"
            />
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-headline-lg-mobile font-headline-lg-mobile">پکیج‌های جشن تولد</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {birthdayPackageCards.map((item) => (
              <Link
                className={`flex flex-col rounded-3xl bg-white p-6 shadow-sm transition hover:-translate-y-0.5 ${item.popular ? "ring-2 ring-[#d4533e]" : ""}`}
                href={`/birthday/reserve?package=${item.slug}`}
                key={item.slug}
              >
                {item.popular && <span className="mb-3 self-start rounded-full bg-[#fff1e4] px-3 py-1 text-label-sm text-[#9a3412]">محبوب خانواده‌ها</span>}
                <h3 className="text-headline-sm font-headline-sm">{item.name}</h3>
                <p className="mt-2 text-body-md text-[#3e4a5a]">{item.summary}</p>
                <p className="mt-3 text-label-lg text-[#9a3412]">{item.duration} · {item.guests}</p>
                <ul className="mt-4 flex-1 space-y-2 text-body-md text-[#3e4a5a]">
                  {item.includes.map((feature) => (
                    <li className="flex items-start gap-2" key={feature}>
                      <span className="material-symbols-outlined text-[20px] text-[#0f6f62]">check_circle</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <span className="mt-5 rounded-2xl bg-[#d4533e] py-3 text-center text-white">انتخاب و رزرو این پکیج</span>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
