
import Link from "next/link";
import Navbar from "@/app/Components/Navbar";
import Footer from "@/app/Components/Footer";
import {
Check,
Heart,
Sparkles,
Users,
GraduationCap,
ArrowRight,
MessageCircle,
CalendarDays,
ShieldCheck,
ClipboardCheck,
Star,
UserRound,
} from "lucide-react";

const plans = [
{
name: "Free",
subtitle: "Your journey starts here.",
price: "$0",
period: "forever",
description:
"Explore Matchly, discover communities, and start making meaningful connections.",
icon: Heart,
popular: false,
features: [
"Create your dating profile",
"Browse member profiles",
"Join free community spaces",
"Access selected dating articles",
"Connect with selected members",
"Basic account support",
],
button: "Create Free Account",
href: "/subscribe",
},
{
name: "Premium",
subtitle: "Dating with a little more direction.",
price: "$19.99",
period: "per month",
description:
"Get additional guidance, personalized experiences, and tools to help move your dating journey forward.",
icon: Sparkles,
popular: true,
features: [
"Everything in Free",
"Personal Matchly coach",
"Personalized dating guidance",
"Guided dating journey",
"Milestones and progress tracking",
"Couple space and relationship goals",
"Premium dating and relationship resources",
"Priority member support",
],
button: "Choose Premium",
href: "/subscribe",
},
{
name: "Coach",
subtitle: "Tools to guide meaningful connections.",
price: "$29.99",
period: "per month",
description:
"A professional workspace for coaches who want to guide members through their dating journeys.",
icon: GraduationCap,
popular: false,
features: [
"Coach profile and professional listing",
"Coach dashboard",
"Client management tools",
"Assign clients to guided journeys",
"Track client milestones",
"Manage coaching sessions",
"Create dating and relationship articles",
"Access coaching resources",
],
button: "Become a Coach",
href: "/subscribe",
},
];

const benefits = [
{
icon: Users,
title: "Meaningful connections",
description:
"Discover people and communities centered around genuine relationships.",
},
{
icon: MessageCircle,
title: "Personal guidance",
description:
"Get support and direction as you navigate your dating journey.",
},
{
icon: CalendarDays,
title: "A journey with purpose",
description:
"Work toward meaningful milestones instead of simply swiping endlessly.",
},
{
icon: ShieldCheck,
title: "Your experience matters",
description:
"Explore helpful resources designed to encourage thoughtful and safer connections.",
},
];

const oneTimeServices = [
{
name: "One-on-One Coaching",
icon: MessageCircle,
price: "$25",
description:
"Get personalized dating advice and guidance from a Matchly coach in an individual session.",
},
{
name: "Dating Profile Review",
icon: UserRound,
price: "$15",
description:
"Receive feedback on your dating profile, bio, photos, and how you present yourself.",

},
{
name: "Dating Assessment",
icon: ClipboardCheck,
price: "$10",
description:
"Explore your dating goals, identify areas for growth, and receive recommended next steps.",

},
{
name: "Relationship Session",
icon: Heart,
price: "$25",
description:
"Work with a coach on communication, expectations, and building healthy relationship goals.",

},
];

