'use client';

import Image from 'next/image';
import Link from 'next/link';

const footerSections = [
{
title: ' Matchli',
links: [
{ label: 'Our Story', href: '/our-story' },
{ label: 'Matchli Coaches', href: '/matchli-coaches' },
{ label: 'How Matchli Works', href: '/how-it-works' },
{ label: 'Our Mission', href: '/mission' },
],
},
{
title: 'Get Help',
links: [
{ label: "Help Center", href: "/help" },
{ label: "FAQs", href: "/help/faq" },
{ label: "Safety Center", href: "/help/safety" },
{ label: "Contact Us", href: "/help/contact" },
{ label: "Community Guidelines", href: "/help/community-guidelines" },
],
},
{
title: ' Resources',
links: [
{label: 'Resources', href: '/resources'},
{ label: 'Dating Advice', href: '/resources/dating-advice' },
{ label: 'Relationship Advice', href: '/resources/relationships' },
],
},
{
title: 'Legal',
links: [
{ label: 'Privacy Policy', href: '/legal/privacy' },
{ label: 'Terms of Service', href: '/legal/terms' },
{ label: 'Cookie Policy', href: '/legal/cookies' },
],
},
];

export default function Footer() {
return (
<footer
className="
border-t border-slate-200/70
bg-linear-to-r from-[#eff6ff] via-[#F5F0FF] to-[#FFF1F5]
"
>
<div className="container mx-auto px-5 py-14 sm:px-8">
{/* Main Footer Grid */}
<div
className="
mb-12 grid grid-cols-1 gap-10
sm:grid-cols-2
lg:grid-cols-[1.6fr_1fr_1fr_1fr_1fr] lg:items-start lg:gap-8
"
>
{/* Brand Column */}
<div className="sm:col-span-2 lg:col-span-1">
<Link
href="/"
aria-label="Matchli home"
className="inline-block transition-opacity hover:opacity-90"
>
<Image
src="/images/matchly_pro.png"
alt="Matchly"
width={996}
height={237}
loading="eager"
className="h-auto w-36"
/>
</Link>

<h2 className="mt-5 text-lg font-bold tracking-tight text-slate-900">
Intentional dating, built around real compatibility.
</h2>

<p className="mt-2.5 max-w-sm text-sm leading-relaxed text-slate-600">
  Skip the endless swiping and take a more intentional approach
  to dating. Matchly connects you with a dedicated Matchly Coach
  who can help you build confidence, strengthen communication
  skills, discover compatibility, and navigate your journey
  toward a meaningful, lasting relationship.
</p>

<div className="mt-6 flex flex-wrap items-center gap-3">
<Link
href="/subscribe"
className="
inline-flex items-center justify-center rounded-xl
bg-linear-to-r from-blue-600 to-rose-500
px-5 py-2.5 text-sm font-semibold text-white
shadow-md shadow-rose-500/20
transition-all duration-300
hover:-translate-y-0.5 hover:shadow-lg hover:brightness-110
"
>
Start Your Journey
</Link>
<span className="text-xs font-medium text-slate-500">
Free to join • Verified profiles
</span>
</div>
</div>

{/* Navigation Columns */}
{footerSections.map((section) => (
<div key={section.title} className="lg:pt-12">
<h3 className="mb-4 bg-linear-to-r from-blue-600 to-rose-500 bg-clip-text text-lg font-bold uppercase tracking-wider text-transparent">
{section.title}
</h3>

{section.links.length > 0 ? (
<ul className="space-y-3">
{section.links.map((link) => (
<li key={link.href}>
<Link
href={link.href}
className="
inline-block text-sm text-slate-600
transition-all duration-200
hover:translate-x-0.5 hover:text-blue-600
"
>
{link.label}
</Link>
</li>
))}
</ul>
) : (
<p className="text-sm text-slate-500">Coming soon</p>
)}
</div>
))}
</div>



{/* Bottom Bar */}
<div
className="
flex flex-col gap-3
border-t border-slate-200/80 pt-6
text-center text-xs text-slate-500
sm:flex-row sm:items-center sm:justify-between sm:text-left
"
>
<p className="text-sm text-slate-600">
&copy; 2027 Matchli. All rights reserved.
</p>

<p className="text-sm font-medium text-slate-700">
Matchli helps you find the right one.
</p>
</div>

</div>
</footer>
);
}