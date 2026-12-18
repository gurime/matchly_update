
import Link from "next/link";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

const helpSections = [
{
icon: "🚀",
title: "Getting Started",
description: "Learn how to join Matchly, create your profile, and begin connecting.",
href: "/help/faq",
link: "Getting started questions",
},
{
icon: "👤",
title: "Account & Settings",
description: "Find help with your account, profile, privacy, and notifications.",
href: "/help/faq",
link: "Account questions",
},
{
icon: "💳",
title: "Membership & Billing",
description: "Understand free and premium membership, subscriptions, and billing.",
href: "/help/faq",
link: "Membership questions",
},
{
icon: "♡",
title: "Dating Coaches",
description: "Learn about coaching, personalized guidance, and relationship support.",
href: "/help/faq",
link: "Coaching questions",
},
{
icon: "🛡️",
title: "Safety & Privacy",
description: "Learn how to protect yourself and recognize concerning behavior.",
href: "/help/safety",
link: "Visit Safety Center",
},
{
icon: "🤝",
title: "Community Guidelines",
description: "Understand the expectations for respectful participation on Matchly.",
href: "/help/community-guidelines",
link: "Read our guidelines",
},
];

export default function Help() {
return (
<>
<Navbar />

<main className="bg-white text-slate-800">
<section className="bg-linear-to-br from-blue-50 via-white to-rose-50 px-6 py-24 text-center sm:py-28">
<div className="mx-auto max-w-3xl">
<span className="rounded-full border border-blue-100 bg-white px-5 py-2 text-sm font-semibold text-blue-700">
Matchly Support
</span>

<h1 className="mt-7 text-4xl font-bold tracking-tight text-slate-900 sm:text-6xl">
How Can We
<span className="block bg-linear-to-r from-blue-600 to-rose-500 bg-clip-text text-transparent">
Help You?
</span>
</h1>

<p className="mt-6 text-lg leading-8 text-slate-600">
Whether you&apos;re getting started, managing your account, or
navigating your dating journey, we&apos;re here to help you find
the information you need.
</p>

<Link
href="/help/faq"
className="mt-8 inline-flex rounded-full bg-linear-to-r from-blue-600 to-rose-500 px-8 py-3.5 font-semibold text-white shadow-lg transition hover:opacity-90"
>
Browse Frequently Asked Questions
</Link>
</div>
</section>

<section className="mx-auto max-w-7xl px-6 py-20">
<div className="mx-auto max-w-3xl text-center">
<span className="text-sm font-bold uppercase tracking-widest text-rose-500">
Support Resources
</span>
<h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
Find the Help You Need
</h2>
<p className="mt-5 leading-8 text-slate-600">
Explore our support resources to learn more about using Matchly
and making the most of your experience.
</p>
</div>

<div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
{helpSections.map((item) => (
<div
key={item.title}
className="rounded-3xl border border-slate-100 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
>
<div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-blue-100 to-rose-100 text-2xl">
{item.icon}
</div>

<h3 className="mt-6 text-xl font-bold text-slate-900">
{item.title}
</h3>

<p className="mt-3 leading-7 text-slate-600">
{item.description}
</p>

<Link
href={item.href}
className="mt-6 inline-flex font-semibold text-blue-700 hover:text-rose-600"
>
{item.link} →
</Link>
</div>
))}
</div>
</section>

<section className="bg-slate-50 px-6 py-20 text-center">
<div className="mx-auto max-w-3xl">
<h2 className="text-3xl font-bold text-slate-900">
Still Looking for Answers?
</h2>
<p className="mt-5 leading-8 text-slate-600">
Visit our FAQ page for answers to common questions about
Matchly, membership, coaching, and more.
</p>
<Link
href="/help/faq"
className="mt-8 inline-flex rounded-full bg-linear-to-r from-blue-600 to-rose-500 px-8 py-3.5 font-semibold text-white transition hover:opacity-90"
>
Visit FAQs
</Link>
</div>
</section>
</main>

<Footer />
</>
);
}
