"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type SpeechListener = {
  lang: string;
  interimResults: boolean;
  onstart: (() => void) | null;
  onend: (() => void) | null;
  onerror: (() => void) | null;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  start: () => void;
};

declare global {
  interface Window {
    SpeechRecognition?: new () => SpeechListener;
    webkitSpeechRecognition?: new () => SpeechListener;
  }
}

type Look = {
  id: string;
  label: string;
  wish: string;
  sky: string;
  glow: string;
  words: string[];
};

const LOOKS: Look[] = [
  { id: "astro", label: "فضانورد", wish: "فضانورد کهکشان بازی", words: ["فضانورد", "فضا"], sky: "linear-gradient(180deg,#16306e 0%,#2f6fe0 58%,#f2b84b 100%)", glow: "#9ec0ff" },
  { id: "dino", label: "دایناسور", wish: "دایناسور مهربون جنگل", words: ["دایناسور", "داینا"], sky: "linear-gradient(180deg,#e7f8d8 0%,#3ea34a 55%,#1f6b34 100%)", glow: "#b6f0a2" },
  { id: "hero", label: "ابرقهرمان", wish: "ابرقهرمان شهر رنگی", words: ["ابرقهرمان", "قهرمان"], sky: "linear-gradient(160deg,#e85d4c 0%,#f0b429 46%,#2f6fe0 100%)", glow: "#ffe08a" },
  { id: "sea", label: "پری دریایی", wish: "پری دریایی خلیج حباب‌ها", words: ["پری", "دریایی"], sky: "linear-gradient(180deg,#e5f8ff 0%,#2aa4c8 50%,#145a86 100%)", glow: "#b7f3ff" },
  { id: "lion", label: "شیر شجاع", wish: "شیر شجاع دشت آفتابی", words: ["شیر"], sky: "linear-gradient(180deg,#ffe7a3 0%,#e08a2f 52%,#a35218 100%)", glow: "#ffe3a1" },
  { id: "robot", label: "ربات", wish: "ربات بامزه کارگاه رویا", words: ["ربات"], sky: "linear-gradient(180deg,#f4efff 0%,#7c6ad8 48%,#3d348f 100%)", glow: "#ddd4ff" },
];

