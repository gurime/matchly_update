"use client";

import { useState } from "react";
import Link from "next/link";
import {
ArrowLeft,
Sparkles,
CheckCircle2,
XCircle,
DollarSign,
Wine,
Utensils,
Music,
Hotel,
} from "lucide-react";

type ClaimStatus = "pending" | "approved" | "funded" | "rejected";
type PerkTier = "TIER 01" | "TIER 02" | "TIER 03" | "TIER 04";

type PerkClaim = {
id: number;
couple: string;
tier: PerkTier;
perkTitle: string;
milestone: string;
venue: string;
amount: number;
submittedAt: string;
status: ClaimStatus;
};

const initialClaims: PerkClaim[] = [
{
id: 1,
couple: "Jordan M. & Taylor R.",
tier: "TIER 01",
perkTitle: "First Spark",
milestone: "First Official Date Verified",
venue: "Blue Bottle Coffee",
amount: 40,
submittedAt: "2h ago",
status: "pending",
},
{
id: 2,
couple: "Elena M. & Marcus D.",
tier: "TIER 02",
perkTitle: "Milestone Dinner",
milestone: "3rd–5th Verified Date",
venue: "Osteria Bella",
amount: 180,
submittedAt: "5h ago",
status: "pending",
},
{
id: 3,
couple: "Chris K. & Sam P.",
tier: "TIER 03",
perkTitle: "VIP Night Out",
milestone: "30+ Days & Coach Check-In",
venue: "Skyline Jazz Lounge",
amount: 320,
submittedAt: "1d ago",
status: "approved",
},
{
id: 4,
couple: "Nadia B. & Devon L.",
tier: "TIER 04",
perkTitle: "The Grand Getaway",
milestone: "Committed Relationship Milestone",
venue: "The Grand Hotel & Spa",
amount: 650,
submittedAt: "3d ago",
status: "funded",
},
];

const statusStyles: Record<ClaimStatus, string> = {
pending: "bg-amber-50 text-amber-700",
approved: "bg-blue-50 text-blue-700",
funded: "bg-emerald-50 text-emerald-700",
rejected: "bg-rose-50 text-rose-700",
};

const tierIcons: Record<PerkTier, React.ComponentType<{ className?: string }>> = {
"TIER 01": Wine,
"TIER 02": Utensils,
"TIER 03": Music,
"TIER 04": Hotel,
};

