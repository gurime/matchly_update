
import Footer from '@/app/Components/Footer'
import Navbar from '@/app/Components/Navbar'
import Link from 'next/link'

const relationshipTopics = [
{
number: '01',
title: 'Building Trust',
description:
'Trust is the foundation of every healthy relationship. It develops when two people consistently demonstrate honesty, reliability, respect, and emotional accountability.',
insight:
'Trust is not established through promises alone. It grows when actions consistently support words.',
},
{
number: '02',
title: 'Healthy Communication',
description:
'Effective communication allows partners to express their thoughts, feelings, concerns, and expectations without fear of judgment. Learning to listen is just as important as learning to speak.',
insight:
'The goal of communication is not to win an argument. It is to understand each other and find a way forward.',
},
{
number: '03',
title: 'Emotional Intimacy',
description:
'Emotional intimacy develops when partners feel comfortable being vulnerable, sharing personal experiences, expressing affection, and supporting one another through life`s challenges.',
insight:
'A strong emotional connection allows both partners to feel seen, heard, accepted, and valued.',
},
{
number: '04',
title: 'Navigating Conflict',
description:
'Disagreements are a normal part of relationships. What matters is how couples approach them. Healthy partners work toward understanding, compromise, and resolution rather than blame or intimidation.',
insight:
'You can disagree with your partner while still treating them with kindness and respect.',
},
{
number: '05',
title: 'Understanding Each Other',
description:
'Every person brings different experiences, expectations, communication styles, and emotional needs into a relationship. Taking time to understand these differences creates opportunities for deeper connection.',
insight:
'Do not assume your partner experiences love, affection, or support in exactly the same way you do.',
},
{
number: '06',
title: 'Growing Together',
description:
'Healthy relationships leave room for individual development and shared growth. Partners should encourage each other`s goals while continuing to build a vision for their future together.',
insight:
'A lasting partnership is not about becoming one person. It is about two individuals choosing to grow together.',
},
]

const healthyHabits = [
{
title: 'Make Time for Each Other',
description:
'Prioritize meaningful time together, even when everyday responsibilities become demanding.',
},
{
title: 'Express Appreciation',
description:
'Recognize the little things your partner does and communicate gratitude regularly.',
},
{
title: 'Respect Boundaries',
description:
'Understand that personal space, independence, and individual identities are important.',
},
{
title: 'Keep Your Promises',
description:
'Follow through on commitments and demonstrate that your partner can depend on you.',
},
{
title: 'Stay Curious',
description:
'Continue learning about your partner. People grow, change, and discover new things about themselves.',
},
{
title: 'Show Affection',
description:
'Express love through thoughtful actions, meaningful conversations, encouragement, and physical affection when mutually welcomed.',
},
]

const reflectionQuestions = [
'Do we feel comfortable communicating honestly with each other?',
'Do we respect each other’s boundaries and individuality?',
'Can we discuss disagreements without disrespect?',
'Do we make time to nurture our connection?',
'Are we supportive of each other’s personal goals?',
'Are we working toward compatible relationship expectations?',
]

