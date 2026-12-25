import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import Link from "next/link";
import {
Sparkles,
Wine,
Utensils,
Hotel,
Music,
ShieldCheck,
ArrowRight,
Lock,
Heart,
CalendarCheck,
} from "lucide-react";
import Image from "next/image";

const tiers = [
{
step: "TIER 01",
title: "First Spark",
milestone: "First Official Date",
perks: "Curated coffee, cocktails, or casual bites on Matchli.",
icon: Wine,
image:
"https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1000&q=80",
imageAlt: "Two cocktails on a warm dimly lit table",
},
{
step: "TIER 02",
title: "Milestone Dinner",
milestone: "3rd–5th Verified Date",
perks: "Upscale dinner for two at a top-rated local restaurant.",
icon: Utensils,
image:
"https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80",
imageAlt: "Romantic upscale restaurant dining room",
},
{
step: "TIER 03",
title: "VIP Night Out",
milestone: "30+ Days & Coach Check-In",
perks: "Club lounge access, live music, or exclusive event tickets.",
icon: Music,
image:
"https://images.unsplash.com/photo-1566737236500-c8ac43014a67?auto=format&fit=crop&w=1000&q=80",
imageAlt: "Vibrant upscale nightclub lounge lighting",
},
{
step: "TIER 04",
title: "The Grand Getaway",
milestone: "Committed Relationship Milestone",
perks: "Luxury hotel dinner and an overnight weekend getaway.",
icon: Hotel,
image:
"https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1000&q=80",
imageAlt: "Grand luxury hotel exterior at night",
},
];

const howItWorks = [
{
step: "01",
title: "Match & Connect",
description:
"Start your journey on Matchli and move past endless swiping into real, intentional dating.",
icon: Heart,
},
{
step: "02",
title: "Hit Milestones Together",
description:
"Track your progress in Our Journey. Check in as a couple and hit relationship milestones together.",
icon: CalendarCheck,
},
{
step: "03",
title: "Unlock Funded Dates",
description:
"Claim your rewards directly inside Our Space—from fine dining to VIP nights and hotel stays.",
icon: Sparkles,
},
];

export default function DatePerks() {
return (
<>
<Navbar />

<main className="bg-white text-slate-900">
{/* Hero Section with Background Image/Video slot */}
<section className="relative overflow-hidden bg-slate-950 text-white">
{/* Background image (swap with a <video autoPlay loop muted playsInline> tag anytime) */}
<Image
src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1920&q=80"
alt="Elegant candlelit hotel dinner setting"
className="absolute inset-0 h-full w-full object-cover opacity-40"
fill
sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
loading="eager"
/>
<div className="absolute inset-0 bg-linear-to-br from-blue-950/80 via-slate-950/60 to-rose-950/80" />

<div className="relative mx-auto max-w-7xl px-6 py-24 text-center lg:py-32">
<span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur-sm">
<Sparkles className="h-4 w-4 text-rose-300" aria-hidden="true" />
Matchli Date Perks
</span>

<h1 className="mx-auto mt-6 max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
Real Dates. On Us.
</h1>

<p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-200">
Matchli doesn&apos;t just help you find someone worth meeting—we
invest in your journey together. As you and your partner reach
milestones, we help cover the cost of dinners, club nights, and
grand hotel getaways.
</p>

<div className="mt-8 flex flex-wrap justify-center gap-4">
<Link
href="/subscribe/premium"
className="inline-flex items-center gap-2 rounded-xl bg-linear-to-r from-blue-600 to-rose-600 px-6 py-3 font-semibold text-white shadow-lg transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
>
Unlock Date Perks
<ArrowRight className="h-5 w-5" aria-hidden="true" />
</Link>

<Link
href="/couples/journey"
className="rounded-xl border border-white/30 bg-white/10 px-6 py-3 font-semibold text-white backdrop-blur-sm transition hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
>
View Our Journey
</Link>
</div>
</div>
</section>

{/* How It Works */}
<section className="mx-auto max-w-7xl px-6 py-16 lg:py-20">
<div className="mb-12 text-center">
<h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
How Date Perks Work
</h2>
<p className="mt-4 text-lg text-slate-600">
The further you go together, the bigger the experiences you
unlock.
</p>
</div>

<div className="grid gap-8 md:grid-cols-3">
{howItWorks.map((item) => {
const Icon = item.icon;
return (
<article
key={item.step}
className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
>
<div className="mb-4 flex items-center justify-between">
<div className="inline-flex rounded-xl bg-blue-50 p-3 text-blue-600">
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

{/* Milestone Tiers */}
<section className="bg-slate-50">
<div className="mx-auto max-w-7xl px-6 py-16 lg:py-20">
<div className="mb-12 text-center">
<h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
What You Can Unlock
</h2>
<p className="mt-4 text-lg text-slate-600">
Track every milestone inside{" "}
<span className="font-semibold text-slate-800">Our Journey</span>{" "}
and claim rewards inside{" "}
<span className="font-semibold text-slate-800">Our Space</span>.
</p>
</div>

<div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
{tiers.map((tier) => {
const Icon = tier.icon;
return (
<article
key={tier.step}
className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
>
<div className="relative h-44 w-full overflow-hidden bg-slate-200">
<Image
src={tier.image}
alt={tier.imageAlt}
className="h-full w-full object-cover"
fill
sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
loading="eager"
/>
<span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-bold tracking-wide text-slate-900">
{tier.step}
</span>
</div>

<div className="flex flex-1 flex-col p-5">
<div className="mb-3 inline-flex w-fit rounded-lg bg-rose-50 p-2 text-rose-600">
<Icon className="h-5 w-5" aria-hidden="true" />
</div>
<h3 className="text-xl font-semibold">{tier.title}</h3>
<p className="mt-1 text-xs font-semibold uppercase tracking-wide text-blue-700">
{tier.milestone}
</p>
<p className="mt-3 text-sm leading-6 text-slate-600">
{tier.perks}
</p>
</div>
</article>
);
})}
</div>
</div>
</section>

{/* Eligibility / Trust Callout */}
<section className="mx-auto max-w-5xl px-6 py-16 lg:py-20">
<div className="rounded-3xl border border-blue-100 bg-linear-to-br from-blue-50 to-rose-50 p-8 sm:p-12">
<ShieldCheck
className="mb-5 h-10 w-10 text-blue-600"
aria-hidden="true"
/>
<h2 className="text-3xl font-bold tracking-tight">
Built for Real Connections
</h2>
<p className="mt-5 text-lg leading-8 text-slate-600">
Date Perks are available to active Matchli Premium members who are
paired in a verified couple&apos;s space. Milestones are tracked
together inside your account so rewards go to genuine couples
building something lasting.
</p>
</div>
</section>

{/* Final CTA */}
<section className="bg-linear-to-r from-blue-600 to-rose-600">
<div className="mx-auto max-w-4xl px-6 py-16 text-center text-white">
<h2 className="text-3xl font-bold sm:text-4xl">
Ready to Unlock Your First Funded Date?
</h2>
<p className="mt-4 text-lg leading-8 text-white/90">
Upgrade to Matchli Premium to start your guided journey, unlock
Our Space, and earn real-world experiences together.
</p>
<Link
href="/subscribe/premium"
className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-blue-700 transition hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
>
Get Started with Premium
<ArrowRight className="h-5 w-5" aria-hidden="true" />
</Link>
</div>
</section>
</main>

<Footer />
</>
);
}