export default function DatePerksAdminPage() {
const [claims, setClaims] = useState<PerkClaim[]>(initialClaims);
const [filter, setFilter] = useState<"all" | ClaimStatus>("all");

const updateStatus = (id: number, status: ClaimStatus) => {
setClaims((prev) =>
prev.map((c) => (c.id === id ? { ...c, status } : c))
);
};

const filtered =
filter === "all" ? claims : claims.filter((c) => c.status === filter);

const pendingCount = claims.filter((c) => c.status === "pending").length;
const approvedTotal = claims
.filter((c) => c.status === "approved")
.reduce((sum, c) => sum + c.amount, 0);
const fundedTotal = claims
.filter((c) => c.status === "funded")
.reduce((sum, c) => sum + c.amount, 0);

return (
<main className="min-h-screen bg-slate-50 pb-20 text-slate-900">
<section className="border-b border-slate-200 bg-linear-to-br from-blue-50 via-purple-50 to-rose-50">
<div className="mx-auto max-w-6xl px-6 py-12">
<Link
href="/admin"
className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:underline"
>
<ArrowLeft className="h-4 w-4" aria-hidden="true" />
Back to Admin Hub
</Link>

<div className="mt-4">
<span className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-white px-4 py-1.5 text-sm font-semibold text-rose-600">
<Sparkles className="h-4 w-4" aria-hidden="true" />
Date Perks Approvals
</span>
<h1 className="mt-3 text-3xl font-bold tracking-tight">
Verify Milestones &amp; Fund Dates
</h1>
<p className="mt-1 max-w-2xl text-slate-600">
Verify couple milestones and approve funded dates, dinners, VIP
nights, and hotel getaways.
</p>
</div>

{/* Quick Stats */}
<div className="mt-8 grid gap-4 sm:grid-cols-3">
<div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
<p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
Pending Review
</p>
<p className="mt-1 text-2xl font-bold text-amber-600">
{pendingCount}
</p>
</div>
<div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
<p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
Approved (Awaiting Payout)
</p>
<p className="mt-1 flex items-center gap-1 text-2xl font-bold text-blue-700">
<DollarSign className="h-5 w-5" aria-hidden="true" />
{approvedTotal.toLocaleString()}
</p>
</div>
<div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
<p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
Total Funded
</p>
<p className="mt-1 flex items-center gap-1 text-2xl font-bold text-emerald-700">
<DollarSign className="h-5 w-5" aria-hidden="true" />
{fundedTotal.toLocaleString()}
</p>
</div>
</div>

{/* Filter Tabs */}
<div className="mt-6 flex flex-wrap gap-2">
{(["all", "pending", "approved", "funded", "rejected"] as const).map(
(tab) => (
<button
key={tab}
type="button"
onClick={() => setFilter(tab)}
className={`rounded-full px-4 py-2 text-sm font-semibold capitalize transition ${
filter === tab
? "bg-linear-to-r from-blue-600 to-rose-500 text-white shadow-sm"
: "border border-slate-200 bg-white text-slate-600 hover:bg-slate-100"
}`}
>
{tab}
</button>
)
)}
</div>
</div>
</section>

<section className="mx-auto max-w-6xl px-6 pt-10">
<div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
<table className="w-full min-w-195 text-left text-sm">
<thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
<tr>
<th className="px-6 py-4">Couple &amp; Milestone</th>
<th className="px-6 py-4">Perk Tier</th>
<th className="px-6 py-4">Venue</th>
<th className="px-6 py-4">Amount</th>
<th className="px-6 py-4">Status</th>
<th className="px-6 py-4 text-right">Actions</th>
</tr>
</thead>
<tbody className="divide-y divide-slate-100">
{filtered.map((claim) => {
const Icon = tierIcons[claim.tier];

return (
<tr key={claim.id} className="hover:bg-slate-50/70">
<td className="px-6 py-4">
<p className="font-semibold text-slate-900">
{claim.couple}
</p>
<p className="text-xs text-slate-500">
{claim.milestone}
</p>
<p className="mt-0.5 text-[11px] text-slate-400">
Submitted {claim.submittedAt}
</p>
</td>
<td className="px-6 py-4">
<div className="flex items-center gap-2">
<span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-rose-50 text-rose-600">
<Icon className="h-4 w-4" aria-hidden="true" />
</span>
<div>
<p className="text-xs font-bold tracking-wide text-slate-400">
{claim.tier}
</p>
<p className="font-medium text-slate-800">
{claim.perkTitle}
</p>
</div>
</div>
</td>
<td className="px-6 py-4 text-slate-600">{claim.venue}</td>
<td className="px-6 py-4 font-semibold text-slate-900">
${claim.amount.toLocaleString()}
</td>
<td className="px-6 py-4">
<span
className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${statusStyles[claim.status]}`}
>
{claim.status}
</span>
</td>
<td className="px-6 py-4">
<div className="flex items-center justify-end gap-2">
{claim.status === "pending" && (
<>
<button
type="button"
onClick={() => updateStatus(claim.id, "approved")}
className="inline-flex items-center gap-1 rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 transition hover:bg-blue-100"
>
<CheckCircle2
className="h-3.5 w-3.5"
aria-hidden="true"
/>
Approve
</button>
<button
type="button"
onClick={() => updateStatus(claim.id, "rejected")}
className="inline-flex items-center gap-1 rounded-lg bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 transition hover:bg-rose-100"
>
<XCircle
className="h-3.5 w-3.5"
aria-hidden="true"
/>
Reject
</button>
</>
)}

{claim.status === "approved" && (
<button
type="button"
onClick={() => updateStatus(claim.id, "funded")}
className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-100"
>
<DollarSign
className="h-3.5 w-3.5"
aria-hidden="true"
/>
Mark Funded
</button>
)}
</div>
</td>
</tr>
);
})}

{filtered.length === 0 && (
<tr>
<td
colSpan={6}
className="px-6 py-10 text-center text-sm text-slate-500"
>
No perk claims match this filter.
</td>
</tr>
)}
</tbody>
</table>
</div>
</section>
</main>
);
}