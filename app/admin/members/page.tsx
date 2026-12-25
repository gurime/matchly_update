"use client";

import { useState } from "react";
import Link from "next/link";
import {
ArrowLeft,
Users,
Search,
BadgeCheck,
Crown,
Ban,
CheckCircle2,
ShieldAlert,
} from "lucide-react";

type MemberPlan = "free" | "premium";
type MemberStatus = "active" | "suspended";
type MemberFilter = "all" | "premium" | "free" | "unverified" | "suspended";

type Member = {
id: number;
name: string;
email: string;
location: string;
joinedAt: string;
verified: boolean;
plan: MemberPlan;
status: MemberStatus;
};

const initialMembers: Member[] = [
{
id: 1,
name: "Jordan Miller",
email: "jordan.m@example.com",
location: "Atlanta, GA",
joinedAt: "Nov 12, 2026",
verified: true,
plan: "premium",
status: "active",
},
{
id: 2,
name: "Taylor Reed",
email: "taylor.r@example.com",
location: "Chattanooga, TN",
joinedAt: "Dec 02, 2026",
verified: false,
plan: "free",
status: "active",
},
{
id: 3,
name: "Elena Morales",
email: "elena.m@example.com",
location: "Nashville, TN",
joinedAt: "Oct 28, 2026",
verified: true,
plan: "premium",
status: "active",
},
{
id: 4,
name: "Marcus Davis",
email: "marcus.d@example.com",
location: "Birmingham, AL",
joinedAt: "Dec 15, 2026",
verified: false,
plan: "free",
status: "suspended",
},
];

