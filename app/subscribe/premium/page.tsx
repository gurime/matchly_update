
import Link from "next/link";
import Navbar from "@/app/Components/Navbar";
import Footer from "@/app/Components/Footer";

import {
Check,
Heart,
Sparkles,
Users,
HeartHandshake,
ArrowRight,
MessageCircle,
CalendarDays,
ShieldCheck,
ClipboardCheck,
Star,
UserRound,
} from "lucide-react";

const freeFeatures = [
"Create and personalize your Matchli profile",
"Browse and discover member profiles",
"Send up to 10 Boosts per day",
"Match and chat with mutual connections",
"Explore and join free communities",
"Participate in community discussions",
"Receive match and activity notifications",
"Get paired with a Matchli Coach",
"Access introductory dating guidance",
"Read free dating and relationship articles",
];

const premiumFeatures = [
"Everything included in Free Membership",
"Unlimited Boosts",
"See who's interested in you",
"Advanced search and compatibility filters",
"Create and manage your own communities",
"Love Music: personalized music recommendations",
"Personalized Matchli coaching guidance",
"Direct messaging with your assigned Matchli Coach",
"Priority access to your Matchli Coach",
"Exclusive dating workshops and virtual events",
"Personalized dating journeys and relationship milestones",
"Private couples space to connect and grow together",
"Access to sponsored dates and experiences when eligible",
"Ongoing relationship guidance",
"Exclusive premium dating and relationship articles",
];

const coachFeatures = [
"Professional coaching profile and directory listing",
"Dedicated Matchli Coach dashboard",
"Connect with members seeking guidance",
"Manage clients and coaching relationships",
"Create personalized dating journeys",
"Track relationship goals and milestones",
"Schedule and manage coaching sessions",
"Publish dating and relationship articles",
"Create and host dating workshops",
"Access exclusive coaching resources",
];

const plans = [
{
name: "Free",
subtitle: "Discover your connection.",
price: "$0",
period: "forever",
description:
"Start your dating journey with meaningful connections, community access, and introductory guidance from a Matchli Coach.",
icon: Heart,
popular: false,
coachPartner: false,
features: freeFeatures,
button: "Get Started Free",
href: "/subscribe",
},
{
name: "Premium",
subtitle: "Find your connection. Grow together.",
price: "$19.99",
period: "per month",
description:
"Unlock advanced dating tools, personalized coaching, exclusive experiences, and ongoing relationship support.",
icon: Sparkles,
popular: true,
coachPartner: false,
features: premiumFeatures,
button: "Go Premium",
href: "/subscribe/checkout?plan=premium",
},
{
name: "Matchli Coach Partner",
subtitle: "Guide connections. Inspire lasting relationships.",
price: "$50",
period: "per hour",
description:
"Join the Matchli coaching network, manage clients, provide personalized guidance, and help members build meaningful relationships.",
icon: HeartHandshake,
coachPartner: true,
popular: false,
features: coachFeatures,
button: "Become a Coach Partner",
href: "/coaches/partner",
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
"Receive personalized dating guidance from a Matchli Coach in a private individual session.",
slug: "coaching",
},
{
name: "Dating Profile Review",
icon: UserRound,
price: "$15",
description:
"Get personalized feedback on your dating profile, photos, bio, and how you present yourself.",
slug: "profile-review",
},
{
name: "Dating Assessment",
icon: ClipboardCheck,
price: "$10",
description:
"Discover your dating goals, identify opportunities for growth, and receive recommended next steps.",
slug: "assessment",
},
{
name: "Relationship Coaching",
icon: Heart,
price: "$25",
description:
"Work with a Matchli Coach on communication, relationship goals, expectations, and building a stronger connection.",
slug: "relationship",
},
];

