
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
getSupabaseBrowserClient,
hasSupabaseConfig,
} from "../utils/supabase/client";

type Mode = "signup" | "login";

const AFTER_AUTH_PATH = "/community/groups";

const inputClass =
"w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-2 focus:outline-blue-600/30";

export default function AuthForm({
initialMode = "signup",
}: {
initialMode?: Mode;
}) {
const router = useRouter();

const [mode, setMode] = useState<Mode>(initialMode);
const [firstName, setFirstName] = useState("");
const [lastName, setLastName] = useState("");
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [loading, setLoading] = useState(false);
const [error, setError] = useState<string | null>(null);
const [notice, setNotice] = useState<string | null>(null);

const switchMode = (next: Mode) => {
setMode(next);
setError(null);
setNotice(null);
};

const getClient = () => {
const configured =
typeof hasSupabaseConfig === "function"
? hasSupabaseConfig()
: Boolean(hasSupabaseConfig);

if (!configured) return null;

return getSupabaseBrowserClient() ?? null;
};

const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
e.preventDefault();

setError(null);
setNotice(null);

const supabase = getClient();

if (!supabase) {
setError(
"Sign in isn't available right now. Please try again later."
);
return;
}

setLoading(true);

try {
if (mode === "signup") {
const { data, error } = await supabase.auth.signUp({
email: email.trim(),
password,
options: {
data: {
first_name: firstName.trim(),
last_name: lastName.trim(),
},
emailRedirectTo: `${window.location.origin}${AFTER_AUTH_PATH}`,
},
});

if (error) {
setError(error.message);
} else if (data.session) {
router.push(AFTER_AUTH_PATH);
router.refresh();
} else {
setNotice(
"Check your email to confirm your account, then come back and log in."
);
}
} else {
const { error } = await supabase.auth.signInWithPassword({
email: email.trim(),
password,
});

if (error) {
setError(error.message);
} else {
router.push(AFTER_AUTH_PATH);
router.refresh();
}
}
} catch {
setError("Something went wrong. Please try again.");
} finally {
setLoading(false);
}
};

const tabClass = (active: boolean) =>
`flex-1 rounded-lg px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
active
? "bg-white text-slate-900 shadow-sm"
: "text-slate-600 hover:text-slate-900"
}`;

const freeFeatures = [
"Create and personalize your Matchly profile",
"Browse member profiles",
"Send up to 10 Shoutouts per day",
"Match and chat with mutual connections",
"Explore and join free communities",
"Participate in community conversations",
"Receive match and activity notifications",
];

const premiumFeatures = [
"Everything included in Free Membership",
"Unlimited Shoutouts and connections",
"See who's interested in you",
"Advanced search and compatibility filters",
"Create and manage your own communities",
"Love Music: personalized music recommendations",
"Personal Matchly dating coach and guidance",
"Exclusive dating workshops and virtual events",
"Personalized dating journey with relationship milestones",
"Private couples space to connect and grow together",
"Matchly-sponsored dates and experiences at eligible milestones",
"Ongoing relationship guidance as your connection grows",
];

