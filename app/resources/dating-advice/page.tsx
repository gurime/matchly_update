
import Footer from '@/app/Components/Footer'
import Navbar from '@/app/Components/Navbar'
import Link from 'next/link'

const adviceTopics = [
{
number: '01',
title: 'Know What You Want',
description:
'Before looking for a partner, take time to understand what you are looking for. Think about your values, relationship goals, emotional needs, and the qualities that matter most to you.',
takeaway:
'Clarity helps you recognize compatibility instead of pursuing connections simply because someone shows interest.',
},
{
number: '02',
title: 'Build a Meaningful Connection',
description:
'Strong relationships begin with genuine curiosity. Ask thoughtful questions, listen carefully, share your experiences, and give the other person room to be themselves.',
takeaway:
'Focus on discovering who someone really is rather than trying to impress them.',
},
{
number: '03',
title: 'Communicate With Confidence',
description:
'Healthy communication means expressing your thoughts honestly while respecting another person’s perspective. Be clear about your intentions, expectations, and boundaries.',
takeaway:
'You should never have to pretend to be someone else to keep another person interested.',
},
{
number: '04',
title: 'Take Your Time',
description:
'There is no universal timeline for building a relationship. Allow trust, emotional intimacy, and mutual understanding to develop naturally without rushing important decisions.',
takeaway:
'A healthy connection is built through consistency, not pressure.',
},
{
number: '05',
title: 'Recognize Compatibility',
description:
'Attraction matters, but long-term compatibility goes deeper. Consider shared values, communication styles, emotional availability, lifestyle preferences, and future goals.',
takeaway:
'Look beyond chemistry and ask yourself whether your lives and relationship expectations genuinely align.',
},
{
number: '06',
title: 'Choose Healthy Relationships',
description:
'A healthy relationship should include mutual respect, emotional safety, honesty, accountability, and consistent effort. Both people should feel valued and heard.',
takeaway:
'Love should not require you to abandon your identity, compromise your safety, or constantly question your worth.',
},
]

const greenFlags = [
'Their words and actions consistently align.',
'They respect your boundaries without making you feel guilty.',
'They communicate openly, even during difficult conversations.',
'They show genuine interest in your thoughts and experiences.',
'They take responsibility for mistakes and make an effort to improve.',
'You feel comfortable being yourself around them.',
]

const redFlags = [
'They repeatedly disregard your boundaries.',
'Their behavior is inconsistent and leaves you constantly confused.',
'They pressure you to move faster than you are comfortable with.',
'They avoid accountability or blame you for everything.',
'They attempt to isolate you from friends, family, or support systems.',
'They use manipulation, intimidation, or dishonesty to control situations.',
]