export default function MagicMirror({ variant = "intro" }: { variant?: "intro" | "studio" }) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [lookId, setLookId] = useState(LOOKS[0].id);
  const [childName, setChildName] = useState("");
  const [cameraOn, setCameraOn] = useState(false);
  const [cameraError, setCameraError] = useState("");
  const [listening, setListening] = useState(false);
  const [heard, setHeard] = useState("");
  const [voiceError, setVoiceError] = useState("");
  const look = LOOKS.find((item) => item.id === lookId) ?? LOOKS[0];
  const displayName = childName.trim() || "کوچولو";

  const stopCamera = () => {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    if (videoRef.current) videoRef.current.srcObject = null;
    setCameraOn(false);
  };

  const startCamera = async () => {
    setCameraError("");
    if (!navigator.mediaDevices?.getUserMedia) {
      setCameraError("این مرورگر دوربین را باز نمی‌کند. شخصیت را همین‌جا انتخاب کن تا پیش‌نمایش آینه را ببینی.");
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user", width: { ideal: 1280 }, height: { ideal: 960 } },
        audio: false,
      });
      streamRef.current = stream;
      setCameraOn(true);
    } catch {
      setCameraError("دوربین اجازه نداد. پیش‌نمایش بدون دوربین هنوز شخصیت را نشان می‌دهد و تصویری ذخیره نمی‌شود.");
    }
  };

  useEffect(() => {
    if (!cameraOn || !videoRef.current || !streamRef.current) return;
    videoRef.current.srcObject = streamRef.current;
    void videoRef.current.play().catch(() => {
      setCameraError("تصویر دوربین پخش نشد. اجازه دوربین را در مرورگر بررسی کن.");
      stopCamera();
    });
  }, [cameraOn]);

  useEffect(() => () => {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    window.speechSynthesis?.cancel();
  }, []);

  const speak = (text: string) => {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "fa-IR";
    window.speechSynthesis.speak(utterance);
  };

  const applyVoice = (transcript: string) => {
    setHeard(transcript);
    const nameMatch = transcript.match(/اسم(?:م|ش)?\s+([^\s]+)/);
    if (nameMatch?.[1]) setChildName(nameMatch[1]);
    const found = LOOKS.find((item) => item.words.some((word) => transcript.includes(word)));
    const name = nameMatch?.[1] || childName.trim() || "کوچولو";
    if (found) {
      setLookId(found.id);
      speak(`${name}، سلام. حالا شدی ${found.label}. خودت را در آینه ببین.`);
      return;
    }
    speak(`${name}، بگو می‌خواهی فضانورد، دایناسور، ابرقهرمان، پری دریایی، شیر یا ربات شوی.`);
  };

  const listen = () => {
    setVoiceError("");
    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Recognition) {
      setVoiceError("این مرورگر گفتار را به متن تبدیل نمی‌کند. شخصیت را با دکمه‌ها انتخاب کن.");
      return;
    }
    const recognition = new Recognition();
    recognition.lang = "fa-IR";
    recognition.interimResults = false;
    recognition.onstart = () => setListening(true);
    recognition.onend = () => setListening(false);
    recognition.onerror = () => {
      setListening(false);
      setVoiceError("صدا شنیده نشد. دوباره دکمه را بزن و نزدیک آینه حرف بزن.");
    };
    recognition.onresult = (event) => {
      const transcript = event.results[0]?.[0]?.transcript || "";
      if (transcript) applyVoice(transcript);
    };
    recognition.start();
  };

  return (
    <section className="relative overflow-hidden rounded-[2rem] bg-[#fff8ee] p-5 md:p-8 lg:p-10" id="mirror">
      <div className="pointer-events-none absolute -left-16 -top-16 h-48 w-48 rounded-full bg-[#FFCA58]/40 blur-2xl" />
      <div className="pointer-events-none absolute -bottom-20 -right-10 h-56 w-56 rounded-full bg-fresh-mint/25 blur-2xl" />
      <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-5">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#fff4d6] px-3 py-1 text-label-sm font-label-sm text-[#8a5a00]">
            <span className="material-symbols-outlined text-[16px]">auto_awesome</span>
            {variant === "studio" ? "آینه و دستیار صوتی" : "معرفی آینه مجموعه"}
          </span>
          <h2 className="text-headline-lg-mobile font-headline-lg-mobile text-[#1b2430] md:text-headline-lg md:font-headline-lg">
            {variant === "studio" ? "حرف بزن تا آینه شخصیتت را نشان بدهد" : "آینه جادویی سالن، جایی که کودک خودش را در یک شخصیت می‌بیند"}
          </h2>
          <p className="text-body-lg font-body-lg text-[#3e4a5a]">
            {variant === "studio"
              ? "کودک جلوی آینه می‌ایستد، با دستیار صوتی حرف می‌زند و همان‌جا تصویر خودش را داخل شخصیت انتخابی می‌بیند. دوربین فقط روی این دستگاه می‌ماند."
              : "در سالن، کودک روبه‌روی آینه می‌ایستد و با دستیار صوتی می‌گوید می‌خواهد چه کسی شود. این بخش معرفی همان تجربه است و دوربین برای امتحان همین‌جا روشن می‌شود."}
          </p>
          <ul className="space-y-2 text-body-md font-body-md text-on-surface">
            <li className="flex items-start gap-2"><span className="material-symbols-outlined text-[20px] text-[#116b54]">photo_camera</span><span>دوربین آینه فقط برای همان لحظه روشن می‌شود.</span></li>
            <li className="flex items-start gap-2"><span className="material-symbols-outlined text-[20px] text-[#116b54]">shield</span><span>تصویر کودک جایی آپلود یا ذخیره نمی‌شود.</span></li>
            <li className="flex items-start gap-2"><span className="material-symbols-outlined text-[20px] text-[#116b54]">family_restroom</span><span>والد کنار کودک می‌ماند و خودش شخصیت را انتخاب می‌کند.</span></li>
          </ul>
          {variant === "intro" && (
            <Link className="inline-flex items-center gap-2 rounded-2xl bg-[#0f6f62] px-5 py-3 text-label-lg font-label-lg text-white" href="/mirror">
              <span className="material-symbols-outlined text-[20px]">auto_awesome</span>
              صفحه معرفی آینه جادویی
            </Link>
          )}
          {variant === "studio" && (
            <div className="space-y-3 rounded-2xl bg-[#e7f7f1] p-4">
              <button className="inline-flex items-center gap-2 rounded-2xl bg-[#0f6f62] px-5 py-3 text-label-lg font-label-lg text-white" onClick={listen} type="button">
                <span className="material-symbols-outlined text-[20px]">mic</span>
                {listening ? "در حال شنیدن…" : "با آینه حرف بزن"}
              </button>
              <p className="text-body-md font-body-md text-[#0f6f62]">{heard ? `شنیدم: ${heard}` : "مثلاً بگو: می‌خوام دایناسور بشم"}</p>
              <p className="text-label-sm font-label-sm text-[#3e4a5a]">تبدیل صدا به متن با امکانات خود مرورگر انجام می‌شود. تصویر دوربین آپلود نمی‌شود.</p>
              {voiceError && <p className="text-body-md text-[#9c2720]">{voiceError}</p>}
            </div>
          )}
          <label className="block space-y-2">
            <span className="text-label-lg font-label-lg text-on-surface">اسم کودک را بنویس</span>
            <input
              className="w-full rounded-2xl border border-[#eadfce] bg-white px-4 py-3 text-body-lg font-body-lg text-on-surface outline-none ring-[#FFCA58] placeholder:text-on-surface-variant/70 focus:ring-2"
              maxLength={24}
              onChange={(event) => setChildName(event.target.value)}
              placeholder="مثلاً سارا"
              value={childName}
            />
          </label>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-[2rem] border-8 border-[#fff] bg-[#2a241c] p-3 shadow-[0_18px_40px_rgba(70,42,16,0.16)] md:p-4">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.4rem] sm:aspect-[5/4]" style={{ background: look.sky }}>
              <Scene id={look.id} />
              <Costume id={look.id} />
              <div className="absolute left-1/2 top-[18%] z-10 h-[46%] w-[42%] -translate-x-1/2 overflow-hidden rounded-full border-4 border-white/80" style={{ boxShadow: `0 0 0 8px ${look.glow}55, 0 12px 30px rgba(20,16,40,0.25)` }}>
                {cameraOn ? (
                  <video ref={videoRef} autoPlay className="h-full w-full -scale-x-100 object-cover" muted playsInline />
                ) : (
                  <PlaceholderFace />
                )}
              </div>
              <div className="absolute inset-x-4 bottom-4 z-10 rounded-2xl bg-white/90 px-4 py-3 text-center backdrop-blur-sm">
                <p className="text-title-md font-title-md text-on-surface">{displayName} شد {look.wish}</p>
                <p className="mt-1 text-label-sm font-label-sm text-on-surface-variant">پیش‌نمایش خانوادگی؛ چهره روی همین دستگاه می‌ماند</p>
              </div>
            </div>
          </div>

          <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
            {LOOKS.map((item) => (
              <button
                className={`shrink-0 rounded-full px-4 py-2 text-label-lg font-label-lg transition ${item.id === look.id ? "bg-primary-container text-on-primary shadow-sm" : "bg-white text-on-surface hover:bg-primary-fixed"}`}
                key={item.id}
                onClick={() => setLookId(item.id)}
                type="button"
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            {cameraOn ? (
              <button className="rounded-2xl bg-[#9c2720] px-5 py-3 text-label-lg font-label-lg text-white" onClick={stopCamera} type="button">خاموش کردن دوربین</button>
            ) : (
              <button className="inline-flex items-center gap-2 rounded-2xl bg-primary-container px-5 py-3 text-label-lg font-label-lg text-on-primary shadow-sm hover:bg-primary" onClick={startCamera} type="button">
                <span className="material-symbols-outlined text-[20px]">photo_camera</span>
                روشن کردن آینه
              </button>
            )}
            <p className="text-label-sm font-label-sm text-on-surface-variant">اگر دوربین نباشد، باز هم می‌توانی دنیاها را عوض کنی.</p>
          </div>
          {cameraError && <p className="mt-3 rounded-2xl bg-[#FF8278]/15 px-4 py-3 text-body-md font-body-md text-[#9c2720]">{cameraError}</p>}
        </div>
      </div>
    </section>
  );
}

function PlaceholderFace() {
  return (
    <svg aria-hidden="true" className="h-full w-full" viewBox="0 0 120 150">
      <rect fill="#ffd7bf" height="150" width="120" />
      <ellipse cx="60" cy="78" fill="#ffe4d2" rx="38" ry="46" />
      <circle cx="46" cy="72" fill="#3d3558" r="4" />
      <circle cx="74" cy="72" fill="#3d3558" r="4" />
      <path d="M50 92c6 7 14 7 20 0" fill="none" stroke="#d36b73" strokeLinecap="round" strokeWidth="3" />
      <circle cx="40" cy="84" fill="#ffb4a8" opacity="0.8" r="6" />
      <circle cx="80" cy="84" fill="#ffb4a8" opacity="0.8" r="6" />
    </svg>
  );
}

function Scene({ id }: { id: string }) {
  if (id === "astro") {
    return (
      <svg aria-hidden="true" className="absolute inset-0 h-full w-full" viewBox="0 0 400 320">
        <circle cx="70" cy="54" fill="#fff" opacity="0.9" r="3" />
        <circle cx="140" cy="36" fill="#fff" r="2" />
        <circle cx="320" cy="70" fill="#fff" r="2.5" />
        <circle cx="280" cy="40" fill="#ffe08a" r="16" />
        <ellipse cx="330" cy="250" fill="#f28b6a" opacity="0.85" rx="48" ry="22" />
      </svg>
    );
  }
  if (id === "dino") {
    return (
      <svg aria-hidden="true" className="absolute inset-0 h-full w-full" viewBox="0 0 400 320">
        <ellipse cx="70" cy="250" fill="#2f7a3e" rx="90" ry="36" />
        <ellipse cx="330" cy="270" fill="#246b34" rx="110" ry="40" />
        <path d="M40 80c30 40 10 70-8 110" fill="none" stroke="#1f6a38" strokeWidth="8" />
        <circle cx="48" cy="70" fill="#8fd36a" r="22" />
      </svg>
    );
  }
  if (id === "sea") {
    return (
      <svg aria-hidden="true" className="absolute inset-0 h-full w-full" viewBox="0 0 400 320">
        <circle cx="80" cy="70" fill="#fff" opacity="0.45" r="10" />
        <circle cx="300" cy="90" fill="#fff" opacity="0.4" r="16" />
        <path d="M0 250c40 18 70-18 110 0s70-18 110 0 70-18 110 0 60-10 70 0v70H0z" fill="#16648f" opacity="0.45" />
      </svg>
    );
  }
  if (id === "lion") {
    return (
      <svg aria-hidden="true" className="absolute inset-0 h-full w-full" viewBox="0 0 400 320">
        <circle cx="330" cy="58" fill="#fff4c4" r="28" />
        <ellipse cx="200" cy="280" fill="#c56a2e" opacity="0.35" rx="180" ry="28" />
      </svg>
    );
  }
  if (id === "robot") {
    return (
      <svg aria-hidden="true" className="absolute inset-0 h-full w-full" viewBox="0 0 400 320">
        <path d="M40 40h320M40 100h320M40 220h320M80 20v280M200 20v280M320 20v280" fill="none" opacity="0.25" stroke="#fff" strokeWidth="2" />
      </svg>
    );
  }
  return (
    <svg aria-hidden="true" className="absolute inset-0 h-full w-full" viewBox="0 0 400 320">
      <path d="M20 40l30 18-30 18z" fill="#fff" opacity="0.7" />
      <path d="M350 80l24 14-24 14z" fill="#fff" opacity="0.75" />
    </svg>
  );
}

function Costume({ id }: { id: string }) {
  if (id === "astro") {
    return (
      <svg aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[12%] h-[62%] w-[58%] -translate-x-1/2" viewBox="0 0 200 240">
        <ellipse cx="100" cy="92" fill="none" rx="78" ry="90" stroke="#f4f7ff" strokeWidth="10" />
        <rect fill="#dbe7ff" height="28" rx="8" width="70" x="65" y="168" />
      </svg>
    );
  }
  if (id === "dino") {
    return (
      <svg aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[8%] h-[34%] w-[70%] -translate-x-1/2" viewBox="0 0 220 80">
        <path d="M20 70c10-40 28-52 40-20 8-36 30-48 42-8 10-30 34-36 46 4 12-28 36-24 48 10 4 16 14 24 24 24H20z" fill="#3f8f45" />
      </svg>
    );
  }
  if (id === "hero") {
    return (
      <svg aria-hidden="true" className="pointer-events-none absolute inset-x-[8%] top-[16%] h-[58%]" viewBox="0 0 280 220">
        <path d="M20 30c40 20 48 90 20 160 30-50 40-50 70-20-10-70 10-110 40-140-20 30-10 80 20 130 8-70 40-110 70-130-30 40-20 100 10 150-28-60-18-120 20-160-40 16-70 10-110-10-30 16-70 20-140 20z" fill="#c23b4a" opacity="0.92" />
      </svg>
    );
  }
  if (id === "sea") {
    return (
      <svg aria-hidden="true" className="pointer-events-none absolute bottom-[18%] left-1/2 h-[28%] w-[46%] -translate-x-1/2" viewBox="0 0 180 90">
        <path d="M90 8c30 20 48 20 70 8-10 30-30 58-70 70C50 74 28 48 20 16c24 12 42 12 70-8z" fill="#2f8fb8" />
      </svg>
    );
  }
  if (id === "lion") {
    return (
      <svg aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[6%] h-[62%] w-[68%] -translate-x-1/2" viewBox="0 0 220 220">
        <circle cx="110" cy="108" fill="#f0a03a" r="96" />
        <circle cx="110" cy="112" fill="#ffe7a3" r="58" />
      </svg>
    );
  }
  return (
    <svg aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[14%] h-[56%] w-[52%] -translate-x-1/2" viewBox="0 0 200 230">
      <rect fill="none" height="150" rx="28" stroke="#fff" strokeWidth="8" width="140" x="30" y="28" />
      <circle cx="100" cy="22" fill="#fff" r="8" />
      <rect fill="#fff" height="16" rx="4" width="36" x="82" y="6" />
    </svg>
  );
}
