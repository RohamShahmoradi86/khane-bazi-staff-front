import SiteMenu from "@/components/SiteMenu";
import MagicMirror from "@/components/MagicMirror";

export default function MirrorPage() {
  return (
    <div className="min-h-screen bg-[#fff6ec] text-[#1b2430]" dir="rtl">
      <SiteMenu />
      <main className="mx-auto max-w-6xl space-y-6 px-4 py-8">
        <section className="grid gap-6 rounded-[2rem] bg-white p-6 md:grid-cols-2 md:p-8">
          <div>
            <p className="text-label-sm font-label-sm text-[#0f6f62]">آینه مجموعه</p>
            <h1 className="mt-2 text-headline-lg-mobile font-headline-lg-mobile md:text-headline-lg md:font-headline-lg">کودک جلوی آینه می‌ایستد و با آن حرف می‌زند</h1>
            <p className="mt-3 text-body-lg font-body-lg text-[#3e4a5a]">آینه جادویی یک آینه دوربین‌دار در سالن است. کودک اسمش را می‌گوید و شخصیتی را که دوست دارد طلب می‌کند. دستیار صوتی جواب می‌دهد و همان لحظه تصویر او داخل آن شخصیت، روی خود آینه، دیده می‌شود.</p>
          </div>
          <ol className="space-y-3 text-body-md font-body-md">
            <li className="rounded-2xl bg-[#fff4d6] px-4 py-3 text-[#8a5a00]">۱. کودک روبه‌روی آینه می‌ایستد و دوربین فقط همان لحظه روشن است.</li>
            <li className="rounded-2xl bg-[#e7f7f1] px-4 py-3 text-[#0f6f62]">۲. با دستیار حرف می‌زند: «می‌خوام فضانورد بشم».</li>
            <li className="rounded-2xl bg-[#e7f4ff] px-4 py-3 text-[#145a94]">۳. چهره‌اش در قاب همان شخصیت می‌ماند تا خودش را ببیند.</li>
          </ol>
        </section>
        <MagicMirror variant="studio" />
      </main>
    </div>
  );
}
