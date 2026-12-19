
"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
ArrowLeft,
CheckCircle2,
CreditCard,
Heart,
LockKeyhole,
ShieldCheck,
Sparkles,
} from "lucide-react";
import Navbar from "../../Components/Navbar";
import Footer from "../../Components/Footer";

type PlanKey = "free" | "premium";

const plans: Record<
PlanKey,
{
name: string;
price: number;
period: string;
description: string;
features: string[];
}
> = {
free: {
name: "Free Membership",
price: 0,
period: "forever",
description: "Start meeting people and exploring Matchly.",
features: [
"Create your dating profile",
"Browse member profiles",
"Explore free communities",
"Access selected dating resources",
],
},
premium: {
name: "Premium Membership",
price: 19.99,
period: "per month",
description: "Get personalized guidance throughout your dating journey.",
features: [
"Everything included with Free",
"Personal Matchly coach",
"Personalized dating guidance",
"Guided dating journey and milestones",
"Couple space and relationship goals",
"Premium learning resources",
],
},
};

function formatPrice(value: number) {
return new Intl.NumberFormat("en-US", {
style: "currency",
currency: "USD",
}).format(value);
}

function CheckoutContent() {
const router = useRouter();
const searchParams = useSearchParams();

const requestedPlan = searchParams.get("plan")?.toLowerCase();
const isValidPlan =
requestedPlan === "free" || requestedPlan === "premium";

const [selectedPlan] = useState<PlanKey>(
isValidPlan ? requestedPlan : "premium"
);

const plan = plans[selectedPlan];

const [fullName, setFullName] = useState("");
const [email, setEmail] = useState("");
const [processing, setProcessing] = useState(false);
const [complete, setComplete] = useState(false);
const [error, setError] = useState("");

const handleCheckout = (event: React.FormEvent<HTMLFormElement>) => {
event.preventDefault();

setError("");

if (!fullName.trim() || !email.trim()) {
setError("Please complete your name and email address.");
return;
}

setProcessing(true);

// Demo only: no payment, subscription, or information is saved.
setTimeout(() => {
setProcessing(false);
setComplete(true);
}, 700);
};

if (complete) {
return (
<main className="min-h-screen bg-linear-to-br from-blue-50 via-white to-rose-50">
<Navbar />

<section className="mx-auto flex min-h-[70vh] max-w-2xl items-center px-4 py-16">
<div className="w-full rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-xl sm:p-12">
<div className="mx-auto flex size-20 items-center justify-center rounded-full bg-green-100">
<CheckCircle2 className="size-10 text-green-600" />
</div>

<h1 className="mt-6 text-3xl font-bold text-slate-900">
Demo checkout complete!
</h1>

<p className="mt-4 leading-7 text-slate-600">
Thanks for exploring Matchly. This was a demonstration of the
checkout experience.
</p>

<div className="mt-6 rounded-2xl bg-slate-50 p-5 text-left">
<p className="text-sm text-slate-500">Selected membership</p>
<p className="mt-1 text-lg font-bold text-slate-900">
{plan.name}
</p>
<p className="mt-1 text-sm text-slate-600">
{formatPrice(plan.price)} / {plan.period}
</p>
</div>

<p className="mt-5 text-sm leading-6 text-slate-500">
No payment was taken, no subscription was created, and your
information was not saved.
</p>

<Link
href="/subscribe/premium"
className="mt-8 inline-flex min-h-12 items-center justify-center rounded-xl bg-linear-to-r from-blue-600 to-rose-500 px-7 py-3 font-semibold text-white transition hover:opacity-90"
>
Return to Memberships
</Link>
</div>
</section>

<Footer />
</main>
);
}

return (
<main className="min-h-screen bg-linear-to-br from-blue-50 via-white to-rose-50">
<Navbar />

<div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-14">
<Link
href="/subscribe/premium"
className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-blue-700"
>
<ArrowLeft className="size-4" />
Back to memberships
</Link>

<div className="mt-8 text-center">
<div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-linear-to-br from-blue-600 to-rose-500 text-white shadow-lg">
<Heart className="size-7" />
</div>

<p className="mt-5 text-sm font-bold uppercase tracking-[0.2em] text-rose-500">
Matchly Membership
</p>

<h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
Complete Your Membership
</h1>

<p className="mx-auto mt-3 max-w-xl text-slate-600">
You&apos;re one step closer to starting your journey with Matchly.
</p>
</div>

<div className="mt-10 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950">
<LockKeyhole className="mt-0.5 size-5 shrink-0" />
<div>
<p className="font-bold">Demonstration checkout</p>
<p className="mt-1">
Matchly payment processing is not connected yet. This page does
not request or collect card details, process payments, or create
subscriptions. Submitting the form only demonstrates the
checkout experience.
</p>
</div>
</div>

{error && (
<p
role="alert"
className="mt-5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800"
>
{error}
</p>
)}

<form
onSubmit={handleCheckout}
className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px]"
>
<div className="space-y-6">
<section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
<div className="flex items-center gap-3">
<div className="flex size-11 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
<Sparkles className="size-5" />
</div>

<div>
<h2 className="text-xl font-bold text-slate-900">
Your Membership
</h2>
<p className="text-sm text-slate-500">
Review your selected plan.
</p>
</div>
</div>

<div className="mt-6 rounded-2xl border border-blue-200 bg-linear-to-br from-blue-50 to-rose-50 p-5">
<div className="flex flex-wrap items-center justify-between gap-3">
<div>
<p className="text-sm font-semibold text-blue-700">
Selected plan
</p>
<h3 className="mt-1 text-2xl font-bold text-slate-900">
{plan.name}
</h3>
</div>

<div className="text-right">
<p className="text-2xl font-bold text-slate-900">
{formatPrice(plan.price)}
</p>
<p className="text-sm text-slate-500">{plan.period}</p>
</div>
</div>

<p className="mt-3 text-sm leading-6 text-slate-600">
{plan.description}
</p>

<div className="mt-5 space-y-3">
{plan.features.map((feature) => (
<div key={feature} className="flex items-start gap-3">
<CheckCircle2 className="mt-0.5 size-4 shrink-0 text-green-600" />
<span className="text-sm text-slate-700">
{feature}
</span>
</div>
))}
</div>
</div>

<Link
href="/subscribe/premium"
className="mt-5 inline-block text-sm font-semibold text-blue-700 hover:text-rose-600"
>
Change membership
</Link>
</section>

<section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
<div className="flex items-center gap-3">
<div className="flex size-11 items-center justify-center rounded-xl bg-rose-100 text-rose-600">
<Heart className="size-5" />
</div>

<div>
<h2 className="text-xl font-bold text-slate-900">
Your Information
</h2>
<p className="text-sm text-slate-500">
Enter your contact details for this demo.
</p>
</div>
</div>

<div className="mt-6 space-y-5">
<div>
<label
htmlFor="fullName"
className="text-sm font-semibold text-slate-700"
>
Full Name
</label>
<input
id="fullName"
name="fullName"
type="text"
autoComplete="name"
required
value={fullName}
onChange={(event) => setFullName(event.target.value)}
placeholder="Enter your full name"
className="mt-2 min-h-12 w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
/>
</div>

<div>
<label
htmlFor="email"
className="text-sm font-semibold text-slate-700"
>
Email Address
</label>
<input
id="email"
name="email"
type="email"
autoComplete="email"
required
value={email}
onChange={(event) => setEmail(event.target.value)}
placeholder="you@example.com"
className="mt-2 min-h-12 w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
/>
</div>
</div>

<p className="mt-4 text-xs leading-5 text-slate-500">
This demonstration does not save or transmit the information
entered above.
</p>
</section>

<section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
<div className="flex items-center gap-3">
<div className="flex size-11 items-center justify-center rounded-xl bg-purple-100 text-purple-700">
<CreditCard className="size-5" />
</div>

<div>
<h2 className="text-xl font-bold text-slate-900">
Payment Method
</h2>
<p className="text-sm text-slate-500">
Payment setup coming soon.
</p>
</div>
</div>

<div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center">
<ShieldCheck className="mx-auto size-9 text-slate-400" />

<h3 className="mt-3 font-bold text-slate-800">
Secure payment processing coming soon
</h3>

<p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
A payment provider will be connected here when Matchly is
ready to accept real membership payments. No card number,
expiration date, or security code is requested.
</p>

<div className="mt-5 flex flex-wrap justify-center gap-2">
{["Payment integration pending", "No charge today"].map(
(item) => (
<span
key={item}
className="rounded-full bg-white px-3 py-1.5 text-xs font-medium text-slate-600 shadow-sm"
>
{item}
</span>
)
)}
</div>
</div>
</section>
</div>

<aside className="h-fit rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:sticky lg:top-28">
<h2 className="text-xl font-bold text-slate-900">
Order Summary
</h2>

<div className="mt-6 flex items-start justify-between gap-4">
<div>
<p className="font-semibold text-slate-800">{plan.name}</p>
<p className="mt-1 text-sm text-slate-500">
{plan.period === "per month"
? "Monthly membership"
: "Free membership"}
</p>
</div>

<p className="font-bold text-slate-900">
{formatPrice(plan.price)}
</p>
</div>

<div className="my-6 border-t border-slate-200" />

<div className="space-y-3 text-sm">
<div className="flex justify-between text-slate-600">
<span>Subtotal</span>
<span>{formatPrice(plan.price)}</span>
</div>

<div className="flex justify-between text-slate-600">
<span>Discount</span>
<span>$0.00</span>
</div>

<div className="flex justify-between text-slate-600">
<span>Tax</span>
<span>Not calculated</span>
</div>
</div>

<div className="my-6 border-t border-slate-200" />

<div className="flex items-center justify-between">
<span className="font-bold text-slate-900">
{plan.price === 0 ? "Total" : "Total per month"}
</span>
<span className="text-2xl font-bold text-slate-900">
{formatPrice(plan.price)}
</span>
</div>

<p className="mt-2 text-xs leading-5 text-slate-500">
This is an example membership total. No payment will be
collected.
</p>

<button
type="submit"
disabled={processing}
className="mt-7 flex min-h-13 w-full items-center justify-center gap-2 rounded-xl bg-linear-to-r from-blue-600 to-rose-500 px-5 py-3 font-bold text-white shadow-md transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
>
{processing ? "Processing demo..." : "Complete Demo Checkout"}
</button>

<div className="mt-5 flex items-center justify-center gap-2 text-xs text-slate-500">
<LockKeyhole className="size-3.5" />
Demonstration only — no payment taken
</div>

<p className="mt-5 text-center text-xs leading-5 text-slate-500">
By continuing, you are testing a demonstration checkout.
This does not create a real membership or subscription.
</p>
</aside>
</form>
</div>

<Footer />
</main>
);
}

export default function CheckoutPage() {
return (
<Suspense
fallback={
<main className="min-h-screen bg-slate-50">
<Navbar />
<div className="mx-auto max-w-4xl px-4 py-24 text-center text-slate-600">
Loading checkout...
</div>
<Footer />
</main>
}
>
<CheckoutContent />
</Suspense>
);
}
