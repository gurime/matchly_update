
import Link from "next/link";
import Navbar from "../../Components/Navbar";
import Footer from "../../Components/Footer";

const safetyTips = [
{
icon: "🔒",
title: "Protect Your Personal Information",
description:
"Avoid sharing your home address, financial information, passwords, workplace details, or other sensitive information with someone you have just met.",
},
{
icon: "💬",
title: "Take Your Time Getting to Know Someone",
description:
"Don't feel pressured to move conversations off the platform, share personal information, or make relationship decisions before you're comfortable.",
},
{
icon: "💰",
title: "Watch Out for Financial Requests",
description:
"Be cautious if someone asks for money, gift cards, banking information, cryptocurrency, or financial assistance. Never send money to someone you have only met online.",
},
{
icon: "📍",
title: "Meet in Public Places",
description:
"For an initial in-person meeting, choose a busy public location. Arrange your own transportation and let someone you trust know your plans.",
},
{
icon: "🚩",
title: "Recognize Warning Signs",
description:
"Be cautious of inconsistent stories, controlling behavior, threats, pressure, requests for secrecy, or attempts to isolate you from friends and family.",
},
{
icon: "❤️",
title: "Trust Your Instincts",
description:
"You are never obligated to continue a conversation or relationship that makes you uncomfortable. You can end contact whenever you choose.",
},
];

export default function Safety() {
return (
<>
<Navbar />

<main className="bg-white text-slate-800">
<section className="bg-linear-to-br from-blue-50 via-white to-rose-50 px-6 py-24 text-center">
<div className="mx-auto max-w-3xl">
<div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-3xl shadow-sm">
🛡️
</div>
<span className="mt-6 inline-block text-sm font-bold uppercase tracking-widest text-rose-600">
Your Safety Matters
</span>
<h1 className="mt-4 text-4xl font-bold text-slate-900 sm:text-5xl">
Matchly Safety Center
</h1>
<p className="mt-6 text-lg leading-8 text-slate-600">
Your comfort and well-being matter. Learn how to protect
yourself, recognize warning signs, and make thoughtful
decisions while connecting with others.
</p>
</div>
</section>

<section className="mx-auto max-w-7xl px-6 py-20">
<div className="mx-auto max-w-3xl text-center">
<h2 className="text-3xl font-bold text-slate-900">
Dating Safely Starts With Awareness
</h2>
<p className="mt-5 leading-8 text-slate-600">
Building a connection should never mean compromising your
safety or boundaries. Keep these important practices in mind
as you meet new people.
</p>
</div>

<div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
{safetyTips.map((tip) => (
<div
key={tip.title}
className="rounded-3xl border border-slate-100 bg-white p-8 shadow-sm"
>
<div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-blue-100 to-rose-100 text-2xl">
{tip.icon}
</div>
<h3 className="mt-6 text-xl font-bold text-slate-900">
{tip.title}
</h3>
<p className="mt-4 leading-7 text-slate-600">
{tip.description}
</p>
</div>
))}
</div>
</section>

<section className="bg-slate-50 px-6 py-20">
<div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2">
<div>
<h2 className="text-3xl font-bold text-slate-900">
If Something Doesn&apos;t Feel Right
</h2>
<p className="mt-5 leading-8 text-slate-600">
You have the right to end contact with anyone who makes you
feel unsafe or uncomfortable. Don&apos;t feel obligated to explain
or continue communicating.
</p>
<ul className="mt-6 space-y-4 text-slate-600">
<li>• Stop responding if you feel threatened or pressured.</li>
<li>• Keep relevant messages or other evidence.</li>
<li>• Use blocking and reporting features when available.</li>
<li>• Seek help from someone you trust.</li>
<li>• Contact local emergency services if you are in immediate danger.</li>
</ul>
</div>

<div className="rounded-3xl bg-linear-to-br from-blue-600 to-rose-500 p-9 text-white">
<h2 className="text-2xl font-bold">
Your Boundaries Deserve Respect.
</h2>
<p className="mt-5 leading-8 text-white/90">
A healthy connection should never involve intimidation,
manipulation, pressure, or disrespect. You deserve to feel
comfortable making your own decisions.
</p>
<Link
href="/help/community-guidelines"
className="mt-7 inline-flex rounded-full bg-white px-6 py-3 font-semibold text-blue-700 transition hover:bg-blue-50"
>
Read Community Guidelines
</Link>
</div>
</div>
</section>

<section className="px-6 py-16 text-center">
<h2 className="text-2xl font-bold text-slate-900">
Learn More About Using Matchly
</h2>
<p className="mt-4 text-slate-600">
Visit our Help Center for additional information and support.
</p>
<Link
href="/help"
className="mt-6 inline-flex font-semibold text-blue-700 hover:text-rose-600"
>
Visit Help Center →
</Link>
</section>
</main>

<Footer />
</>
);
}
