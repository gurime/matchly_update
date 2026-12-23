
import Link from "next/link";
import Footer from "../Components/Footer";
import Navbar from "../Components/Navbar";

const steps = [
{
number: "01",
icon: "👤",
title: "Create Your Account",
description:
"Start by creating your free Matchli account. Build your profile, share your interests, and tell us what you're looking for in a meaningful connection.",
detail: "Your journey begins with getting to know yourself.",
},
{
number: "02",
icon: "♡",
title: "Discover Meaningful Connections",
description:
"Explore members, discover shared interests, and connect with people who are looking for something meaningful. Take your time getting to know someone.",
detail: "Build connections around shared interests and intentions.",
},
{
number: "03",
icon: "👥",
title: "Become Part of a Community",
description:
"Join dating groups, participate in discussions, and discover social activities. Connect with people in a welcoming environment where conversations can grow naturally.",
detail: "Dating doesn't have to be a journey you take alone.",
},
{
number: "04",
icon: "✦",
title: "Get Personalized Guidance",
description:
"When you're ready for additional support, explore Matchli coaching. A coach can help you navigate dating decisions, identify your goals, and approach relationships with greater confidence.",
detail: "Get guidance that supports your individual journey.",
},
{
number: "05",
icon: "♡",
title: "Build Your Relationship",
description:
"As a connection develops, work toward meaningful milestones, strengthen communication, and establish relationship goals together.",
detail: "Focus on building a healthy connection, not just finding a match.",
},
{
number: "06",
icon: "∞",
title: "Grow Together",
description:
"Continue learning, growing, and developing the foundation for a lasting relationship. The goal is to help you build the confidence and understanding to move forward together.",
detail: "The best relationships continue to grow beyond the beginning.",
},
];

export default function HowItWorks() {
return (
<>
<Navbar />

<main className="overflow-hidden bg-white text-slate-800">

{/* Hero */}
<section className="relative bg-linear-to-br from-blue-50 via-white to-rose-50">
<div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-rose-200/30 blur-3xl" />
<div className="absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-blue-200/30 blur-3xl" />

<div className="relative mx-auto max-w-7xl px-6 py-24 text-center sm:py-32">
<span className="inline-flex rounded-full border border-blue-100 bg-white/80 px-5 py-2 text-sm font-semibold text-blue-700">
The Matchli Experience
</span>

<h1 className="mx-auto mt-7 max-w-4xl text-4xl font-bold tracking-tight text-slate-900 sm:text-6xl">
A More Thoughtful Way to
<span className="block bg-linear-to-r from-blue-600 to-rose-500 bg-clip-text text-transparent">
Find Meaningful Connection.
</span>
</h1>

<p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-slate-600">
Whether you&apos;re beginning your dating journey, looking for
meaningful connections, or working toward a stronger
relationship, Matchli is designed to support you along the way.
</p>

<div className="mt-9 flex flex-wrap justify-center gap-4">
<Link
href="/subscribe"
className="rounded-full bg-linear-to-r from-blue-600 to-rose-500 px-8 py-3.5 font-semibold text-white shadow-lg transition hover:opacity-90"
>
Start Your Journey
</Link>

<Link
href="/our-story"
className="rounded-full border border-slate-300 bg-white/80 px-8 py-3.5 font-semibold text-slate-700 transition hover:bg-white"
>
Discover Our Story
</Link>
</div>
</div>
</section>

{/* Introduction */}
<section className="mx-auto max-w-4xl px-6 py-20 text-center">
<span className="text-sm font-bold uppercase tracking-widest text-rose-500">
Your Journey, Your Pace
</span>

<h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
More Than Making a Match
</h2>

<p className="mt-6 text-lg leading-8 text-slate-600">
Matchli brings together discovery, community, educational
resources, and personalized coaching to create a more
intentional dating experience. You decide how you participate
and what kind of support is right for you.
</p>
</section>

{/* Steps */}
<section className="bg-slate-50 px-6 py-20 lg:py-28">
<div className="mx-auto max-w-6xl">
<div className="mx-auto max-w-3xl text-center">
<span className="text-sm font-bold uppercase tracking-widest text-blue-600">
Six Steps
</span>

<h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
How Your Matchli Journey Works
</h2>

<p className="mt-5 leading-8 text-slate-600">
Every meaningful connection starts somewhere. Here&apos;s how
Matchli can help you take the next step.
</p>
</div>

<div className="mt-16 grid gap-7 md:grid-cols-2">
{steps.map((step) => (
<div
key={step.number}
className="group rounded-3xl border border-slate-100 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
>
<div className="flex items-start justify-between">
<div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-blue-100 to-rose-100 text-2xl">
{step.icon}
</div>

<span className="text-3xl font-bold text-slate-200">
{step.number}
</span>
</div>

<h3 className="mt-7 text-xl font-bold text-slate-900">
{step.title}
</h3>

<p className="mt-4 leading-7 text-slate-600">
{step.description}
</p>

<p className="mt-5 border-t border-slate-100 pt-5 text-sm font-semibold text-blue-700">
{step.detail}
</p>
</div>
))}
</div>
</div>
</section>

{/* Membership */}
<section className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 lg:grid-cols-2 lg:py-28">
<div>
<span className="text-sm font-bold uppercase tracking-widest text-rose-500">
Choose Your Experience
</span>

<h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
Start Free. Get More Guidance When You&apos;re Ready.
</h2>

<p className="mt-6 leading-8 text-slate-600">
You can begin exploring Matchli through a free account.
Discover community spaces, connect with members, and explore
resources designed to help you approach dating thoughtfully.
</p>

<p className="mt-5 leading-8 text-slate-600">
When you&apos;re ready for a more personalized experience,
membership can provide access to additional coaching
guidance and relationship-focused features.
</p>

<Link
href="/subscribe"
className="mt-8 inline-flex rounded-full bg-linear-to-r from-blue-600 to-rose-500 px-8 py-3.5 font-semibold text-white shadow-md transition hover:opacity-90"
>
Explore Membership
</Link>
</div>

<div className="rounded-3xl bg-linear-to-br from-blue-600 via-indigo-600 to-rose-500 p-10 text-white shadow-xl">
<h3 className="text-2xl font-bold">
Your Journey Should Feel Supported.
</h3>

<p className="mt-5 leading-8 text-blue-50">
Whether you&apo;re dating independently or receiving guidance
from a Matchli coach, our goal is to help you approach
relationships with clarity, confidence, and intention.
</p>

<div className="mt-8 space-y-4">
{[
"Discover people and shared interests",
"Connect through community",
"Learn through educational resources",
"Receive personalized coaching",
"Work toward meaningful milestones",
].map((item) => (
<div key={item} className="flex items-center gap-3">
<span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/20">
✓
</span>
<span className="text-sm font-medium text-white/95">
{item}
</span>
</div>
))}
</div>
</div>
</section>

{/* Final CTA */}
<section className="bg-linear-to-r from-blue-600 to-rose-500 px-6 py-20 text-center text-white">
<div className="mx-auto max-w-3xl">
<h2 className="text-3xl font-bold sm:text-4xl">
Ready to Begin Your Journey?
</h2>

<p className="mt-5 text-lg leading-8 text-white/90">
Take the first step toward a more intentional dating
experience.
</p>

<Link
href="/subscribe"
className="mt-9 inline-flex rounded-full bg-white px-9 py-3.5 font-semibold text-blue-700 shadow-lg transition hover:bg-blue-50"
>
Start Your Journey
</Link>
</div>
</section>
</main>

<Footer />
</>
);
}
