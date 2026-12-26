import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/app/Components/Navbar";
import Footer from "@/app/Components/Footer";
import {
Sparkles,
UserPlus,
MapPin,
Circle,
Search,
Crown,
ArrowLeft,
} from "lucide-react";
import { Suspense } from "react";

type DiscoverTab = {
title: string;
description: string;
premium?: boolean;
icon: React.ComponentType<{ className?: string }>;
};

const discoverViews: Record<string, DiscoverTab> = {
"for-you": {
title: "For You",
description:
"Intentional matches curated around your relationship goals, values, and preferences.",
icon: Sparkles,
},
new: {
title: "New Members",
description:
"Say hello to members who recently joined Matchli and completed their profile.",
icon: UserPlus,
},
nearby: {
title: "Nearby",
description:
"Discover members in your area who are ready for a real-world first date.",
icon: MapPin,
},
online: {
title: "Online Now",
description:
"Members currently active on Matchli and open to starting a conversation.",
icon: Circle,
},
search: {
title: "Advanced Search",
description:
"Filter by relationship timeline, lifestyle, location radius, and shared interests.",
premium: true,
icon: Search,
},
};

const tabs = [
{ label: "For You", href: "/discover/for-you", slug: "for-you" },
{ label: "New Members", href: "/discover/new", slug: "new" },
{ label: "Nearby", href: "/discover/nearby", slug: "nearby" },
{ label: "Online Now", href: "/discover/online", slug: "online" },
{ label: "Advanced Search", href: "/discover/search", slug: "search" },
];

export function generateStaticParams() {
return Object.keys(discoverViews).map((slug) => ({ slug }));
}

type DiscoverPageProps = {
params: Promise<{ slug: string }>;
};

export default function DiscoverSlugPage({
params,
}: DiscoverPageProps) {
return (
<Suspense fallback={<DiscoverLoading />}>
<DiscoverContent params={params} />
</Suspense>
);
}

async function DiscoverContent({
params,
}: DiscoverPageProps) {
const { slug } = await params;
const view = discoverViews[slug];

if (!view) {
notFound();
}

const Icon = view.icon;

return (
<>
<Navbar />

<main className="min-h-screen bg-slate-50 pb-20 text-slate-900">
<section className="border-b border-slate-200 bg-linear-to-br from-blue-50 via-purple-50 to-rose-50">
<div className="mx-auto max-w-6xl px-6 py-12">
<Link
href="/discover"
className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:underline"
>
<ArrowLeft className="h-4 w-4" aria-hidden="true" />
Back to Discover
</Link>

<div className="mt-4 flex flex-wrap items-center gap-2">
<span className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-white px-4 py-1.5 text-sm font-semibold text-rose-600">
<Icon className="h-4 w-4" aria-hidden="true" />
{view.title}
</span>
{view.premium && (
<span className="inline-flex items-center gap-1 rounded-full bg-purple-100 px-3 py-1 text-xs font-semibold text-purple-700">
<Crown className="h-3.5 w-3.5" aria-hidden="true" />
Premium
</span>
)}
</div>

<h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
{view.title}
</h1>
<p className="mt-2 max-w-2xl text-slate-600">{view.description}</p>

{/* Quick Tab Bar */}
<div className="mt-6 flex flex-wrap gap-2">
{tabs.map((tab) => {
const active = tab.slug === slug;
return (
<Link
key={tab.slug}
href={tab.href}
className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
active
? "bg-linear-to-r from-blue-600 to-rose-500 text-white shadow-sm"
: "border border-slate-200 bg-white text-slate-600 hover:bg-slate-100"
}`}
>
{tab.label}
</Link>
);
})}
</div>
</div>
</section>

<section className="mx-auto max-w-6xl px-6 pt-10">
<div className="rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">
{view.premium ? (
<>
<Crown className="mx-auto h-8 w-8 text-amber-500" />
<h2 className="mt-3 text-lg font-semibold text-slate-900">
Unlock Advanced Search
</h2>
<p className="mx-auto mt-1 max-w-md text-sm text-slate-600">
Filter by goals, distance, and lifestyle preferences with
Matchli Premium.
</p>
<Link
href="/membership"
className="mt-5 inline-flex items-center rounded-xl bg-linear-to-r from-blue-600 to-rose-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:brightness-110"
>
Upgrade to Premium
</Link>
</>
) : (
<p className="text-sm text-slate-500">
Profiles for <strong className="text-slate-900">{view.title}</strong>{" "}
will load here once connected to Supabase.
</p>
)}
</div>
</section>
</main>

<Footer />
</>
);
}function DiscoverLoading() {
return (
<main
className="min-h-screen bg-slate-50"
aria-busy="true"
aria-label="Loading discover page"
>
<div className="border-b border-slate-200 bg-linear-to-br from-blue-50 via-purple-50 to-rose-50">
<div className="mx-auto max-w-6xl animate-pulse px-6 py-12">
<div className="h-5 w-32 rounded bg-slate-200" />

<div className="mt-6 h-10 w-56 rounded-lg bg-slate-200" />

<div className="mt-4 h-5 max-w-md rounded bg-slate-200" />

<div className="mt-6 flex flex-wrap gap-3">
{Array.from({ length: 5 }).map((_, index) => (
<div
key={index}
className="h-10 w-28 rounded-full bg-slate-200"
/>
))}
</div>
</div>
</div>

<div className="mx-auto max-w-6xl px-6 pt-10">
<div className="h-48 animate-pulse rounded-2xl border border-slate-200 bg-white" />
</div>
</main>
);
}