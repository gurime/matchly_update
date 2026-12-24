"use client";

import { useState } from "react";
import Navbar from "@/app/Components/Navbar";
import Footer from "@/app/Components/Footer";
import Link from "next/link";
import { Calendar, MapPin, Users, Sparkles, ArrowRight } from "lucide-react";

type EventCategory = "All" | "Hosted Event" | "Casual Meetup";

const events = [
{
id: 1,
title: "Matchli Rooftop Mixer",
category: "Hosted Event" as const,
date: "Sat, Jan 16 · 7:00 PM",
location: "Downtown Lounge",
attendees: 34,
description:
"An intentional evening mixer for singles ready to skip the small talk and meet in person.",
},
{
id: 2,
title: "Sunday Coffee & Walks",
category: "Casual Meetup" as const,
date: "Sun, Jan 17 · 10:30 AM",
location: "City Park Pavilion",
attendees: 18,
description:
"Low-pressure morning coffee and a relaxed group walk to start conversations naturally.",
},
{
id: 3,
title: "Coach Live Q&A: First-Date Confidence",
category: "Hosted Event" as const,
date: "Wed, Jan 20 · 8:00 PM",
location: "Live Video Room",
attendees: 52,
description:
"Join Lead Coach Maya Lin for practical tips on boundaries, conversation flow, and dating clarity.",
},
];

const tabs: EventCategory[] = ["All", "Hosted Event", "Casual Meetup"];

export default function Events() {
const [activeTab, setActiveTab] = useState<EventCategory>("All");

const filtered =
activeTab === "All"
? events
: events.filter((e) => e.category === activeTab);

return (
<>
<Navbar />

<main className="min-h-screen bg-slate-50 pb-20 text-slate-900">
{/* Header */}
<section className="border-b border-slate-200 bg-linear-to-br from-blue-50 via-purple-50 to-rose-50">
<div className="mx-auto max-w-5xl px-6 py-14">
<span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-1.5 text-sm font-semibold text-blue-700">
<Sparkles className="h-4 w-4" aria-hidden="true" />
Social Activities
</span>
<h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
Explore Events &amp; Meetups
</h1>
<p className="mt-3 max-w-2xl text-slate-600">
Meet other intentional singles at curated mixers, casual coffee
walks, and live coaching sessions.
</p>

<div className="mt-6 flex flex-wrap items-center justify-between gap-4">
<div className="flex flex-wrap gap-2">
{tabs.map((tab) => (
<button
key={tab}
type="button"
onClick={() => setActiveTab(tab)}
className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
activeTab === tab
? "bg-linear-to-r from-blue-600 to-rose-500 text-white shadow-sm"
: "border border-slate-200 bg-white text-slate-600 hover:bg-slate-100"
}`}
>
{tab}
</button>
))}
</div>

<Link
href="/community/events/my-events"
className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:underline"
>
My Events
<ArrowRight className="h-4 w-4" aria-hidden="true" />
</Link>
</div>
</div>
</section>

{/* Events Grid */}
<section className="mx-auto max-w-5xl px-6 pt-10">
<div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
{filtered.map((event) => (
<article
key={event.id}
className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
>
<span className="w-fit rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-600">
{event.category}
</span>
<h2 className="mt-3 text-lg font-semibold text-slate-900">
{event.title}
</h2>
<p className="mt-2 flex-1 text-sm leading-6 text-slate-600">
{event.description}
</p>

<div className="mt-4 space-y-1.5 border-t border-slate-100 pt-4 text-xs text-slate-500">
<p className="flex items-center gap-2">
<Calendar className="h-4 w-4 text-blue-600" aria-hidden="true" />
{event.date}
</p>
<p className="flex items-center gap-2">
<MapPin className="h-4 w-4 text-rose-500" aria-hidden="true" />
{event.location}
</p>
<p className="flex items-center gap-2">
<Users className="h-4 w-4 text-slate-400" aria-hidden="true" />
{event.attendees} going
</p>
</div>

<button
type="button"
className="mt-5 w-full rounded-xl bg-linear-to-r from-blue-600 to-rose-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
>
Respond
</button>
</article>
))}
</div>
</section>
</main>

<Footer />
</>
);
}