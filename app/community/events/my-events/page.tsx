"use client";

import { useState } from "react";
import Navbar from "@/app/Components/Navbar";
import Footer from "@/app/Components/Footer";
import Link from "next/link";
import {
Calendar,
MapPin,
Users,
ArrowLeft,
ArrowRight,
CalendarCheck,
Sparkles,
} from "lucide-react";

type MyEventTab = "Upcoming" | "Past";

type RsvpEvent = {
id: number;
title: string;
category: "Hosted Event" | "Casual Meetup";
date: string;
location: string;
attendees: number;
status: "upcoming" | "past";
};

const initialEvents: RsvpEvent[] = [
{
id: 1,
title: "Matchli Rooftop Mixer",
category: "Hosted Event",
date: "Sat, Jan 16 · 7:00 PM",
location: "Downtown Lounge",
attendees: 34,
status: "upcoming",
},
{
id: 2,
title: "Coach Live Q&A: First-Date Confidence",
category: "Hosted Event",
date: "Wed, Jan 20 · 8:00 PM",
location: "Live Video Room",
attendees: 52,
status: "upcoming",
},
{
id: 3,
title: "Winter Coffee & Conversation",
category: "Casual Meetup",
date: "Sun, Dec 13 · 11:00 AM",
location: "Main Street Café",
attendees: 21,
status: "past",
},
];

const tabs: MyEventTab[] = ["Upcoming", "Past"];

export default function MyEvents() {
const [activeTab, setActiveTab] = useState<MyEventTab>("Upcoming");
const [events, setEvents] = useState<RsvpEvent[]>(initialEvents);

const cancelRsvp = (id: number) => {
setEvents((prev) => prev.filter((e) => e.id !== id));
};

const filtered = events.filter((e) =>
activeTab === "Upcoming" ? e.status === "upcoming" : e.status === "past"
);

return (
<>
<Navbar />

<main className="min-h-screen bg-slate-50 pb-20 text-slate-900">
{/* Header */}
<section className="border-b border-slate-200 bg-linear-to-br from-blue-50 via-purple-50 to-rose-50">
<div className="mx-auto max-w-5xl px-6 py-14">
<Link
href="/community/events"
className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:underline"
>
<ArrowLeft className="h-4 w-4" aria-hidden="true" />
Back to Explore Events
</Link>

<div className="mt-5">
<span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-1.5 text-sm font-semibold text-blue-700">
<CalendarCheck className="h-4 w-4" aria-hidden="true" />
My Events
</span>
</div>

<h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
Your Saved &amp; RSVP&apos;d Events
</h1>
<p className="mt-3 max-w-2xl text-slate-600">
Keep track of the mixers, coffee walks, and coaching sessions
you&apos;re attending.
</p>

{/* Tabs */}
<div className="mt-8 flex flex-wrap gap-2">
{tabs.map((tab) => {
const count = events.filter((e) =>
tab === "Upcoming"
? e.status === "upcoming"
: e.status === "past"
).length;

return (
<button
key={tab}
type="button"
onClick={() => setActiveTab(tab)}
className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${
activeTab === tab
? "bg-linear-to-r from-blue-600 to-rose-500 text-white shadow-sm"
: "border border-slate-200 bg-white text-slate-600 hover:bg-slate-100"
}`}
>
{tab}
<span
className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
activeTab === tab
? "bg-white/25 text-white"
: "bg-slate-100 text-slate-600"
}`}
>
{count}
</span>
</button>
);
})}
</div>
</div>
</section>

{/* Events List */}
<section className="mx-auto max-w-5xl px-6 pt-10">
{filtered.length === 0 ? (
<div className="rounded-2xl border border-slate-200 bg-white p-12 text-center shadow-sm">
<Sparkles
className="mx-auto h-8 w-8 text-slate-300"
aria-hidden="true"
/>
<h2 className="mt-3 text-lg font-semibold text-slate-900">
No {activeTab.toLowerCase()} events
</h2>
<p className="mt-1 text-sm text-slate-500">
{activeTab === "Upcoming"
? "Browse upcoming mixers and meetups to save your spot."
: "Events you attend will show up here after they end."}
</p>
<Link
href="/community/events"
className="mt-5 inline-flex items-center gap-1.5 rounded-xl bg-linear-to-r from-blue-600 to-rose-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
>
Explore Events
<ArrowRight className="h-4 w-4" aria-hidden="true" />
</Link>
</div>
) : (
<div className="space-y-4">
{filtered.map((event) => (
<article
key={event.id}
className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center"
>
<div>
<div className="flex flex-wrap items-center gap-2">
<span className="rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-600">
{event.category}
</span>
{event.status === "upcoming" ? (
<span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
Going
</span>
) : (
<span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
Attended
</span>
)}
</div>

<h2 className="mt-3 text-lg font-semibold text-slate-900">
{event.title}
</h2>

<div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-xs text-slate-500">
<span className="inline-flex items-center gap-1.5">
<Calendar
className="h-4 w-4 text-blue-600"
aria-hidden="true"
/>
{event.date}
</span>
<span className="inline-flex items-center gap-1.5">
<MapPin
className="h-4 w-4 text-rose-500"
aria-hidden="true"
/>
{event.location}
</span>
<span className="inline-flex items-center gap-1.5">
<Users
className="h-4 w-4 text-slate-400"
aria-hidden="true"
/>
{event.attendees} going
</span>
</div>
</div>

{event.status === "upcoming" && (
<button
type="button"
onClick={() => cancelRsvp(event.id)}
className="shrink-0 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
>
Cancel Event
</button>
)}
</article>
))}
</div>
)}
</section>
</main>

<Footer />
</>
);
}