
"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "../../Components/Navbar";
import Footer from "../../Components/Footer";

const questions = [
{
category: "Getting Started",
items: [
{
question: "What is Matchli?",
answer:
"Matchli is a dating and relationship platform designed to encourage meaningful connections through member discovery, communities, educational resources, and guided dating experiences.",
},
{
question: "How do I join Matchli?",
answer:
"You can create an account through our registration process. Once registered, you can begin setting up your profile and exploring the features available to your membership.",
},
{
question: "Do I need a paid membership to join?",
answer:
"No. Matchli is designed to offer a free account experience, with additional features and services available through paid membership.",
},
],
},
{
category: "Profiles & Connections",
items: [
{
question: "How do I create my dating profile?",
answer:
"After creating an account, you can add information about yourself, your interests, and what you're looking for in a connection. Keep your information honest and avoid sharing sensitive personal details.",
},
{
question: "Can I update my profile?",
answer:
"You should be able to update your profile information and photos through your account settings as those features become available.",
},
{
question: "How can I meet other members?",
answer:
"Matchli is designed to help members discover people, participate in communities, and connect through shared interests.",
},
],
},
{
category: "Membership & Billing",
items: [
{
question: "What is the difference between free and premium membership?",
answer:
"Free membership provides an introduction to the MMatchliatchly experience. Premium membership is intended to offer additional features and access to enhanced services, including coaching-related experiences.",
},
{
question: "Can I change my membership?",
answer:
"Membership management options will depend on the subscription features available when you join. Check your account or membership settings for available options.",
},
{
question: "Where can I find billing information?",
answer:
"Once subscription management is available, billing details and membership information will be accessible through your account settings.",
},
],
},
{
category: "Dating Coaching",
items: [
{
question: "What is Matchli coaching?",
answer:
"Matchli coaching is designed to provide personalized guidance for people navigating dating and relationships. Coaches may help members clarify goals, improve communication, and work toward meaningful relationship milestones.",
},
{
question: "Can I choose my own coach?",
answer:
"Matchli is designed to help members explore available coaches and find guidance that fits their needs. Coach selection options will depend on the services available.",
},
{
question: "Is coaching required?",
answer:
"No. Coaching is intended as an additional support option. Members can participate in the Matchli experience without necessarily using coaching services.",
},
],
},
{
category: "Safety & Privacy",
items: [
{
question: "How can I stay safe while dating?",
answer:
"Protect your personal information, take time to get to know people, meet in public places for first dates, and trust your instincts. Visit our Safety Center for more guidance.",
},
{
question: "What should I do if someone makes me uncomfortable?",
answer:
"Discontinue communication if necessary. Use available blocking and reporting tools when they are implemented, and contact Matchli support when a support channel is available.",
},
],
},
];

export default function FAQ() {
const [openQuestion, setOpenQuestion] = useState<string | null>(null);

return (
<>
<Navbar />

<main className="bg-white text-slate-800">
<section className="bg-linear-to-br from-blue-50 via-white to-rose-50 px-6 py-24 text-center">
<div className="mx-auto max-w-3xl">
<span className="text-sm font-bold uppercase tracking-widest text-blue-600">
Matchli Support
</span>
<h1 className="mt-5 text-4xl font-bold text-slate-900 sm:text-5xl">
Frequently Asked Questions
</h1>
<p className="mt-6 text-lg leading-8 text-slate-600">
Find answers to common questions about your account,
membership, connections, coaching, and the Matchli experience.
</p>
</div>
</section>

<section className="mx-auto max-w-4xl px-6 py-20">
{questions.map((group) => (
<div key={group.category} className="mb-12">
<h2 className="mb-5 text-2xl font-bold text-slate-900">
{group.category}
</h2>

<div className="space-y-4">
{group.items.map((item) => {
const id = `${group.category}-${item.question}`;
const isOpen = openQuestion === id;

return (
<div
key={id}
className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
>
<button
type="button"
onClick={() => setOpenQuestion(isOpen ? null : id)}
aria-expanded={isOpen}
className="flex w-full items-center justify-between gap-4 p-6 text-left font-semibold text-slate-900 transition hover:bg-slate-50"
>
<span>{item.question}</span>
<span className="text-2xl text-blue-600">
{isOpen ? "−" : "+"}
</span>
</button>

{isOpen && (
<div className="border-t border-slate-100 px-6 py-5 leading-7 text-slate-600">
{item.answer}
</div>
)}
</div>
);
})}
</div>
</div>
))}

<div className="rounded-3xl bg-linear-to-br from-blue-50 to-rose-50 p-8 text-center">
<h2 className="text-2xl font-bold text-slate-900">
Didn&apos;t Find Your Answer?
</h2>
<p className="mt-4 text-slate-600">
Visit our Help Center or learn more about staying safe on Matchli.
</p>
<div className="mt-6 flex flex-wrap justify-center gap-4">
<Link href="/help" className="font-semibold text-blue-700">
Help Center →
</Link>
<Link href="/help/safety" className="font-semibold text-rose-600">
Safety Center →
</Link>
</div>
</div>
</section>
</main>

<Footer />
</>
);
}