export default function MembersAdminPage() {
const [members, setMembers] = useState<Member[]>(initialMembers);
const [filter, setFilter] = useState<MemberFilter>("all");
const [query, setQuery] = useState("");

const toggleVerified = (id: number) => {
setMembers((prev) =>
prev.map((m) => (m.id === id ? { ...m, verified: !m.verified } : m))
);
};

const togglePlan = (id: number) => {
setMembers((prev) =>
prev.map((m) =>
m.id === id
? { ...m, plan: m.plan === "premium" ? "free" : "premium" }
: m
)
);
};

const toggleStatus = (id: number) => {
setMembers((prev) =>
prev.map((m) =>
m.id === id
? { ...m, status: m.status === "active" ? "suspended" : "active" }
: m
)
);
};

const normalizedQuery = query.trim().toLowerCase();

const filtered = members.filter((m) => {
const matchesQuery =
!normalizedQuery ||
m.name.toLowerCase().includes(normalizedQuery) ||
m.email.toLowerCase().includes(normalizedQuery) ||
m.location.toLowerCase().includes(normalizedQuery);

if (!matchesQuery) return false;

if (filter === "premium") return m.plan === "premium";
if (filter === "free") return m.plan === "free";
if (filter === "unverified") return !m.verified;
if (filter === "suspended") return m.status === "suspended";
return true;
});

const premiumCount = members.filter((m) => m.plan === "premium").length;
const unverifiedCount = members.filter((m) => !m.verified).length;
const suspendedCount = members.filter((m) => m.status === "suspended").length;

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
<span className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-white px-4 py-1.5 text-sm font-semibold text-purple-700">
<Users className="h-4 w-4" aria-hidden="true" />
Members &amp; Subscriptions
</span>
<h1 className="mt-3 text-3xl font-bold tracking-tight">
Manage Member Accounts
</h1>
<p className="mt-1 max-w-2xl text-slate-600">
Search member accounts, verify profiles, and manage Premium
subscription status.
</p>
</div>

{/* Quick Stats */}
<div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
<div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
<p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
Total Members
</p>
<p className="mt-1 text-2xl font-bold text-slate-900">
{members.length}
</p>
</div>
<div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
<p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
Premium Active
</p>
<p className="mt-1 flex items-center gap-1.5 text-2xl font-bold text-blue-700">
<Crown className="h-5 w-5 text-amber-500" aria-hidden="true" />
{premiumCount}
</p>
</div>
<div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
<p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
Needs Verification
</p>
<p className="mt-1 text-2xl font-bold text-amber-600">
{unverifiedCount}
</p>
</div>
<div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
<p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
Suspended
</p>
<p className="mt-1 text-2xl font-bold text-rose-600">
{suspendedCount}
</p>
</div>
</div>

{/* Search & Filter Tabs */}
<div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
<div className="flex flex-wrap gap-2">
{(
["all", "premium", "free", "unverified", "suspended"] as const
).map((tab) => (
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

<div className="relative w-full sm:w-72">
<Search
className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
aria-hidden="true"
/>
<input
type="text"
value={query}
onChange={(e) => setQuery(e.target.value)}
placeholder="Search name, email, city..."
className="w-full rounded-xl border border-slate-300 bg-white py-2 pl-10 pr-4 text-sm focus:border-blue-600 focus:outline-none"
/>
</div>
</div>
</div>
</section>

<section className="mx-auto max-w-6xl px-6 pt-10">
<div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
<table className="w-full min-w-195 text-left text-sm">
<thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
<tr>
<th className="px-6 py-4">Member</th>
<th className="px-6 py-4">Verification</th>
<th className="px-6 py-4">Plan</th>
<th className="px-6 py-4">Status</th>
<th className="px-6 py-4 text-right">Actions</th>
</tr>
</thead>
<tbody className="divide-y divide-slate-100">
{filtered.map((member) => (
<tr key={member.id} className="hover:bg-slate-50/70">
<td className="px-6 py-4">
<p className="font-semibold text-slate-900">
{member.name}
</p>
<p className="text-xs text-slate-500">{member.email}</p>
<p className="mt-0.5 text-[11px] text-slate-400">
{member.location} · Joined {member.joinedAt}
</p>
</td>
<td className="px-6 py-4">
{member.verified ? (
<span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700">
<BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
Verified
</span>
) : (
<span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700">
<ShieldAlert
className="h-3.5 w-3.5"
aria-hidden="true"
/>
Unverified
</span>
)}
</td>
<td className="px-6 py-4">
{member.plan === "premium" ? (
<span className="inline-flex items-center gap-1 rounded-full bg-purple-50 px-2.5 py-1 text-xs font-semibold text-purple-700">
<Crown className="h-3.5 w-3.5" aria-hidden="true" />
Premium
</span>
) : (
<span className="inline-flex rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">
Free
</span>
)}
</td>
<td className="px-6 py-4">
<span
className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${
member.status === "active"
? "bg-emerald-50 text-emerald-700"
: "bg-rose-50 text-rose-700"
}`}
>
{member.status}
</span>
</td>
<td className="px-6 py-4">
<div className="flex items-center justify-end gap-2">
<button
type="button"
onClick={() => toggleVerified(member.id)}
className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
member.verified
? "bg-slate-100 text-slate-700 hover:bg-slate-200"
: "bg-blue-50 text-blue-700 hover:bg-blue-100"
}`}
>
<BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
{member.verified ? "Unverify" : "Verify"}
</button>

<button
type="button"
onClick={() => togglePlan(member.id)}
className="inline-flex items-center gap-1 rounded-lg bg-purple-50 px-3 py-1.5 text-xs font-semibold text-purple-700 transition hover:bg-purple-100"
>
<Crown className="h-3.5 w-3.5" aria-hidden="true" />
{member.plan === "premium"
? "Set Free"
: "Grant Premium"}
</button>

<button
type="button"
onClick={() => toggleStatus(member.id)}
className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
member.status === "active"
? "bg-rose-50 text-rose-700 hover:bg-rose-100"
: "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
}`}
>
{member.status === "active" ? (
<>
<Ban className="h-3.5 w-3.5" aria-hidden="true" />
Suspend
</>
) : (
<>
<CheckCircle2
className="h-3.5 w-3.5"
aria-hidden="true"
/>
Restore
</>
)}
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
No members match your search or filter.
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