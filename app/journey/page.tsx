'use client';
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import Link from "next/link";
import {
Compass,
Target,
Trophy,
Sparkles,
HeartHandshake,
ArrowRight,
Users,
Lock,
} from "lucide-react";
import { useState } from "react";
import type { User } from "@supabase/supabase-js";


const journeyLinks = [
{
title: "Relationship Goals",
description:
"Set personal dating intentions, manage your checklist, and track your weekly progress.",
href: "/journey/goals",
cta: "Manage Goals",
icon: Target,
accent: "bg-blue-50 text-blue-600",
},
{
title: "Relationship Milestones",
description:
"See every step you've completed and which milestone unlocks your next funded date.",
href: "/journey/milestones",
cta: "View Milestones",
icon: Trophy,
accent: "bg-rose-50 text-rose-600",
},
{
title: "Date Perks & Rewards",
description:
"Explore the dinners, club nights, and hotel getaways Matchli covers as you grow together.",
href: "/date-perks",
cta: "Explore Perks",
icon: Sparkles,
accent: "bg-purple-50 text-purple-600",
},
{
title: "Dating Coaching",
description:
"Work 1-on-1 with a Matchli coach on profile feedback, confidence, and relationship readiness.",
href: "/matchli-coaches",
cta: "Meet Coaches",
icon: HeartHandshake,
accent: "bg-emerald-50 text-emerald-600",
},
];

export default function Journey() {
const [user, setUser] = useState<User | null>(null);

const isPremium = user?.app_metadata?.is_premium === true;

return (
<>
<Navbar />

<main className="min-h-screen bg-slate-50 pb-20 text-slate-900">
{/* Header / Summary */}
<section className="border-b border-slate-200 bg-linear-to-br from-blue-50 via-purple-50 to-rose-50">
<div className="mx-auto max-w-5xl px-6 py-14">
<span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-1.5 text-sm font-semibold text-blue-700">
<Compass className="h-4 w-4" aria-hidden="true" />
My Dating Journey
</span>

<h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
Your Roadmap to Something Real
</h1>

<p className="mt-3 max-w-2xl text-slate-600">
Track your goals, unlock relationship milestones, and move closer
to real-world Date Perks—all in one place.
</p>

{/* Quick Stats (wire up to Supabase later) */}
<div className="mt-8 grid gap-4 sm:grid-cols-3">
<div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
<p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
Goals Completed
</p>
<p className="mt-1 text-2xl font-bold text-slate-900">2 / 4</p>
</div>
<div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
<p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
Current Milestone
</p>
<p className="mt-1 text-2xl font-bold text-blue-700">
First Spark
</p>
</div>
<div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
<p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
Next Perk
</p>
<p className="mt-1 text-2xl font-bold text-rose-600">
Tier 01 Date
</p>
</div>
</div>
</div>
</section>

{/* Hub Cards */}
<section className="mx-auto max-w-5xl px-6 pt-12">
<div className="grid gap-6 sm:grid-cols-2">
{journeyLinks.map((item) => {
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
<span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 group-hover:gap-2.5 transition-all">
{item.cta}
<ArrowRight className="h-4 w-4" aria-hidden="true" />
</span>
</Link>
);
})}
</div>

{/* Couples Space Banner */}
<div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl bg-linear-to-r from-blue-600 to-rose-500 p-6 text-white shadow-sm sm:flex-row sm:items-center sm:p-8">
<div className="flex items-start gap-4">
<div className="rounded-xl bg-white/15 p-3">
<Users className="h-6 w-6" aria-hidden="true" />
</div>
<div>
<h2 className="text-xl font-semibold">Paired with Someone?</h2>
<p className="mt-1 text-sm text-white/90">
Head to Our Space to track shared milestones and claim your
unlocked Date Perks together.
</p>
</div>
</div>
<Link
  href={isPremium ? "/couples" : "/subscribe/premium"}
  className="shrink-0 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-blue-700 transition hover:bg-blue-50"
>
  {isPremium ? (
    <>
      Go to Our Space
      <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </>
  ) : (
    <>
      <Lock className="h-4 w-4 text-rose-500" aria-hidden="true" />
      Unlock Our Space
    </>
  )}
</Link>
</div>
</section>
</main>

<Footer />
</>
);
}