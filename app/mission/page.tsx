
import Link from "next/link";
import Footer from "../Components/Footer";
import Navbar from "../Components/Navbar";

const values = [
{
icon: "♡",
title: "Meaningful Connection",
description:
"We believe relationships should be built on more than appearances or convenience. We want to encourage connections rooted in shared values, mutual respect, and genuine interest.",
},
{
icon: "✦",
title: "Intentional Dating",
description:
"We encourage people to approach dating with purpose, understand what they want, and make choices that align with the relationships they hope to build.",
},
{
icon: "☼",
title: "Personal Growth",
description:
"We believe that understanding yourself is an important part of building healthy relationships. Learning, reflection, and growth should be part of the journey.",
},
{
icon: "🤝",
title: "Support and Guidance",
description:
"We believe people deserve encouragement and support as they navigate dating and relationships. No one should feel that they have to figure everything out alone.",
},
{
icon: "∞",
title: "Healthy Relationships",
description:
"We want to promote relationships grounded in trust, communication, emotional understanding, and a willingness to grow together.",
},
{
icon: "🌱",
title: "Community and Belonging",
description:
"We believe meaningful connections can begin with conversation, shared interests, friendship, and the feeling of being part of a supportive community.",
},
];

export default function Mission() {
return (
<>
<Navbar />

<main className="overflow-hidden bg-white text-slate-800">

{/* Hero */}
<section className="relative bg-linear-to-br from-blue-50 via-white to-rose-50">
<div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-rose-200/30 blur-3xl" />
<div className="absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-blue-200/30 blur-3xl" />

<div className="relative mx-auto max-w-7xl px-6 py-24 text-center sm:py-32">
<span className="inline-flex rounded-full border border-rose-100 bg-white/80 px-5 py-2 text-sm font-semibold text-rose-600">
Our Mission
</span>

<h1 className="mx-auto mt-7 max-w-4xl text-4xl font-bold tracking-tight text-slate-900 sm:text-6xl">
Making Room for
<span className="block bg-linear-to-r from-blue-600 to-rose-500 bg-clip-text text-transparent">
More Meaningful Relationships.
</span>
</h1>

<p className="mx-auto mt-7 max-w-3xl text-lg leading-8 text-slate-600">
Our mission is to create a more thoughtful and supportive
dating experience where people can build genuine connections,
grow in confidence, and develop healthier relationships.
</p>
</div>
</section>

{/* Mission Statement */}
<section className="mx-auto max-w-5xl px-6 py-20 text-center lg:py-28">
<div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-linear-to-br from-blue-100 to-rose-100 text-3xl text-rose-500">
♡
</div>

<h2 className="mt-7 text-3xl font-bold text-slate-900 sm:text-4xl">
Dating Should Be About More Than Finding a Match.
</h2>

<p className="mt-7 text-lg leading-9 text-slate-600">
At Matchli, our mission is to help people approach dating with
greater intention. We want to bring discovery, community,
education, and personalized guidance together in one place.
</p>

<p className="mt-5 text-lg leading-9 text-slate-600">
We envision a platform where people are encouraged to understand
themselves, communicate openly, recognize healthy connections,
and build relationships that have room to grow.
</p>
</section>

{/* Our Values */}
<section className="bg-slate-50 px-6 py-20 lg:py-28">
<div className="mx-auto max-w-7xl">
<div className="mx-auto max-w-3xl text-center">
<span className="text-sm font-bold uppercase tracking-widest text-blue-600">
What Guides Us
</span>

<h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
The Values Behind Matchli
</h2>

<p className="mt-5 leading-8 text-slate-600">
These principles shape the experience we want to create
and the kind of community we hope to build.
</p>
</div>

<div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
{values.map((value) => (
<div
key={value.title}
className="rounded-3xl border border-slate-100 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
>
<div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-blue-100 to-rose-100 text-2xl">
{value.icon}
</div>

<h3 className="mt-6 text-xl font-bold text-slate-900">
{value.title}
</h3>

<p className="mt-4 leading-7 text-slate-600">
{value.description}
</p>
</div>
))}
</div>
</div>
</section>

{/* Our Vision */}
<section className="mx-auto max-w-7xl px-6 py-20 lg:py-28">
<div className="grid items-center gap-12 lg:grid-cols-2">
<div>
<span className="text-sm font-bold uppercase tracking-widest text-rose-500">
Looking Ahead
</span>

<h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
A Future Where Relationships Have Room to Grow.
</h2>

<p className="mt-6 leading-8 text-slate-600">
We envision Matchli as more than a place to meet people.
We want it to become a supportive environment where dating
and relationship development are treated as meaningful
parts of life.
</p>

<p className="mt-5 leading-8 text-slate-600">
Through community, educational resources, and guided
dating experiences, we hope to help people move beyond
simply making connections and toward building stronger
foundations for relationships.
</p>
</div>

<div className="rounded-3xl bg-linear-to-br from-blue-600 via-indigo-600 to-rose-500 p-10 text-white shadow-xl sm:p-12">
<p className="text-sm font-semibold uppercase tracking-widest text-blue-100">
Our Promise
</p>

<h3 className="mt-6 text-3xl font-bold leading-tight">
Every Connection Deserves Intention. Every Journey Deserves Support.
</h3>

<p className="mt-6 leading-8 text-blue-50">
We want Matchli to encourage authenticity, personal growth,
and healthier approaches to dating and relationships.
That&apos;s the experience we&apos;re working to build.
</p>
</div>
</div>
</section>

{/* Closing CTA */}
<section className="bg-linear-to-r from-blue-600 to-rose-500 px-6 py-20 text-center text-white">
<div className="mx-auto max-w-3xl">
<h2 className="text-3xl font-bold sm:text-4xl">
Be Part of Something More Meaningful.
</h2>

<p className="mt-5 text-lg leading-8 text-white/90">
Join a community built around connection, growth, and
intentional relationships.
</p>

<div className="mt-9 flex flex-wrap justify-center gap-4">
<Link
href="/subscribe"
className="rounded-full bg-white px-8 py-3.5 font-semibold text-blue-700 shadow-lg transition hover:bg-blue-50"
>
Start Your Journey
</Link>

<Link
href="/our-story"
className="rounded-full border border-white/70 px-8 py-3.5 font-semibold text-white transition hover:bg-white/10"
>
Read Our Story
</Link>
</div>
</div>
</section>

</main>

<Footer />
</>
);
}