export default function Relationships() {
return (
<>
<Navbar />

<main className="overflow-hidden bg-white text-slate-800">
{/* Hero */}
<section className="relative bg-linear-to-br from-blue-50 via-white to-rose-50">
<div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-rose-200/40 blur-3xl" />
<div className="absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-blue-200/40 blur-3xl" />

<div className="relative mx-auto max-w-6xl px-6 py-24 text-center sm:py-32">
<span className="inline-flex rounded-full border border-rose-200 bg-white/80 px-4 py-2 text-sm font-semibold text-rose-600">
THE Matchli RELATIONSHIP GUIDE
</span>

<h1 className="mx-auto mt-7 max-w-4xl text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
Building Love.
<span className="block bg-linear-to-r from-blue-600 to-rose-500 bg-clip-text text-transparent">
Creating Lasting Connections.
</span>
</h1>

<p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-slate-600">
A meaningful relationship takes more than attraction.
It takes trust, communication, emotional understanding,
and a willingness to grow together. Discover how to build
a partnership that feels supportive, fulfilling, and
grounded in mutual respect.
</p>

<div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
<a
href="#relationship-guidance"
className="rounded-full bg-linear-to-r from-blue-600 to-rose-500 px-8 py-4 font-semibold text-white shadow-lg shadow-blue-200/50 transition hover:opacity-90"
>
Explore Relationship Guidance
</a>

<Link
href="/community/groups"
className="rounded-full border border-slate-300 bg-white px-8 py-4 font-semibold text-slate-700 transition hover:border-blue-400 hover:text-blue-600"
>
Join the Community
</Link>
</div>
</div>
</section>

{/* Introduction */}
<section className="mx-auto max-w-5xl px-6 py-20">
<div className="mx-auto max-w-3xl text-center">
<span className="text-sm font-bold uppercase tracking-widest text-rose-500">
Beyond the First Connection
</span>

<h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
A Healthy Relationship Is Something You Build Together.
</h2>

<p className="mt-6 text-lg leading-8 text-slate-600">
Meeting someone special can be an exciting beginning, but
developing a healthy relationship requires intention from
both people. Getting to know each other, establishing trust,
communicating openly, and learning how to navigate
differences are all part of building a lasting connection.
</p>

<p className="mt-5 text-lg leading-8 text-slate-600">
No relationship is perfect, and every couple experiences
challenges along the way. What makes a relationship strong
is the willingness of both partners to listen, understand,
take responsibility, and continue choosing to invest in
their connection.
</p>
</div>
</section>

{/* Relationship foundations */}
<section
id="relationship-guidance"
className="bg-slate-50 px-6 py-20"
>
<div className="mx-auto max-w-6xl">
<div className="mx-auto mb-14 max-w-2xl text-center">
<span className="text-sm font-bold uppercase tracking-widest text-blue-600">
Relationship Foundations
</span>

<h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
Six Foundations of a Healthy Relationship
</h2>

<p className="mt-5 leading-7 text-slate-600">
Strong partnerships are built through everyday choices.
These six foundations can help couples develop a deeper
understanding of each other and create a healthier
relationship.
</p>
</div>

<div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
{relationshipTopics.map((topic) => (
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
{topic.insight}
</p>
</div>
</article>
))}
</div>
</div>
</section>

{/* Daily habits */}
<section className="mx-auto max-w-6xl px-6 py-20">
<div className="grid items-center gap-14 md:grid-cols-2">
<div>
<span className="text-sm font-bold uppercase tracking-widest text-rose-500">
Everyday Connection
</span>

<h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
Small Actions Can Make a Meaningful Difference.
</h2>

<p className="mt-6 leading-8 text-slate-600">
Healthy relationships are not sustained by grand gestures
alone. They are strengthened through consistent actions
that communicate care, appreciation, and commitment.
</p>

<p className="mt-4 leading-8 text-slate-600">
The way partners treat each other during ordinary
everyday moments often has just as much influence on
their connection as the special occasions they celebrate.
</p>
</div>

<div className="grid gap-4 sm:grid-cols-2">
{healthyHabits.map((habit, index) => (
<article
key={habit.title}
className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm"
>
<span className="flex h-9 w-9 items-center justify-center rounded-full bg-rose-50 text-sm font-bold text-rose-600">
{index + 1}
</span>

<h3 className="mt-4 font-bold text-slate-900">
{habit.title}
</h3>

<p className="mt-2 text-sm leading-6 text-slate-600">
{habit.description}
</p>
</article>
))}
</div>
</div>
</section>

{/* Conflict resolution */}
<section className="bg-linear-to-br from-blue-50 to-rose-50 px-6 py-20">
<div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
<div>
<span className="text-sm font-bold uppercase tracking-widest text-blue-600">
Growing Through Challenges
</span>

<h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
Disagreements Don&apos;t Have to Become Disconnection.
</h2>

<p className="mt-6 leading-8 text-slate-600">
Even compatible couples experience disagreements.
Different perspectives, unmet expectations, and
misunderstandings are normal parts of sharing a life
with another person.
</p>

<p className="mt-4 leading-8 text-slate-600">
Healthy conflict resolution is about addressing the
problem without attacking the person. It requires
patience, accountability, empathy, and a genuine
willingness to understand each other&apos;s perspective.
</p>

<p className="mt-4 leading-8 text-slate-600">
If emotions become overwhelming, taking a mutually
agreed break and returning to the conversation when
both partners are ready can help prevent unnecessary
escalation.
</p>
</div>

<div className="rounded-3xl bg-white p-8 shadow-xl shadow-blue-100/50">
<h3 className="text-xl font-bold text-slate-900">
A Healthier Way to Handle Conflict
</h3>

<div className="mt-7 space-y-6">
{[
{
title: 'Listen Before Responding',
description:
'Give your partner an opportunity to explain how they feel without immediately becoming defensive.',
},
{
title: 'Focus on the Issue',
description:
'Address the specific disagreement instead of bringing unrelated past arguments into the conversation.',
},
{
title: 'Express Your Feelings',
description:
'Use clear, respectful language to explain how a situation affects you.',
},
{
title: 'Take Accountability',
description:
'Acknowledge your contribution to the disagreement and be willing to make changes.',
},
{
title: 'Work Toward Resolution',
description:
'Look for solutions that consider both partners rather than focusing on who wins.',
},
].map((item, index) => (
<div key={item.title} className="flex gap-4">
<span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">
{index + 1}
</span>

<div>
<h4 className="font-bold text-slate-900">
  {item.title}
</h4>
<p className="mt-1 text-sm leading-6 text-slate-600">
  {item.description}
</p>
</div>
</div>
))}
</div>
</div>
</div>
</section>

{/* Relationship reflection */}
<section className="mx-auto max-w-5xl px-6 py-20">
<div className="mx-auto max-w-3xl text-center">
<span className="text-sm font-bold uppercase tracking-widest text-rose-500">
A Moment of Reflection
</span>

<h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
How Healthy Is Your Connection?
</h2>

<p className="mt-5 leading-7 text-slate-600">
Whether you are beginning a relationship or have been
together for years, taking time to reflect can help you
recognize strengths and identify areas where you can grow.
</p>
</div>

<div className="mx-auto mt-10 max-w-3xl rounded-3xl border border-slate-100 bg-white p-8 shadow-sm sm:p-10">
<h3 className="text-xl font-bold text-slate-900">
Questions Worth Asking
</h3>

<p className="mt-2 text-sm text-slate-500">
Take a moment to consider these questions individually
or discuss them together.
</p>

<ul className="mt-8 space-y-5">
{reflectionQuestions.map((question, index) => (
<li key={question} className="flex gap-4">
<span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-rose-50 text-sm font-bold text-rose-600">
{index + 1}
</span>
<span className="leading-7 text-slate-700">
{question}
</span>
</li>
))}
</ul>

<div className="mt-8 rounded-xl bg-blue-50 p-5">
<p className="text-sm leading-7 text-blue-900">
<strong>Remember:</strong> These questions are
opportunities for reflection, not a test of whether
your relationship is successful. Honest conversations
can help reveal where understanding, communication,
and mutual effort can improve.
</p>
</div>
</div>
</section>

{/* Matchli coaching CTA */}
<section className="px-6 pb-24">
<div className="mx-auto max-w-5xl rounded-3xl bg-linear-to-r from-blue-600 to-rose-500 px-8 py-14 text-center text-white shadow-xl sm:px-14">
<span className="text-sm font-bold uppercase tracking-widest text-white/80">
Grow Together With Matchli
</span>

<h2 className="mx-auto mt-5 max-w-3xl text-3xl font-bold sm:text-4xl">
Building a Meaningful Relationship Is a Journey Worth
Investing In.
</h2>

<p className="mx-auto mt-6 max-w-2xl leading-8 text-white/90">
You don&apos;t have to navigate every stage of your
relationship without guidance. Matchli brings personalized
coaching, relationship milestones, and meaningful support
together to help members develop stronger connections.
</p>

<p className="mx-auto mt-4 max-w-2xl leading-8 text-white/90">
From getting to know someone to building a future
together, our goal is to help you approach each stage
with greater understanding and intention.
</p>

<div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
<Link
href="/subscribe"
className="rounded-full bg-white px-8 py-4 font-bold text-blue-700 transition hover:bg-blue-50"
>
Explore Matchli Coaching
</Link>

<Link
href="/community/groups"
className="rounded-full border border-white/60 px-8 py-4 font-semibold text-white transition hover:bg-white/10"
>
Join the Community
</Link>
</div>
</div>
</section>

{/* Closing */}
<section className="border-t border-slate-100 px-6 py-16 text-center">
<div className="mx-auto max-w-3xl">
<h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
Love Is More Than Finding Each Other. It&apos;s Learning to
Grow Together.
</h2>

<p className="mt-5 leading-8 text-slate-600">
A fulfilling relationship is built through mutual effort,
respect, honesty, and a shared commitment to understanding
one another. Give your connection the attention it
deserves, continue growing as individuals, and create
something meaningful together.
</p>

<p className="mt-6 font-semibold bg-linear-to-r from-blue-600 to-rose-500 bg-clip-text text-transparent">
Your journey. Your growth. Your connection. Your Matchli.
</p>
</div>
</section>
</main>

<Footer />
</>
)
}
