import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import Link from "next/link";
import {
HeartHandshake,
Compass,
MessageCircle,
Sparkles,
ShieldCheck,
ArrowRight,
Video,
ClipboardCheck,
CalendarHeart,
} from "lucide-react";

const coachingBenefits = [
{
title: "Personalized Guidance",
description:
"Receive guidance tailored to your dating goals, personal values, and relationship expectations.",
icon: Compass,
},
{
title: "Communication Skills",
description:
"Develop stronger communication skills that help you build meaningful and authentic connections.",
icon: MessageCircle,
},
{
title: "Dating Confidence",
description:
"Build confidence, recognize your strengths, and approach dating with greater clarity and purpose.",
icon: Sparkles,
},
{
title: "Relationship Readiness",
description:
"Explore what you want from a relationship and develop the skills needed to build a healthy partnership.",
icon: HeartHandshake,
},
];

const whatToExpect = [
{
step: "01",
title: "Discovery & Profile Review",
description:
"Start with a 1-on-1 intake to clarify your relationship goals and get actionable feedback on your dating profile.",
icon: ClipboardCheck,
},
{
step: "02",
title: "Live Coaching Sessions",
description:
"Meet via private video call or async chat to work through communication patterns, boundaries, and dating strategy.",
icon: Video,
},
{
step: "03",
title: "Ongoing Check-Ins",
description:
"Get real-time support between dates so you can reflect on matches, navigate conversations, and keep growing.",
icon: CalendarHeart,
},
];

const coaches = [
{
name: "Maya Lin",
role: "Lead Relationship Coach",
experience: "8+ years experience",
specialty: "Intentional dating & attachment styles",
bio: "Maya helps busy professionals break unproductive dating cycles and build clarity around what they truly want in a partner.",
initials: "ML",
},
{
name: "Jordan Ellis",
role: "Confidence & Communication Coach",
experience: "6+ years experience",
specialty: "First-date confidence & boundary setting",
bio: "Jordan focuses on practical conversation skills and self-assurance so you can show up authentically from the very first message.",
initials: "JE",
},
{
name: "Elena Morales",
role: "Relationship Readiness Specialist",
experience: "10+ years experience",
specialty: "Long-term compatibility & conflict resolution",
bio: "Elena draws on a decade of counseling background to help members transition from casual matches into lasting partnerships.",
initials: "EM",
},
];