const faqs = [
{
question: "Can I use Matchli for free?",
answer:
"Yes. The Free plan lets you create an account and explore selected Matchli features without a membership fee.",
},
{
question: "Can I upgrade later?",
answer:
"Yes. You can start with Free and upgrade to Premium if you want additional features and guidance.",
},
{
question: "What is a Matchli Coach Partner?",
answer:
"The Coach Partner opportunity is for professional dating and relationship coaches who want to join the Matchli coaching network and help members navigate their dating journeys.",
},
{
question: "How can I become a Matchli Coach Partner?",
answer:
"Interested professionals can submit an application. Matchli can review their professional background, qualifications, and coaching experience before accepting them into the network.",
},
{
question: "What coaching is included with Premium?",
answer:
"Premium includes personalized dating guidance, direct messaging with your assigned Matchli Coach, relationship milestones, and access to exclusive workshops. Private coaching sessions are purchased separately.",
},
{
question: "Can I purchase individual coaching services?",
answer:
"Yes. Matchli plans to offer individual services such as coaching sessions, dating profile reviews, and relationship guidance without requiring a monthly membership.",
},
{
question: "Can I cancel a paid membership?",
answer:
"Membership cancellation terms will be provided during checkout once subscription billing is implemented.",
},
];

export default function Premium() {
return (
<>
<Navbar />

<main className="min-h-screen bg-linear-to-b from-[#eff6ff] via-brand-lavender to-[#FFF1F5]">

{/* HERO SECTION */}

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
there is a place for you at Matchli.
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

{/* MEMBERSHIP PLANS */}

<section id="plans" className="px-6 py-16 md:py-24">
<div className="mx-auto max-w-7xl">
<div className="mb-14 text-center">
<p className="text-sm font-bold uppercase tracking-[0.2em] text-rose-500">
Explore Matchli.
</p>

<h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-4xl">
Choose your Matchli experience
</h2>

<p className="mx-auto mt-4 max-w-2xl text-slate-600">
Start with the basics or unlock more tools and guidance
as your journey develops.
</p>
</div>

<div className="grid items-stretch gap-8 lg:grid-cols-3">
{plans.map((plan) => {
const Icon = plan.icon;
const isCoach = plan.coachPartner === true;

return (
<article
key={plan.name}
className={`relative flex flex-col rounded-3xl border p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl ${
isCoach
? "border-2 border-purple-300 bg-linear-to-br from-purple-50 via-violet-50 to-indigo-100 shadow-lg shadow-purple-100"
: plan.popular
? "border-2 border-rose-400 bg-white shadow-xl shadow-rose-100 lg:scale-105"
: "border-slate-200 bg-white"
}`}
>
{isCoach && (
<div className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-linear-to-r from-purple-600 to-indigo-600 px-5 py-2 text-xs font-bold uppercase tracking-wider text-white shadow-md">
Coaching Partnership
</div>
)}

{plan.popular && !isCoach && (
<div className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-linear-to-r from-blue-600 to-rose-500 px-5 py-2 text-xs font-bold uppercase tracking-wider text-white shadow-md">
Most Popular
</div>
)}

<div
className={`mb-6 flex h-14 w-14 items-center justify-center rounded-2xl ${
isCoach
? "bg-linear-to-br from-purple-200 to-indigo-200 text-purple-700"
: "bg-linear-to-br from-blue-100 to-rose-100 text-blue-700"
}`}
>
<Icon className="h-7 w-7" />

</div>

<h3 className="text-2xl font-bold text-slate-900">
{plan.name}
</h3>

<p className="mt-1 text-sm font-medium text-slate-500">
{plan.subtitle}
</p>
{isCoach ? (
<div className="mt-6">
<p className="text-2xl font-extrabold text-purple-700">
Join Our Network
</p>

<div className="mt-2 flex items-baseline gap-2">
<span className="text-4xl font-extrabold text-purple-600">
{plan.price}
</span>

<span className="text-sm text-purple-600">
{plan.period}
</span>
</div>

<p className="mt-1 text-sm text-purple-600">
Potential coaching earnings
</p>
</div>
) : (
<div className="mt-6 flex items-baseline gap-2">
<span className="text-4xl font-extrabold tracking-tight text-slate-900">
{plan.price}
</span>

<span className="text-sm text-slate-500">
{plan.period}
</span>
</div>
)}

<p className="mt-5 min-h-16 text-sm leading-7 text-slate-600">
{plan.description}
</p>

<div
className={`my-7 border-t ${
isCoach ? "border-purple-200" : "border-slate-100"
}`}
/>

<p className="mb-5 text-sm font-bold text-slate-900">
What&apos;s included
</p>

<ul className="flex-1 space-y-4">
{plan.features.map((feature) => (
<li
key={feature}
className="flex items-start gap-3 text-sm leading-6 text-slate-600"
>
<span
className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
isCoach
? "bg-purple-100 text-purple-700"
: "bg-emerald-50 text-emerald-600"
}`}
>
<Check className="h-3.5 w-3.5" />
</span>
{feature}
</li>
))}
</ul>

<Link
href={plan.href}
className={`mt-9 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold transition ${
isCoach
? "bg-linear-to-r from-purple-600 to-indigo-600 text-white shadow-md hover:shadow-lg hover:from-purple-700 hover:to-indigo-700"
: plan.popular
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
You can start with a free account and explore Matchli
before deciding whether a paid plan is right for you.
</p>
</div>
</section>

{/* ONE-TIME SERVICES */}

<section className="bg-white px-6 py-20">
<div className="mx-auto max-w-7xl">
<div className="mx-auto max-w-3xl text-center">
<span className="text-sm font-semibold uppercase tracking-wider text-rose-500">
Flexible Options
</span>

<h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
Prefer to Pay as You Go?
</h2>

<p className="mt-4 text-lg leading-8 text-slate-600">
You don&apos;t need a monthly membership to get help.
Purchase individual Matchli services whenever you
need them, with no recurring subscription.
</p>
</div>

<div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
{oneTimeServices.map((service) => {
const Icon = service.icon;

return (
<div
key={service.name}
className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
>
<div className="flex items-center justify-between gap-3">
<h3 className="text-lg font-bold text-slate-900">
{service.name}
</h3>
<Icon className="h-6 w-6 shrink-0 text-blue-600" />
</div>

<p className="mt-4 flex items-center gap-2 text-3xl font-bold text-blue-700">
{service.price}
<span className="text-sm font-medium text-slate-500">
one-time
</span>
</p>

<p className="mt-4 flex-1 text-sm leading-7 text-slate-600">
{service.description}
</p>

<Link
href={`/subscribe/checkout?plan=${service.slug}`}
className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-linear-to-r from-blue-600 to-rose-500 px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90"
>
Get Started
</Link>
</div>
);
})}
</div>

<p className="mt-8 text-center text-sm text-slate-500">
Prices are proposed examples. Individual services are
purchased separately. Availability, scheduling, and
final pricing may vary by coach.
</p>
</div>
</section>

{/* COACHING SECTION */}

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
Matchli coaching is designed to help members navigate
dating with greater confidence, work toward relationship
goals, and build healthy connections.
</p>

<p className="mt-4 text-sm leading-7 text-blue-100">
Prefer not to pay a monthly subscription? You can choose
individual coaching sessions. Get personalized guidance
when you need it, without a recurring monthly commitment.
Session pricing and availability may vary by coach.
</p>

{/* <Link
href="/coaches"
className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 font-bold text-blue-700 transition hover:bg-blue-50"
>
Explore Coaching
<ArrowRight className="h-4 w-4" />
</Link> */}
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

{/* BENEFITS */}

<section className="px-6 py-16 md:py-24">
<div className="mx-auto max-w-6xl">
<div className="mb-12 text-center">
<h2 className="text-3xl font-bold text-slate-900">
What makes Matchli different?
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
{faqs.map((item) => (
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

{/* FINAL CTA */}

<section className="px-6 pb-24 pt-10">
<div className="mx-auto max-w-4xl rounded-3xl border border-white bg-white/80 px-8 py-14 text-center shadow-sm">
<h2 className="text-3xl font-bold text-slate-900 md:text-4xl">
Your next chapter starts here.
</h2>

<p className="mx-auto mt-5 max-w-xl leading-8 text-slate-600">
Join Matchli and take the first step toward more meaningful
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
