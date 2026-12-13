"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ReactNode, useEffect, useState } from "react";
import { adminRequest } from "@/lib/admin-api";
import { LayoutDashboard, CalendarDays, Users, Clock3, Coffee, ReceiptText, BarChart3, Settings, LogOut, Sparkles, Menu, X, MessageSquare } from "lucide-react";

type User = { full_name: string; email: string; role: string };
const navItems = [
  { href: "/admin", label: "نمای کلی", icon: LayoutDashboard },
  { href: "/admin/bookings", label: "درخواست‌های رزرو", icon: CalendarDays },
  { href: "/admin/messages", label: "پیام‌های تماس", icon: MessageSquare },
  { href: "/admin/customers", label: "مشتریان", icon: Users },
  { href: "/admin/visits", label: "ورود و خروج", icon: Clock3 },
  { href: "/admin/cafe", label: "کافه و صندوق", icon: Coffee },
  { href: "/admin/invoices", label: "فاکتورها و پرداخت‌ها", icon: ReceiptText },
  { href: "/admin/reports", label: "گزارش‌ها", icon: BarChart3 },
  { href: "/admin/settings", label: "پکیج‌ها و تنظیمات", icon: Settings },
];

export default function AdminShell({ children, title }: { children: ReactNode; title: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("playcenter_admin_token");
    if (!token) { router.replace("/admin/login"); return; }
    adminRequest<User>("/admin/auth/me")
      .then(setUser)
      .catch(() => router.replace("/admin/login"))
      .finally(() => setReady(true));
  }, [router]);

  const logout = () => {
    localStorage.removeItem("playcenter_admin_token");
    router.replace("/admin/login");
  };

  if (!ready || !user) return <div className="min-h-screen grid place-items-center bg-[#FFFCF6] text-[#5D5870]"><div className="text-center"><div className="mx-auto mb-3 h-10 w-10 animate-spin rounded-full border-4 border-[#E6DFFC] border-t-[#7356D8]"/>در حال بررسی دسترسی مدیر...</div></div>;

  return (
    <div dir="rtl" className="min-h-screen bg-[#F8F7FC] text-[#29263A]">
      {mobileOpen && <button aria-label="بستن منو" onClick={() => setMobileOpen(false)} className="fixed inset-0 z-40 bg-black/30 lg:hidden"/>}
      <aside className={`fixed inset-y-0 right-0 z-50 flex w-[270px] flex-col border-l border-[#EEEAF7] bg-white transition-transform lg:translate-x-0 ${mobileOpen ? "translate-x-0" : "translate-x-full lg:translate-x-0"}`}>
        <div className="flex h-20 items-center justify-between border-b border-[#F0EDF6] px-6">
          <Link href="/admin" className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-2xl bg-[#7356D8] text-white"><Sparkles size={21}/></span><span><b className="block text-lg">پلی‌سنتر</b><small className="text-xs text-[#918BA4]">مدیریت مجموعه</small></span></Link>
          <button onClick={() => setMobileOpen(false)} className="rounded-lg p-2 text-[#8B849E] lg:hidden"><X size={20}/></button>
        </div>
        <div className="px-5 py-5"><div className="rounded-2xl bg-[#F7F4FF] p-4"><p className="text-xs text-[#8B7AB8]">خوش آمدید</p><p className="mt-1 font-bold">{user.full_name}</p><p className="mt-1 text-xs text-[#918BA4]">{user.email}</p></div></div>
        <nav className="flex-1 space-y-1 overflow-y-auto px-3 pb-4">
          {navItems.map(({ href, label, icon: Icon }) => {
            const active = href === "/admin" ? pathname === href : pathname.startsWith(href);
            return <Link key={href} href={href} onClick={() => setMobileOpen(false)} className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${active ? "bg-[#7356D8] text-white shadow-lg shadow-[#7356D8]/20" : "text-[#716B83] hover:bg-[#F7F4FF] hover:text-[#7356D8]"}`}><Icon size={19}/>{label}</Link>;
          })}
        </nav>
        <div className="border-t border-[#F0EDF6] p-4"><button onClick={logout} className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-[#D45E68] hover:bg-[#FFF1F1]"><LogOut size={18}/>خروج از حساب</button></div>
      </aside>
      <div className="lg:pr-[270px]">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-[#EEEAF7] bg-white/90 px-4 backdrop-blur md:px-8">
          <div className="flex items-center gap-3"><button onClick={() => setMobileOpen(true)} className="rounded-xl p-2 text-[#7356D8] hover:bg-[#F7F4FF] lg:hidden"><Menu size={21}/></button><div><p className="text-xs text-[#9B95AA]">پنل مدیریت / پلی‌سنتر</p><h1 className="font-extrabold">{title}</h1></div></div>
          <Link href="/" target="_blank" className="rounded-xl border border-[#EAE5F5] px-3 py-2 text-xs font-bold text-[#7356D8] hover:bg-[#F7F4FF]">مشاهده وب‌سایت</Link>
        </header>
        <main className="mx-auto max-w-[1500px] p-4 md:p-8">{children}</main>
      </div>
    </div>
  );
}
