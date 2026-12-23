"use client";

import { useEffect, useRef, useState, Suspense } from "react";
import type { SubmitEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import type { User } from "@supabase/supabase-js";
import toast from "react-hot-toast";
import { navMenuItems } from "./NavigationData";
import type { NavMenuItem } from "../utils/Types";
import {
getSupabaseBrowserClient,
hasSupabaseConfig,
} from "../utils/supabase/client";
import { Lock } from "lucide-react";

// Menus that only make sense once someone is signed in.
const MEMBER_ONLY = new Set(["messages", "profile"]);

// Menus that are entirely part of the Premium membership
// (shows a badge on the menu label). Individual links use `premium: true`
// in NavigationData instead.
const PREMIUM_MENUS = new Set(["guided-dating"]);

// Where search submissions go.
const SEARCH_PATH = "/discover/search";

function PremiumBadge({ variant = "gradient" }: { variant?: "gradient" | "light" }) {
return (
<span
className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${
variant === "light"
? "bg-white/90 text-blue-700"
: "bg-linear-to-r from-blue-600 to-rose-500 text-white"
}`}
>
Premium
</span>
);
}

function Chevron({ open }: { open: boolean }) {
return (
<svg
width="12"
height="12"
viewBox="0 0 12 12"
aria-hidden="true"
className={`transition-transform ${open ? "rotate-180" : ""}`}
>
<path
d="M2 4.5 6 8.5l4-4"
fill="none"
stroke="currentColor"
strokeWidth="1.6"
strokeLinecap="round"
strokeLinejoin="round"
/>
</svg>
);
}

function SearchIcon() {
return (
<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
<circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" strokeWidth="2" />
<path d="m16 16 4.5 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
</svg>
);
}

function NavbarContent() {
const router = useRouter();
const pathname = usePathname();

// Hide authentication links on the authentication page.
const hideAuthLinks = pathname === "/login" || pathname === "/subscribe";

const [user, setUser] = useState<User | null>(null);
const [openMenu, setOpenMenu] = useState<string | null>(null);
const [mobileOpen, setMobileOpen] = useState(false);
const [mobileSection, setMobileSection] = useState<string | null>(null);
const [searchOpen, setSearchOpen] = useState(false);
const [query, setQuery] = useState("");

const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
const navRef = useRef<HTMLElement>(null);
const searchInputRef = useRef<HTMLInputElement>(null);

// app_metadata can only be changed server-side, so users can't grant this to themselves.
const isPremium = user?.app_metadata?.is_premium === true;

// Close menus when the route changes.
useEffect(() => {
const frame = requestAnimationFrame(() => {
setOpenMenu(null);
setMobileOpen(false);
setMobileSection(null);
setSearchOpen(false);
});

return () => cancelAnimationFrame(frame);
}, [pathname]);

// Supabase authentication state.
useEffect(() => {
const configured =
typeof hasSupabaseConfig === "function"
? hasSupabaseConfig()
: Boolean(hasSupabaseConfig);

if (!configured) return;

const supabase = getSupabaseBrowserClient();
if (!supabase) return;

let mounted = true;

supabase.auth.getUser().then(({ data }) => {
if (mounted) {
setUser(data.user ?? null);
}
});

const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
if (mounted) {
setUser(session?.user ?? null);
}
});

return () => {
mounted = false;
sub.subscription.unsubscribe();
};
}, []);

// Escape key and outside click handling.
useEffect(() => {
const onKey = (e: KeyboardEvent) => {
if (e.key === "Escape") {
setOpenMenu(null);
setMobileOpen(false);
setSearchOpen(false);
}
};

const onClick = (e: MouseEvent) => {
if (navRef.current && !navRef.current.contains(e.target as Node)) {
setOpenMenu(null);
}
};

document.addEventListener("keydown", onKey);
document.addEventListener("mousedown", onClick);

return () => {
document.removeEventListener("keydown", onKey);
document.removeEventListener("mousedown", onClick);
};
}, []);

// Focus the search field when the search row opens.
useEffect(() => {
if (searchOpen) {
searchInputRef.current?.focus();
}
}, [searchOpen]);

// Clean up any pending menu-close timer.
useEffect(() => {
return () => {
if (closeTimer.current) {
clearTimeout(closeTimer.current);
}
};
}, []);

// Sign out.
const handleSignOut = async () => {
const supabase = getSupabaseBrowserClient();
const { error } = await supabase?.auth.signOut() ?? {};

if (error) {
toast.error("Couldn't sign out. Please try again.");
return;
}

setUser(null);
setOpenMenu(null);
setMobileOpen(false);
toast.success("Signed out");

router.push("/");
router.refresh();
};
// Search submission.
const handleSearch = (e: SubmitEvent<HTMLFormElement>) => {
e.preventDefault();

const q = query.trim();
if (!q) return;

router.push(`${SEARCH_PATH}?q=${encodeURIComponent(q)}`);
setSearchOpen(false);
};

// Toggle search.
const toggleSearch = () => {
setSearchOpen((v) => !v);
setMobileOpen(false);
setOpenMenu(null);
};

// Desktop menu hover behavior.
const openWithIntent = (id: string) => {
if (closeTimer.current) {
clearTimeout(closeTimer.current);
}
setOpenMenu(id);
};

const closeWithDelay = () => {
if (closeTimer.current) {
clearTimeout(closeTimer.current);
}
closeTimer.current = setTimeout(() => {
setOpenMenu(null);
}, 120);
};

// Filter navigation items based on authentication.
const items: NavMenuItem[] = navMenuItems.filter(
(item: NavMenuItem) => user || !MEMBER_ONLY.has(item.id)
);

// Determine whether a navigation item is active.
const isActive = (item: NavMenuItem) => {
if (item.href) {
return (
pathname === item.href ||
pathname.startsWith(item.href + "/")
);
}

return (item.sections ?? []).some((section) =>
section.links.some(
(link) =>
pathname === link.href ||
pathname.startsWith(link.href + "/")
)
);
};

const triggerBase =
"flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600";

const iconButton =
"rounded-lg p-2 text-slate-700 transition-colors hover:bg-white/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600";

return (
<header
className="
sticky top-0 z-50 isolate w-full
border-b border-slate-200/60
bg-linear-to-r
from-[#eff6ff]
via-[#F5F0FF]
to-[#FFF1F5]
"
>
<nav
ref={navRef}
aria-label="Main"
className="
relative z-10 mx-auto flex h-16 max-w-7xl
items-center justify-between px-4 sm:px-6 lg:px-8
"
>
{/* Matchli logo */}
<Link href="/" aria-label="Matchli home" className="shrink-0">
<Image
src="/images/matchly_pro.png"
alt="Matchli"
width={996}
height={237}
className="h-auto w-28 sm:w-32"
loading="eager"
/>
</Link>

{/* Desktop menu */}
<ul className="hidden items-center gap-1 md:flex">
<li>
<Link
href={isPremium ? "/coaches" : "/subscribe/premium"}
className="flex items-center gap-2 py-3.5 text-base font-medium"
>
<span className="bg-linear-to-r from-blue-600 to-rose-500 bg-clip-text text-transparent">
Matchli Coaches
</span>
{!isPremium && <Lock className="h-4 w-4 text-rose-500" />}
</Link>
</li>

{items.map((item) => {
const open = openMenu === item.id;
const active = isActive(item);
const locked = PREMIUM_MENUS.has(item.id) && !isPremium;

if (item.disabled || locked) {
if (item.href) {
return (
<li key={item.id}>
<Link
href={item.href}
className={`${triggerBase} ${
active
? "bg-slate-100 text-slate-900"
: "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
}`}
>
{item.label}
</Link>
</li>
);
}
return (
<li key={item.id}>
<span
aria-disabled="true"
title={locked ? "Available with Premium" : undefined}
className={`${triggerBase} cursor-not-allowed text-slate-400`}
>
{item.label}
{locked && <PremiumBadge />}
</span>
</li>
);
}

return (
<li
key={item.id}
className="relative"
onMouseEnter={() => openWithIntent(item.id)}
onMouseLeave={closeWithDelay}
>
<button
type="button"
aria-expanded={open}
aria-controls={`menu-${item.id}`}
onClick={() => setOpenMenu(open ? null : item.id)}
className={`${triggerBase} ${
open || active
? "bg-slate-100 text-slate-900"
: "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
}`}
>
{item.label}
{PREMIUM_MENUS.has(item.id) && !isPremium && (
<PremiumBadge />
)}
<Chevron open={open} />
</button>

{open && (
<div
id={`menu-${item.id}`}
className={`absolute top-full pt-2 ${
item.align === "right" ? "right-0" : "left-0"
}`}
>
<div
className={`flex max-w-[calc(100vw-2rem)] flex-col
rounded-2xl border border-white/20
bg-linear-to-br from-blue-600 via-indigo-500 to-rose-500
p-5 shadow-xl shadow-blue-500/15 ${item.panelWidth ?? "w-72"}`}
>
{(item.sections ?? []).map((section, index) => (
<div
key={section.id}
className={index > 0 ? "mt-5 border-t border-white/10 pt-5" : ""}
>
<p className="mb-3 text-xs font-bold uppercase tracking-wider text-white">
{section.label}
</p>

<ul className="space-y-0.5">
{section.links.map((link) => {
const current = pathname === link.href;
const linkLocked = link.premium === true && !isPremium;

return (
<li key={link.href}>
{linkLocked ? (
<span
aria-disabled="true"
title="Premium membership required"
className="flex cursor-not-allowed items-center justify-between gap-3 rounded-md px-2 py-1.5 text-sm text-white/50"
>
{link.label}
<PremiumBadge variant="light" />
</span>
) : (
<Link
href={link.href}
aria-current={current ? "page" : undefined}
className={`flex items-center justify-between gap-3 rounded-md px-2 py-1.5 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-blue-600 ${
current
? "bg-white font-semibold text-blue-700"
: "text-white/90 hover:bg-white/15 hover:text-white"
}`}
>
{link.label}
</Link>
)}
</li>
);
})}
</ul>
</div>
))}
</div>
</div>
)}
</li>
);
})}
</ul>

{/* Desktop actions */}
<div className="hidden items-center gap-2 md:flex">
<button
type="button"
aria-label={searchOpen ? "Close search" : "Search"}
aria-expanded={searchOpen}
aria-controls="site-search"
onClick={toggleSearch}
className={iconButton}
>
<SearchIcon />
</button>

{user ? (
<div className="flex items-center gap-2">
<Link
href="/profile/me"
className="rounded-lg px-3.5 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900"
>
My Profile
</Link>

<Link
href="/journey"
className="rounded-lg px-3.5 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900"
>
My Journey
</Link>

<button
type="button"
onClick={handleSignOut}
className="rounded-lg px-3.5 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900"
>
Sign out
</button>
</div>
) : !hideAuthLinks ? (
<>
<Link
href="/subscribe?mode=login"
className="rounded-lg px-3.5 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900"
>
Log in
</Link>

<Link
href="/subscribe?mode=signup"
className="
inline-flex items-center justify-center rounded-lg
bg-linear-to-r from-blue-600 to-rose-500
px-5 py-2.5 text-sm font-semibold text-white
shadow-md shadow-rose-500/20
transition-all duration-300
hover:brightness-110 hover:shadow-lg
focus-visible:outline-2 focus-visible:outline-offset-2
focus-visible:outline-blue-600
"
>
Start Your Journey
</Link>
</>
) : null}
</div>

{/* Mobile actions */}
<div className="flex items-center gap-1 md:hidden">
<button
type="button"
aria-label={searchOpen ? "Close search" : "Search"}
aria-expanded={searchOpen}
aria-controls="site-search"
onClick={toggleSearch}
className={iconButton}
>
<SearchIcon />
</button>

<button
type="button"
aria-label={mobileOpen ? "Close menu" : "Open menu"}
aria-expanded={mobileOpen}
aria-controls="mobile-menu"
onClick={() => {
setMobileOpen((v) => !v);
setSearchOpen(false);
}}
className={iconButton}
>
<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
{mobileOpen ? (
<path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
) : (
<path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
)}
</svg>
</button>
</div>
</nav>

{/* Search row */}
{searchOpen && (
<div
id="site-search"
className="relative z-10 border-t border-slate-200/60 px-4 py-3 sm:px-6 lg:px-8"
>
<form
role="search"
onSubmit={handleSearch}
className="mx-auto flex max-w-2xl items-center gap-2"
>
<label htmlFor="site-search-input" className="sr-only">
Search Matchli
</label>

<input
id="site-search-input"
ref={searchInputRef}
type="search"
value={query}
onChange={(e) => setQuery(e.target.value)}
placeholder="Search members, groups, events, coaches"
className="
min-w-0 flex-1 rounded-lg border border-slate-300
bg-white px-4 py-2.5 text-sm text-slate-900
placeholder:text-slate-400
focus:border-blue-600 focus:outline-2
focus:outline-blue-600/30
"
/>

<button
type="submit"
className="
rounded-lg bg-linear-to-r from-blue-600 to-rose-500
px-5 py-2.5 text-sm font-semibold text-white
shadow-sm transition-all hover:brightness-110
focus-visible:outline-2 focus-visible:outline-offset-2
focus-visible:outline-blue-600
"
>
Search
</button>
</form>
</div>
)}

{/* Mobile menu */}
{mobileOpen && (
<div
id="mobile-menu"
className="
relative z-10 max-h-[calc(100vh-4rem)] overflow-y-auto
border-t border-slate-200 bg-white md:hidden
"
>
<ul className="px-4 py-2">
<li className="border-b border-slate-100">
<Link
href={isPremium ? "/coaches" : "/subscribe/premium"}
onClick={() => setMobileOpen(false)}
className="flex items-center gap-2 py-3.5 text-base font-medium"
>
<span className="bg-linear-to-r from-blue-600 to-rose-500 bg-clip-text text-transparent">
Matchli Coaches
</span>
{!isPremium && <Lock className="h-4 w-4 text-rose-500" />}
</Link>
</li>

{items.map((item) => {
const expanded = mobileSection === item.id;
const locked = PREMIUM_MENUS.has(item.id) && !isPremium;
const rowClass =
"flex w-full items-center justify-between py-3.5 text-left text-base font-medium";

if (item.href && !item.disabled && !locked) {
return (
<li
key={item.id}
className="border-b border-slate-100 last:border-0"
>
<Link
href={item.href}
onClick={() => setMobileOpen(false)}
className="flex items-center py-3.5 text-base font-medium text-slate-900"
>
{item.label}
</Link>
</li>
);
}

return (
<li key={item.id} className="border-b border-slate-100 last:border-0">
{item.disabled || locked ? (
<span aria-disabled="true" className={`${rowClass} text-slate-400`}>
<span className="flex items-center gap-2">
{item.label}
{locked && <PremiumBadge />}
</span>
</span>
) : (
<>
<button
type="button"
aria-expanded={expanded}
onClick={() => setMobileSection(expanded ? null : item.id)}
className={`${rowClass} text-slate-900`}
>
<span className="flex items-center gap-2">
{item.label}
{PREMIUM_MENUS.has(item.id) && !isPremium && (
<PremiumBadge />
)}
</span>
<Chevron open={expanded} />
</button>

{expanded && (
<div className="pb-3">
{(item.sections ?? []).map((section) => (
<div key={section.id} className="mb-3 pl-2">
<p className="mb-1 text-sm font-semibold text-slate-500">
{section.label}
</p>

<ul>
{section.links.map((link) => {
const linkLocked = link.premium === true && !isPremium;
const current = pathname === link.href;

return (
<li key={link.href}>
{linkLocked ? (
<span
aria-disabled="true"
title="Premium membership required"
className="flex cursor-not-allowed items-center justify-between gap-3 rounded-md px-2 py-2 text-sm text-slate-400"
>
{link.label}
<PremiumBadge />
</span>
) : (
<Link
href={link.href}
onClick={() => setMobileOpen(false)}
aria-current={current ? "page" : undefined}
className={`flex items-center justify-between gap-3 rounded-md px-2 py-2 text-sm transition-colors ${
current
? "bg-blue-50 font-semibold text-blue-700"
: "text-slate-700 hover:bg-slate-50"
}`}
>
{link.label}
</Link>
)}
</li>
);
})}
</ul>
</div>
))}
</div>
)}
</>
)}
</li>
);
})}
</ul>

{/* Mobile account actions */}
{user ? (
<div className="flex flex-wrap gap-2 border-t border-slate-200 p-4">
<Link
href="/profile/me"
onClick={() => setMobileOpen(false)}
className="
flex-1 rounded-lg border border-slate-300
px-4 py-2.5 text-center text-sm font-medium
text-slate-700 transition hover:bg-slate-50
"
>
My Profile
</Link>

<Link
href="/journey"
onClick={() => setMobileOpen(false)}
className="
flex-1 rounded-lg bg-linear-to-r from-blue-600 to-rose-500
px-4 py-2.5 text-center text-sm font-semibold
text-white transition hover:brightness-110
"
>
My Journey
</Link>

<button
type="button"
onClick={handleSignOut}
className="
flex-1 rounded-lg border border-slate-300
px-4 py-2.5 text-sm font-medium text-slate-700
transition hover:bg-slate-50
"
>
Sign out
</button>
</div>
) : !hideAuthLinks ? (
<div className="flex gap-2 border-t border-slate-200 p-4">
<Link
href="/subscribe?mode=login"
onClick={() => setMobileOpen(false)}
className="
flex-1 rounded-lg border border-slate-300
px-4 py-2.5 text-center text-sm font-medium
text-slate-700
"
>
Log in
</Link>

<Link
href="/subscribe?mode=signup"
onClick={() => setMobileOpen(false)}
className="
flex-1 rounded-lg bg-linear-to-r from-blue-600 to-rose-500
px-4 py-2.5 text-center text-sm font-semibold text-white
"
>
Start Your Journey
</Link>
</div>
) : null}
</div>
)}
</header>
);
}

export default function Navbar() {
return (
<Suspense fallback={<NavbarFallback />}>
<NavbarContent />
</Suspense>
);
}

// Shown while the URL is loading. Same height as the navbar, so the page doesn't jump.
function NavbarFallback() {
return (
<header className="sticky top-0 z-50 w-full border-b border-slate-200/60 bg-linear-to-r from-[#eff6ff] via-[#F5F0FF] to-[#FFF1F5]">
<div className="mx-auto flex h-16 max-w-7xl items-center px-4 sm:px-6 lg:px-8">
<Image
src="/images/matchly_pro.png"
alt="Matchli"
width={996}
height={237}
className="h-auto w-28 sm:w-32"
loading="eager"
/>
</div>
</header>
);
}