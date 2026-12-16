"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import type { User } from "@supabase/supabase-js";
import { navMenuItems } from "./NavigationData";
import type { NavMenuItem } from "../utils/Types";
import { getSupabaseBrowserClient, hasSupabaseConfig } from "../utils/supabase/client";

// Menus that only make sense once someone is signed in.
const MEMBER_ONLY = new Set(["messages", "profile"]);

// Where search submissions go (matches "Advanced Search" in your menu).
const SEARCH_PATH = "/discover/search";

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

export default function Navbar() {
const router = useRouter();
const pathname = usePathname();
const [user, setUser] = useState<User | null>(null);
const [openMenu, setOpenMenu] = useState<string | null>(null);
const [mobileOpen, setMobileOpen] = useState(false);
const [mobileSection, setMobileSection] = useState<string | null>(null);
const [searchOpen, setSearchOpen] = useState(false);
const [query, setQuery] = useState("");
const [prevPathname, setPrevPathname] = useState(pathname);
const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
const navRef = useRef<HTMLElement>(null);
const searchInputRef = useRef<HTMLInputElement>(null);

// Close menus when the route changes. Done during render (not in an effect)
// so it doesn't trigger a cascading re-render.
if (pathname !== prevPathname) {
setPrevPathname(pathname);
setOpenMenu(null);
setMobileOpen(false);
setMobileSection(null);
setSearchOpen(false);
}

// Auth state
useEffect(() => {
const configured =
typeof hasSupabaseConfig === "function"
? (hasSupabaseConfig as () => boolean)()
: Boolean(hasSupabaseConfig);
if (!configured) return;

const supabase = getSupabaseBrowserClient();
if (!supabase) return;

supabase.auth.getUser().then(({ data }) => setUser(data.user ?? null));
const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
setUser(session?.user ?? null);
});
return () => sub.subscription.unsubscribe();
}, []);

// Escape + outside click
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

// Focus the search field when the search row opens
useEffect(() => {
if (searchOpen) searchInputRef.current?.focus();
}, [searchOpen]);

const handleSignOut = async () => {
const supabase = getSupabaseBrowserClient();
await supabase?.auth.signOut();
setUser(null);
router.push("/");
router.refresh();
};

const handleSearch = (e: React.FormEvent) => {
e.preventDefault();
const q = query.trim();
if (!q) return;
router.push(`${SEARCH_PATH}?q=${encodeURIComponent(q)}`);
setSearchOpen(false);
};

const toggleSearch = () => {
setSearchOpen((v) => !v);
setMobileOpen(false);
setOpenMenu(null);
};

const openWithIntent = (id: string) => {
if (closeTimer.current) clearTimeout(closeTimer.current);
setOpenMenu(id);
};
const closeWithDelay = () => {
if (closeTimer.current) clearTimeout(closeTimer.current);
closeTimer.current = setTimeout(() => setOpenMenu(null), 120);
};

const items: NavMenuItem[] = navMenuItems.filter(
(item: NavMenuItem) => user || !MEMBER_ONLY.has(item.id)
);

const isActive = (item: NavMenuItem) =>
item.sections.some((s) =>
s.links.some((l) => pathname === l.href || pathname.startsWith(l.href + "/"))
);

const triggerBase =
"flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600";

const iconButton =
"rounded-lg p-2 text-slate-700 transition-colors hover:bg-white/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600";

