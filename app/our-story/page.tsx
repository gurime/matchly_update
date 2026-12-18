
import Link from 'next/link';
import Footer from '../Components/Footer';
import Navbar from '../Components/Navbar';

export default function OurStory() {
return (
<>
<Navbar />

<main className="bg-white text-slate-800">

{/* Hero */}
<section className="relative overflow-hidden bg-linear-to-br from-blue-50 via-white to-rose-50">
<div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-rose-200/30 blur-3xl" />
<div className="absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-blue-200/30 blur-3xl" />

<div className="relative mx-auto max-w-7xl px-6 py-24 text-center sm:py-32">
<span className="mb-5 inline-block rounded-full border border-blue-100 bg-white/80 px-5 py-2 text-sm font-semibold text-blue-700">
Our Story
</span>

<h1 className="mx-auto max-w-4xl text-4xl font-bold tracking-tight text-slate-900 sm:text-6xl">
Meaningful Connections.
<span className="block bg-linear-to-r from-blue-600 to-rose-500 bg-clip-text text-transparent">
Relationships With Purpose.
</span>
</h1>

<p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-slate-600">
We believe finding a meaningful connection should be about more
than swiping, matching, and hoping for the best. It should be
about building something real.
</p>
</div>
</section>

{/* Our Beginning */}
<section className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 lg:grid-cols-2 lg:py-28">
<div>
<span className="text-sm font-bold uppercase tracking-widest text-rose-500">
Why Matchly Exists
</span>

<h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
Dating Deserves a More Thoughtful Approach.
</h2>

<div className="mt-6 space-y-5 leading-8 text-slate-600">
<p>
Modern dating gives people countless ways to meet, but finding
a meaningful relationship can still feel confusing,
overwhelming, and sometimes discouraging.
</p>

<p>
Matchly was created around a simple idea: people deserve more
than another dating platform. They deserve an experience that
encourages genuine connection, personal growth, and
intentional relationships.
</p>

<p>
We want to make the journey toward meaningful relationships
feel more supportive, purposeful, and personal.
</p>
</div>
</div>

<div className="relative">
<div className="aspect-4/3 overflow-hidden rounded-3xl bg-linear-to-br from-blue-100 via-purple-100 to-rose-100 shadow-xl">
<div className="flex h-full flex-col items-center justify-center p-10 text-center">
<div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-white/80 text-4xl shadow-sm">
♡
</div>
<h3 className="text-2xl font-bold text-slate-800">
Connection Starts With Intention.
</h3>
<p className="mt-3 max-w-sm text-slate-600">
A more thoughtful way to approach dating and relationships.
</p>
</div>
</div>
</div>
</section>

{/* Our Philosophy */}
<section className="bg-slate-50 px-6 py-20 lg:py-24">
<div className="mx-auto max-w-7xl">
<div className="mx-auto max-w-3xl text-center">
<span className="text-sm font-bold uppercase tracking-widest text-blue-600">
What We Believe
</span>

<h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
A Better Journey Begins With Better Connections.
</h2>

<p className="mt-5 leading-8 text-slate-600">
Meaningful relationships are built through understanding,
communication, patience, and a willingness to grow together.
These beliefs shape everything we want Matchly to represent.
</p>
</div>

<div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
{[
{
icon: '♡',
title: 'Authenticity',
description:
'Be yourself, express what matters, and create connections built on honesty.',
},
{
icon: '✦',
title: 'Intentional Dating',
description:
'Move beyond endless swiping and approach dating with clarity and purpose.',
},
{
icon: '☼',
title: 'Personal Growth',
description:
'Learn more about yourself and become more confident in your relationships.',
},
{
icon: '∞',
title: 'Lasting Connection',
description:
'Build relationships around trust, respect, communication, and shared values.',
},
].map((item) => (
<div
key={item.title}
className="rounded-2xl border border-slate-100 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
>
<div className="flex h-12 w-12 items-center justify-center rounded-xl bg-linear-to-br from-blue-100 to-rose-100 text-2xl text-blue-700">
{item.icon}
</div>

<h3 className="mt-6 text-xl font-bold text-slate-900">
{item.title}
</h3>

<p className="mt-3 leading-7 text-slate-600">
{item.description}
</p>
</div>
))}
</div>
</div>
</section>

{/* Guided Dating */}
<section className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 lg:grid-cols-2 lg:py-28">
<div className="order-2 rounded-3xl bg-linear-to-br from-blue-600 via-indigo-600 to-rose-500 p-10 text-white shadow-xl lg:order-1">
<p className="text-sm font-semibold uppercase tracking-widest text-blue-100">
The Matchly Difference
</p>

<h2 className="mt-5 text-3xl font-bold">
You Don&apos;t have to Navigate the Journey Alone.
</h2>

<p className="mt-5 leading-8 text-blue-50">
Our vision for guided dating brings people and coaching support
together. With guidance, shared goals, and meaningful milestones,
members can approach relationships with greater confidence.
</p>

<p className="mt-5 leading-8 text-blue-50">
Whether you&apos;re beginning your dating journey or working toward
a stronger relationship, Matchly is designed to support the
steps along the way.
</p>
</div>

<div className="order-1 lg:order-2">
<span className="text-sm font-bold uppercase tracking-widest text-rose-500">
More Than Matching
</span>

<h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
From Meeting Someone to Building Something Meaningful.
</h2>

<p className="mt-6 leading-8 text-slate-600">
We envision an experience where dating doesn`t stop at making
an introduction. Members can discover communities, learn from
relationship resources, connect with coaches, and work toward
meaningful relationship goals.
</p>

<p className="mt-5 leading-8 text-slate-600">
Because the goal isn&apos;t simply to find someone. It`s to build
the foundation for a connection worth nurturing.
</p>
</div>
</section>

{/* Closing CTA */}
<section className="bg-linear-to-r from-blue-600 to-rose-500 px-6 py-20 text-center text-white">
<div className="mx-auto max-w-3xl">
<h2 className="text-3xl font-bold sm:text-4xl">
Your Journey Deserves Intention.
</h2>

<p className="mt-5 text-lg leading-8 text-white/90">
Discover a more thoughtful approach to dating, connection,
and relationships with Matchly.
</p>

<div className="mt-9 flex flex-wrap justify-center gap-4">
<Link
href="/subscribe"
className="rounded-full bg-white px-8 py-3.5 font-semibold text-blue-700 shadow-lg transition hover:bg-blue-50"
>
Start Your Journey
</Link>

<Link
href="/community/groups"
className="rounded-full border border-white/70 px-8 py-3.5 font-semibold text-white transition hover:bg-white/10"
>
Explore Community
</Link>
</div>
</div>
</section>

</main>

<Footer />
</>
);
}
