"use client";

import { FormEvent, ReactNode, useCallback, useEffect, useMemo, useState } from "react";
import { adminRequest } from "@/lib/admin-api";
import { RefreshCw, Plus, Search, Check, X, Clock3, ReceiptText, UserPlus, Coffee, Wallet, TrendingUp, Users, CalendarCheck, Package, MessageSquare, Save, ClipboardList } from "lucide-react";

type AnyRow = Record<string, any>;
type Props = { section: "dashboard" | "bookings" | "messages" | "customers" | "visits" | "cafe" | "invoices" | "reports" | "settings" };
const money = (v: number) => `${Number(v || 0).toLocaleString("fa-IR")} تومان`;
const toLatinDigits = (value: string) => value.replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit))).replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)));
const parseAdminNumber = (value: unknown, fallback = 0) => {
  const digits = toLatinDigits(String(value ?? "")).replace(/[^\d.-]/g, "");
  if (!digits) return fallback;
  const parsed = Number(digits);
  return Number.isFinite(parsed) ? parsed : fallback;
};
const faDate = (v: string) => v ? new Intl.DateTimeFormat("fa-IR-u-ca-persian", { year: "numeric", month: "long", day: "numeric" }).format(new Date(v.includes("T") ? v : `${v}T12:00:00`)) : "—";
const faDateTime = (v: string) => v ? new Intl.DateTimeFormat("fa-IR-u-ca-persian", { year: "numeric", month: "long", day: "numeric", hour: "2-digit", minute: "2-digit" }).format(new Date(v)) : "—";
const statusText: Record<string, string> = { pending: "در انتظار", confirmed: "تأییدشده", rejected: "ردشده", cancelled: "لغوشده", active: "در حال بازی", completed: "پایان‌یافته", new: "جدید", preparing: "در حال آماده‌سازی", ready: "آماده تحویل", served: "تحویل‌شده", unpaid: "پرداخت‌نشده", partial: "پرداخت ناقص", paid: "تسویه‌شده", unread: "خوانده‌نشده", read: "خوانده‌شده", closed: "بسته‌شده" };

function Button({ children, onClick, type = "button", disabled = false, tone = "primary" }: { children: ReactNode; onClick?: () => void; type?: "button" | "submit"; disabled?: boolean; tone?: "primary" | "light" | "danger" }) {
  const styles = tone === "primary" ? "bg-[#7356D8] text-white hover:bg-[#6245C5]" : tone === "danger" ? "bg-[#FFF1F1] text-[#C84E5C] hover:bg-[#FFE5E7]" : "bg-white text-[#645C78] border border-[#EAE5F2] hover:bg-[#F8F6FC]";
  return <button type={type} onClick={onClick} disabled={disabled} className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition disabled:cursor-not-allowed disabled:opacity-50 ${styles}`}>{children}</button>;
}
function Input({ label, value, onChange, placeholder, type = "text", required = false }: { label: string; value: string | number; onChange: (v: string) => void; placeholder?: string; type?: string; required?: boolean }) {
  return <label className="block"><span className="mb-1.5 block text-xs font-bold text-[#716B83]">{label}</span><input required={required} type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} className="w-full rounded-xl border border-[#E8E3F0] bg-white px-3 py-2.5 text-sm outline-none transition placeholder:text-[#B7B1C2] focus:border-[#9A82E8] focus:ring-2 focus:ring-[#7356D8]/10"/></label>;
}
function Select({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: { value: string; label: string }[] }) {
  return <label className="block"><span className="mb-1.5 block text-xs font-bold text-[#716B83]">{label}</span><select value={value} onChange={e => onChange(e.target.value)} className="w-full rounded-xl border border-[#E8E3F0] bg-white px-3 py-2.5 text-sm outline-none focus:border-[#9A82E8]">{options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}</select></label>;
}
function Panel({ title, description, action, children }: { title: string; description?: string; action?: ReactNode; children: ReactNode }) {
  return <section className="overflow-hidden rounded-2xl border border-[#EEEAF5] bg-white shadow-[0_6px_22px_rgba(44,35,77,0.035)]"><div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F2EFF7] px-5 py-4"><div><h2 className="font-extrabold">{title}</h2>{description && <p className="mt-1 text-xs text-[#9992A8]">{description}</p>}</div>{action}</div><div className="p-5">{children}</div></section>;
}
function StatusPill({ value }: { value: string }) {
  const green = ["confirmed", "completed", "paid", "served", "ready"].includes(value);
  const red = ["rejected", "cancelled"].includes(value);
  return <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-bold ${green ? "bg-[#E8F8F1] text-[#26855F]" : red ? "bg-[#FFF0F0] text-[#C14E5C]" : "bg-[#FFF7E8] text-[#A8751A]"}`}>{statusText[value] || value}</span>;
}
function Empty({ children = "موردی برای نمایش وجود ندارد." }: { children?: string }) { return <div className="rounded-xl border border-dashed border-[#E7E2EF] py-10 text-center text-sm text-[#A29BAD]">{children}</div>; }

