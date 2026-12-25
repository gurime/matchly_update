"use client";

import Link from "next/link";
import {
ShieldCheck,
HeartHandshake,
Sparkles,
Users,
MessageSquareWarning,
ArrowRight,
DollarSign,
} from "lucide-react";

const adminSections = [
{
title: "Coach Management",
description:
"Review coach applications, manage active coaches, handle payouts, and deactivate accounts.",
href: "/admin/coach-management",
cta: "Manage Coaches",
icon: HeartHandshake,
accent: "bg-blue-50 text-blue-600",
},
{
title: "Date Perks Approvals",
description:
"Verify couple milestones and approve funded dates, dinners, VIP nights, and hotel getaways.",
href: "/admin/date-perks",
cta: "Review Claims",
icon: Sparkles,
accent: "bg-rose-50 text-rose-600",
},
{
title: "Members & Subscriptions",
description:
"Search member accounts, verify profiles, and manage Premium subscription status.",
href: "/admin/members",
cta: "View Members",
icon: Users,
accent: "bg-purple-50 text-purple-600",
},
{
title: "Reports & Moderation",
description:
"Handle flagged discussions, blocked user reports, and community safety reviews.",
href: "/admin/reports",
cta: "Open Queue",
icon: MessageSquareWarning,
accent: "bg-amber-50 text-amber-600",
},
];

export default function AdminHub() {
return (
<main className="min-h-screen bg-slate-50 pb-20 text-slate-900">
<section className="border-b border-slate-200 bg-linear-to-br from-blue-50 via-purple-50 to-rose-50">
<div className="mx-auto max-w-6xl px-6 py-12">
<span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-1.5 text-sm font-semibold text-blue-700">
<ShieldCheck className="h-4 w-4" aria-hidden="true" />
Matchli Admin
</span>
<h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
Admin Hub
</h1>
<p className="mt-2 max-w-2xl text-slate-600">
Manage coaches, payouts, Date Perks approvals, and community safety
from one place.
</p>

{/* Quick Stats (wire up to Supabase later) */}
<div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
<div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
<p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
Active Coaches
</p>
<p className="mt-1 text-2xl font-bold text-slate-900">3</p>
</div>
<div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
<p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
Pending Payouts
</p>
<p className="mt-1 flex items-center gap-1 text-2xl font-bold text-blue-700">
<DollarSign className="h-5 w-5" aria-hidden="true" />
1,250
</p>
</div>
<div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
<p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
Perk Claims Pending
</p>
<p className="mt-1 text-2xl font-bold text-rose-600">4</p>
</div>
<div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
<p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
Open Reports
</p>
<p className="mt-1 text-2xl font-bold text-slate-900">0</p>
</div>
</div>
</div>
</section>

<section className="mx-auto max-w-6xl px-6 pt-10">
<div className="grid gap-6 sm:grid-cols-2">
{adminSections.map((item) => {
const Icon = item.icon;
return (
<Link
key={item.href}
href={item.href}
className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md"
>
<div
className={`mb-4 inline-flex w-fit rounded-xl p-3 ${item.accent}`}
>
<Icon className="h-6 w-6" aria-hidden="true" />
</div>
<h2 className="text-xl font-semibold text-slate-900">
{item.title}
</h2>
<p className="mt-2 flex-1 text-sm leading-6 text-slate-600">
{item.description}
</p>
<span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 transition-all group-hover:gap-2.5">
{item.cta}
<ArrowRight className="h-4 w-4" aria-hidden="true" />
</span>
</Link>
);
})}
</div>
</section>
</main>
);
}