
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "../../Components/Navbar";
import Footer from "../../Components/Footer";
import { Suspense } from "react";
import { coaches } from "@/app/utils/coaches";
import {
ArrowLeft,
ArrowRight,
Award,
CalendarDays,
Loader2,
} from "lucide-react";





// Builds a page for each coach ahead of time.
export function generateStaticParams() {
return coaches.map((coach) => ({ slug: coach.slug }));
}

export default function CoachPage({
params,
}: {
params: Promise<{ slug: string }>;
}) {
return (
<Suspense
fallback={
<main className="min-h-screen bg-purple-50 py-24 text-center text-gray-600">
<Loader2/>
</main>
}
>
<CoachProfile params={params} />
</Suspense>
);
}

async function CoachProfile({
params,
}: {
params: Promise<{ slug: string }>;
}) {


const { slug } = await params;

const coach = coaches.find((item) => item.slug === slug);

if (!coach) {
notFound();
}


return (
<>
<Navbar />

<main className="min-h-screen bg-linear-to-b from-purple-50 via-white to-rose-50">
<section className="mx-auto max-w-5xl px-6 py-12">
<Link
href="/coaches"
className="inline-flex items-center gap-2 font-semibold text-purple-600 transition hover:text-purple-800"
>
<ArrowLeft className="h-4 w-4" />
Back to Coaches
</Link>

<div className="mt-10 rounded-3xl border border-gray-100 bg-white p-8 shadow-sm md:p-12">
<div className="flex flex-col gap-8 sm:flex-row sm:items-center">
    <div className="h-40 w-40 shrink-0 overflow-hidden rounded-3xl bg-purple-100 shadow-md">
  <img
    src={coach.image}
    alt={`Portrait of ${coach.name}`}
    className="h-full w-full object-cover"
  />
</div>

<div>
<span className="text-sm font-bold uppercase tracking-wider text-purple-600">
Matchly Coach
</span>

<h1 className="mt-2 text-3xl font-extrabold text-gray-900 md:text-4xl">
{coach.name}
</h1>

<p className="mt-2 text-lg font-medium text-gray-600">
{coach.title}
</p>

<div className="mt-4 inline-flex items-center gap-2 rounded-full bg-purple-50 px-4 py-2 text-sm font-semibold text-purple-700">
<Award className="h-4 w-4" />
{coach.specialty}
</div>
</div>
</div>

<div className="my-10 border-t border-gray-100" />

<div className="grid gap-10 md:grid-cols-3">
<div className="md:col-span-2">
<h2 className="text-2xl font-bold text-gray-900">
About {coach.name.split(" ")[0]}
</h2>

<p className="mt-4 leading-8 text-gray-600">
{coach.bio}
</p>

<h2 className="mt-10 text-2xl font-bold text-gray-900">
Coaching Approach
</h2>

<p className="mt-4 leading-8 text-gray-600">
{coach.approach}
</p>
</div>

<aside className="rounded-2xl bg-purple-50 p-6">
<h3 className="text-lg font-bold text-gray-900">
Coaching Specialties
</h3>

<ul className="mt-5 space-y-4">
{coach.specialties.map((specialty) => (
<li
key={specialty}
className="flex items-start gap-3 text-sm leading-6 text-gray-700"
>
<span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-purple-500" />
{specialty}
</li>
))}
</ul>
</aside>
</div>

<div className="mt-12 rounded-2xl bg-linear-to-r from-purple-600 to-rose-500 p-8 text-center text-white">
<CalendarDays className="mx-auto h-8 w-8" />

<h2 className="mt-4 text-2xl font-bold">
Ready to Work Toward Your Goals?
</h2>

<p className="mx-auto mt-3 max-w-xl leading-7 text-purple-50">
Explore Matchly membership and discover how coaching can
support your dating and relationship journey.
</p>

<Link
href="/subscribe/premium"
className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 font-bold text-purple-700 transition hover:bg-purple-50"
>
Explore Premium
<ArrowRight className="h-4 w-4" />
</Link>
</div>
</div>
</section>
</main>

<Footer />
</>
);
}