return (
<div className="w-full space-y-6">

{/* Membership introduction */}
<div className="text-center">
<span className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold tracking-wide text-blue-700">
YOUR DATING JOURNEY STARTS HERE
</span>

<p className="bg-linear-to-r from-blue-600 to-rose-500 bg-clip-text text-transparent text-3xl font-bold tracking-tight sm:text-4xl">
Find connection. 
<span className="text-slate-300 px-4">|</span>

<span className=" bg-linear-to-r from-blue-600 to-rose-500 bg-clip-text text-transparent">
Grow together.
</span>
</p>

<p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-600 sm:text-base">
Whether you&lsquo;re exploring new connections or looking for
guidance along the way, Matchly gives you a place to begin.
</p>
</div>

{/* Membership cards */}
<div className="grid gap-5 lg:grid-cols-2">

{/* Free membership */}
<section className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
<div>
<div className="flex items-center justify-between">
<h2 className="text-lg font-bold text-slate-900">
Free Membership
</h2>

<span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
Get started
</span>
</div>

<p className="mt-2 text-sm text-slate-600">
Start exploring Matchly and meet people at your own pace.
</p>

<div className="mt-5">
<span className="text-4xl font-bold tracking-tight text-slate-900">
$0
</span>
<span className="ml-1 text-sm text-slate-500">
/ forever
</span>
</div>
</div>

<div className="my-5 border-t border-slate-100" />

<p className="mb-4 text-sm font-semibold text-slate-800">
Included with your free account:
</p>

<ul className="flex-1 space-y-3">
{freeFeatures.map((feature) => (
<li key={feature} className="flex items-start gap-2.5">
<span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
<svg
width="13"
height="13"
viewBox="0 0 20 20"
fill="none"
aria-hidden="true"
>
<path
d="m4 10 4 4 8-8"
stroke="currentColor"
strokeWidth="2"
strokeLinecap="round"
strokeLinejoin="round"
/>
</svg>
</span>

<span className="text-sm text-slate-600">
{feature}
</span>
</li>
))}
</ul>

<button
type="button"
onClick={() => switchMode("signup")}
className="
mt-7 w-full rounded-xl border border-slate-300
bg-white px-5 py-3 text-sm font-semibold text-slate-800
transition hover:border-blue-400 hover:bg-blue-50
focus-visible:outline-2 focus-visible:outline-offset-2
focus-visible:outline-blue-600
"
>
Create Free Account
</button>
</section>

{/* Premium membership */}
<section className="relative flex flex-col overflow-hidden rounded-2xl border border-blue-300 bg-white p-6 shadow-lg shadow-blue-900/10">

{/* Decorative background */}
<div className="pointer-events-none absolute right-0 top-0 h-36 w-36 rounded-full bg-rose-200/40 blur-3xl" />
<div className="pointer-events-none absolute bottom-0 left-0 h-36 w-36 rounded-full bg-blue-200/40 blur-3xl" />

<div className="relative">
<div className="flex items-center justify-between gap-2">
<h2 className="text-lg font-bold text-slate-900">
Matchly Premium
</h2>

<span className="rounded-full bg-linear-to-r from-blue-600 to-rose-500 px-3 py-1 text-xs font-semibold text-white">
Premium
</span>
</div>

<p className="mt-2 text-sm text-slate-600">
More than dating. Get personalized guidance throughout
your journey.
</p>

<div className="mt-5">
<span className="text-4xl font-bold tracking-tight text-slate-900">
Premium
</span>
<p className="mt-1 text-sm text-slate-500">
Subscription membership
</p>
</div>
</div>

<div className="relative my-5 border-t border-slate-200" />

<p className="relative mb-4 text-sm font-semibold text-slate-800">
Everything in Free, plus:
</p>

<ul className="relative flex-1 space-y-3">
{premiumFeatures.map((feature) => (
<li key={feature} className="flex items-start gap-2.5">
<span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-700">
<svg
width="13"
height="13"
viewBox="0 0 20 20"
fill="none"
aria-hidden="true"
>
<path
d="m4 10 4 4 8-8"
stroke="currentColor"
strokeWidth="2"
strokeLinecap="round"
strokeLinejoin="round"
/>
</svg>
</span>

<span className="text-sm text-slate-700">
{feature}
</span>
</li>
))}
</ul>

<button
type="button"
onClick={() => {
router.push("/subscribe/premium");
}}
className="
relative mt-7 w-full rounded-xl
bg-linear-to-r from-blue-600 to-rose-500
px-5 py-3 text-sm font-semibold text-white
shadow-md shadow-rose-500/20
transition hover:brightness-110 hover:shadow-lg
focus-visible:outline-2 focus-visible:outline-offset-2
focus-visible:outline-blue-600
"
>
Explore Premium
</button>

<p className="relative mt-3 text-center text-xs text-slate-500">
Upgrade when you&apos;re ready.
</p>
</section>
</div>

{/* Authentication form */}
<div
id="account"
className="mx-auto w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/5 sm:p-8"
>
<div
role="tablist"
aria-label="Sign up or log in"
className="mb-6 flex gap-1 rounded-xl bg-slate-100 p-1"
>
<button
type="button"
role="tab"
id="tab-signup"
aria-selected={mode === "signup"}
aria-controls="auth-panel"
onClick={() => switchMode("signup")}
className={tabClass(mode === "signup")}
>
Sign up
</button>

<button
type="button"
role="tab"
id="tab-login"
aria-selected={mode === "login"}
aria-controls="auth-panel"
onClick={() => switchMode("login")}
className={tabClass(mode === "login")}
>
Log in
</button>
</div>

<form
id="auth-panel"
role="tabpanel"
aria-labelledby={mode === "signup" ? "tab-signup" : "tab-login"}
onSubmit={handleSubmit}
className="space-y-4"
>
<div>
<h2 className="text-xl font-semibold text-slate-900">
{mode === "signup"
? "Create your free account"
: "Welcome back"}
</h2>

<p className="mt-1 text-sm text-slate-600">
{mode === "signup"
? "Join Matchly and start exploring."
: "Log in to pick up where you left off."}
</p>
</div>

{mode === "signup" && (
<div>
<label
htmlFor="first-name"
className="mb-1.5 block text-sm font-medium text-slate-700"
>
First Name
</label>

<input
id="first-name"
type="text"
required
autoComplete="given-name"
value={firstName}
onChange={(e) => setFirstName(e.target.value)}
className={inputClass}
/>


<label
htmlFor="first-name"
className="mb-1.5 block text-sm font-medium text-slate-700"
>
Last Name
</label>
<input
id="last-name"
type="text"
required
autoComplete="given-name"
value={lastName}
onChange={(e) => setLastName(e.target.value)}
className={inputClass}
/>
</div>
)}

<div>
<label
htmlFor="email"
className="mb-1.5 block text-sm font-medium text-slate-700"
>
Email
</label>

<input
id="email"
type="email"
required
autoComplete="email"
value={email}
onChange={(e) => setEmail(e.target.value)}
className={inputClass}
/>
</div>

<div>
<label
htmlFor="password"
className="mb-1.5 block text-sm font-medium text-slate-700"
>
Password
</label>

<input
id="password"
type="password"
required
minLength={mode === "signup" ? 8 : undefined}
autoComplete={
mode === "signup" ? "new-password" : "current-password"
}
value={password}
onChange={(e) => setPassword(e.target.value)}
className={inputClass}
/>

{mode === "signup" && (
<p className="mt-1.5 text-xs text-slate-500">
At least 8 characters.
</p>
)}
</div>

{error && (
<p
role="alert"
className="rounded-lg bg-rose-50 px-4 py-2.5 text-sm text-rose-700"
>
{error}
</p>
)}

{notice && (
<p
role="status"
className="rounded-lg bg-blue-50 px-4 py-2.5 text-sm text-blue-800"
>
{notice}
</p>
)}

<button
type="submit"
disabled={loading}
className="
w-full rounded-lg bg-linear-to-r from-blue-600 to-rose-500
px-5 py-3 text-sm font-semibold text-white
shadow-md shadow-rose-500/20 transition-all
hover:brightness-110
focus-visible:outline-2 focus-visible:outline-offset-2
focus-visible:outline-blue-600
disabled:cursor-not-allowed disabled:opacity-60
"
>
{loading
? "One moment…"
: mode === "signup"
? "Create Free Account"
: "Log in"}
</button>

<p className="text-center text-sm text-slate-600">
{mode === "signup"
? "Already have an account? "
: "New to Matchly? "}

<button
type="button"
onClick={() =>
switchMode(mode === "signup" ? "login" : "signup")
}
className="font-semibold text-blue-700 hover:underline"
>
{mode === "signup" ? "Log in" : "Sign up"}
</button>
</p>
</form>
</div>

{/* Closing reassurance */}
<p className="text-center text-xs leading-5 text-slate-500">
Start with a free account. Explore Premium whenever you&apos;re ready
for more personalized support.
</p>
</div>
);
}
