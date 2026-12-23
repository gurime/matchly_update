
"use client";

import { useState } from "react";
import Navbar from "../../Components/Navbar";
import Footer from "../../Components/Footer";
import {
HeartHandshake,
Users,
UserRoundCheck,
ClipboardCheck,
CalendarDays,
BookOpen,
MessageCircle,
ChartNoAxesCombined,
ShieldCheck,
Sparkles,
ArrowRight,
CheckCircle2,
Star,
GraduationCap,
Send,
} from "lucide-react";

const benefits = [
{
icon: UserRoundCheck,
title: "Build Your Professional Presence",
description:
"Create a coach profile that introduces your background, experience, coaching approach, and areas of focus.",
},
{
icon: Users,
title: "Connect With Members",
description:
"Meet people looking for thoughtful dating guidance and relationship support.",
},
{
icon: ClipboardCheck,
title: "Guide Dating Journeys",
description:
"Help members establish goals, work through milestones, and make meaningful progress.",
},
{
icon: CalendarDays,
title: "Manage Coaching Sessions",
description:
"Keep track of coaching appointments, conversations, and member progress in one place.",
},
{
icon: BookOpen,
title: "Share Your Knowledge",
description:
"Contribute articles, educational resources, and practical advice to the Matchli community.",
},
{
icon: ChartNoAxesCombined,
title: "Track Member Progress",
description:
"Use a structured coaching experience to help members recognize their growth and accomplishments.",
},
];

const steps = [
{
number: "01",
title: "Submit Your Application",
description:
"Tell us about yourself, your professional background, and the type of coaching you provide.",
},
{
number: "02",
title: "Application Review",
description:
"Your information can be reviewed to determine whether your experience and approach align with Matchli.",
},
{
number: "03",
title: "Create Your Coach Profile",
description:
"Approved partners can build a professional profile and introduce their services to MatMatchlichly members.",
},
{
number: "04",
title: "Start Guiding Members",
description:
"Connect with members, support their goals, and help them navigate their dating journeys.",
},
];

const idealPartners = [
"Dating and relationship coaches",
"Communication and personal development coaches",
"Professionals with relevant relationship experience",
"Coaches who value empathy, respect, and personal growth",
"Individuals committed to helping people build healthy connections",
];

export default function Partner() {
const [submitted, setSubmitted] = useState(false);

function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
event.preventDefault();
setSubmitted(true);
}

