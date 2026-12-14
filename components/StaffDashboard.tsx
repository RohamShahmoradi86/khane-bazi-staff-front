"use client";

import { ChangeEvent, FormEvent, useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Activity, ArrowDownLeft, ArrowLeft, ArrowRight, Baby, Camera, Check, CheckCircle2,
  ChevronDown, Clock3, Coffee, CreditCard, FileClock, History, Home, LogOut,
  Menu, Minus, Plus, Search, Settings, ShieldCheck, ShoppingBag, Sparkles,
  UserRound, Users, Wallet, X, ImagePlus, RefreshCw, AlertCircle,
} from "lucide-react";
import { apiUrl, getToken, staffPhotoUrl, staffRequest } from "@/lib/api";

type Tab = "home" | "checkin" | "history" | "settings";
type Child = { id: number; name: string; customer_id: number; parent_name: string; parent_phone: string; photo_url?: string | null; notes?: string | null };
type Visit = {
  id: number; child_id: number; child_name: string; photo_url?: string | null; customer_id: number;
  parent_name: string; parent_phone: string; checked_in_at: string; status: string;
  elapsed_minutes: number; hourly_rate: number; rounding_minutes: number; grace_minutes: number;
  billed_minutes: number; play_fee: number; cafe_total: number; estimated_total: number;
};
type Product = { id: number; sku: string; name: string; category: string; price: number; stock_quantity: number; is_available: boolean };
type Pricing = { hourly_rate: number; rounding_minutes: number; grace_minutes: number };
type Invoice = { id: number; invoice_number: string; total: number; paid_amount: number; remaining: number; status: string; items: { description: string; quantity: number; unit_price: number; line_total: number }[] };
type Dashboard = { active_count: number; today_checkins: number; hourly_rate: number; rounding_minutes: number; grace_minutes: number; active_visits: Visit[] };

const money = (value: number) => `${new Intl.NumberFormat("fa-IR").format(Math.max(0, Math.round(value || 0)))} تومان`;
const digits = (value: number) => new Intl.NumberFormat("fa-IR", { minimumIntegerDigits: 2 }).format(value);
function durationText(totalMinutes: number) {
  const mins = Math.max(0, Math.floor(totalMinutes));
  const hours = Math.floor(mins / 60);
  const remain = mins % 60;
  return hours ? `${new Intl.NumberFormat("fa-IR").format(hours)} ساعت و ${digits(remain)} دقیقه` : `${digits(remain)} دقیقه`;
}

function elapsedSecondsSince(checkedInAt: string, now: number) {
  const startedAt = new Date(checkedInAt).getTime();
  if (!Number.isFinite(startedAt)) return 0;
  return Math.max(0, Math.floor((now - startedAt) / 1000));
}

function liveDurationText(checkedInAt: string, now: number) {
  const totalSeconds = elapsedSecondsSince(checkedInAt, now);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return hours > 0
    ? `${digits(hours)}:${digits(minutes)}:${digits(seconds)}`
    : `${digits(minutes)}:${digits(seconds)}`;
}
function estimate(visit: Visit, elapsed: number) {
  const billable = Math.max(0, elapsed - (visit.grace_minutes || 0));
  if (!visit.hourly_rate || !billable) return { minutes: 0, amount: 0 };
  const rounding = Math.max(1, visit.rounding_minutes || 15);
  const minutes = Math.ceil(billable / rounding) * rounding;
  return { minutes, amount: Math.ceil((visit.hourly_rate * minutes) / 60) };
}