export default function Premium() {
return (
<>
<Navbar />

<main className="min-h-screen bg-linear-to-b from-[#eff6ff] via-[#F5F0FF] to-[#FFF1F5]">
{/* Hero */}
<section className="relative overflow-hidden px-6 pb-20 pt-20 md:pb-28 md:pt-28">
<div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-blue-300/20 blur-3xl" />
<div className="pointer-events-none absolute -right-32 top-20 h-80 w-80 rounded-full bg-rose-300/30 blur-3xl" />

<div className="relative mx-auto max-w-4xl text-center">
<span className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/70 px-5 py-2 text-sm font-semibold text-blue-700 shadow-sm backdrop-blur">
<Sparkles className="h-4 w-4" />
Find the membership that fits your journey
</span>

<h1 className="mt-8 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl md:text-6xl">
More than dating.
<span className="block bg-linear-to-r from-blue-600 via-purple-600 to-rose-500 bg-clip-text text-transparent">
A journey toward connection.
</span>
</h1>

<p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">
Whether you are just getting started, looking for personal
guidance, or helping others find meaningful relationships,
there is a place for you at Matchly.
</p>

<div className="mt-9 flex flex-wrap justify-center gap-3">
<a
href="#plans"
className="inline-flex items-center gap-2 rounded-full bg-linear-to-r from-blue-600 to-rose-500 px-7 py-3.5 font-semibold text-white shadow-lg shadow-rose-200/50 transition hover:-translate-y-0.5 hover:shadow-xl"
>
Explore Memberships
<ArrowRight className="h-4 w-4" />
</a>

<Link
href="/subscribe"
className="inline-flex items-center rounded-full border border-slate-200 bg-white/80 px-7 py-3.5 font-semibold text-slate-700 transition hover:bg-white"
>
Get Started Free
</Link>
</div>
</div>
</section>

{/* Pricing */}
<section id="plans" className="px-6 py-16 md:py-24">
<div className="mx-auto max-w-7xl">
<div className="mb-14 text-center">
<p className="text-sm font-bold uppercase tracking-[0.2em] text-rose-500">
Membership options
</p>
<h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-4xl">
Choose your Matchly experience
</h2>
<p className="mx-auto mt-4 max-w-2xl text-slate-600">
Start with the basics or unlock more tools and guidance
as your journey develops.
</p>
</div>

<div className="grid items-stretch gap-8 lg:grid-cols-3">
{plans.map((plan) => {
const Icon = plan.icon;

return (
<article
key={plan.name}
className={`relative flex flex-col rounded-3xl border bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl ${
plan.popular
? "border-2 border-rose-400 shadow-xl shadow-rose-100 lg:scale-105"
: "border-slate-200"
}`}
>
{plan.popular && (
<div className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-linear-to-r from-blue-600 to-rose-500 px-5 py-2 text-xs font-bold uppercase tracking-wider text-white shadow-md">
Most Popular
</div>
)}

<div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-blue-100 to-rose-100 text-blue-700">
<Icon className="h-7 w-7" />
</div>

<h3 className="text-2xl font-bold text-slate-900">
{plan.name}
</h3>

<p className="mt-1 text-sm font-medium text-slate-500">
{plan.subtitle}
</p>

<div className="mt-6 flex items-baseline gap-2">
<span className="text-4xl font-extrabold tracking-tight text-slate-900">
{plan.price}
</span>
<span className="text-sm text-slate-500">
{plan.period}
</span>
</div>

<p className="mt-5 min-h-16 text-sm leading-7 text-slate-600">
{plan.description}
</p>

<div className="my-7 border-t border-slate-100" />

<p className="mb-5 text-sm font-bold text-slate-900">
What&apos;s included
</p>

<ul className="flex-1 space-y-4">
{plan.features.map((feature) => (
<li
key={feature}
className="flex items-start gap-3 text-sm leading-6 text-slate-600"
>
<span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
<Check className="h-3.5 w-3.5" />
</span>
{feature}
</li>
))}
</ul>

<Link
href={plan.href}
className={`mt-9 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold transition ${
plan.popular
? "bg-linear-to-r from-blue-600 to-rose-500 text-white shadow-md hover:shadow-lg"
: "border border-slate-200 bg-white text-slate-800 hover:border-blue-300 hover:bg-blue-50"
}`}
>
{plan.button}
<ArrowRight className="h-4 w-4" />
</Link>
</article>
);
})}
</div>

<p className="mt-10 text-center text-sm text-slate-500">
You can start with a free account and explore Matchly
before deciding whether a paid plan is right for you.
</p>
</div>
</section>


<section className="py-20 bg-white">
<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
<div className="mx-auto max-w-3xl text-center">
<span className="text-sm font-semibold uppercase tracking-wider text-rose-500">
Flexible Options
</span>

<h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
Prefer to Pay as You Go?
</h2>

<p className="mt-4 text-lg leading-8 text-slate-600">
You don&apos;t need a monthly membership to get help.
Purchase individual Matchly services whenever you
need them, with no recurring subscription.
</p>
</div>

<div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
{oneTimeServices.map((service) => {
const Icon = service.icon;

return (
<div
key={service.name}
className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
<div className="flex items-center justify-between">

<h3 className="text-lg font-bold text-slate-900">
{service.name}
</h3>
<Icon className="h-6 w-6 shrink-0 text-blue-600" />
</div>

<p className="mt-4 flex items-center gap-2 text-3xl font-bold text-blue-700">
{service.price}
<span className="ml-1 text-sm font-medium text-slate-500">
one-time
</span>
</p>

<p className="mt-4 min-h-24 text-sm leading-7 text-slate-600">
{service.description}
</p>

<Link
href="/subscribe"
className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-linear-to-r from-blue-600 to-rose-500 px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90"
>
Get Started
</Link>
</div>
);
})}
</div>

<p className="mt-8 text-center text-sm text-slate-500">
Individual services are purchased separately. Availability,
scheduling, and final pricing may vary by coach.
</p>
</div>
</section>

{/* Coaching */}
<section className="px-6 py-16 md:py-24">
<div className="mx-auto grid max-w-6xl items-center gap-12 overflow-hidden rounded-4xl bg-linear-to-br from-blue-700 via-indigo-600 to-rose-500 p-8 text-white shadow-xl md:grid-cols-2 md:p-14">
<div>
<span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold">
<Star className="h-4 w-4" />
Personalized coaching
</span>

<h2 className="mt-6 text-3xl font-bold leading-tight md:text-4xl">
Sometimes the best next step is a little guidance.
</h2>

<p className="mt-5 leading-8 text-blue-50">
Matchly coaching is designed to help members navigate
dating with greater confidence, work toward relationship
goals, and build healthy connections.
</p>

<p className="mt-4 text-sm leading-7 text-blue-100">
Prefer not to pay a monthly subscription? You can choose
individual coaching sessions for just $25 per session.
Get personalized guidance when you need it, without a
recurring monthly commitment. Actual availability and
services may vary by coach.
</p>
<Link
href="/subscribe"
className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 font-bold text-blue-700 transition hover:bg-blue-50"
>
Explore Matchly
<ArrowRight className="h-4 w-4" />
</Link>
</div>

<div className="rounded-3xl border border-white/20 bg-white/10 p-8 backdrop-blur-sm">
<div className="space-y-7">
<div className="flex gap-4">
<div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/15">
<Heart className="h-5 w-5" />
</div>
<div>
<h3 className="font-bold">Understand your goals</h3>
<p className="mt-1 text-sm leading-6 text-blue-100">
Identify what you want from your dating experience.
</p>
</div>
</div>

<div className="flex gap-4">
<div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/15">
<Users className="h-5 w-5" />
</div>
<div>
<h3 className="font-bold">Receive personal guidance</h3>
<p className="mt-1 text-sm leading-6 text-blue-100">
Work with a coach through important milestones.
</p>
</div>
</div>

<div className="flex gap-4">
<div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/15">
<Sparkles className="h-5 w-5" />
</div>
<div>
<h3 className="font-bold">Build meaningful connections</h3>
<p className="mt-1 text-sm leading-6 text-blue-100">
Develop the confidence to move forward.
</p>
</div>
</div>
</div>
</div>
</div>
</section>

{/* Benefits */}
<section className="px-6 py-16 md:py-24">
<div className="mx-auto max-w-6xl">
<div className="mb-12 text-center">
<h2 className="text-3xl font-bold text-slate-900">
What makes Matchly different?
</h2>
<p className="mt-4 text-slate-600">
A thoughtful approach to dating and relationships.
</p>
</div>

<div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
{benefits.map((benefit) => {
const Icon = benefit.icon;

return (
<div
key={benefit.title}
className="rounded-2xl border border-white bg-white/80 p-6 shadow-sm"
>
<div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-linear-to-br from-blue-100 to-rose-100 text-blue-700">
<Icon className="h-6 w-6" />
</div>

<h3 className="font-bold text-slate-900">
{benefit.title}
</h3>

<p className="mt-3 text-sm leading-7 text-slate-600">
{benefit.description}
</p>
</div>
);
})}
</div>
</div>
</section>

{/* FAQ */}
<section className="px-6 py-16 md:py-24">
<div className="mx-auto max-w-3xl">
<div className="mb-12 text-center">
<h2 className="text-3xl font-bold text-slate-900">
Frequently asked questions
</h2>
</div>

<div className="space-y-4">
{[
{
question: "Can I use Matchly for free?",
answer:
"Yes. The Free plan lets you create an account and explore selected Matchly features without a membership fee.",
},
{
question: "Can I upgrade later?",
answer:
"Yes. The membership options are designed to let you start with Free and move to Premium if you want additional features.",
},
{
question: "What is the Coach plan?",
answer:
"The Coach plan is intended for professionals who would use Matchly's coaching workspace to manage clients, sessions, and educational content.",
},
{
question: "Is coaching included in Premium?",
answer:
"The proposed Premium plan includes access to a personal Matchly coach. Individual coaching services and session availability would be subject to the actual program offered.",
},
{
question: "Can I cancel a paid membership?",
answer:
"Cancellation terms would be shown during checkout once membership billing is implemented.",
},
].map((item) => (
<details
key={item.question}
className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
>
<summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-slate-900">
{item.question}
<span className="text-xl text-blue-600 transition group-open:rotate-45">
+
</span>
</summary>
<p className="mt-4 text-sm leading-7 text-slate-600">
{item.answer}
</p>
</details>
))}
</div>
</div>
</section>


{/* Final CTA */}
<section className="px-6 pb-24 pt-10">
<div className="mx-auto max-w-4xl rounded-3xl border border-white bg-white/80 px-8 py-14 text-center shadow-sm">
<h2 className="text-3xl font-bold text-slate-900 md:text-4xl">
Your next chapter starts here.
</h2>
<p className="mx-auto mt-5 max-w-xl leading-8 text-slate-600">
Join Matchly and take the first step toward more meaningful
connections.
</p>
<Link
href="/subscribe"
className="mt-8 inline-flex items-center gap-2 rounded-full bg-linear-to-r from-blue-600 to-rose-500 px-8 py-4 font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl"
>
Start Your Journey
<ArrowRight className="h-4 w-4" />
</Link>
</div>
</section>
</main>

<Footer />
</>
);
}
