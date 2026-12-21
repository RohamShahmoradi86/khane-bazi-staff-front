import SessionBooking from "@/components/SessionBooking";

export default function PlayPage() {
  return (
    <div className="min-h-screen bg-[#fff6ec] text-[#1b2430]" dir="rtl">
      <main className="mx-auto max-w-3xl space-y-4 px-4 py-8">
        <SessionBooking
          hidePrice
          lead="با یک رزرو، کودک وارد خانه بازی می‌شود و می‌تواند از استخر توپ، ترامپولین، بازی‌های حرکتی و فضای نرم خردسالان استفاده کند. برای هر وسیله رزرو جدا لازم نیست."
          packageSlug="playhouse"
          title="رزرو ورود به خانه بازی"
        />
      </main>
    </div>
  );
}