return (
<header
className="
sticky top-0 z-50 isolate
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
className="relative z-10 mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
>
<Link href="/" aria-label="Matchly home" className="shrink-0">
<Image
src="/images/matchly_pro.png"
alt="Matchly"
width={996}
height={237}
className="h-auto w-28 sm:w-32"
loading="eager"
/>
</Link>

{/* Desktop menu */}
<ul className="hidden items-center gap-1 md:flex">
{items.map((item) => {
const open = openMenu === item.id;
const active = isActive(item);

if (item.disabled) {
return (
<li key={item.id}>
<span
aria-disabled="true"
className={`${triggerBase} cursor-not-allowed text-slate-900`}
>
{item.label}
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
className={`flex gap-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-xl ${
item.panelWidth ?? "w-max"
}`}
>
{item.sections.map((section) => (
<div key={section.id} className="min-w-40 flex-1">
<p className="mb-2 text-sm font-semibold text-slate-900">
{section.label}
</p>
<ul className="space-y-0.5">
{section.links.map((link) => {
const current = pathname === link.href;
return (
<li key={link.href}>
<Link
href={link.href}
aria-current={current ? "page" : undefined}
className={`block rounded-md px-2 py-1.5 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-blue-600 ${
current
? "bg-blue-50 font-medium text-blue-700"
: "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
}`}
>
{link.label}
</Link>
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
<button
type="button"
onClick={handleSignOut}
className="rounded-lg px-3.5 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900"
>
Sign out
</button>
) : (
<>
<Link
href="/login"
className="rounded-lg px-3.5 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900"
>
Log in
</Link>
<Link
href="/subscribe"
className="
inline-flex items-center justify-center
rounded-lg
bg-linear-to-r from-blue-600 to-rose-500
px-5 py-2.5
text-sm font-semibold text-white
shadow-md shadow-rose-500/20
transition-all duration-300
hover:brightness-110 hover:shadow-lg
focus-visible:outline-2
focus-visible:outline-offset-2
focus-visible:outline-blue-600
"
>
Join Matchly
</Link>
</>
)}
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
<div id="site-search" className="relative z-10 border-t border-slate-200/60 px-4 py-3 sm:px-6 lg:px-8">
<form
role="search"
onSubmit={handleSearch}
className="mx-auto flex max-w-2xl items-center gap-2"
>
<label htmlFor="site-search-input" className="sr-only">
Search Matchly
</label>
<input
id="site-search-input"
ref={searchInputRef}
type="search"
value={query}
onChange={(e) => setQuery(e.target.value)}
placeholder="Search members, groups, events, coaches"
className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-2 focus:outline-blue-600/30"
/>
<button
type="submit"
className="rounded-lg bg-linear-to-r from-blue-600 to-rose-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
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
className="relative z-10 max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-slate-200 bg-white md:hidden"
>
<ul className="px-4 py-2">
{items.map((item) => {
const expanded = mobileSection === item.id;
const rowClass =
"flex w-full items-center justify-between py-3.5 text-left text-base font-medium";

return (
<li key={item.id} className="border-b border-slate-100 last:border-0">
{item.disabled ? (
<span aria-disabled="true" className={`${rowClass} text-slate-400`}>
{item.label}
</span>
) : (
<>
<button
type="button"
aria-expanded={expanded}
onClick={() => setMobileSection(expanded ? null : item.id)}
className={`${rowClass} text-slate-900`}
>
{item.label}
<Chevron open={expanded} />
</button>
{expanded && (
<div className="pb-3">
{item.sections.map((section) => (
<div key={section.id} className="mb-3 pl-2">
<p className="mb-1 text-sm font-semibold text-slate-500">
{section.label}
</p>
<ul>
{section.links.map((link) => (
<li key={link.href}>
<Link
href={link.href}
className="block rounded-md px-2 py-2 text-sm text-slate-700 hover:bg-slate-50"
>
{link.label}
</Link>
</li>
))}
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

<div className="flex gap-2 border-t border-slate-200 p-4">
{user ? (
    <>
 <Link
    href="/profile/me"
    className="flex-1 rounded-lg border border-slate-300 px-4 py-2.5 text-center text-sm font-medium text-slate-700 transition hover:bg-slate-50"
  >
    My Profile
  </Link>

  <Link
    href="/journey"
    className="flex-1 rounded-lg bg-linear-to-r from-blue-600 to-rose-500 px-4 py-2.5 text-center text-sm font-semibold text-white transition hover:brightness-110"
  >
    My Journey
  </Link>
<button
type="button"
onClick={handleSignOut}
className="flex-1 rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700"
>
Sign out
</button>
</>
) : (
<>
<Link
href="/login"
className="flex-1 rounded-lg border border-slate-300 px-4 py-2.5 text-center text-sm font-medium text-slate-700"
>
Log in
</Link>
<Link
href="/subscribe"
className="flex-1 rounded-lg bg-linear-to-r from-blue-600 to-rose-500 px-4 py-2.5 text-center text-sm font-semibold text-white"
>
Join Matchly
</Link>
</>
)}
</div>
</div>
)}
</header>
);
}