export default function AdminWorkspace({ section }: Props) {
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [toast, setToast] = useState("");
  const [data, setData] = useState<AnyRow[]>([]);
  const [secondary, setSecondary] = useState<AnyRow[]>([]);
  const [tertiary, setTertiary] = useState<AnyRow[]>([]);
  const [summary, setSummary] = useState<AnyRow>({});
  const [settings, setSettings] = useState<AnyRow>({ phone: "", address: "", opening_hours: {}, brand_colors: {}, social_links: {} });
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [form, setForm] = useState<AnyRow>({});
  const [quantities, setQuantities] = useState<Record<number, number>>({});
  const [paymentInputs, setPaymentInputs] = useState<Record<number, string>>({});
  const [notifications, setNotifications] = useState<AnyRow[]>([]);

  const notify = (message: string) => { setToast(message); window.setTimeout(() => setToast(""), 3500); };
  const load = useCallback(async (quiet = false) => {
    if (!quiet) setLoading(true); else setRefreshing(true);
    setError("");
    try {
      if (section === "dashboard") {
        const [s, b] = await Promise.all([adminRequest<AnyRow>("/admin/dashboard/summary"), adminRequest<AnyRow[]>("/admin/booking-requests?limit=8")]);
        setSummary(s); setData(b);
      } else if (section === "bookings") {
        const query = statusFilter === "all" ? "" : `?status=${statusFilter}`;
        setData(await adminRequest<AnyRow[]>(`/admin/booking-requests${query}`));
      } else if (section === "messages") {
        const query = statusFilter === "all" ? "" : `?status=${statusFilter}`;
        setData(await adminRequest<AnyRow[]>(`/admin/contact-messages${query}`));
      } else if (section === "customers") {
        setData(await adminRequest<AnyRow[]>(`/admin/customers${search ? `?q=${encodeURIComponent(toLatinDigits(search))}` : ""}`));
      } else if (section === "visits") {
        setData(await adminRequest<AnyRow[]>("/admin/visits"));
        setSecondary(await adminRequest<AnyRow[]>("/admin/customers?limit=100"));
      } else if (section === "cafe") {
        const [products, orders] = await Promise.all([adminRequest<AnyRow[]>("/admin/cafe/products"), adminRequest<AnyRow[]>("/admin/cafe/orders")]);
        setData(products); setSecondary(orders);
      } else if (section === "invoices") {
        const [invoices, payments] = await Promise.all([adminRequest<AnyRow[]>("/admin/invoices"), adminRequest<AnyRow[]>("/admin/payments")]);
        setData(invoices); setSecondary(payments);
      } else if (section === "reports") {
        setSummary(await adminRequest<AnyRow>("/admin/reports/summary"));
        setData(await adminRequest<AnyRow[]>("/admin/cash-movements"));
      } else if (section === "settings") {
        const [packages, addons, services, notifications, current] = await Promise.all([adminRequest<AnyRow[]>("/admin/birthday-packages"), adminRequest<AnyRow[]>("/admin/addons"), adminRequest<AnyRow[]>("/admin/services"), adminRequest<AnyRow[]>("/admin/notifications"), adminRequest<AnyRow>("/admin/settings/website")]);
        setData(packages); setSecondary(addons); setTertiary(services); setNotifications(notifications); setSettings(current);
      }
    } catch (e) { setError(e instanceof Error ? e.message : "دریافت اطلاعات با خطا مواجه شد."); }
    finally { setLoading(false); setRefreshing(false); }
  }, [section, statusFilter, search]);

  useEffect(() => { load(); }, [load]);
  const run = async (work: () => Promise<any>, message: string) => {
    setError("");
    try { await work(); notify(message); await load(true); }
    catch (e) { setError(e instanceof Error ? e.message : "عملیات انجام نشد."); }
  };
  const submit = async (e: FormEvent, work: () => Promise<any>, message: string) => { e.preventDefault(); await run(work, message); };

  const filteredBookings = useMemo(() => data, [data]);

  if (loading) return <div className="grid min-h-[45vh] place-items-center text-sm text-[#918BA4]"><RefreshCw className="mb-3 animate-spin"/>در حال دریافت اطلاعات...</div>;

  return <div className="space-y-6">
    {(error || toast) && <div className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm ${error ? "bg-[#FFF0F0] text-[#B84755]" : "bg-[#EAF8F1] text-[#247A57]"}`}><span>{error || toast}</span><button onClick={() => { setError(""); setToast(""); }}><X size={16}/></button></div>}
    <div className="flex flex-wrap items-center justify-between gap-3"><div><p className="text-sm text-[#8F899F]">مدیریت روزمره مجموعه</p><p className="mt-1 text-xs text-[#AAA4B4]">مبالغ به تومان نمایش داده می‌شوند.</p></div><Button tone="light" onClick={() => load(true)} disabled={refreshing}><RefreshCw size={16} className={refreshing ? "animate-spin" : ""}/>به‌روزرسانی</Button></div>

    {section === "dashboard" && <>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Metric icon={<CalendarCheck/>} label="کل درخواست‌های تولد" value={summary.booking_requests_total || 0} tint="purple"/>
        <Metric icon={<Clock3/>} label="در انتظار بررسی" value={summary.booking_requests_pending || 0} tint="yellow"/>
        <Metric icon={<Check/>} label="رزروهای تأییدشده" value={summary.booking_requests_confirmed || 0} tint="green"/>
        <Metric icon={<MessageSquare/>} label="پیام‌های خوانده‌نشده" value={summary.unread_messages || 0} tint="coral"/>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3"><Metric icon={<Users/>} label="تعداد مشتریان" value={summary.customers_total || 0} tint="purple"/><Metric icon={<Clock3/>} label="مراجعه‌های فعال" value={summary.active_visits || 0} tint="yellow"/><Metric icon={<Wallet/>} label="مانده فاکتورها" value={money(summary.outstanding_invoices || 0)} tint="coral"/></div>
      <Panel title="آخرین درخواست‌های رزرو" description="درخواست‌های اخیر مشتریان و وضعیت آن‌ها" action={<a href="/admin/bookings" className="text-xs font-bold text-[#7356D8]">مشاهده همه</a>}>
        {data.length ? <BookingTable rows={data.slice(0, 8)} onStatus={(id, status) => run(() => adminRequest(`/admin/booking-requests/${id}`, { method: "PATCH", body: JSON.stringify({ status }) }), "وضعیت رزرو تغییر کرد.")} onInvoice={(id) => run(() => adminRequest(`/admin/invoices/from-booking/${id}`, { method: "POST" }), "فاکتور رزرو صادر شد.")}/> : <Empty>هنوز درخواست رزروی ثبت نشده است.</Empty>}
      </Panel>
      <div className="grid gap-4 md:grid-cols-3"><QuickCard icon={<Users/>} title="مشتریان" text="مشاهده پرونده مشتریان و اطلاعات تماس" href="/admin/customers"/><QuickCard icon={<Clock3/>} title="ورود و خروج" text="ثبت مراجعه و محاسبه هزینه بازی" href="/admin/visits"/><QuickCard icon={<Coffee/>} title="کافه و صندوق" text="ثبت سفارش، کنترل موجودی و صدور فاکتور" href="/admin/cafe"/></div>
    </>}

    {section === "bookings" && <Panel title="مدیریت درخواست‌های تولد" description="تأیید، رد یا صدور فاکتور برای درخواست‌ها" action={<Select label="" value={statusFilter} onChange={setStatusFilter} options={[{ value: "all", label: "همه وضعیت‌ها" }, { value: "pending", label: "در انتظار" }, { value: "confirmed", label: "تأییدشده" }, { value: "rejected", label: "ردشده" }, { value: "cancelled", label: "لغوشده" }]}/>}>{filteredBookings.length ? <BookingTable rows={filteredBookings} onStatus={(id, status) => run(() => adminRequest(`/admin/booking-requests/${id}`, { method: "PATCH", body: JSON.stringify({ status }) }), "وضعیت رزرو به‌روزرسانی شد.")} onInvoice={(id) => run(() => adminRequest(`/admin/invoices/from-booking/${id}`, { method: "POST" }), "فاکتور رزرو صادر شد.")}/> : <Empty/>}</Panel>}

    {section === "messages" && <Panel title="پیام‌های دریافتی از سایت" description="پیام‌های فرم تماس که در دیتابیس ثبت شده‌اند." action={<Select label="" value={statusFilter} onChange={setStatusFilter} options={[{ value: "all", label: "همه پیام‌ها" }, { value: "unread", label: "خوانده‌نشده" }, { value: "read", label: "خوانده‌شده" }, { value: "closed", label: "بسته‌شده" }]}/>}>{data.length ? <div className="space-y-3">{data.map(m => <div key={m.id} className="rounded-xl border border-[#EEEAF5] p-4"><div className="flex flex-wrap items-center justify-between gap-2"><div><b>{m.full_name}</b><p dir="ltr" className="mt-1 text-right text-xs text-[#918BA4]">{m.phone}</p></div><div className="flex items-center gap-2"><StatusPill value={m.status}/><span className="text-xs text-[#A39DAF]">{faDateTime(m.created_at)}</span></div></div><p className="mt-3 text-sm font-bold">{m.subject}</p><p className="mt-1 whitespace-pre-wrap text-sm leading-7 text-[#716B83]">{m.message}</p><div className="mt-3 flex gap-2">{m.status !== "read" && <Button tone="light" onClick={() => run(() => adminRequest(`/admin/contact-messages/${m.id}/status?new_status=read`, { method: "PATCH" }), "پیام به‌عنوان خوانده‌شده ثبت شد.")}>علامت‌گذاری به‌عنوان خوانده‌شده</Button>}{m.status !== "closed" && <Button tone="light" onClick={() => run(() => adminRequest(`/admin/contact-messages/${m.id}/status?new_status=closed`, { method: "PATCH" }), "پیام بسته شد.")}>بستن پیام</Button>}</div></div>)}</div> : <Empty>پیامی برای نمایش وجود ندارد.</Empty>}</Panel>}

    {section === "customers" && <>
      <Panel title="ثبت مشتری جدید" description="شماره موبایل، شناسه اصلی پرونده مشتری است.">
        <form className="grid gap-3 md:grid-cols-4" onSubmit={e => submit(e, () => adminRequest("/admin/customers", { method: "POST", body: JSON.stringify(form) }), "مشتری ذخیره شد.") }>
          <Input label="نام و نام خانوادگی" required value={form.full_name || ""} onChange={v => setForm({ ...form, full_name: v })}/>
          <Input label="شماره موبایل" required value={form.phone || ""} onChange={v => setForm({ ...form, phone: toLatinDigits(v) })} placeholder="0912..."/>
          <Input label="ایمیل (اختیاری)" value={form.email || ""} onChange={v => setForm({ ...form, email: v })}/>
          <div className="flex items-end"><Button type="submit"><UserPlus size={17}/>ثبت مشتری</Button></div>
        </form>
      </Panel>
      <Panel title="فهرست مشتریان" action={<div className="relative"><Search size={16} className="absolute right-3 top-3 text-[#A49DB1]"/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="جست‌وجوی نام یا موبایل" className="w-56 rounded-xl border border-[#EAE5F2] py-2.5 pr-9 pl-3 text-sm outline-none focus:border-[#9A82E8]"/></div>}>
        {data.length ? <div className="overflow-x-auto"><table className="w-full min-w-[600px] text-right text-sm"><thead className="text-xs text-[#9690A5]"><tr><th className="pb-3">نام مشتری</th><th>شماره موبایل</th><th>ایمیل</th><th>تاریخ عضویت</th></tr></thead><tbody>{data.map(c => <tr key={c.id} className="border-t border-[#F2EFF7]"><td className="py-3 font-bold">{c.full_name}</td><td dir="ltr" className="text-right">{c.phone}</td><td>{c.email || "—"}</td><td>{faDate(c.created_at)}</td></tr>)}</tbody></table></div> : <Empty/>}
      </Panel>
    </>}

    {section === "visits" && <>
      <Panel title="ثبت ورود مشتری" description="برای مراجعه حضوری، مشتری را با شماره موبایل پیدا یا ایجاد می‌کنیم.">
        <form onSubmit={e => submit(e, () => adminRequest("/admin/visits/check-in", { method: "POST", body: JSON.stringify({ customer_name: form.customer_name, customer_phone: toLatinDigits(form.customer_phone || ""), child_name: form.child_name || null, child_count: parseAdminNumber(form.child_count || 1, 1), planned_minutes: parseAdminNumber(form.planned_minutes || 120, 120), base_fee: parseAdminNumber(form.base_fee || 0), extra_fee: parseAdminNumber(form.extra_fee || 0), booking_request_id: form.booking_request_id ? parseAdminNumber(form.booking_request_id) : null, notes: form.notes || null }) }), "ورود با موفقیت ثبت شد.")} className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <Input label="نام والد / مشتری" required value={form.customer_name || ""} onChange={v => setForm({ ...form, customer_name: v })}/>
          <Input label="شماره موبایل" required value={form.customer_phone || ""} onChange={v => setForm({ ...form, customer_phone: toLatinDigits(v) })} placeholder="0912..."/>
          <Input label="نام کودک" value={form.child_name || ""} onChange={v => setForm({ ...form, child_name: v })}/>
          <Input label="تعداد کودکان" type="number" value={form.child_count || 1} onChange={v => setForm({ ...form, child_count: v })}/>
          <Input label="مدت برنامه (دقیقه)" type="number" value={form.planned_minutes || 120} onChange={v => setForm({ ...form, planned_minutes: v })}/>
          <Input label="شناسه رزرو تولد (اختیاری)" type="number" value={form.booking_request_id || ""} onChange={v => setForm({ ...form, booking_request_id: v })}/>
          <Input label="هزینه پایه (تومان)" type="number" value={form.base_fee || 0} onChange={v => setForm({ ...form, base_fee: v })}/>
          <Input label="هزینه اضافی (تومان)" type="number" value={form.extra_fee || 0} onChange={v => setForm({ ...form, extra_fee: v })}/>
          <div className="flex items-end"><Button type="submit"><Plus size={17}/>ثبت ورود</Button></div>
        </form>
      </Panel>
      <Panel title="سوابق مراجعه" description="مراجعه‌های فعال را پس از پایان بازی تسویه و خارج کنید.">
        {data.length ? <div className="overflow-x-auto"><table className="w-full min-w-[800px] text-right text-sm"><thead className="text-xs text-[#9690A5]"><tr><th className="pb-3">مشتری</th><th>کودک</th><th>ورود</th><th>مدت</th><th>هزینه</th><th>وضعیت</th><th>عملیات</th></tr></thead><tbody>{data.map(v => <tr key={v.id} className="border-t border-[#F2EFF7]"><td className="py-3"><b>{v.customer_name}</b><p dir="ltr" className="text-right text-xs text-[#9A94A8]">{v.customer_phone}</p></td><td>{v.child_name || "—"} ({v.child_count})</td><td>{faDateTime(v.checked_in_at)}</td><td>{v.planned_minutes} دقیقه</td><td>{money(v.base_fee + v.extra_fee)}</td><td><StatusPill value={v.status}/></td><td>{v.status === "active" ? (v.child_id ? <span className="text-xs text-[#9992A8]">تسویه در پنل پذیرش</span> : <Button onClick={() => run(() => adminRequest(`/admin/visits/${v.id}/check-out`, { method: "POST" }), "مراجعه بسته شد و فاکتور صادر شد.")}><Check size={15}/>ثبت خروج</Button>) : <span className="text-xs text-[#9992A8]">تکمیل‌شده</span>}</td></tr>)}</tbody></table></div> : <Empty>هنوز مراجعه‌ای ثبت نشده است.</Empty>}
      </Panel>
    </>}

    {section === "cafe" && <>
      <Panel title="افزودن محصول کافه" description="قیمت و موجودی بر اساس تومان و تعداد ثبت می‌شود.">
        <form onSubmit={e => submit(e, () => adminRequest("/admin/cafe/products", { method: "POST", body: JSON.stringify({ sku: form.sku, name: form.name, category: form.category || "عمومی", price: parseAdminNumber(form.price || 0), stock_quantity: parseAdminNumber(form.stock_quantity || 0), is_available: true }) }), "محصول کافه اضافه شد.")} className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
          <Input label="کد کالا" required value={form.sku || ""} onChange={v => setForm({ ...form, sku: v })}/><Input label="نام محصول" required value={form.name || ""} onChange={v => setForm({ ...form, name: v })}/><Input label="دسته‌بندی" value={form.category || "عمومی"} onChange={v => setForm({ ...form, category: v })}/><Input label="قیمت (تومان)" required type="number" value={form.price || ""} onChange={v => setForm({ ...form, price: v })}/><div className="flex items-end gap-2"><div className="flex-1"><Input label="موجودی" type="number" value={form.stock_quantity ?? 0} onChange={v => setForm({ ...form, stock_quantity: v })}/></div><Button type="submit"><Plus size={16}/></Button></div>
        </form>
      </Panel>
      <Panel title="مدیریت قیمت و موجودی کالاها" description="تغییرات موجودی و قیمت برای سفارش‌های بعدی اعمال می‌شود.">
        {data.map(p => <div key={p.id} className="mb-3 flex flex-wrap items-center gap-3 rounded-xl border border-[#EEEAF5] p-3"><div className="min-w-[150px] flex-1"><b>{p.name}</b><p className="text-xs text-[#9992A8]">{p.sku} · {p.category}</p></div><div className="w-36"><Input label="قیمت" type="number" value={form[`product_price_${p.id}`] ?? p.price} onChange={v => setForm({ ...form, [`product_price_${p.id}`]: v })}/></div><div className="w-28"><Input label="موجودی" type="number" value={form[`product_stock_${p.id}`] ?? p.stock_quantity} onChange={v => setForm({ ...form, [`product_stock_${p.id}`]: v })}/></div><div className="w-36"><Select label="وضعیت" value={form[`product_active_${p.id}`] ?? String(p.is_available)} onChange={v => setForm({ ...form, [`product_active_${p.id}`]: v })} options={[{ value: "true", label: "فعال" }, { value: "false", label: "غیرفعال" }]}/></div><Button onClick={() => run(() => adminRequest(`/admin/cafe/products/${p.id}`, { method: "PATCH", body: JSON.stringify({ price: parseAdminNumber(form[`product_price_${p.id}`] ?? p.price), stock_quantity: parseAdminNumber(form[`product_stock_${p.id}`] ?? p.stock_quantity), is_available: (form[`product_active_${p.id}`] ?? String(p.is_available)) === "true" }) }), "مشخصات کالا ذخیره شد.")}><Save size={15}/>ذخیره</Button></div>)}
      </Panel>
      <Panel title="ثبت سفارش کافه" description="کالا و تعداد را انتخاب کن؛ موجودی و مبلغ در سرور محاسبه می‌شود.">
        {data.length ? <form onSubmit={e => submit(e, () => adminRequest("/admin/cafe/orders", { method: "POST", body: JSON.stringify({ customer_id: form.order_customer_id ? parseAdminNumber(form.order_customer_id) : null, visit_id: form.order_visit_id ? parseAdminNumber(form.order_visit_id) : null, discount: parseAdminNumber(form.discount || 0), note: form.order_note || null, items: data.filter(p => parseAdminNumber(quantities[p.id] || 0) > 0).map(p => ({ product_id: p.id, quantity: parseAdminNumber(quantities[p.id]) })) }) }), "سفارش ثبت و فاکتور صادر شد.")}>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{data.filter(p => p.is_available).map(p => <div key={p.id} className="flex items-center justify-between rounded-xl border border-[#EEEAF5] p-3"><div><b className="text-sm">{p.name}</b><p className="mt-1 text-xs text-[#9992A8]">{money(p.price)} · موجودی: {p.stock_quantity}</p></div><input aria-label={`تعداد ${p.name}`} type="number" min="0" max={p.stock_quantity} value={quantities[p.id] || 0} onChange={e => setQuantities({ ...quantities, [p.id]: parseAdminNumber(e.target.value) })} className="w-20 rounded-lg border border-[#EAE5F2] px-2 py-2 text-center"/></div>)}</div>
          <div className="mt-4 flex flex-wrap items-end gap-3"><div className="w-36"><Input label="شناسه مشتری (اختیاری)" type="number" value={form.order_customer_id || ""} onChange={v => setForm({ ...form, order_customer_id: v })}/></div><div className="w-36"><Input label="شناسه مراجعه (اختیاری)" type="number" value={form.order_visit_id || ""} onChange={v => setForm({ ...form, order_visit_id: v })}/></div><div className="w-40"><Input label="تخفیف (تومان)" type="number" value={form.discount || 0} onChange={v => setForm({ ...form, discount: v })}/></div><div className="min-w-[220px] flex-1"><Input label="توضیحات سفارش" value={form.order_note || ""} onChange={v => setForm({ ...form, order_note: v })}/></div><Button type="submit" disabled={!data.some(p => parseAdminNumber(quantities[p.id] || 0) > 0)}><ReceiptText size={17}/>ثبت سفارش و فاکتور</Button></div>
        </form> : <Empty>ابتدا محصولات کافه را تعریف کن.</Empty>}
      </Panel>
      <Panel title="سفارش‌های اخیر" description="وضعیت آماده‌سازی و تحویل سفارش‌ها">
        {secondary.length ? <div className="overflow-x-auto"><table className="w-full min-w-[650px] text-right text-sm"><thead className="text-xs text-[#9690A5]"><tr><th className="pb-3">شماره</th><th>اقلام</th><th>مبلغ</th><th>وضعیت</th><th>تغییر وضعیت</th></tr></thead><tbody>{secondary.map(o => <tr key={o.id} className="border-t border-[#F2EFF7]"><td className="py-3">#{o.id}</td><td>{o.items.map((i: AnyRow) => `${i.name} × ${i.quantity}`).join("، ")}</td><td>{money(o.total)}</td><td><StatusPill value={o.status}/></td><td><select value={o.status} onChange={e => run(() => adminRequest(`/admin/cafe/orders/${o.id}/status`, { method: "PATCH", body: JSON.stringify({ status: e.target.value }) }), "وضعیت سفارش تغییر کرد.")} className="rounded-lg border border-[#EAE5F2] px-2 py-1.5 text-xs"><option value="new">جدید</option><option value="preparing">در حال آماده‌سازی</option><option value="ready">آماده تحویل</option><option value="served">تحویل‌شده</option><option value="cancelled">لغو</option></select></td></tr>)}</tbody></table></div> : <Empty>هنوز سفارشی ثبت نشده است.</Empty>}
      </Panel>
    </>}

    {section === "invoices" && <>
      <Panel title="فاکتورها و دریافت‌ها" description="با ثبت هر دریافت، مانده فاکتور و جریان نقدی به‌روزرسانی می‌شود.">
        {data.length ? <div className="space-y-3">{data.map(inv => <div key={inv.id} className="rounded-xl border border-[#EEEAF5] p-4"><div className="flex flex-wrap items-start justify-between gap-2"><div><b>{inv.invoice_number}</b><p className="mt-1 text-xs text-[#9992A8]">{inv.customer_name} · {inv.description} · {faDateTime(inv.issued_at)}</p></div><StatusPill value={inv.status}/></div><div className="mt-3 grid gap-2 text-sm sm:grid-cols-3"><div className="rounded-lg bg-[#F8F6FC] p-3"><small className="text-[#9992A8]">مبلغ کل</small><b className="mt-1 block">{money(inv.total)}</b></div><div className="rounded-lg bg-[#F8F6FC] p-3"><small className="text-[#9992A8]">پرداخت‌شده</small><b className="mt-1 block">{money(inv.paid_amount)}</b></div><div className="rounded-lg bg-[#F8F6FC] p-3"><small className="text-[#9992A8]">مانده</small><b className="mt-1 block">{money(inv.remaining)}</b></div></div>{inv.remaining > 0 && <div className="mt-3 flex flex-wrap items-end gap-2"><div className="w-44"><Input label="مبلغ دریافتی (تومان)" type="number" value={paymentInputs[inv.id] || ""} onChange={v => setPaymentInputs({ ...paymentInputs, [inv.id]: v })}/></div><div className="w-36"><Select label="روش پرداخت" value={form[`method_${inv.id}`] || "card"} onChange={v => setForm({ ...form, [`method_${inv.id}`]: v })} options={[{ value: "cash", label: "نقدی" }, { value: "card", label: "کارت‌خوان" }, { value: "transfer", label: "کارت‌به‌کارت" }, { value: "online", label: "آنلاین (ثبت دستی)" }, { value: "other", label: "سایر" }]}/></div><Button onClick={() => run(() => adminRequest(`/admin/invoices/${inv.id}/payments`, { method: "POST", body: JSON.stringify({ amount: parseAdminNumber(paymentInputs[inv.id]), method: form[`method_${inv.id}`] || "card" }) }), "پرداخت ثبت شد.")} disabled={!parseAdminNumber(paymentInputs[inv.id])}><Wallet size={16}/>ثبت دریافت</Button></div>}</div>)}</div> : <Empty>هنوز فاکتوری صادر نشده است. از صفحه رزرو یا ورود و خروج فاکتور بساز.</Empty>}
      </Panel>
      <Panel title="آخرین تراکنش‌ها"><div className="overflow-x-auto"><table className="w-full min-w-[500px] text-right text-sm"><thead className="text-xs text-[#9690A5]"><tr><th className="pb-3">شناسه</th><th>فاکتور</th><th>روش</th><th>مبلغ</th><th>تاریخ</th></tr></thead><tbody>{secondary.map(p => <tr key={p.id} className="border-t border-[#F2EFF7]"><td className="py-3">#{p.id}</td><td>{p.invoice_id || "—"}</td><td>{p.method}</td><td>{money(p.amount)}</td><td>{faDateTime(p.created_at)}</td></tr>)}</tbody></table>{!secondary.length && <Empty>تراکنشی ثبت نشده است.</Empty>}</div></Panel>
    </>}

    {section === "reports" && <>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"><Metric icon={<Wallet/>} label="دریافتی بازه" value={money(summary.revenue_received || 0)} tint="green"/><Metric icon={<Users/>} label="تعداد مراجعه" value={summary.visits_count || 0} tint="purple"/><Metric icon={<Clock3/>} label="مراجعه فعال" value={summary.active_visits || 0} tint="yellow"/><Metric icon={<ReceiptText/>} label="مانده فاکتورها" value={money(summary.outstanding_invoices || 0)} tint="coral"/></div>
      <div className="grid gap-4 md:grid-cols-2"><Metric icon={<TrendingUp/>} label="خالص جریان نقدی" value={money(summary.net_cash_flow || 0)} tint="green"/><Metric icon={<Coffee/>} label="تعداد سفارش کافه" value={summary.cafe_orders_count || 0} tint="purple"/></div>
      <Panel title="ثبت هزینه / خروج وجه" description="برای ثبت هزینه‌های مجموعه، نوع خروج وجه را انتخاب کن.">
        <form onSubmit={e => submit(e, () => adminRequest("/admin/cash-movements", { method: "POST", body: JSON.stringify({ direction: "expense", category: form.expense_category || "هزینه جاری", amount: parseAdminNumber(form.expense_amount), description: form.expense_description || "" }) }), "هزینه در صندوق ثبت شد.")} className="grid gap-3 md:grid-cols-4"><Input label="دسته هزینه" value={form.expense_category || ""} onChange={v => setForm({ ...form, expense_category: v })}/><Input label="مبلغ (تومان)" required type="number" value={form.expense_amount || ""} onChange={v => setForm({ ...form, expense_amount: v })}/><Input label="توضیحات" value={form.expense_description || ""} onChange={v => setForm({ ...form, expense_description: v })}/><div className="flex items-end"><Button type="submit"><Plus size={16}/>ثبت هزینه</Button></div></form>
      </Panel>
      <Panel title="گردش صندوق" description="ثبت دریافت‌های فاکتور و هزینه‌های دستی"><div className="overflow-x-auto"><table className="w-full min-w-[600px] text-right text-sm"><thead className="text-xs text-[#9690A5]"><tr><th className="pb-3">تاریخ</th><th>نوع</th><th>دسته</th><th>توضیحات</th><th>مبلغ</th></tr></thead><tbody>{data.map(m => <tr key={m.id} className="border-t border-[#F2EFF7]"><td className="py-3">{faDateTime(m.created_at)}</td><td><StatusPill value={m.direction === "income" ? "paid" : "cancelled"}/></td><td>{m.category}</td><td>{m.description}</td><td>{money(m.amount)}</td></tr>)}</tbody></table>{!data.length && <Empty>گردش مالی ثبت نشده است.</Empty>}</div></Panel>
    </>}

    {section === "settings" && <>
      <Panel title="افزودن پکیج تولد" description="پکیج جدید پس از ذخیره در فرم رزرو سایت قابل انتخاب خواهد بود.">
        <form onSubmit={e => submit(e, () => adminRequest("/admin/birthday-packages", { method: "POST", body: JSON.stringify({ slug: form.package_slug, name: form.package_name, description: form.package_description || "", price: parseAdminNumber(form.package_price || 0), duration_minutes: parseAdminNumber(form.package_duration || 180, 180), max_children: parseAdminNumber(form.package_children || 10, 10), is_active: true, sort_order: 10 }) }), "پکیج جدید ایجاد شد.")} className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <Input label="شناسه انگلیسی" required value={form.package_slug || ""} onChange={v => setForm({ ...form, package_slug: v })} placeholder="family-plus"/><Input label="نام پکیج" required value={form.package_name || ""} onChange={v => setForm({ ...form, package_name: v })}/><Input label="قیمت (تومان)" type="number" value={form.package_price || ""} onChange={v => setForm({ ...form, package_price: v })}/><Input label="مدت (دقیقه)" type="number" value={form.package_duration || 180} onChange={v => setForm({ ...form, package_duration: v })}/><Input label="حداکثر کودک" type="number" value={form.package_children || 10} onChange={v => setForm({ ...form, package_children: v })}/><div className="sm:col-span-2"><Input label="توضیحات" value={form.package_description || ""} onChange={v => setForm({ ...form, package_description: v })}/></div><div className="flex items-end"><Button type="submit"><Plus size={16}/>افزودن پکیج</Button></div>
        </form>
      </Panel>
      <Panel title="مدیریت پکیج‌های تولد" description="تغییر قیمت در درخواست‌های جدید اعمال می‌شود؛ قیمت رزروهای قبلی ثابت می‌ماند.">
        {data.map(p => <div key={p.id} className="mb-3 flex flex-wrap items-center gap-3 rounded-xl border border-[#EEEAF5] p-3"><div className="min-w-[180px] flex-1"><b>{p.name}</b><p className="text-xs text-[#9992A8]">{p.description}</p></div><div className="w-40"><Input label="قیمت (تومان)" type="number" value={form[`price_${p.id}`] ?? p.price} onChange={v => setForm({ ...form, [`price_${p.id}`]: v })}/></div><Button onClick={() => run(() => adminRequest(`/admin/birthday-packages/${p.id}`, { method: "PATCH", body: JSON.stringify({ price: parseAdminNumber(form[`price_${p.id}`] ?? p.price) }) }), "قیمت پکیج به‌روزرسانی شد.")}><Save size={15}/>ذخیره</Button></div>)}
      </Panel>
      <Panel title="خدمات اضافی" description="قیمت خدمات مکمل جشن تولد">
        {secondary.map(a => <div key={a.id} className="mb-3 flex flex-wrap items-center gap-3 rounded-xl border border-[#EEEAF5] p-3"><div className="min-w-[180px] flex-1"><b>{a.name}</b><p className="text-xs text-[#9992A8]">{a.description}</p></div><div className="w-40"><Input label="قیمت (تومان)" type="number" value={form[`addon_${a.id}`] ?? a.price} onChange={v => setForm({ ...form, [`addon_${a.id}`]: v })}/></div><Button onClick={() => run(() => adminRequest(`/admin/addons/${a.id}`, { method: "PATCH", body: JSON.stringify({ price: parseAdminNumber(form[`addon_${a.id}`] ?? a.price) }) }), "قیمت خدمت به‌روزرسانی شد.")}><Save size={15}/>ذخیره</Button></div>)}
      </Panel>
      <Panel title="افزودن خدمت جدید" description="خدمات فعال از API عمومی قابل دریافت هستند.">
        <form onSubmit={e => submit(e, () => adminRequest("/admin/services", { method: "POST", body: JSON.stringify({ slug: form.service_slug, title: form.service_title, description: form.service_description || "", is_active: true, sort_order: tertiary.length + 1 }) }), "خدمت جدید ثبت شد.")} className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <Input label="شناسه انگلیسی" required value={form.service_slug || ""} onChange={v => setForm({ ...form, service_slug: v })}/><Input label="عنوان خدمت" required value={form.service_title || ""} onChange={v => setForm({ ...form, service_title: v })}/><Input label="توضیحات" value={form.service_description || ""} onChange={v => setForm({ ...form, service_description: v })}/><div className="flex items-end"><Button type="submit"><Plus size={16}/>افزودن خدمت</Button></div>
        </form>
      </Panel>
      <Panel title="مدیریت خدمات سایت" description="فعال یا غیرفعال کردن خدماتی که از API عمومی دریافت می‌شوند.">
        {tertiary.map(service => <div key={service.id} className="mb-3 flex flex-wrap items-center gap-3 rounded-xl border border-[#EEEAF5] p-3"><div className="min-w-[180px] flex-1"><b>{service.title}</b><p className="text-xs text-[#9992A8]">{service.description}</p></div><label className="flex items-center gap-2 text-xs"><input type="checkbox" checked={service.is_active} onChange={e => run(() => adminRequest(`/admin/services/${service.id}`, { method: "PATCH", body: JSON.stringify({ is_active: e.target.checked }) }), "وضعیت خدمت به‌روزرسانی شد.")}/>فعال</label></div>)}
        {!tertiary.length && <Empty>خدمتی تعریف نشده است.</Empty>}
      </Panel>
      <Panel title="وضعیت صف پیامک" description="پیام‌ها فعلاً برای بررسی در دیتابیس ثبت می‌شوند و از طریق سرویس بیرونی ارسال نمی‌شوند.">
        <div className="rounded-xl bg-[#FFF8E8] p-3 text-xs leading-6 text-[#8B6728]">اتصال پیامک واقعی نیازمند انتخاب ارائه‌دهنده و تنظیم کلید API آن است. هیچ پیامکی از این نسخه به شبکه مخابراتی ارسال نمی‌شود.</div>
        <p className="mt-3 text-xs text-[#9A94A8]">برای ارسال آزمایشی، فرم ثبت پیامک در همین صفحه را استفاده کن.</p>
        {notifications.length > 0 && <div className="mt-4 space-y-2">{notifications.slice(0, 5).map(n => <div key={n.id} className="flex flex-wrap justify-between gap-2 rounded-lg border border-[#F0EDF6] p-3 text-xs"><span dir="ltr">{n.recipient}</span><span className="flex-1 text-right">{n.message}</span><StatusPill value={n.status}/></div>)}</div>}
      </Panel>
      <Panel title="اطلاعات مجموعه" description="اطلاعات تماس که برای سایت و مدیریت استفاده می‌شوند.">
        <form onSubmit={e => submit(e, () => adminRequest("/admin/settings/website", { method: "PUT", body: JSON.stringify({ ...settings, opening_hours: settings.opening_hours || {}, brand_colors: settings.brand_colors || {}, social_links: settings.social_links || {} }) }), "تنظیمات ذخیره شد.")} className="grid gap-3 md:grid-cols-2"><Input label="شماره تماس" value={settings.phone || ""} onChange={v => setSettings({ ...settings, phone: v })}/><Input label="نشانی" value={settings.address || ""} onChange={v => setSettings({ ...settings, address: v })}/><div className="md:col-span-2"><Button type="submit"><Save size={16}/>ذخیره اطلاعات مجموعه</Button></div></form>
      </Panel>
      <Panel title="ثبت پیامک آزمایشی" description="در این نسخه پیامک فقط در صف داخلی ثبت می‌شود؛ برای ارسال واقعی باید پنل پیامکی متصل شود.">
        <form onSubmit={e => submit(e, () => adminRequest("/admin/notifications/test", { method: "POST", body: JSON.stringify({ phone: toLatinDigits(form.sms_phone || ""), message: form.sms_message }) }), "پیام در صف داخلی ثبت شد؛ ارسال واقعی فعال نیست.")} className="grid gap-3 md:grid-cols-3"><Input label="شماره موبایل" value={form.sms_phone || ""} onChange={v => setForm({ ...form, sms_phone: toLatinDigits(v) })} placeholder="0912..."/><Input label="متن پیام" value={form.sms_message || ""} onChange={v => setForm({ ...form, sms_message: v })}/><div className="flex items-end"><Button type="submit">ثبت در صف پیامک</Button></div></form>
      </Panel>
    </>}
  </div>;
}

function Metric({ icon, label, value, tint }: { icon: ReactNode; label: string; value: string | number; tint: "purple" | "yellow" | "green" | "coral" }) {
  const tones = { purple: "bg-[#F1ECFF] text-[#7356D8]", yellow: "bg-[#FFF7E5] text-[#B98225]", green: "bg-[#E9F8F1] text-[#29865F]", coral: "bg-[#FFF0EE] text-[#D36C63]" };
  return <div className="rounded-2xl border border-[#EEEAF5] bg-white p-5 shadow-[0_6px_22px_rgba(44,35,77,0.035)]"><div className={`grid h-10 w-10 place-items-center rounded-xl ${tones[tint]}`}>{icon}</div><p className="mt-4 text-xs font-semibold text-[#928BA2]">{label}</p><p className="mt-1 text-xl font-extrabold">{value}</p></div>;
}
function QuickCard({ icon, title, text, href }: { icon: ReactNode; title: string; text: string; href: string }) {
  return <a href={href} className="rounded-2xl border border-[#EEEAF5] bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-lg"><span className="grid h-10 w-10 place-items-center rounded-xl bg-[#F1ECFF] text-[#7356D8]">{icon}</span><b className="mt-3 block">{title}</b><p className="mt-1 text-xs leading-6 text-[#928BA2]">{text}</p></a>;
}
function BookingTable({ rows, onStatus, onInvoice }: { rows: AnyRow[]; onStatus: (id: number, status: string) => void; onInvoice: (id: number) => void }) {
  return <div className="overflow-x-auto"><table className="w-full min-w-[900px] text-right text-sm"><thead className="text-xs text-[#9690A5]"><tr><th className="pb-3">کد پیگیری</th><th>والد / مشتری</th><th>پکیج</th><th>تاریخ و سانس</th><th>مبلغ</th><th>وضعیت</th><th>عملیات</th></tr></thead><tbody>{rows.map(row => <tr key={row.id} className="border-t border-[#F2EFF7]"><td className="py-3 font-bold text-[#7356D8]">{row.reference_code}</td><td><b>{row.parent_name}</b><p dir="ltr" className="text-right text-xs text-[#9A94A8]">{row.phone}</p></td><td>{row.package_name}</td><td>{faDate(row.event_date)}<p className="text-xs text-[#9A94A8]">{row.time_slot}</p></td><td>{money(row.total_estimated)}</td><td><StatusPill value={row.status}/></td><td><div className="flex items-center gap-2">{row.status === "pending" && <><button title="تأیید" onClick={() => onStatus(row.id, "confirmed")} className="rounded-lg bg-[#EAF8F1] p-2 text-[#27845D]"><Check size={16}/></button><button title="رد" onClick={() => onStatus(row.id, "rejected")} className="rounded-lg bg-[#FFF0F0] p-2 text-[#C84E5C]"><X size={16}/></button></>}{row.status === "confirmed" && <button onClick={() => onInvoice(row.id)} className="rounded-lg bg-[#F1ECFF] px-3 py-2 text-xs font-bold text-[#7356D8]">صدور فاکتور</button>}</div></td></tr>)}</tbody></table></div>;
}