export default function StaffDashboard() {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("home");
  const [ready, setReady] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [toast, setToast] = useState("");
  const [dashboard, setDashboard] = useState<Dashboard | null>(null);
  const [visits, setVisits] = useState<Visit[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [history, setHistory] = useState<Visit[]>([]);
  const [query, setQuery] = useState("");
  const [searchResults, setSearchResults] = useState<Child[]>([]);
  const [searching, setSearching] = useState(false);
  const [selectedChild, setSelectedChild] = useState<Child | null>(null);
  const [parentName, setParentName] = useState("");
  const [parentPhone, setParentPhone] = useState("");
  const [childName, setChildName] = useState("");
  const [notes, setNotes] = useState("");
  const [photo, setPhoto] = useState<File | null>(null);
  const [photoConsent, setPhotoConsent] = useState(false);
  const [savingChild, setSavingChild] = useState(false);
  const [pricing, setPricing] = useState<Pricing>({ hourly_rate: 0, rounding_minutes: 15, grace_minutes: 0 });
  const [savingPricing, setSavingPricing] = useState(false);
  const [cafeVisit, setCafeVisit] = useState<Visit | null>(null);
  const [quantities, setQuantities] = useState<Record<number, number>>({});
  const [savingOrder, setSavingOrder] = useState(false);
  const [invoice, setInvoice] = useState<Invoice | null>(null);
  const [paying, setPaying] = useState(false);
  const [payMethod, setPayMethod] = useState<"card" | "cash">("card");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [clock, setClock] = useState(Date.now());

  const refresh = useCallback(async (updatePricing = false) => {
    const [summary, menu] = await Promise.all([
      staffRequest<Dashboard>("/admin/staff/dashboard"),
      staffRequest<Product[]>("/admin/staff/products"),
    ]);
    setDashboard(summary);
    setVisits(summary.active_visits || []);
    // Do not overwrite a value while the operator is editing the pricing form.
    if (updatePricing) {
      setPricing({ hourly_rate: summary.hourly_rate, rounding_minutes: summary.rounding_minutes, grace_minutes: summary.grace_minutes });
    }
    setProducts(menu);
  }, []);

  const refreshSafely = async (successContext: string) => {
    try {
      await refresh();
    } catch (e) {
      const reason = e instanceof Error ? e.message : "خطای نامشخص";
      setError(`${successContext}؛ اما تازه‌سازی اطلاعات پنل انجام نشد. ${reason}`);
    }
  };

  useEffect(() => {
    if (!getToken()) { router.replace("/login"); return; }
    setReady(true);
    refresh(true).catch(e => { if (!getToken()) router.replace("/login"); else setError(e instanceof Error ? e.message : "بارگذاری اطلاعات انجام نشد."); }).finally(() => setLoading(false));
  }, [router, refresh]);

  useEffect(() => {
    if (!ready) return;
    const timer = window.setInterval(() => setClock(Date.now()), 1000);
    const updater = window.setInterval(() => refresh().catch(() => { if (!getToken()) router.replace("/login"); }), 30000);
    return () => { window.clearInterval(timer); window.clearInterval(updater); };
  }, [ready, refresh]);

  useEffect(() => {
    if (tab !== "history") return;
    staffRequest<Visit[]>("/admin/staff/history?limit=100").then(setHistory).catch(e => setError(e instanceof Error ? e.message : "بارگذاری سوابق انجام نشد."));
  }, [tab]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const activeTotal = visits.reduce((sum, visit) => {
    const elapsedMinutes = Math.ceil(elapsedSecondsSince(visit.checked_in_at, clock) / 60);
    return sum + estimate(visit, elapsedMinutes).amount + (visit.cafe_total || 0);
  }, 0);

  const runSearch = async () => {
    if (query.trim().length < 2) { setSearchResults([]); setError("برای جستجو حداقل دو حرف یا رقم وارد کن."); return; }
    setSearching(true); setError(""); setSelectedChild(null);
    try { setSearchResults(await staffRequest<Child[]>(`/admin/staff/children?q=${encodeURIComponent(query.trim())}`)); }
    catch (e) { setError(e instanceof Error ? e.message : "جستجو انجام نشد."); }
    finally { setSearching(false); }
  };

  const resetChildForm = () => {
    setSelectedChild(null); setQuery(""); setSearchResults([]); setParentName(""); setParentPhone("");
    setChildName(""); setNotes(""); setPhoto(null); setPhotoConsent(false);
  };

  const startVisit = async (child: Child) => {
    setError("");
    try {
      await staffRequest("/admin/staff/visits/check-in", {
        method: "POST",
        body: JSON.stringify({ child_id: child.id, notes: notes || null }),
      });
    } catch (e) {
      setError(e instanceof Error ? e.message : "شروع تایمر انجام نشد.");
      return;
    }
    setToast(`تایمر ${child.name} شروع شد.`);
    resetChildForm();
    setTab("home");
    await refreshSafely("تایمر شروع شد");
  };

  const createAndStart = async (event: FormEvent) => {
    event.preventDefault();
    setError("");
    if (pricing.hourly_rate <= 0) {
      setError("تعرفه بازی هنوز تنظیم نشده است. ابتدا از بخش تعرفه‌ها، نرخ ساعتی را ثبت کن.");
      return;
    }
    if (photo && !photoConsent) {
      setError("برای ذخیره عکس کودک، ابتدا رضایت والد یا سرپرست را تأیید کن. ثبت پرونده بدون عکس هم امکان‌پذیر است.");
      return;
    }

    setSavingChild(true);
    let createdChild: Child | null = null;
    let started = false;
    try {
      const form = new FormData();
      form.set("parent_name", parentName.trim());
      form.set("parent_phone", parentPhone.trim());
      form.set("child_name", childName.trim());
      form.set("photo_consent", photo ? String(photoConsent) : "false");
      if (notes.trim()) form.set("notes", notes.trim());
      if (photo) form.set("photo", photo);

      createdChild = await staffRequest<Child>("/admin/staff/children", { method: "POST", body: form });
      await staffRequest("/admin/staff/visits/check-in", {
        method: "POST",
        body: JSON.stringify({ child_id: createdChild.id, notes: notes.trim() || null }),
      });
      started = true;
    } catch (e) {
      const reason = e instanceof Error ? e.message : "ثبت کودک انجام نشد.";
      if (createdChild) {
        setSelectedChild(createdChild);
        setError(`پرونده «${createdChild.name}» ساخته شد، اما تایمر شروع نشد: ${reason} برای جلوگیری از ثبت تکراری، پرونده را دوباره نساز؛ از همین پرونده گزینه «شروع تایمر بازی» را بزن.`);
      } else {
        setError(reason);
      }
    } finally {
      setSavingChild(false);
    }

    if (!started || !createdChild) return;
    setToast(`پرونده ${createdChild.name} ثبت شد و تایمر شروع شد.`);
    resetChildForm();
    setTab("home");
    await refreshSafely("پرونده ثبت شد و تایمر شروع شد");
  };

  const openCafe = (visit: Visit) => { setCafeVisit(visit); setQuantities({}); setError(""); };
  const addQuantity = (id: number, diff: number) => setQuantities(current => ({ ...current, [id]: Math.max(0, (current[id] || 0) + diff) }));
  const cafeSubtotal = products.reduce((sum, p) => sum + p.price * (quantities[p.id] || 0), 0);

  const submitCafeOrder = async () => {
    if (!cafeVisit) return;
    const items = Object.entries(quantities).filter(([, qty]) => qty > 0).map(([id, quantity]) => ({ product_id: Number(id), quantity }));
    if (!items.length) { setError("حداقل یک آیتم انتخاب کن."); return; }
    setSavingOrder(true); setError("");
    try {
      await staffRequest(`/admin/staff/visits/${cafeVisit.id}/cafe-orders`, { method: "POST", body: JSON.stringify({ items }) });
      setCafeVisit(null);
      setToast("سفارش بوفه به حساب کودک اضافه شد.");
    } catch (e) { setError(e instanceof Error ? e.message : "ثبت سفارش انجام نشد."); return; }
    finally { setSavingOrder(false); }
    await refreshSafely("سفارش بوفه ثبت شد");
  };

  const checkout = async (visit: Visit) => {
    if (!window.confirm(`تایمر ${visit.child_name} متوقف و فاکتور نهایی صادر شود؟`)) return;
    setError("");
    try {
      const result = await staffRequest<{ invoice: Invoice }>(`/admin/staff/visits/${visit.id}/checkout`, { method: "POST" });
      setInvoice(result.invoice);
      setToast("تایمر متوقف شد و فاکتور صادر شد.");
    } catch (e) { setError(e instanceof Error ? e.message : "تسویه انجام نشد."); return; }
    await refreshSafely("تایمر متوقف شد و فاکتور صادر شد");
  };

  const payInvoice = async () => {
    if (!invoice || invoice.remaining <= 0) return;
    setPaying(true); setError("");
    try {
      await staffRequest(`/admin/staff/invoices/${invoice.id}/pay`, { method: "POST", body: JSON.stringify({ method: payMethod }) });
      setInvoice(null);
      setToast("پرداخت با موفقیت ثبت شد.");
    } catch (e) { setError(e instanceof Error ? e.message : "ثبت پرداخت انجام نشد."); return; }
    finally { setPaying(false); }
    await refreshSafely("پرداخت ثبت شد");
  };

  const savePricing = async (event: FormEvent) => {
    event.preventDefault(); setSavingPricing(true); setError("");
    try {
      const result = await staffRequest<Pricing>("/admin/staff/pricing", { method: "PUT", body: JSON.stringify(pricing) });
      setPricing(result);
      setToast("تعرفه بازی ذخیره شد.");
    } catch (e) { setError(e instanceof Error ? e.message : "ذخیره تعرفه انجام نشد."); return; }
    finally { setSavingPricing(false); }
    await refreshSafely("تعرفه بازی ذخیره شد");
  };

  const logout = () => { localStorage.removeItem("playcenter_admin_token"); router.replace("/login"); };

  if (!ready || loading) return <div className="screen-loading"><div className="loader"/><span>در حال آماده‌سازی پنل پذیرش…</span></div>;

  const nav = [
    { id: "home" as Tab, label: "نمای کلی", icon: Home },
    { id: "checkin" as Tab, label: "پذیرش کودک", icon: Baby },
    { id: "history" as Tab, label: "سوابق", icon: History },
    { id: "settings" as Tab, label: "تعرفه‌ها", icon: Settings },
  ];

  return <div className="staff-app" dir="rtl">
    <aside className={`staff-sidebar ${mobileMenu ? "sidebar-open" : ""}`}>
      <div className="staff-brand"><span className="brand-icon"><Sparkles size={22}/></span><div><b>پلی‌سنتر</b><small>پنل پذیرش و صندوق</small></div><button className="icon-button sidebar-close" onClick={() => setMobileMenu(false)} aria-label="بستن منو"><X/></button></div>
      <div className="staff-profile"><div className="staff-avatar"><UserRound size={20}/></div><div><b>پرسنل پذیرش</b><small>دسترسی عملیاتی</small></div><span className="online-dot"/></div>
      <nav className="side-nav">{nav.map(item => { const Icon = item.icon; return <button key={item.id} className={tab === item.id ? "active" : ""} onClick={() => { setTab(item.id); setMobileMenu(false); }}><Icon size={19}/>{item.label}{item.id === "home" && visits.length > 0 && <span className="nav-count">{visits.length}</span>}</button>; })}</nav>
      <div className="sidebar-bottom"><div className="privacy-note"><ShieldCheck size={18}/><span>اطلاعات و عکس کودکان فقط برای پرسنل مجاز قابل مشاهده است.</span></div><button className="logout-button" onClick={logout}><LogOut size={18}/>خروج از حساب</button></div>
    </aside>

    {mobileMenu && <button className="mobile-scrim" onClick={() => setMobileMenu(false)} aria-label="بستن منو"/>}

    <main className="main-area">
      <header className="topbar">
        <div className="topbar-title"><button className="icon-button mobile-menu-button" onClick={() => setMobileMenu(true)} aria-label="باز کردن منو"><Menu/></button><div><span className="crumb">پلی‌سنتر / عملیات روزانه</span><h1>{nav.find(n => n.id === tab)?.label}</h1></div></div>
        <div className="topbar-actions"><span className="live-indicator"><i/>سیستم فعال</span><button className="icon-button refresh-button" onClick={() => refresh().catch(e => setError(e.message))} title="به‌روزرسانی"><RefreshCw size={18}/></button><button className="top-avatar" onClick={logout} title="خروج">پ</button></div>
      </header>

      <div className="page-content">
        {error && <div className="alert alert-error"><AlertCircle size={18}/><span>{error}</span><button onClick={() => setError("")}><X size={16}/></button></div>}
        {tab === "home" && <>
          <section className="welcome-row"><div><p className="eyebrow">خوش اومدی 👋</p><h2>امروز مراقب شادی کوچولوها هستیم.</h2><p>ورود کودک را ثبت کن، تایمر را ببین و سفارش بوفه را به حسابش اضافه کن.</p></div><button className="primary-button welcome-cta" onClick={() => { resetChildForm(); setTab("checkin"); }}><Plus size={19}/>پذیرش کودک جدید</button></section>
          <section className="stats-grid">
            <StatCard icon={<Baby/>} label="کودکان حاضر" value={String(visits.length)} unit="نفر" tone="purple" />
            <StatCard icon={<Users/>} label="پذیرش امروز" value={String(dashboard?.today_checkins || 0)} unit="نفر" tone="mint" />
            <StatCard icon={<Wallet/>} label="مبلغ تخمینی حضورها" value={money(activeTotal)} unit="" tone="orange" />
          </section>
          {pricing.hourly_rate <= 0 && <div className="alert alert-warning"><AlertCircle size={19}/><span>برای فعال‌شدن پذیرش، ابتدا نرخ ساعتی بازی را در تنظیمات وارد کن.</span><button className="text-action" onClick={() => setTab("settings")}>تنظیم تعرفه</button></div>}
          <section className="section-heading"><div><h3>کودکان حاضر در خانه‌بازی</h3><p>تایمرها به‌صورت زنده به‌روزرسانی می‌شوند.</p></div><span className="section-count">{new Intl.NumberFormat("fa-IR").format(visits.length)} کودک</span></section>
          {visits.length ? <div className="visit-grid">{visits.map(visit => <VisitCard key={visit.id} visit={visit} clock={clock} onCafe={() => openCafe(visit)} onCheckout={() => checkout(visit)}/>)}</div> : <EmptyState icon={<Baby size={32}/>} title="هنوز کودکی پذیرش نشده" text="با ثبت اولین کودک، تایمر حضور او در همین قسمت نمایش داده می‌شود." action={() => setTab("checkin")} actionText="شروع پذیرش"/>}
        </>}

        {tab === "checkin" && <>
          <section className="welcome-row compact-welcome"><div><p className="eyebrow">پذیرش سریع</p><h2>کودک رو به خانه‌بازی خوش‌آمد بگو.</h2><p>اول پرونده قبلی را با شماره والد یا نام کودک پیدا کن؛ اگر تازه‌وارد است، پرونده‌اش را بساز.</p></div><div className="step-bubble"><span>۰۱</span><small>شناسایی کودک</small></div></section>
          <section className="panel search-panel"><div className="panel-title"><div className="title-icon purple-icon"><Search/></div><div><h3>جستجوی پرونده‌های قبلی</h3><p>شماره موبایل سرپرست یا نام کودک را وارد کن.</p></div></div><div className="search-line"><input value={query} onChange={e => setQuery(e.target.value)} onKeyDown={e => { if (e.key === "Enter") runSearch(); }} placeholder="مثلاً ۰۹۱۲... یا نام کودک"/><button className="primary-button" onClick={runSearch} disabled={searching}><Search size={17}/>{searching ? "در حال جستجو…" : "جستجو"}</button></div>
            {searchResults.length > 0 && <div className="child-results">{searchResults.map(child => <div className={`child-result ${selectedChild?.id === child.id ? "selected" : ""}`} key={child.id}><ChildAvatar photoPath={child.photo_url} name={child.name} size="medium"/><div className="child-result-info"><b>{child.name}</b><span>{child.parent_name} · <bdi dir="ltr">{child.parent_phone}</bdi></span></div><button className="outline-button" onClick={() => setSelectedChild(child)}>{selectedChild?.id === child.id ? <><Check size={16}/>انتخاب شد</> : "انتخاب"}</button></div>)}</div>}
            {query.trim().length >= 2 && !searching && searchResults.length === 0 && <p className="no-results">پرونده‌ای پیدا نشد. می‌توانی کودک جدید ثبت کنی.</p>}
            {selectedChild && <div className="selected-child-box"><div className="selected-child-details"><ChildAvatar photoPath={selectedChild.photo_url} name={selectedChild.name} size="large"/><div><b>{selectedChild.name}</b><span>پرونده قبلی · {selectedChild.parent_name}</span><small dir="ltr">{selectedChild.parent_phone}</small></div></div><div className="selected-actions"><button className="outline-button" onClick={() => setSelectedChild(null)}>تغییر انتخاب</button><button className="primary-button" onClick={() => startVisit(selectedChild)}><Clock3 size={17}/>شروع تایمر بازی</button></div></div>}
          </section>
          {!selectedChild && <section className="panel new-child-panel"><div className="panel-title"><div className="title-icon mint-icon"><UserRound/></div><div><h3>ساخت پرونده کودک جدید</h3><p>اطلاعات سرپرست و کودک را ثبت کن و عکس شناسایی بگیر.</p></div><span className="new-label">مشتری جدید</span></div>
            <form onSubmit={createAndStart} className="new-child-form">
              <div className="form-section-title"><span>۱</span>اطلاعات سرپرست</div>
              <div className="form-grid"><Field label="نام سرپرست" value={parentName} onChange={setParentName} placeholder="نام و نام خانوادگی" required/><Field label="شماره موبایل" value={parentPhone} onChange={setParentPhone} placeholder="09xxxxxxxxx" inputMode="tel" required dir="ltr"/></div>
              <div className="form-section-title child-section-title"><span>۲</span>مشخصات کودک</div>
              <div className="form-grid"><Field label="نام کودک" value={childName} onChange={setChildName} placeholder="نام کودک" required/><label className="field-wrap"><span>توضیحات داخلی <small>اختیاری</small></span><input value={notes} onChange={e => setNotes(e.target.value)} placeholder="مثلاً حساسیت غذایی یا نکته مهم"/></label></div>
              <div className="form-section-title child-section-title"><span>۳</span>عکس شناسایی کودک</div>
              <CameraCapture file={photo} onChange={setPhoto}/>
              {photo ? (
                <label className="consent-row"><input type="checkbox" checked={photoConsent} onChange={e => setPhotoConsent(e.target.checked)}/><span>والد یا سرپرست اجازه ثبت و نگهداری این عکس را برای شناسایی داخلی کودک در خانه‌بازی داده است.</span></label>
              ) : (
                <div className="photo-optional-note"><ShieldCheck size={17}/><span>ثبت عکس اختیاری است. برای حفظ حریم خصوصی، فقط در صورت نیاز عکس بگیر؛ ذخیره عکس نیازمند رضایت سرپرست است.</span></div>
              )}
              {pricing.hourly_rate <= 0 && <div className="form-hint-warning"><AlertCircle size={17}/><span>برای شروع تایمر باید ابتدا تعرفه ساعتی را در بخش «تعرفه‌ها» تنظیم کنی.</span><button type="button" className="text-action" onClick={() => setTab("settings")}>تنظیم تعرفه</button></div>}
              <div className="form-footer"><p><ShieldCheck size={16}/> عکس‌های ثبت‌شده فقط از طریق پنل و با دسترسی مجاز نمایش داده می‌شوند.</p><button className="primary-button large-button" type="submit" disabled={savingChild}>{savingChild ? "در حال ثبت پرونده…" : "ثبت پرونده و شروع تایمر"}<ArrowLeft size={18}/></button></div>
            </form>
          </section>}
        </>}

        {tab === "history" && <>
          <section className="welcome-row compact-welcome"><div><p className="eyebrow">گزارش پذیرش</p><h2>سوابق مراجعه کودکان</h2><p>آخرین مراجعه‌های تکمیل‌شده و مبلغ نهایی آن‌ها.</p></div><div className="step-bubble"><FileClock size={23}/><small>۱۰۰ مورد اخیر</small></div></section>
          <section className="panel history-panel"><div className="section-heading inside-heading"><div><h3>مراجعه‌های اخیر</h3><p>اطلاعات مالی بر اساس فاکتور ثبت‌شده است.</p></div><button className="outline-button" onClick={() => staffRequest<Visit[]>("/admin/staff/history?limit=100").then(setHistory).catch(e => setError(e.message))}><RefreshCw size={15}/>به‌روزرسانی</button></div>
            {history.length ? <div className="history-list">{history.map(item => <div className="history-row" key={item.id}><ChildAvatar photoPath={item.photo_url} name={item.child_name} size="small"/><div className="history-main"><b>{item.child_name}</b><span>{item.parent_name} · <bdi dir="ltr">{item.parent_phone}</bdi></span></div><div className="history-duration"><Clock3 size={15}/>{durationText(item.elapsed_minutes)}</div><b className="history-total">{money(item.estimated_total)}</b></div>)}</div> : <EmptyState icon={<History size={30}/>} title="هنوز سابقه‌ای ثبت نشده" text="پس از پایان اولین مراجعه، سوابق در این بخش قرار می‌گیرند."/>}
          </section>
        </>}

        {tab === "settings" && <>
          <section className="welcome-row compact-welcome"><div><p className="eyebrow">تنظیمات مالی</p><h2>تعرفه زمان بازی</h2><p>نرخ جدید فقط برای پذیرش‌های بعدی اعمال می‌شود؛ قیمت کودکانی که در حال بازی هستند ثابت می‌ماند.</p></div><div className="step-bubble"><Wallet size={23}/><small>تعرفه مجموعه</small></div></section>
          <section className="panel pricing-panel"><div className="panel-title"><div className="title-icon orange-icon"><Wallet/></div><div><h3>قیمت‌گذاری زمان حضور</h3><p>قیمت به تومان وارد می‌شود و در فاکتور نهایی ثبت خواهد شد.</p></div></div>
            <form onSubmit={savePricing} className="pricing-form"><label className="field-wrap rate-field"><span>هزینه هر ساعت بازی <b>*</b></span><div className="money-input"><input type="number" min="0" step="1000" value={pricing.hourly_rate} onChange={e => setPricing({ ...pricing, hourly_rate: Number(e.target.value) })} required/><span>تومان</span></div><small>مثلاً ۱۸۰۰۰۰ تومان برای هر ۶۰ دقیقه</small></label><div className="form-grid pricing-grid"><label className="field-wrap"><span>گرد کردن زمان</span><select value={pricing.rounding_minutes} onChange={e => setPricing({ ...pricing, rounding_minutes: Number(e.target.value) })}><option value={1}>هر دقیقه</option><option value={5}>هر ۵ دقیقه</option><option value={10}>هر ۱۰ دقیقه</option><option value={15}>هر ۱۵ دقیقه</option><option value={30}>هر ۳۰ دقیقه</option><option value={60}>هر ۶۰ دقیقه</option></select><small>مثلاً ۳۴ دقیقه با گام ۱۵، برابر ۴۵ دقیقه محاسبه می‌شود.</small></label><label className="field-wrap"><span>زمان ارفاق رایگان</span><div className="money-input"><input type="number" min="0" max="180" value={pricing.grace_minutes} onChange={e => setPricing({ ...pricing, grace_minutes: Number(e.target.value) })}/><span>دقیقه</span></div><small>در صورت نیاز؛ برای مثال ۵ دقیقه تأخیر بدون هزینه.</small></label></div><div className="pricing-example"><div><span>نمونه محاسبه با تعرفه فعلی</span><b>{money(pricing.hourly_rate)}</b></div><p>اگر کودک ۳۴ دقیقه حضور داشته باشد و گرد کردن روی {new Intl.NumberFormat("fa-IR").format(pricing.rounding_minutes)} دقیقه باشد، زمان قابل محاسبه ۴۵ دقیقه خواهد بود.</p></div><button className="primary-button large-button" type="submit" disabled={savingPricing}>{savingPricing ? "در حال ذخیره…" : "ذخیره تعرفه"}<Check size={18}/></button></form>
          </section>
          <section className="panel menu-info-panel"><div className="panel-title"><div className="title-icon mint-icon"><Coffee/></div><div><h3>آیتم‌های بوفه</h3><p>فهرست زیر از موجودی ثبت‌شده در پنل مدیریت خوانده می‌شود.</p></div></div><div className="menu-preview">{products.map(product => <div key={product.id}><span>{product.name}<small>{product.category} · موجودی {new Intl.NumberFormat("fa-IR").format(product.stock_quantity)}</small></span><b>{money(product.price)}</b></div>)}</div><p className="muted-hint">برای افزودن محصول یا تغییر قیمت و موجودی، از بخش «کافه و صندوق» در پنل مدیریت اصلی استفاده کن.</p></section>
        </>}
      </div>

      <nav className="mobile-bottom-nav">{nav.map(item => { const Icon = item.icon; return <button key={item.id} className={tab === item.id ? "active" : ""} onClick={() => setTab(item.id)}><Icon size={20}/><span>{item.label}</span></button>; })}</nav>
    </main>

    {cafeVisit && <div className="modal-backdrop" onClick={() => setCafeVisit(null)}><section className="modal-card cafe-modal" onClick={e => e.stopPropagation()}><div className="modal-header"><div><p className="eyebrow">سفارش بوفه</p><h3>افزودن خوراکی برای {cafeVisit.child_name}</h3></div><button className="icon-button" onClick={() => setCafeVisit(null)}><X/></button></div><div className="cafe-products">{products.filter(p => p.is_available).map(product => <div className="cafe-product" key={product.id}><div className="product-symbol"><Coffee size={20}/></div><div className="product-description"><b>{product.name}</b><small>{money(product.price)} · موجودی {new Intl.NumberFormat("fa-IR").format(product.stock_quantity)}</small></div><div className="quantity-stepper"><button onClick={() => addQuantity(product.id, -1)} disabled={!quantities[product.id]} aria-label="کم کردن"><Minus size={15}/></button><b>{new Intl.NumberFormat("fa-IR").format(quantities[product.id] || 0)}</b><button onClick={() => addQuantity(product.id, 1)} disabled={(quantities[product.id] || 0) >= product.stock_quantity} aria-label="زیاد کردن"><Plus size={15}/></button></div></div>)}</div><div className="modal-total"><span>جمع سفارش</span><b>{money(cafeSubtotal)}</b></div><button className="primary-button full-button" onClick={submitCafeOrder} disabled={savingOrder || cafeSubtotal <= 0}>{savingOrder ? "در حال ثبت…" : "افزودن به حساب کودک"}<ArrowLeft size={18}/></button>{error && <p className="inline-error">{error}</p>}</section></div>}

    {invoice && <div className="modal-backdrop" onClick={() => setInvoice(null)}><section className="modal-card invoice-modal" onClick={e => e.stopPropagation()}><div className="invoice-success"><span><CheckCircle2 size={28}/></span><p className="eyebrow">پایان مراجعه</p><h3>فاکتور صادر شد</h3><small>{invoice.invoice_number}</small></div><div className="invoice-lines">{invoice.items.map((line, i) => <div key={`${line.description}-${i}`}><span>{line.description}<small>{new Intl.NumberFormat("fa-IR").format(line.quantity)} × {money(line.unit_price)}</small></span><b>{money(line.line_total)}</b></div>)}</div><div className="invoice-total-line"><span>مبلغ قابل پرداخت</span><b>{money(invoice.remaining)}</b></div>{invoice.remaining > 0 ? <><div className="payment-methods"><button className={payMethod === "card" ? "selected" : ""} onClick={() => setPayMethod("card")}><CreditCard size={17}/>کارت‌خوان</button><button className={payMethod === "cash" ? "selected" : ""} onClick={() => setPayMethod("cash")}><Wallet size={17}/>نقدی</button></div><button className="primary-button full-button" onClick={payInvoice} disabled={paying}>{paying ? "در حال ثبت پرداخت…" : "ثبت پرداخت کامل"}<Check size={18}/></button></> : <div className="paid-message"><CheckCircle2 size={18}/>این فاکتور تسویه شده است.</div>}<button className="close-modal-button" onClick={() => setInvoice(null)}>بستن</button></section></div>}

    {toast && <div className="toast-message"><CheckCircle2 size={18}/>{toast}</div>}
  </div>;
}

function StatCard({ icon, label, value, unit, tone }: { icon: React.ReactNode; label: string; value: string; unit: string; tone: "purple" | "mint" | "orange" }) {
  return <div className={`stat-card ${tone}`}><div className="stat-icon">{icon}</div><div className="stat-copy"><span>{label}</span><b>{value}</b>{unit && <small>{unit}</small>}</div></div>;
}

function VisitCard({ visit, clock, onCafe, onCheckout }: { visit: Visit; clock: number; onCafe: () => void; onCheckout: () => void }) {
  const elapsedMinutes = Math.ceil(elapsedSecondsSince(visit.checked_in_at, clock) / 60);
  const cost = estimate(visit, elapsedMinutes);
  const [showDetails, setShowDetails] = useState(false);
  return <article className="visit-card"><div className="visit-card-top"><ChildAvatar photoPath={visit.photo_url} name={visit.child_name} size="large"/><div className="visit-child-info"><div className="visit-child-heading"><h4>{visit.child_name}</h4><span className="active-badge"><i/>در حال بازی</span></div><p>{visit.parent_name}</p><small dir="ltr">{visit.parent_phone}</small></div><div className="visit-elapsed"><span>زمان حضور</span><b className="live-timer" dir="ltr" aria-label={`مدت حضور ${liveDurationText(visit.checked_in_at, clock)}`}><Clock3 size={16}/>{liveDurationText(visit.checked_in_at, clock)}</b></div></div>
    <div className="visit-card-mid"><div><span>هزینه بازی</span><b>{visit.hourly_rate > 0 ? money(cost.amount) : "تعرفه تنظیم نشده"}</b><small>{cost.minutes ? `${new Intl.NumberFormat("fa-IR").format(cost.minutes)} دقیقه محاسبه‌شده` : ""}</small></div><div><span>بوفه</span><b>{money(visit.cafe_total || 0)}</b></div><div className="visit-estimate"><span>جمع تخمینی</span><b>{money(cost.amount + (visit.cafe_total || 0))}</b></div></div>
    <div className="visit-card-actions"><button className="outline-button cafe-action" onClick={onCafe}><Coffee size={17}/>افزودن بوفه</button><button className="checkout-button" onClick={onCheckout}><Wallet size={17}/>تسویه و خروج</button></div>
    <button className="details-toggle" onClick={() => setShowDetails(v => !v)}>{showDetails ? "بستن جزئیات" : "جزئیات زمان و تعرفه"}<ChevronDown size={15} className={showDetails ? "rotated" : ""}/></button>
    {showDetails && <div className="visit-details"><span>شروع حضور: {new Date(visit.checked_in_at).toLocaleTimeString("fa-IR", { hour: "2-digit", minute: "2-digit" })}</span><span>نرخ ساعتی ثبت‌شده: {money(visit.hourly_rate)}</span><span>گام محاسبه: {new Intl.NumberFormat("fa-IR").format(visit.rounding_minutes)} دقیقه</span></div>}
  </article>;
}

function ChildAvatar({ photoPath, name, size }: { photoPath?: string | null; name: string; size: "small" | "medium" | "large" }) {
  const [src, setSrc] = useState<string | null>(null);
  useEffect(() => {
    let cancelled = false;
    let objectUrl: string | null = null;
    setSrc(null);
    staffPhotoUrl(photoPath).then(url => {
      if (!url) return;
      if (cancelled) URL.revokeObjectURL(url);
      else { objectUrl = url; setSrc(url); }
    }).catch(() => { if (!cancelled) setSrc(null); });
    return () => {
      cancelled = true;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [photoPath]);
  return <div className={`child-avatar ${size}`}>{src ? <img src={src} alt={`تصویر ${name}`} /> : <span>{name?.trim()?.[0] || <Baby size={22}/>}</span>}</div>;
}

function Field({ label, value, onChange, placeholder, required, dir, inputMode }: { label: string; value: string; onChange: (value: string) => void; placeholder?: string; required?: boolean; dir?: "ltr" | "rtl"; inputMode?: "tel" | "text" }) {
  return <label className="field-wrap"><span>{label}{required && <b> *</b>}</span><input value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} required={required} dir={dir} inputMode={inputMode}/></label>;
}

function EmptyState({ icon, title, text, action, actionText }: { icon: React.ReactNode; title: string; text: string; action?: () => void; actionText?: string }) {
  return <div className="empty-state"><span className="empty-icon">{icon}</span><h3>{title}</h3><p>{text}</p>{action && <button className="primary-button" onClick={action}><Plus size={17}/>{actionText}</button>}</div>;
}

function CameraCapture({ file, onChange }: { file: File | null; onChange: (file: File | null) => void }) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [cameraOpen, setCameraOpen] = useState(false);
  const [cameraError, setCameraError] = useState("");
  const [preview, setPreview] = useState<string | null>(null);

  useEffect(() => {
    if (!file) { setPreview(null); return; }
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const stopCamera = () => {
    streamRef.current?.getTracks().forEach(track => track.stop());
    streamRef.current = null;
    if (videoRef.current) videoRef.current.srcObject = null;
    setCameraOpen(false);
  };

  const startCamera = async () => {
    setCameraError("");
    if (!navigator.mediaDevices?.getUserMedia) {
      setCameraError("دسترسی مستقیم به دوربین در این مرورگر در دسترس نیست؛ از گزینه انتخاب عکس استفاده کن.");
      return;
    }
    if (streamRef.current) return;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user", width: { ideal: 1280 }, height: { ideal: 960 } }, audio: false });
      streamRef.current = stream;
      setCameraOpen(true);
    } catch {
      setCameraError("دوربین در دسترس نیست یا اجازه دسترسی داده نشده؛ اتصال دوربین و مجوز مرورگر را بررسی کن.");
    }
  };

  const takePhoto = () => {
    const video = videoRef.current;
    if (!video || !video.videoWidth) { setCameraError("تصویر دوربین هنوز آماده نشده است."); return; }
    const canvas = document.createElement("canvas"); canvas.width = video.videoWidth; canvas.height = video.videoHeight;
    const context = canvas.getContext("2d"); if (!context) return;
    context.drawImage(video, 0, 0, canvas.width, canvas.height);
    canvas.toBlob(blob => {
      if (blob) onChange(new File([blob], `child-${Date.now()}.jpg`, { type: "image/jpeg" }));
      else setCameraError("ساخت فایل عکس ناموفق بود؛ دوباره امتحان کن.");
      stopCamera();
    }, "image/jpeg", 0.88);
  };

  useEffect(() => {
    if (!cameraOpen || !videoRef.current || !streamRef.current) return;
    videoRef.current.srcObject = streamRef.current;
    void videoRef.current.play().catch(() => setCameraError("پخش تصویر دوربین شروع نشد؛ مجوز دوربین مرورگر را بررسی کن."));
  }, [cameraOpen]);

  useEffect(() => () => { streamRef.current?.getTracks().forEach(track => track.stop()); }, []);

  return <div className="camera-area">
    <div className="camera-preview">{preview ? <img src={preview} alt="پیش‌نمایش عکس کودک"/> : <div className="camera-placeholder"><Camera size={30}/><b>عکس چهره کودک</b><span>چهره کودک واضح و روبه‌دوربین باشد.</span></div>}</div>
    <div className="camera-tools"><button type="button" className="outline-button" onClick={startCamera}><Camera size={17}/>باز کردن دوربین</button><button type="button" className="outline-button" onClick={() => inputRef.current?.click()}><ImagePlus size={17}/>انتخاب عکس</button>{file && <button type="button" className="clear-photo" onClick={() => onChange(null)}><X size={15}/>حذف عکس</button>}<input ref={inputRef} className="visually-hidden" type="file" accept="image/jpeg,image/png,image/webp" capture="user" onChange={(e: ChangeEvent<HTMLInputElement>) => {
      const selectedFile = e.target.files?.[0] || null;
      e.currentTarget.value = "";
      if (!selectedFile) return;
      if (!["image/jpeg", "image/png", "image/webp"].includes(selectedFile.type)) {
        setCameraError("فرمت عکس باید JPG، PNG یا WEBP باشد.");
        return;
      }
      if (selectedFile.size > 5 * 1024 * 1024) {
        setCameraError("حجم عکس نباید بیشتر از ۵ مگابایت باشد.");
        return;
      }
      setCameraError("");
      onChange(selectedFile);
      stopCamera();
    }}/></div>
    {cameraOpen && <div className="camera-live"><video ref={videoRef} autoPlay playsInline muted/><div className="camera-live-actions"><button type="button" className="primary-button" onClick={takePhoto}><Camera size={17}/>گرفتن عکس</button><button type="button" className="outline-button" onClick={stopCamera}>انصراف</button></div></div>}
    {cameraError && <p className="camera-error">{cameraError}</p>}
    {file && <p className="file-ready"><CheckCircle2 size={15}/> عکس انتخاب شد: {file.name}</p>}
  </div>;
}
