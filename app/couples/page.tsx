import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import Link from "next/link";
import {
Heart,
Sparkles,
Utensils,
Music,
Hotel,
Wine,
CalendarHeart,
ArrowRight,
Lock,
} from "lucide-react";

const unlockedPerks = [
{
tier: "TIER 01",
title: "First Spark",
perk: "Coffee, cocktails, or casual bites on Matchli",
status: "unlocked" as const,
icon: Wine,
},
{
tier: "TIER 02",
title: "Milestone Dinner",
perk: "Upscale dinner for two at a local restaurant",
status: "locked" as const,
icon: Utensils,
},
{
tier: "TIER 03",
title: "VIP Night Out",
perk: "Club lounge access or live event tickets",
status: "locked" as const,
icon: Music,
},
{
tier: "TIER 04",
title: "The Grand Getaway",
perk: "Luxury hotel dinner & overnight weekend stay",
status: "locked" as const,
icon: Hotel,
},
];

export default function Couples() {
return (
<>
<Navbar />

<main className="min-h-screen bg-slate-50 pb-20 text-slate-900">
{/* Header */}
<section className="border-b border-slate-200 bg-linear-to-br from-blue-50 via-purple-50 to-rose-50">
<div className="mx-auto max-w-5xl px-6 py-14">
<span className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-white px-4 py-1.5 text-sm font-semibold text-rose-600">
<Heart className="h-4 w-4" aria-hidden="true" />
Our Space · Premium
</span>

<h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
Your Shared Relationship Hub
</h1>

<p className="mt-3 max-w-2xl text-slate-600">
Celebrate your progress together, coordinate upcoming dates, and
claim the real-world Date Perks you&apos;ve unlocked.
</p>

<div className="mt-6 flex flex-wrap gap-3">
<Link
href="/couples/journey"
className="inline-flex items-center gap-2 rounded-xl bg-linear-to-r from-blue-600 to-rose-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:brightness-110"
>
<CalendarHeart className="h-4 w-4" aria-hidden="true" />
View Our Journey
<ArrowRight className="h-4 w-4" aria-hidden="true" />
</Link>
<Link
href="/date-perks"
className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
>
<Sparkles className="h-4 w-4" aria-hidden="true" />
How Perks Work
</Link>
</div>
</div>
</section>

{/* Partner Connection + Date Perks */}
<section className="mx-auto max-w-5xl px-6 pt-12">
{/* Pair Status Card (wire up to Supabase later) */}
<div className="mb-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center">
<div className="flex items-center gap-4">
<div className="flex h-12 w-12 items-center justify-center rounded-full bg-rose-50 text-rose-600">
<Heart className="h-6 w-6" aria-hidden="true" />
</div>
<div>
<p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
Couple Status
</p>
<h2 className="text-lg font-semibold text-slate-900">
Paired &amp; Active
</h2>
</div>
</div>
<span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
Tier 01 Unlocked
</span>
</div>

{/* Date Perks Grid */}
<h2 className="mb-4 text-xl font-bold text-slate-900">
Your Date Perks
</h2>
<div className="grid gap-5 sm:grid-cols-2">
{unlockedPerks.map((item) => {
const Icon = item.icon;
const isUnlocked = item.status === "unlocked";

return (
<article
key={item.tier}
className={`flex flex-col justify-between rounded-2xl border p-6 shadow-sm ${
isUnlocked
? "border-blue-200 bg-white"
: "border-slate-200 bg-white/70"
}`}
>
<div>
<div className="flex items-center justify-between">
<div
className={`inline-flex rounded-xl p-3 ${
isUnlocked
? "bg-blue-50 text-blue-600"
: "bg-slate-100 text-slate-400"
}`}
>
<Icon className="h-6 w-6" aria-hidden="true" />
</div>
<span className="text-xs font-bold tracking-wider text-slate-400">
{item.tier}
</span>
</div>
<h3 className="mt-4 text-lg font-semibold text-slate-900">
{item.title}
</h3>
<p className="mt-1 text-sm text-slate-600">{item.perk}</p>
</div>

<div className="mt-6">
{isUnlocked ? (
<button
type="button"
className="w-full rounded-xl bg-linear-to-r from-blue-600 to-rose-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
>
Claim This Date
</button>
) : (
<span className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-slate-100 px-4 py-2.5 text-sm font-semibold text-slate-500">
<Lock className="h-4 w-4" aria-hidden="true" />
Keep Going to Unlock
</span>
)}
</div>
</article>
);
})}
</div>
</section>
</main>

<Footer />
</>
);
}