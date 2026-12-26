import Link from "next/link";
import Navbar from "@/app/Components/Navbar";
import Footer from "@/app/Components/Footer";
import {
Sparkles,
UserPlus,
MapPin,
Circle,
Search,
Crown,
ArrowRight,
} from "lucide-react";

const discoveryCards = [
{
slug: "for-you",
title: "For You",
description:
"Intentional matches curated around your relationship goals, values, and preferences.",
href: "/discover/for-you",
icon: Sparkles,
badge: "Curated",
},
{
slug: "new",
title: "New Members",
description:
"Say hello to members who recently joined Matchli and completed their profile.",
href: "/discover/new",
icon: UserPlus,
badge: "Fresh",
},
{
slug: "nearby",
title: "Nearby",
description:
"Discover members in your area who are ready for a real-world first date.",
href: "/discover/nearby",
icon: MapPin,
badge: "Local",
},
{
slug: "online",
title: "Online Now",
description:
"Members currently active on Matchli and open to starting a conversation.",
href: "/discover/online",
icon: Circle,
badge: "Live",
},
{
slug: "search",
title: "Advanced Search",
description:
"Filter by relationship timeline, lifestyle, location radius, and shared interests.",
href: "/discover/search",
icon: Search,
premium: true,
},
];

export default function DiscoverPage() {
return (
<>
<Navbar />

<main className="min-h-screen bg-slate-50 pb-20 text-slate-900">
<section className="border-b border-slate-200 bg-linear-to-br from-blue-50 via-purple-50 to-rose-50">
<div className="mx-auto max-w-6xl px-6 py-12">
<span className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-white px-4 py-1.5 text-sm font-semibold text-rose-600">
<Sparkles className="h-4 w-4" aria-hidden="true" />
Matchli Discover
</span>
<h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
Discover Dating Members
</h1>
<p className="mt-2 max-w-2xl text-slate-600">
Browse intentional profiles by match fit, activity, distance, or
custom filters—built for real dates, not endless swiping.
</p>

<div className="mt-6 flex flex-wrap gap-2">
{discoveryCards.map((item) => (
<Link
key={item.slug}
href={item.href}
className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-blue-200 hover:text-blue-700"
>
{item.title}
{item.premium && (
<Crown className="h-3.5 w-3.5 text-amber-500" aria-hidden="true" />
)}
</Link>
))}
</div>
</div>
</section>

<section className="mx-auto max-w-6xl px-6 pt-10">
<div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
{discoveryCards.map((card) => {
const Icon = card.icon;
return (
<Link
key={card.slug}
href={card.href}
className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md"
>
<div className="flex items-center justify-between gap-2">
<span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
<Icon className="h-5 w-5" aria-hidden="true" />
</span>
{card.premium ? (
<span className="inline-flex items-center gap-1 rounded-full bg-purple-100 px-2.5 py-1 text-xs font-semibold text-purple-700">
<Crown className="h-3 w-3" aria-hidden="true" />
Premium
</span>
) : (
<span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">
{card.badge}
</span>
)}
</div>

<h2 className="mt-4 text-lg font-semibold text-slate-900">
{card.title}
</h2>
<p className="mt-1.5 flex-1 text-sm leading-6 text-slate-600">
{card.description}
</p>

<span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 transition-all group-hover:gap-2.5">
Open {card.title}
<ArrowRight className="h-4 w-4" aria-hidden="true" />
</span>
</Link>
);
})}
</div>
</section>
</main>

<Footer />
</>
);
}