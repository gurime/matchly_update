'use client';
import Image from 'next/image';
import Link from 'next/link';


const footerSections = [
{
title: 'About Matchly',
links: [
{ label: 'Our Story', href: '/about' },
{ label: 'How Matchly Works', href: '/how-it-works' },
{ label: 'Our Mission', href: '/mission' },
],
},
{
title: 'Get Help',
links: [
{ label: 'Help Center', href: '/help' },
{ label: 'Contact Us', href: '/contact' },
{ label: 'Frequently Asked Questions', href: '/faq' },
{ label: 'Safety Tips', href: '/safety' },
],
},
{
title: 'Dating Resources',
links: [
{ label: 'Dating Advice', href: '/resources/dating-advice' },
{ label: 'Relationship Advice', href: '/resources/relationships' },
{ label: 'Dating Tips', href: '/resources/tips' },
],
},
{
title: 'Legal',
links: [
{ label: 'Privacy Policy', href: '/privacy' },
{ label: 'Terms of Service', href: '/terms' },
{ label: 'Cookie Policy', href: '/privacy#cookies' },
{ label: 'Community Guidelines', href: '/guidelines' },
],
},
];

export default function Footer() {
return (
<footer className="
border-t border-slate-200/60
bg-linear-to-r
from-[#eff6ff]
via-[#F5F0FF]
to-[#FFF1F5]
">
<div className="container mx-auto px-5 py-12 sm:px-8">

{/* Footer content */}
<div className="
mb-10 grid grid-cols-1 gap-10
sm:grid-cols-2
lg:grid-cols-[1.5fr_1fr_1fr_1fr_1fr]
">

{/* Brand */}
<div>
<Link
href="/"
aria-label="Matchly home"
className="inline-block"
>
<Image
src="/images/matchly_pro.png"
alt="Matchly"
width={996}
height={237}
className="h-auto w-36"
/>
</Link>

<h2 className="mt-4 text-xl font-bold text-slate-900">
Meaningful connections start here.
</h2>

<p className="mt-3 max-w-xs text-sm leading-6 text-black">
Discover new connections, build meaningful relationships,
and experience dating with guidance along the way.
</p>

<Link
href="/subscribe"
className="
mt-5 inline-flex items-center justify-center
rounded-lg
bg-linear-to-r from-blue-600 to-rose-500
px-5 py-2.5
text-sm font-semibold text-white
shadow-md shadow-rose-500/20
transition-all duration-300
hover:brightness-110
"
>
Join Matchly
</Link>
</div>

{/* Footer navigation */}
{footerSections.map((section) => (
<div key={section.title}>
<h3 className="mb-4 text-base font-bold text-black">
{section.title}
</h3>

{section.links.length > 0 ? (
<ul className="space-y-3">
{section.links.map((link) => (
<li key={link.href}>
<Link
href={link.href}
className="
text-sm text-slate-900
transition-colors duration-200
hover:text-blue-700
"
>
{link.label}
</Link>
</li>
))}
</ul>
) : (
<p className="text-sm text-black">
Coming soon
</p>
)}
</div>
))}
</div>

{/* Bottom footer */}
<div className="
flex flex-col gap-4
border-t border-slate-200
pt-6
text-center
sm:flex-row sm:items-center sm:justify-between
sm:text-left
">
<p className="text-sm text-black">
&copy; *2030 Matchly.
All rights reserved.
</p>

<div className="flex flex-wrap justify-center gap-5 text-sm sm:justify-end">
<span className="text-black">
Made for meaningful connections.
</span>
</div>
</div>

</div>
</footer>
);
}
