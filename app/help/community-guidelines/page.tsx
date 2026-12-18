
import Link from "next/link";
import Navbar from "../../Components/Navbar";
import Footer from "../../Components/Footer";

const guidelines = [
{
number: "01",
title: "Treat Everyone With Respect",
description:
"Treat other members with kindness and consideration. Differences in opinions, backgrounds, interests, and relationship goals should never be an excuse for disrespect.",
},
{
number: "02",
title: "Be Authentic and Honest",
description:
"Represent yourself honestly. Use accurate information, genuine photos, and communicate your intentions clearly. Don't impersonate another person or misrepresent who you are.",
},
{
number: "03",
title: "Respect Boundaries and Consent",
description:
"Respect other members' decisions, personal boundaries, and communication preferences. No one owes you a response, a date, affection, or continued communication.",
},
{
number: "04",
title: "No Harassment or Bullying",
description:
"Threatening, intimidating, humiliating, stalking, or repeatedly contacting someone who has asked you to stop is not acceptable.",
},
{
number: "05",
title: "Protect Personal Privacy",
description:
"Do not publish another person's private information, share private conversations without permission, or distribute images or personal details without consent.",
},
{
number: "06",
title: "No Scams or Financial Exploitation",
description:
"Do not solicit money, promote fraudulent schemes, manipulate members for financial gain, or use Matchly to deceive or exploit others.",
},
{
number: "07",
title: "Keep Communities Welcoming",
description:
"Participate constructively in groups, discussions, and activities. Avoid discriminatory remarks, hateful conduct, spam, and disruptive behavior.",
},
{
number: "08",
title: "Use Coaching Responsibly",
description:
"Treat coaches and other participants respectfully. Coaching should encourage personal growth and supportive guidance, not manipulation, pressure, or inappropriate conduct.",
},
];

export default function CommunityGuidelines() {
return (
<>
<Navbar />

<main className="bg-white text-slate-800">
<section className="bg-linear-to-br from-blue-50 via-white to-rose-50 px-6 py-24 text-center">
<div className="mx-auto max-w-3xl">
<span className="text-sm font-bold uppercase tracking-widest text-rose-500">
Our Community Standards
</span>
<h1 className="mt-5 text-4xl font-bold text-slate-900 sm:text-5xl">
Matchly Community Guidelines
</h1>
<p className="mt-6 text-lg leading-8 text-slate-600">
Matchly is intended to be a welcoming environment for
meaningful connections. These guidelines explain the
behavior we expect from everyone who participates.
</p>
</div>
</section>

<section className="mx-auto max-w-5xl px-6 py-20">
<div className="rounded-3xl border border-blue-100 bg-blue-50/60 p-8">
<h2 className="text-2xl font-bold text-slate-900">
Our Community Commitment
</h2>
<p className="mt-4 leading-8 text-slate-600">
We believe meaningful connections begin with respect,
honesty, and consideration. Every member plays a role in
creating a community where people can communicate openly
and feel comfortable participating.
</p>
</div>

<div className="mt-14 space-y-6">
{guidelines.map((item) => (
<div
key={item.number}
className="flex gap-5 rounded-2xl border border-slate-100 p-7 shadow-sm sm:p-8"
>
<span className="text-2xl font-bold text-rose-300">
{item.number}
</span>
<div>
<h3 className="text-xl font-bold text-slate-900">
{item.title}
</h3>
<p className="mt-3 leading-7 text-slate-600">
{item.description}
</p>
</div>
</div>
))}
</div>
</section>

<section className="bg-slate-50 px-6 py-20">
<div className="mx-auto max-w-4xl">
<h2 className="text-3xl font-bold text-slate-900">
What Happens When Guidelines Are Violated?
</h2>

<p className="mt-6 leading-8 text-slate-600">
Conduct that violates Matchly&apos;s community standards may
result in action under our platform policies. Depending
on the nature and seriousness of the behavior, potential
responses may include a warning, content removal,
restrictions, temporary suspension, or account termination.
</p>

<p className="mt-5 leading-8 text-slate-600">
We intend to provide ways for members to report concerning
behavior and for reports to be reviewed appropriately as
our moderation tools are developed.
</p>

<div className="mt-10 rounded-3xl bg-linear-to-br from-blue-600 to-rose-500 p-9 text-white">
<h3 className="text-2xl font-bold">
Help Us Build a Better Community.
</h3>
<p className="mt-4 leading-8 text-white/90">
Be thoughtful, respect boundaries, and remember that
there&apos;s a real person behind every profile.
</p>
<Link
href="/help/safety"
className="mt-7 inline-flex rounded-full bg-white px-7 py-3 font-semibold text-blue-700 transition hover:bg-blue-50"
>
Visit Safety Center
</Link>
</div>
</div>
</section>
</main>

<Footer />
</>
);
}
