
import Link from "next/link";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import { ArrowRight, Heart, MessageCircle, Sparkles } from "lucide-react";

const coaches = [
{
slug: "jordan-miller",
name: "Jordan Miller",
specialty: "Dating & Confidence",
experience: "Dating Coach",
description:
"Helping singles build confidence, develop meaningful connections, and approach dating with intention.",
icon: Heart,
},
{
slug: "alexis-brooks",
name: "Alexis Brooks",
specialty: "Relationships & Communication",
experience: "Relationship Coach",
description:
"Helping individuals and couples strengthen communication, establish healthy boundaries, and grow together.",
icon: MessageCircle,
},
{
slug: "morgan-reed",
name: "Morgan Reed",
specialty: "Personal Development",
experience: "Personal Growth Coach",
description:
"Encouraging personal growth, self-awareness, and confidence to help people build healthier relationships.",
icon: Sparkles,
},
];

export default function Coaches() {
return (
<>
<Navbar />

<main className="min-h-screen bg-linear-to-b from-purple-50 via-white to-rose-50">
<section className="px-6 py-20 text-center">
<span className="text-sm font-bold uppercase tracking-widest text-purple-600">
Matchly Coaching
</span>

<h1 className="mx-auto mt-4 max-w-3xl text-4xl font-extrabold text-gray-900 md:text-5xl">
Guidance for Your Dating and Relationship Journey
</h1>

<p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-600">
Explore coaching designed to help you build confidence,
strengthen communication, and create healthier connections.
</p>
</section>

<section className="mx-auto max-w-6xl px-6 pb-24">
<div className="mb-10">
<h2 className="text-2xl font-bold text-gray-900">
Meet Our Coaches
</h2>
<p className="mt-2 text-gray-600">
Find guidance that aligns with your personal goals.
</p>
</div>

<div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
{coaches.map((coach) => {
const Icon = coach.icon;

return (
<article
key={coach.slug}
className="flex flex-col rounded-3xl border border-gray-100 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
>
<div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-100 text-purple-600">
<Icon className="h-8 w-8" />
</div>

<span className="text-sm font-semibold text-purple-600">
{coach.experience}
</span>

<h3 className="mt-2 text-xl font-bold text-gray-900">
{coach.name}
</h3>

<p className="mt-2 text-sm font-medium text-gray-500">
{coach.specialty}
</p>

<p className="mt-4 flex-1 leading-7 text-gray-600">
{coach.description}
</p>

<Link
href={`/coaches/${coach.slug}`}
className="mt-7 inline-flex items-center gap-2 font-bold text-purple-600 transition hover:text-purple-800"
>
View Profile
<ArrowRight className="h-4 w-4" />
</Link>
</article>
);
})}
</div>
</section>
</main>

<Footer />
</>
);
}
