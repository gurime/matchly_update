import Navbar from "@/app/Components/Navbar";
import Footer from "@/app/Components/Footer";
import Link from "next/link";
import {
CalendarHeart,
CheckCircle2,
Lock,
Sparkles,
ArrowLeft,
} from "lucide-react";

const sharedMilestones = [
{
step: "01",
title: "Matched & Paired in Our Space",
date: "Completed",
reward: "Unlocked Shared Timeline",
completed: true,
},
{
step: "02",
title: "First Official Date Verified",
date: "Completed",
reward: "Unlocked Tier 01: Coffee or Cocktails",
completed: true,
},
{
step: "03",
title: "3rd–5th Verified Date",
date: "In Progress",
reward: "Unlocks Tier 02: Upscale Dinner for Two",
completed: false,
},
{
step: "04",
title: "30+ Days & Coach Check-In",
date: "Upcoming",
reward: "Unlocks Tier 03: VIP Club or Event Night",
completed: false,
},
{
step: "05",
title: "Committed Relationship Milestone",
date: "Upcoming",
reward: "Unlocks Tier 04: Hotel Dinner & Getaway",
completed: false,
},
];

export default function CouplesJourney() {
return (
<>
<Navbar />

<main className="min-h-screen bg-slate-50 pb-20 text-slate-900">
{/* Header */}
<section className="border-b border-slate-200 bg-linear-to-br from-blue-50 via-purple-50 to-rose-50">
<div className="mx-auto max-w-4xl px-6 py-14">
<Link
href="/couples"
className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:underline"
>
<ArrowLeft className="h-4 w-4" aria-hidden="true" />
Back to Our Space
</Link>

<div className="mt-5 flex items-center gap-2">
<span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-1.5 text-sm font-semibold text-blue-700">
<CalendarHeart className="h-4 w-4" aria-hidden="true" />
Our Journey · Premium
</span>
</div>

<h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
Our Shared Timeline
</h1>
<p className="mt-3 max-w-2xl text-slate-600">
Every milestone you reach together unlocks bigger real-world
experiences inside Our Space.
</p>
</div>
</section>

{/* Timeline */}
<section className="mx-auto max-w-4xl px-6 pt-12">
<div className="space-y-4">
{sharedMilestones.map((item) => (
<article
key={item.step}
className={`flex flex-col gap-3 rounded-2xl border p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between ${
item.completed
? "border-emerald-200 bg-white"
: "border-slate-200 bg-white/70"
}`}
>
<div className="flex items-start gap-4">
<div
className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${
item.completed
? "bg-emerald-50 text-emerald-600"
: "bg-slate-100 text-slate-400"
}`}
>
{item.completed ? (
<CheckCircle2 className="h-6 w-6" aria-hidden="true" />
) : (
<Lock className="h-5 w-5" aria-hidden="true" />
)}
</div>
<div>
<p className="text-xs font-bold tracking-wider text-slate-400">
MILESTONE {item.step} · {item.date.toUpperCase()}
</p>
<h2 className="mt-1 text-lg font-semibold text-slate-900">
{item.title}
</h2>
<p className="mt-1 inline-flex items-center gap-1.5 text-xs font-semibold text-rose-600">
<Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
{item.reward}
</p>
</div>
</div>
</article>
))}
</div>
</section>
</main>

<Footer />
</>
);
}