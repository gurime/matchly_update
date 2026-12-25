"use client";

import { useState } from "react";
import Link from "next/link";
import {
ArrowLeft,
HeartHandshake,
DollarSign,
Ban,
CheckCircle2,
Trash2,
} from "lucide-react";

type CoachStatus = "active" | "pending" | "suspended";

type Coach = {
id: number;
name: string;
email: string;
specialty: string;
clients: number;
payoutOwed: number;
status: CoachStatus;
};

const initialCoaches: Coach[] = [
{
id: 1,
name: "Maya Lin",
email: "maya@matchli.app",
specialty: "Intentional dating & attachment styles",
clients: 12,
payoutOwed: 600,
status: "active",
},
{
id: 2,
name: "Jordan Ellis",
email: "jordan@matchli.app",
specialty: "First-date confidence & boundaries",
clients: 8,
payoutOwed: 400,
status: "active",
},
{
id: 3,
name: "Elena Morales",
email: "elena@matchli.app",
specialty: "Long-term compatibility",
clients: 5,
payoutOwed: 250,
status: "pending",
},
];

const statusStyles: Record<CoachStatus, string> = {
active: "bg-emerald-50 text-emerald-700",
pending: "bg-amber-50 text-amber-700",
suspended: "bg-rose-50 text-rose-700",
};

export default function CoachManagementPage() {
const [coaches, setCoaches] = useState<Coach[]>(initialCoaches);
const [filter, setFilter] = useState<"all" | CoachStatus>("all");

const markPaid = (id: number) => {
setCoaches((prev) =>
prev.map((c) => (c.id === id ? { ...c, payoutOwed: 0 } : c))
);
};

const setStatus = (id: number, status: CoachStatus) => {
setCoaches((prev) =>
prev.map((c) => (c.id === id ? { ...c, status } : c))
);
};

const removeCoach = (id: number) => {
setCoaches((prev) => prev.filter((c) => c.id !== id));
};

const filtered =
filter === "all" ? coaches : coaches.filter((c) => c.status === filter);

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

<div className="mt-4 flex flex-wrap items-center justify-between gap-4">
<div>
<span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-1.5 text-sm font-semibold text-blue-700">
<HeartHandshake className="h-4 w-4" aria-hidden="true" />
Coach Management
</span>
<h1 className="mt-3 text-3xl font-bold tracking-tight">
Manage Matchli Coaches
</h1>
<p className="mt-1 text-slate-600">
Approve new coaches, track payouts, suspend accounts, or remove
coaches.
</p>
</div>
</div>

<div className="mt-6 flex flex-wrap gap-2">
{(["all", "active", "pending", "suspended"] as const).map((tab) => (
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
))}
</div>
</div>
</section>

<section className="mx-auto max-w-6xl px-6 pt-10">
<div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
<table className="w-full min-w-175 text-left text-sm">
<thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
<tr>
<th className="px-6 py-4">Coach</th>
<th className="px-6 py-4">Status</th>
<th className="px-6 py-4">Clients</th>
<th className="px-6 py-4">Payout Owed</th>
<th className="px-6 py-4 text-right">Actions</th>
</tr>
</thead>
<tbody className="divide-y divide-slate-100">
{filtered.map((coach) => (
<tr key={coach.id} className="hover:bg-slate-50/70">
<td className="px-6 py-4">
<p className="font-semibold text-slate-900">{coach.name}</p>
<p className="text-xs text-slate-500">{coach.email}</p>
<p className="mt-0.5 text-xs text-slate-400">
{coach.specialty}
</p>
</td>
<td className="px-6 py-4">
<span
className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${statusStyles[coach.status]}`}
>
{coach.status}
</span>
</td>
<td className="px-6 py-4 font-medium text-slate-700">
{coach.clients}
</td>
<td className="px-6 py-4 font-semibold text-slate-900">
${coach.payoutOwed.toLocaleString()}
</td>
<td className="px-6 py-4">
<div className="flex items-center justify-end gap-2">
{coach.payoutOwed > 0 && (
<button
type="button"
onClick={() => markPaid(coach.id)}
className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-100"
>
<DollarSign className="h-3.5 w-3.5" aria-hidden="true" />
Pay
</button>
)}

{coach.status !== "active" ? (
<button
type="button"
onClick={() => setStatus(coach.id, "active")}
className="inline-flex items-center gap-1 rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 transition hover:bg-blue-100"
>
<CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
Approve
</button>
) : (
<button
type="button"
onClick={() => setStatus(coach.id, "suspended")}
className="inline-flex items-center gap-1 rounded-lg bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-700 transition hover:bg-amber-100"
>
<Ban className="h-3.5 w-3.5" aria-hidden="true" />
Suspend
</button>
)}

<button
type="button"
onClick={() => removeCoach(coach.id)}
className="inline-flex items-center gap-1 rounded-lg bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 transition hover:bg-rose-100"
title="Remove coach"
>
<Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
Remove
</button>
</div>
</td>
</tr>
))}
{filtered.length === 0 && (
<tr>
<td
colSpan={5}
className="px-6 py-10 text-center text-sm text-slate-500"
>
No coaches match this filter.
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