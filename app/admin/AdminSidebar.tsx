"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
ShieldCheck,
LayoutDashboard,
HeartHandshake,
Sparkles,
Users,
MessageSquareWarning,
ArrowLeft,
Menu,
X,
LogOut,
} from "lucide-react";

type AdminSidebarProps = {
adminName?: string;
adminEmail?: string;
};

type NavItem = {
label: string;
href: string;
icon: React.ComponentType<{ className?: string }>;
badge?: number;
};

type NavGroup = {
heading: string;
items: NavItem[];
};

const navGroups: NavGroup[] = [
{
heading: "Overview",
items: [{ label: "Admin Hub", href: "/admin", icon: LayoutDashboard }],
},
{
heading: "Operations",
items: [
{
label: "Coach Management",
href: "/admin/coach-management",
icon: HeartHandshake,
},
{
label: "Date Perks",
href: "/admin/date-perks",
icon: Sparkles,
badge: 4, // Wire to Supabase pending claims count
},
{ label: "Members", href: "/admin/members", icon: Users },
{
label: "Reports",
href: "/admin/reports",
icon: MessageSquareWarning,
badge: 0, // Wire to Supabase open reports count
},
],
},
];

export default function AdminSidebar({
adminName,
adminEmail,
}: AdminSidebarProps) {
const pathname = usePathname();
const [mobileOpen, setMobileOpen] = useState(false);

const isActive = (href: string) =>
href === "/admin"
? pathname === "/admin"
: pathname === href || pathname.startsWith(href + "/");

const activeLabel =
navGroups
.flatMap((g) => g.items)
.find((item) => isActive(item.href))?.label ?? "Control Panel";

const avatarInitial = (adminName?.trim()?.[0] ?? "A").toUpperCase();

const sidebarContent = (
<div className="flex h-full flex-col bg-white">
{/* Brand */}
<div className="flex items-center justify-between gap-2 border-b border-slate-200 px-5 py-5">
<div className="flex min-w-0 items-center gap-2.5">
<div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-linear-to-r from-blue-600 to-rose-500 text-white shadow-sm">
<ShieldCheck className="h-5 w-5" aria-hidden="true" />
</div>
<div className="min-w-0">
<p className="truncate text-sm font-bold leading-tight text-slate-900">
Matchli Admin{adminName ? ` | ${adminName}` : ""}
</p>
<p className="truncate text-[11px] font-medium text-slate-500">
{activeLabel}
</p>
</div>
</div>

{/* Mobile close button inside drawer */}
<button
type="button"
aria-label="Close menu"
onClick={() => setMobileOpen(false)}
className="shrink-0 rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-800 lg:hidden"
>
<X className="h-5 w-5" />
</button>
</div>

{/* Navigation */}
<nav
aria-label="Admin navigation"
className="flex-1 space-y-6 overflow-y-auto p-3"
>
{navGroups.map((group) => (
<div key={group.heading}>
<p className="mb-1.5 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
{group.heading}
</p>
<div className="space-y-1">
{group.items.map((item) => {
const Icon = item.icon;
const active = isActive(item.href);

return (
<Link
key={item.href}
href={item.href}
onClick={() => setMobileOpen(false)}
className={`group flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold transition ${
active
? "bg-linear-to-r from-blue-600 to-rose-500 text-white shadow-sm"
: "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
}`}
>
<span className="flex items-center gap-3">
<Icon
className={`h-4 w-4 shrink-0 ${
active
? "text-white"
: "text-slate-400 group-hover:text-slate-700"
}`}
aria-hidden="true"
/>
{item.label}
</span>

{typeof item.badge === "number" && item.badge > 0 && (
<span
className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
active
? "bg-white/25 text-white"
: "bg-rose-100 text-rose-600"
}`}
>
{item.badge}
</span>
)}
</Link>
);
})}
</div>
</div>
))}
</nav>

{/* Footer: Admin profile & quick links */}
<div className="space-y-2 border-t border-slate-200 p-3">
<div className="flex items-center gap-3 rounded-xl bg-slate-50 px-3 py-2.5">
<div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-linear-to-r from-blue-600 to-rose-500 text-xs font-bold text-white">
{avatarInitial}
</div>
<div className="min-w-0 flex-1">
<p className="truncate text-xs font-semibold text-slate-900">
{adminName ?? "Admin Account"}
</p>
<p className="truncate text-[11px] text-slate-500">
{adminEmail ?? "admin@matchli.com"}
</p>
</div>
</div>

<Link
href="/"
className="flex items-center gap-2.5 rounded-xl px-3.5 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
>
<ArrowLeft className="h-4 w-4" aria-hidden="true" />
Back to Matchli
</Link>

<button
type="button"
onClick={() => {
// Hook up supabase.auth.signOut() here later
}}
className="flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2 text-sm font-medium text-rose-600 transition hover:bg-rose-50"
>
<LogOut className="h-4 w-4" aria-hidden="true" />
Sign Out
</button>
</div>
</div>
);

return (
<>
{/* Mobile top bar */}
<div className="sticky top-0 z-40 flex items-center justify-between gap-2 border-b border-slate-200 bg-white px-4 py-3 lg:hidden">
<div className="flex min-w-0 items-center gap-2">
<div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-linear-to-r from-blue-600 to-rose-500 text-white">
<ShieldCheck className="h-4 w-4" aria-hidden="true" />
</div>
<div className="min-w-0">
<span className="block truncate text-sm font-bold leading-tight text-slate-900">
Matchli Admin{adminName ? ` | ${adminName}` : ""}
</span>
<span className="block truncate text-[11px] font-medium text-slate-500">
{activeLabel}
</span>
</div>
</div>
<button
type="button"
aria-label={mobileOpen ? "Close menu" : "Open menu"}
onClick={() => setMobileOpen((v) => !v)}
className="shrink-0 rounded-lg p-2 text-slate-700 hover:bg-slate-100"
>
{mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
</button>
</div>

{/* Mobile drawer */}
{mobileOpen && (
<div className="fixed inset-0 z-50 lg:hidden">
<div
className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs"
onClick={() => setMobileOpen(false)}
/>
<aside className="fixed inset-y-0 left-0 w-64 border-r border-slate-200 bg-white shadow-xl">
{sidebarContent}
</aside>
</div>
)}

{/* Desktop sidebar */}
<aside className="hidden w-64 shrink-0 border-r border-slate-200 bg-white lg:sticky lg:top-0 lg:block lg:h-screen">
{sidebarContent}
</aside>
</>
);
}