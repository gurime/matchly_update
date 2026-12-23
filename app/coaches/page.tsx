
import Link from "next/link";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import { coaches } from "../utils/coaches";
import {
ArrowRight,
Heart,
Sparkles,
CheckCircle2,
Users,
HeartHandshake,
} from "lucide-react";
import Image from "next/image";



export default function Coaches() {
return (
<>
<Navbar />

<main className="min-h-screen bg-[#faf9ff]">
{/* Hero */}
<section className="relative overflow-hidden bg-linear-to-br from-[#171638] via-[#30245e] to-[#613b80] px-6 py-24 text-white md:py-32">
<div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-rose-400/20 blur-3xl" />
<div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-blue-400/20 blur-3xl" />

<div className="relative mx-auto max-w-5xl text-center">
<span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2 text-sm font-semibold text-rose-100">
<HeartHandshake className="h-4 w-4" />
The Matchli Coaching Team
</span>

<h1 className="mx-auto mt-7 max-w-4xl text-4xl font-extrabold leading-tight md:text-6xl">
Real Guidance for
<span className="block bg-linear-to-r from-rose-300 to-purple-200 bg-clip-text text-transparent">
Meaningful Connections
</span>
</h1>

<p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-purple-100">
Meet the people behind Matchli Coaching. Our team is here to
help you build confidence, strengthen relationships, and
approach your dating journey with purpose.
</p>

<div className="mt-10 flex flex-wrap justify-center gap-4">
<a
href="#our-coaches"
className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 font-bold text-purple-800 transition hover:bg-purple-50"
>
Meet the Team
<ArrowRight className="h-4 w-4" />
</a>

<Link
href="/subscribe/premium"
className="inline-flex items-center rounded-full border border-white/30 px-7 py-4 font-bold text-white transition hover:bg-white/10"
>
Explore Premium
</Link>
</div>
</div>
</section>

{/* Introduction */}
<section className="mx-auto max-w-6xl px-6 py-20">
<div className="grid items-center gap-12 md:grid-cols-2">
<div>
<span className="text-sm font-bold uppercase tracking-widest text-purple-600">
A Team That Cares
</span>

<h2 className="mt-4 text-3xl font-extrabold leading-tight text-gray-900 md:text-4xl">
Your journey deserves more than guesswork.
</h2>

<p className="mt-6 leading-8 text-gray-600">
Dating and relationships can bring exciting opportunities
as well as difficult questions. Matchli Coaching is designed
to give members a place to find guidance, explore personal
growth, and work toward healthier connections.
</p>

<p className="mt-4 leading-8 text-gray-600">
Whether you&apos;re building confidence, improving communication,
or working toward relationship goals, our coaching team
offers different areas of focus to support your journey.
</p>
</div>

<div className="grid grid-cols-2 gap-4">
<div className="rounded-3xl bg-purple-100 p-7">
<Users className="h-9 w-9 text-purple-700" />
<h3 className="mt-5 text-xl font-bold text-gray-900">
Personal Guidance
</h3>
<p className="mt-2 text-sm leading-6 text-gray-600">
Explore guidance that reflects your goals and experiences.
</p>
</div>

<div className="mt-10 rounded-3xl bg-rose-100 p-7">
<Heart className="h-9 w-9 text-rose-600" />
<h3 className="mt-5 text-xl font-bold text-gray-900">
Healthier Connections
</h3>
<p className="mt-2 text-sm leading-6 text-gray-600">
Build skills that support meaningful relationships.
</p>
</div>
</div>
</div>
</section>

{/* Coaches */}
<section
id="our-coaches"
className="bg-white px-6 py-20"
>
<div className="mx-auto max-w-6xl">
<div className="mx-auto mb-14 max-w-2xl text-center">
<span className="text-sm font-bold uppercase tracking-widest text-purple-600">
Meet the Team
</span>

<h2 className="mt-4 text-3xl font-extrabold text-gray-900 md:text-4xl">
Get to Know Your Coaches
</h2>

<p className="mt-4 leading-7 text-gray-600">
Each Matchli coach brings a different area of focus to help
members find guidance that fits their personal journey.
</p>
</div>

<div className="grid gap-9 md:grid-cols-2 lg:grid-cols-3">
{coaches.map((coach) => {
const Icon = coach.icon;

return (
<article
key={coach.slug}
className="group overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
>
<div className="relative h-80 overflow-hidden bg-purple-100">
<div className="relative h-80 overflow-hidden bg-purple-100">
<Image
src={coach.image}
alt={`Portrait of ${coach.name}`}
fill
sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
className="object-cover object-top transition duration-500 group-hover:scale-105"
/>
<div className="absolute left-5 top-5">
<span className="inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-xs font-bold text-purple-800 shadow-sm">
<CheckCircle2 className="h-4 w-4 text-purple-600" />
Matchli Team
</span>
</div>
</div>
<div className="absolute left-5 top-5">
<span className="inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-xs font-bold text-purple-800 shadow-sm">
<CheckCircle2 className="h-4 w-4 text-purple-600" />
MatcMatchlihly Team
</span>
</div>
</div>

<div className="p-7">
<div className="flex items-center gap-2 text-sm font-semibold text-purple-600">
<Icon className="h-4 w-4" />
{coach.role}
</div>

<h3 className="mt-3 text-2xl font-bold text-gray-900">
{coach.name}
</h3>

<p className="mt-1 text-sm font-medium text-gray-500">
{coach.specialty}
</p>

<p className="mt-5 min-h-28 text-sm leading-7 text-gray-600">
{coach.description}
</p>

<div className="mt-5 flex flex-wrap gap-2">
{coach.tags.map((tag) => (
<span
key={tag}
className="rounded-full bg-purple-50 px-3 py-2 text-xs font-semibold text-purple-700"
>
{tag}
</span>
))}
</div>

<Link
href={`/coaches/${coach.slug}`}
className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-linear-to-r from-purple-700 to-rose-500 px-5 py-4 font-bold text-white transition hover:opacity-90"
>
View Coach Profile
<ArrowRight className="h-4 w-4" />
</Link>
</div>
</article>
);
})}
</div>
</div>
</section>

{/* Bottom CTA */}
<section className="px-6 py-20">
<div className="mx-auto max-w-5xl rounded-4xl bg-linear-to-r from-purple-800 to-rose-600 px-8 py-14 text-center text-white md:px-16">
<Sparkles className="mx-auto h-10 w-10 text-rose-200" />

<h2 className="mt-6 text-3xl font-extrabold md:text-4xl">
Ready to Take the Next Step?
</h2>

<p className="mx-auto mt-5 max-w-2xl leading-7 text-purple-100">
Discover the benefits of Matchli Premium and explore coaching
designed to support your dating and relationship journey.
</p>

<Link
href="/subscribe/premium"
className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-bold text-purple-800 transition hover:bg-purple-50"
>
Explore Premium
<ArrowRight className="h-4 w-4" />
</Link>
</div>
</section>
</main>

<Footer />
</>
);
}