export default function DatingAdvice() {
return (
<>
<Navbar />

<main className="bg-white text-slate-800">
{/* Hero */}
<section className="relative overflow-hidden bg-linear-to-br from-blue-50 via-white to-rose-50">
<div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-rose-200/30 blur-3xl" />
<div className="absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-blue-200/40 blur-3xl" />

<div className="relative mx-auto max-w-6xl px-6 py-24 text-center sm:py-32">
<span className="inline-flex rounded-full border border-blue-200 bg-white/80 px-4 py-2 text-sm font-semibold text-blue-700">
THE Matchli RELATIONSHIP GUIDE
</span>

<h1 className="mx-auto mt-7 max-w-4xl text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
Dating With Purpose.
<span className="block bg-linear-to-r from-blue-600 to-rose-500 bg-clip-text text-transparent">
Connecting With Confidence.
</span>
</h1>

<p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-slate-600">
Meaningful relationships don&apos;t happen by accident. They are
built through self-awareness, intentional dating, honest
communication, and mutual understanding. Let us help you
approach your dating journey with clarity and confidence.
</p>

<div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
<Link
href="/community/groups"
className="rounded-full bg-linear-to-r from-blue-600 to-rose-500 px-8 py-4 font-semibold text-white shadow-lg shadow-blue-200/50 transition hover:opacity-90"
>
Start Your Journey
</Link>

<a
href="#dating-guidance"
className="rounded-full border border-slate-300 bg-white px-8 py-4 font-semibold text-slate-700 transition hover:border-blue-400 hover:text-blue-600"
>
Explore Dating Advice
</a>
</div>
</div>
</section>

{/* Introduction */}
<section className="mx-auto max-w-5xl px-6 py-20">
<div className="mx-auto max-w-3xl text-center">
<span className="text-sm font-bold uppercase tracking-widest text-rose-500">
A Better Approach to Dating
</span>

<h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
Dating Is About More Than Finding Someone.
</h2>

<p className="mt-6 text-lg leading-8 text-slate-600">
It is about finding someone with whom you can build something
meaningful. Yet navigating modern dating can sometimes feel
overwhelming. Mixed signals, unrealistic expectations, dating
fatigue, and uncertainty can make it difficult to know what
steps to take next.
</p>

<p className="mt-5 text-lg leading-8 text-slate-600">
At Matchli, we believe successful dating begins with
understanding yourself and recognizing what a healthy
relationship looks like. You deserve a connection built on
respect, trust, shared intentions, and genuine affection.
</p>
</div>
</section>

{/* Advice topics */}
<section
id="dating-guidance"
className="bg-slate-50 px-6 py-20"
>
<div className="mx-auto max-w-6xl">
<div className="mx-auto mb-14 max-w-2xl text-center">
<span className="text-sm font-bold uppercase tracking-widest text-blue-600">
Expert-Inspired Guidance
</span>

<h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
Six Principles for a Healthier Dating Journey
</h2>

<p className="mt-5 leading-7 text-slate-600">
Whether you are new to dating, returning after a breakup,
or looking for a lasting relationship, these principles
can help you make more intentional decisions.
</p>
</div>

<div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
{adviceTopics.map((topic) => (
<article
key={topic.number}
className="rounded-2xl border border-slate-100 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
>
<span className="text-sm font-bold tracking-widest text-rose-500">
{topic.number}
</span>

<h3 className="mt-4 text-xl font-bold text-slate-900">
{topic.title}
</h3>

<p className="mt-4 leading-7 text-slate-600">
{topic.description}
</p>

<div className="mt-6 rounded-xl bg-blue-50 p-4">
<p className="text-sm font-semibold text-blue-800">
Coach&apos;s Insight
</p>
<p className="mt-2 text-sm leading-6 text-slate-600">
{topic.takeaway}
</p>
</div>
</article>
))}
</div>
</div>
</section>

{/* Green flags and red flags */}
<section className="mx-auto max-w-6xl px-6 py-20">
<div className="mx-auto mb-12 max-w-2xl text-center">
<span className="text-sm font-bold uppercase tracking-widest text-rose-500">
Know What to Look For
</span>

<h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
Healthy Connections vs. Unhealthy Patterns
</h2>

<p className="mt-5 leading-7 text-slate-600">
Knowing the difference between healthy and unhealthy
relationship behaviors can help you make informed decisions
about who deserves a place in your life.
</p>
</div>

<div className="grid gap-8 md:grid-cols-2">
<div className="rounded-2xl border border-emerald-100 bg-emerald-50/50 p-8">
<h3 className="text-2xl font-bold text-emerald-800">
Green Flags
</h3>

<p className="mt-2 text-sm text-slate-600">
Signs of a potentially healthy connection.
</p>

<ul className="mt-7 space-y-4">
{greenFlags.map((flag) => (
<li key={flag} className="flex gap-3 text-slate-700">
<span className="font-bold text-emerald-600">✓</span>
<span className="leading-6">{flag}</span>
</li>
))}
</ul>
</div>

<div className="rounded-2xl border border-rose-100 bg-rose-50/50 p-8">
<h3 className="text-2xl font-bold text-rose-700">
Red Flags
</h3>

<p className="mt-2 text-sm text-slate-600">
Behaviors that deserve your attention.
</p>

<ul className="mt-7 space-y-4">
{redFlags.map((flag) => (
<li key={flag} className="flex gap-3 text-slate-700">
<span className="font-bold text-rose-600">!</span>
<span className="leading-6">{flag}</span>
</li>
))}
</ul>
</div>
</div>

<p className="mx-auto mt-8 max-w-3xl text-center text-sm leading-6 text-slate-500">
One behavior alone does not always define a person or a
relationship. Pay attention to repeated patterns, how concerns
are addressed, and whether you feel safe and respected.
If you experience threats, coercion, or abuse, prioritize
your safety and seek appropriate support.
</p>
</section>

{/* First date guidance */}
<section className="bg-linear-to-br from-blue-50 to-rose-50 px-6 py-20">
<div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
<div>
<span className="text-sm font-bold uppercase tracking-widest text-blue-600">
Your First Date
</span>

<h2 className="mt-4 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
Make the First Meeting About Connection, Not Perfection.
</h2>

<p className="mt-6 leading-8 text-slate-600">
First dates can bring excitement and nervousness. Remember,
you are not attending an interview or audition. You are
meeting another person to discover whether there is
potential for a genuine connection.
</p>

<p className="mt-4 leading-8 text-slate-600">
Be present, stay curious, share openly, and allow the
conversation to develop naturally. Pay attention to how
you feel around the other person, not just whether they
seem interested in you.
</p>
</div>

<div className="rounded-3xl bg-white p-8 shadow-xl shadow-blue-100/50">
<h3 className="text-xl font-bold text-slate-900">
Your First-Date Checklist
</h3>

<ul className="mt-7 space-y-5">
{[
'Choose a comfortable, public location.',
'Let someone you trust know your plans.',
'Prepare a few thoughtful conversation starters.',
'Be yourself rather than trying to impress.',
'Listen as much as you speak.',
'Respect your boundaries and personal comfort.',
'Reflect on the experience afterward.',
].map((item) => (
<li key={item} className="flex gap-3">
<span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">
✓
</span>
<span className="leading-6 text-slate-600">
{item}
</span>
</li>
))}
</ul>
</div>
</div>
</section>

{/* Matchli coaching */}
<section className="px-6 py-24">
<div className="mx-auto max-w-5xl rounded-3xl bg-linear-to-r from-blue-600 to-rose-500 px-8 py-14 text-center text-white shadow-xl sm:px-14">
<span className="text-sm font-bold uppercase tracking-widest text-white/80">
Dating Is a Journey
</span>

<h2 className="mx-auto mt-5 max-w-3xl text-3xl font-bold sm:text-4xl">
You Don&apos;t Have to Figure Everything Out Alone.
</h2>

<p className="mx-auto mt-6 max-w-2xl leading-8 text-white/90">
Sometimes the best way to move forward is with guidance.
Matchli is designed to help members navigate the dating
process with personalized coaching, meaningful milestones,
and support as they build a connection.
</p>

<div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
<Link
href="/subscribe/premium"
className="rounded-full bg-white px-8 py-4 font-bold text-blue-700 transition hover:bg-blue-50"
>
Explore Matchli Coaching
</Link>

<Link
href="/community"
className="rounded-full border border-white/60 px-8 py-4 font-semibold text-white transition hover:bg-white/10"
>
Join the Community
</Link>
</div>
</div>
</section>

{/* Closing message */}
<section className="border-t border-slate-100 px-6 py-16 text-center">
<div className="mx-auto max-w-3xl">
<h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
The Right Relationship Starts With the Right Foundation.
</h2>

<p className="mt-5 leading-8 text-slate-600">
Never lose sight of who you are while searching for someone
to share your life with. Be intentional, stay open to
possibilities, communicate honestly, and give meaningful
connections the time they deserve.
</p>

<p className="mt-6 font-semibold text-transparent bg-linear-to-r from-blue-600 to-rose-500 bg-clip-text">
Your journey. Your growth. Your connection. Your Matchli.
</p>
</div>
</section>
</main>

<Footer />
</>
)
}