return (
<>
<Navbar />

<main className="overflow-hidden bg-white">
{/* HERO */}
<section className="relative isolate bg-linear-to-br from-indigo-50 via-white to-rose-50 px-6 py-24 sm:py-32">
<div className="absolute -right-24 top-10 h-72 w-72 rounded-full bg-purple-200/40 blur-3xl" />
<div className="absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-rose-200/40 blur-3xl" />

<div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
<div>
<div className="mb-6 inline-flex items-center gap-2 rounded-full border border-purple-200 bg-purple-50 px-4 py-2 text-sm font-semibold text-purple-700">
<HeartHandshake size={17} />
Matchli Coach Partnership
</div>

<h1 className="max-w-2xl text-4xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
Help People Build
<span className="block bg-linear-to-r from-indigo-600 to-rose-500 bg-clip-text text-transparent">
Meaningful Connections.
</span>
</h1>

<p className="mt-6 max-w-xl text-lg leading-8 text-gray-600">
Bring your experience, knowledge, and passion for helping
others to Matchli. Partner with us to guide people through
dating, personal growth, and the journey toward healthier
relationships.
</p>

<div className="mt-9 flex flex-col gap-4 sm:flex-row">
<a
href="#apply"
className="inline-flex items-center justify-center gap-2 rounded-xl bg-purple-600 px-7 py-4 font-semibold text-white shadow-lg shadow-purple-200 transition hover:-translate-y-0.5 hover:bg-purple-700"
>
Become a Coach Partner
<ArrowRight size={18} />
</a>

<a
href="#how-it-works"
className="inline-flex items-center justify-center rounded-xl border border-gray-200 bg-white px-7 py-4 font-semibold text-gray-700 transition hover:border-purple-300 hover:text-purple-700"
>
Learn How It Works
</a>
</div>

<div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm text-gray-600">
<span className="flex items-center gap-2">
<CheckCircle2 className="text-purple-600" size={17} />
Professional profile
</span>
<span className="flex items-center gap-2">
<CheckCircle2 className="text-purple-600" size={17} />
Coaching workspace
</span>
<span className="flex items-center gap-2">
<CheckCircle2 className="text-purple-600" size={17} />
Member connections
</span>
</div>
</div>

<div className="relative">
<div className="rounded-3xl border border-purple-100 bg-white p-6 shadow-2xl shadow-purple-100/70 sm:p-8">
<div className="flex items-center justify-between">
<div>
<p className="text-sm font-medium text-gray-500">
Matchli Coach Workspace
</p>
<h2 className="mt-1 text-2xl font-bold text-gray-900">
Your Coaching Journey
</h2>
</div>
<div className="rounded-2xl bg-purple-100 p-3 text-purple-700">
<HeartHandshake size={27} />
</div>
</div>

<div className="mt-8 rounded-2xl bg-linear-to-r from-purple-600 to-indigo-600 p-6 text-white">
<p className="text-sm font-medium text-purple-100">
Your role as a partner
</p>
<h3 className="mt-2 text-2xl font-bold">
Guide. Encourage. Empower.
</h3>
<p className="mt-2 text-sm leading-6 text-purple-100">
Help members turn their relationship goals into
meaningful steps forward.
</p>
</div>

<div className="mt-6 space-y-4">
{[
{
icon: Users,
title: "Member Connections",
description: "Build supportive coaching relationships",
},
{
icon: ClipboardCheck,
title: "Guided Milestones",
description: "Help members recognize their progress",
},
{
icon: CalendarDays,
title: "Coaching Sessions",
description: "Organize appointments and conversations",
},
].map((item) => {
const Icon = item.icon;
return (
<div
key={item.title}
className="flex items-center gap-4 rounded-xl border border-gray-100 p-4"
>
<div className="rounded-xl bg-purple-50 p-3 text-purple-700">
<Icon size={21} />
</div>
<div>
<h3 className="font-semibold text-gray-900">
{item.title}
</h3>
<p className="mt-1 text-sm text-gray-500">
{item.description}
</p>
</div>
<CheckCircle2
className="ml-auto shrink-0 text-green-500"
size={19}
/>
</div>
);
})}
</div>
</div>

<div className="absolute -bottom-6 -left-5 hidden rounded-2xl border border-purple-100 bg-white p-4 shadow-xl sm:block">
<div className="flex items-center gap-3">
<div className="rounded-full bg-rose-100 p-2 text-rose-600">
<Star size={19} />
</div>
<div>
<p className="text-sm font-bold text-gray-900">
Make an impact
</p>
<p className="text-xs text-gray-500">
One connection at a time
</p>
</div>
</div>
</div>
</div>
</div>
</section>

{/* INTRODUCTION */}
<section className="px-6 py-20">
<div className="mx-auto max-w-4xl text-center">
<span className="text-sm font-bold uppercase tracking-widest text-purple-600">
More Than a Directory
</span>
<h2 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
Become Part of a More Guided Dating Experience
</h2>
<p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
Matchli is built around the idea that meaningful relationships
deserve more than chance. We want to give members access to
guidance, encouragement, and tools that help them approach
dating with greater confidence and intention.
</p>
<p className="mx-auto mt-4 max-w-3xl leading-7 text-gray-600">
As a Coach Partner, you can bring your professional perspective
into that experience and help members work toward relationship
goals that matter to them.
</p>
</div>
</section>

{/* BENEFITS */}
<section className="bg-gray-50 px-6 py-20">
<div className="mx-auto max-w-7xl">
<div className="mx-auto max-w-2xl text-center">
<span className="text-sm font-bold uppercase tracking-widest text-purple-600">
The Partnership
</span>
<h2 className="mt-4 text-3xl font-bold text-gray-900 sm:text-4xl">
Tools to Support Your Coaching
</h2>
<p className="mt-4 leading-7 text-gray-600">
A structured space to help you connect with members and
organize the coaching experience.
</p>
</div>

<div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
{benefits.map((benefit) => {
const Icon = benefit.icon;
return (
<article
key={benefit.title}
className="rounded-2xl border border-gray-100 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
>
<div className="mb-5 inline-flex rounded-2xl bg-purple-50 p-4 text-purple-700">
<Icon size={25} />
</div>
<h3 className="text-lg font-bold text-gray-900">
{benefit.title}
</h3>
<p className="mt-3 text-sm leading-7 text-gray-600">
{benefit.description}
</p>
</article>
);
})}
</div>
</div>
</section>

{/* WHO SHOULD APPLY */}
<section className="px-6 py-20">
<div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
<div>
<span className="text-sm font-bold uppercase tracking-widest text-purple-600">
Who We&apos;re Looking For
</span>
<h2 className="mt-4 text-3xl font-bold text-gray-900 sm:text-4xl">
Coaches Who Care About Meaningful Connections
</h2>
<p className="mt-5 leading-7 text-gray-600">
We welcome applications from people with relevant experience,
a thoughtful coaching approach, and a genuine interest in
helping others navigate relationships.
</p>

<div className="mt-8 space-y-4">
{idealPartners.map((item) => (
<div key={item} className="flex items-start gap-3">
<CheckCircle2
className="mt-0.5 shrink-0 text-purple-600"
size={20}
/>
<p className="text-gray-700">{item}</p>
</div>
))}
</div>

<p className="mt-7 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900">
Please describe your qualifications and professional
experience accurately. Any required credentials or verification
will depend on the services you intend to offer.
</p>
</div>

<div className="rounded-3xl bg-linear-to-br from-purple-700 to-indigo-800 p-8 text-white shadow-xl sm:p-10">
<div className="inline-flex rounded-2xl bg-white/15 p-4">
<GraduationCap size={32} />
</div>
<h3 className="mt-7 text-2xl font-bold">
Your Experience Has a Place Here
</h3>
<p className="mt-4 leading-7 text-purple-100">
Whether your focus is dating confidence, communication,
relationship development, or personal growth, your perspective
may help someone take an important next step.
</p>
<div className="mt-8 border-t border-white/20 pt-6">
<p className="text-sm font-semibold text-purple-100">
Our shared values
</p>
<div className="mt-4 flex flex-wrap gap-2">
{[ "Empathy",
"Respect",
"Trust",
"Growth",
"Connection",
"Compassion",
"Integrity",
"Authenticity",
"Communication",
"Inclusivity",].map(
(value) => (
<span
key={value}
className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm"
>
{value}
</span>
)
)}
</div>
</div>
</div>
</div>
</section>

{/* HOW IT WORKS */}
<section
id="how-it-works"
className="bg-linear-to-br from-purple-50 to-indigo-50 px-6 py-20"
>
<div className="mx-auto max-w-7xl">
<div className="mx-auto max-w-2xl text-center">
<span className="text-sm font-bold uppercase tracking-widest text-purple-600">
Getting Started
</span>
<h2 className="mt-4 text-3xl font-bold text-gray-900 sm:text-4xl">
How the Partnership Works
</h2>
<p className="mt-4 leading-7 text-gray-600">
A straightforward path from introducing yourself to guiding
Matchli members.
</p>
</div>

<div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
{steps.map((step) => (
<article
key={step.number}
className="rounded-2xl border border-purple-100 bg-white p-7 shadow-sm"
>
<span className="text-4xl font-extrabold text-purple-200">
{step.number}
</span>
<h3 className="mt-5 text-lg font-bold text-gray-900">
{step.title}
</h3>
<p className="mt-3 text-sm leading-7 text-gray-600">
{step.description}
</p>
</article>
))}
</div>
</div>
</section>

{/* COACH EXPECTATIONS */}
<section className="px-6 py-20">
<div className="mx-auto max-w-5xl">
<div className="text-center">
<span className="text-sm font-bold uppercase tracking-widest text-purple-600">
Our Approach
</span>
<h2 className="mt-4 text-3xl font-bold text-gray-900 sm:text-4xl">
A Thoughtful Coaching Experience
</h2>
</div>

<div className="mt-12 grid gap-6 sm:grid-cols-3">
<div className="rounded-2xl border border-gray-100 p-6 text-center">
<ShieldCheck className="mx-auto text-purple-600" size={32} />
<h3 className="mt-4 font-bold text-gray-900">
Respect & Privacy
</h3>
<p className="mt-2 text-sm leading-6 text-gray-600">
Treat member information and personal experiences with care.
</p>
</div>

<div className="rounded-2xl border border-gray-100 p-6 text-center">
<MessageCircle className="mx-auto text-purple-600" size={32} />
<h3 className="mt-4 font-bold text-gray-900">
Honest Communication
</h3>
<p className="mt-2 text-sm leading-6 text-gray-600">
Encourage open conversations and set clear expectations.
</p>
</div>

<div className="rounded-2xl border border-gray-100 p-6 text-center">
<HeartHandshake className="mx-auto text-purple-600" size={32} />
<h3 className="mt-4 font-bold text-gray-900">
Member-Focused Guidance
</h3>
<p className="mt-2 text-sm leading-6 text-gray-600">
Support each person&apos;s goals without judgment or pressure.
</p>
</div>
</div>
</div>
</section>

{/* APPLICATION FORM */}
<section id="apply" className="bg-gray-50 px-6 py-20">
<div className="mx-auto max-w-4xl">
<div className="text-center">
<span className="text-sm font-bold uppercase tracking-widest text-purple-600">
Take the Next Step <br />
$50 - Hour
</span>
<h2 className="mt-4 text-3xl font-bold text-gray-900 sm:text-4xl">
Apply to Become a Coach Partner
</h2>
<p className="mx-auto mt-4 max-w-2xl leading-7 text-gray-600">
Introduce yourself and tell us how you would like to contribute
to the Matchli experience.
</p>
</div>

<div className="mt-10 rounded-3xl border border-gray-100 bg-white p-6 shadow-xl sm:p-10">
{submitted ? (
<div className="py-12 text-center">
<div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-700">
<CheckCircle2 size={34} />
</div>
<h3 className="mt-6 text-2xl font-bold text-gray-900">
Application Complete
</h3>
<p className="mx-auto mt-3 max-w-lg leading-7 text-gray-600">
The form interaction is working, but this demo does not
send or save your information. Application submissions
will be connected when Matchli&apos;s application system is
ready.
</p>
<button
type="button"
onClick={() => setSubmitted(false)}
className="mt-7 rounded-xl bg-purple-600 px-6 py-3 font-semibold text-white transition hover:bg-purple-700"
>
Back to Application
</button>
</div>
) : (
<form onSubmit={handleSubmit} className="space-y-6">
<div className="grid gap-6 sm:grid-cols-2">
<div>
<label
htmlFor="fullName"
className="mb-2 block text-sm font-semibold text-gray-700"
>
Full Name *
</label>
<input
id="fullName"
name="fullName"
required
placeholder="Your full name"
className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
/>
</div>

<div>
<label
htmlFor="email"
className="mb-2 block text-sm font-semibold text-gray-700"
>
Email Address *
</label>
<input
id="email"
name="email"
type="email"
required
placeholder="you@example.com"
className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
/>
</div>
</div>

<div className="grid gap-6 sm:grid-cols-2">
<div>
<label
htmlFor="coachType"
className="mb-2 block text-sm font-semibold text-gray-700"
>
Coaching Specialty *
</label>

<select
id="coachType"
name="coachType"
required
defaultValue=""
className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
>
<option value="" disabled>
Select your specialty 
</option>

<optgroup label="Dating">
<option value="dating-coaching">Dating Coaching</option>
<option value="online-dating">Online Dating & Dating Apps</option>
<option value="first-dates">First Dates & Dating Confidence</option>
<option value="singles-coaching">Singles Coaching</option>
</optgroup>

<optgroup label="Relationships">
<option value="relationship-coaching">Relationship Coaching</option>
<option value="marriage">Marriage & Long-Term Relationships</option>
<option value="relationship-growth">Relationship Growth</option>
<option value="marriage-preparation">Marriage Preparation</option>
</optgroup>

<optgroup label="Communication & Connection">
<option value="communication">Communication Skills</option>
<option value="conflict-resolution">Conflict Resolution</option>
<option value="trust">Rebuilding Trust</option>
<option value="intimacy">Intimacy & Connection</option>
<option value="boundaries">Healthy Relationships & Boundaries</option>
</optgroup>

<optgroup label="Personal Growth">
<option value="breakups">Breakups & Healing</option>
<option value="self-confidence">Self-Love & Self-Confidence</option>
<option value="personal-development">Personal Development</option>
<option value="emotional-intelligence">Emotional Intelligence</option>
</optgroup>

<option value="other">Other</option>
</select>
</div>
<div>
<label
htmlFor="experience"
className="mb-2 block text-sm font-semibold text-gray-700"
>
Years of Experience *
</label>
<select
id="experience"
name="experience"
required
defaultValue=""
className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
>
<option value="" disabled>
Select experience
</option>
<option>Less than 1 year</option>
<option>1–3 years</option>
<option>4–6 years</option>
<option>7–10 years</option>
<option>More than 10 years</option>
</select>
</div>
</div>

<div>
<label
htmlFor="website"
className="mb-2 block text-sm font-semibold text-gray-700"
>
Website or Professional Profile
</label>
<input
id="website"
name="website"
type="url"
placeholder="https://yourwebsite.com"
className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
/>
</div>

<div>
<label
htmlFor="credentials"
className="mb-2 block text-sm font-semibold text-gray-700"
>
Qualifications or Certifications
</label>
<textarea
id="credentials"
name="credentials"
rows={3}
placeholder="Tell us about relevant education, training, certifications, or professional experience."
className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
/>
</div>

<div>
<label
htmlFor="about"
className="mb-2 block text-sm font-semibold text-gray-700"
>
Tell Us About Yourself *
</label>
<textarea
id="about"
name="about"
required
minLength={20}
rows={5}
placeholder="Describe your coaching approach, the people you work with, and why you are interested in partnering with Matchli."
className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
/>
</div>

<label className="flex items-start gap-3 text-sm leading-6 text-gray-600">
<input
type="checkbox"
required
className="mt-1 h-4 w-4 accent-purple-600"
/>
<span>
I confirm that the information I provide is accurate
and truthful
</span>
</label>

<button
type="submit"
className="flex w-full items-center justify-center gap-2 rounded-xl bg-purple-600 px-7 py-4 font-semibold text-white shadow-lg shadow-purple-100 transition hover:-translate-y-0.5 hover:bg-purple-700"
>
Submit Application
<Send size={18} />
</button>

<p className="text-center text-xs leading-5 text-gray-900">
Thanks for your interest in Matchli!
</p>
</form>
)}
</div>
</div>
</section>

{/* FINAL CTA */}
<section className="px-6 py-20">
<div className="mx-auto max-w-5xl rounded-3xl bg-linear-to-r from-purple-700 via-indigo-700 to-rose-600 px-8 py-14 text-center text-white shadow-xl sm:px-14">
<Sparkles className="mx-auto" size={34} />
<h2 className="mt-5 text-3xl font-bold sm:text-4xl">
Help Make Meaningful Connections Possible
</h2>
<p className="mx-auto mt-5 max-w-2xl leading-7 text-purple-100">
Bring your knowledge and passion to a community that believes
relationships can grow with the right guidance and support.
</p>
<a
href="#apply"
className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-7 py-4 font-semibold text-purple-700 transition hover:bg-purple-50"
>
Apply to Partner With Matchli
<ArrowRight size={18} />
</a>
</div>
</section>
</main>

<Footer />
</>
);
}