export default function MatchliCoaches() {
return (
<>
<Navbar />

<main className="bg-white text-slate-900">
{/* Hero Section */}
<section className="bg-linear-to-br from-blue-50 via-brand-lavender to-rose-50">
<div className="mx-auto max-w-7xl px-6 py-20 text-center lg:py-28">
<span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-2 text-sm font-semibold text-blue-700">
<HeartHandshake className="h-4 w-4" aria-hidden="true" />
Matchli Coaches
</span>

<h1 className="mx-auto mt-6 max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
Expert Guidance for Your Dating Journey
</h1>

<p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600">
At Matchli, we believe meaningful relationships begin with
self-awareness, confidence, and intentional dating. Our coaching
program is designed to help you develop the skills and clarity to
pursue the relationship you truly want.
</p>

<div className="mt-8 flex flex-wrap justify-center gap-4">
<Link
href="/subscribe/premium"
className="inline-flex items-center gap-2 rounded-xl bg-linear-to-r from-blue-600 to-rose-600 px-6 py-3 font-semibold text-white shadow-lg transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
>
Explore Premium
<ArrowRight className="h-5 w-5" aria-hidden="true" />
</Link>

<Link
href="/how-it-works"
className="rounded-xl border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-700 transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
>
How Matchli Works
</Link>
</div>
</div>
</section>

{/* Introduction */}
<section className="mx-auto max-w-5xl px-6 py-16 lg:py-20">
<div className="text-center">
<h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
More Than Just Matching
</h2>

<p className="mt-5 text-lg leading-8 text-slate-600">
Finding the right person is about more than discovering a
compatible profile. It also involves understanding yourself,
communicating effectively, and recognizing what makes a
relationship healthy.
</p>

<p className="mt-4 text-lg leading-8 text-slate-600">
Matchli&apos;s coaching program is designed to support members
throughout that journey.
</p>
</div>
</section>

{/* Coaching Benefits */}
<section className="bg-slate-50">
<div className="mx-auto max-w-7xl px-6 py-16 lg:py-20">
<div className="mb-12 text-center">
<h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
How Our Coaches Can Help
</h2>

<p className="mt-4 text-lg text-slate-600">
Develop the tools to approach dating with confidence and
intention.
</p>
</div>

<div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
{coachingBenefits.map((benefit) => {
const Icon = benefit.icon;

return (
<article
key={benefit.title}
className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
>
<div className="mb-5 inline-flex rounded-xl bg-blue-50 p-3 text-blue-600">
<Icon className="h-7 w-7" aria-hidden="true" />
</div>

<h3 className="text-xl font-semibold">{benefit.title}</h3>

<p className="mt-3 leading-7 text-slate-600">
{benefit.description}
</p>
</article>
);
})}
</div>
</div>
</section>

{/* What to Expect */}
<section className="mx-auto max-w-7xl px-6 py-16 lg:py-20">
<div className="mb-12 text-center">
<h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
What to Expect
</h2>

<p className="mt-4 text-lg text-slate-600">
A straightforward process built around your pace and comfort
level.
</p>
</div>

<div className="grid gap-8 md:grid-cols-3">
{whatToExpect.map((item) => {
const Icon = item.icon;

return (
<article
key={item.step}
className="relative rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
>
<div className="mb-4 flex items-center justify-between">
<div className="inline-flex rounded-xl bg-rose-50 p-3 text-rose-600">
<Icon className="h-6 w-6" aria-hidden="true" />
</div>
<span className="text-sm font-bold tracking-wider text-slate-400">
STEP {item.step}
</span>
</div>

<h3 className="text-xl font-semibold">{item.title}</h3>

<p className="mt-3 leading-7 text-slate-600">
{item.description}
</p>
</article>
);
})}
</div>
</section>

{/* Meet Our Coaches */}
<section className="bg-slate-50">
<div className="mx-auto max-w-7xl px-6 py-16 lg:py-20">
<div className="mb-12 text-center">
<h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
Meet Our Coaches
</h2>

<p className="mt-4 text-lg text-slate-600">
Dedicated professionals ready to support you at every stage of
dating.
</p>
</div>

<div className="grid gap-6 md:grid-cols-3">
{coaches.map((coach) => (
<article
key={coach.name}
className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
>
<div className="flex items-center gap-4">
<div
aria-hidden="true"
className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-blue-600 to-rose-600 text-lg font-bold text-white"
>
{coach.initials}
</div>
<div>
<h3 className="text-lg font-semibold text-slate-900">
{coach.name}
</h3>
<p className="text-sm font-medium text-blue-700">
{coach.role}
</p>
</div>
</div>

<p className="mt-4 leading-7 text-slate-600">{coach.bio}</p>

<div className="mt-auto border-t border-slate-100 pt-4 text-sm text-slate-500">
<p>
<span className="font-semibold text-slate-700">
Specialty:
</span>{" "}
{coach.specialty}
</p>
<p className="mt-1">{coach.experience}</p>
</div>
</article>
))}
</div>
</div>
</section>

{/* Coaching Philosophy */}
<section className="mx-auto max-w-5xl px-6 py-16 lg:py-20">
<div className="rounded-3xl border border-blue-100 bg-linear-to-br from-blue-50 to-rose-50 p-8 sm:p-12">
<ShieldCheck
className="mb-5 h-10 w-10 text-blue-600"
aria-hidden="true"
/>

<h2 className="text-3xl font-bold tracking-tight">
Our Coaching Philosophy
</h2>

<p className="mt-5 text-lg leading-8 text-slate-600">
At Matchli, we believe dating guidance should be respectful,
inclusive, honest, and focused on personal growth. Our philosophy
is centered on helping members make informed decisions while
remaining true to themselves.
</p>

<p className="mt-4 text-lg leading-8 text-slate-600">
Our goal is not simply to help you find a match, but to help you
become better prepared to build a meaningful and lasting
connection.
</p>
</div>
</section>

{/* Final Call to Action */}
<section className="bg-linear-to-r from-blue-600 to-rose-600">
<div className="mx-auto max-w-4xl px-6 py-16 text-center text-white">
<h2 className="text-3xl font-bold sm:text-4xl">
Take the Next Step in Your Journey
</h2>

<p className="mt-4 text-lg leading-8 text-white/90">
Discover how Matchli Premium can help you explore a more
intentional approach to dating.
</p>

<Link
href="/subscribe/premium"
className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-blue-700 transition hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
>
Get Started with Coaching
<ArrowRight className="h-5 w-5" aria-hidden="true" />
</Link>
</div>
</section>
</main>

<Footer />
</>
);
}