"use client";

import { Suspense, useState } from "react";
import type { FormEvent, InputHTMLAttributes } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, CheckCircle2, CreditCard, LockKeyhole } from "lucide-react";
import Navbar from "../../Components/Navbar";
import Footer from "../../Components/Footer";

type Product = {
name: string;
price: number;
billing: string; // shown next to the price
description: string;
};

const products = {
free: { name: "Free Membership", price: 0, billing: "forever", description: "Start meeting people and exploring Matchly." },
premium: { name: "Premium Membership", price: 19.99, billing: "per month", description: "Personalized guidance throughout your dating journey." },
coach: { name: "Matchly Coach Partner", price: 50, billing: "per hour", description: "Join the Matchly coaching network." },
coaching: { name: "One-on-One Coaching", price: 25, billing: "one-time", description: "An individual session with a Matchly coach." },
"profile-review": { name: "Dating Profile Review", price: 15, billing: "one-time", description: "Feedback on your bio, photos and profile." },
assessment: { name: "Dating Assessment", price: 10, billing: "one-time", description: "Explore your goals and get next steps." },
relationship: { name: "Relationship Session", price: 25, billing: "one-time", description: "Coaching on communication and relationship goals." },
} satisfies Record<string, Product>;

type ProductKey = keyof typeof products;

const money = (value: number) =>
new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);

const digits = (value: string, max: number) => value.replace(/\D/g, "").slice(0, max);

function Field({
label,
...props
}: { label: string } & InputHTMLAttributes<HTMLInputElement>) {
return (
<label className="block text-sm font-semibold text-slate-700">
{label}
<input
required
{...props}
className="mt-2 min-h-12 w-full rounded-xl border border-slate-300 px-4 py-3 font-normal text-slate-900 outline-none placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
/>
</label>
);
}

function CheckoutContent() {
const requested = useSearchParams().get("plan") ?? "";
const key: ProductKey = Object.hasOwn(products, requested)
? (requested as ProductKey)
: "premium";
const product = products[key];
const paid = product.price > 0;

const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [card, setCard] = useState("");
const [expiry, setExpiry] = useState("");
const [cvc, setCvc] = useState("");
const [status, setStatus] = useState<"idle" | "processing" | "done">("idle");
const [error, setError] = useState("");

// Pretend payment: nothing is sent or saved.
const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
e.preventDefault();

// Only the test card is accepted, so a real card is never used here.
if (paid && card !== "4242424242424242") {
setError("Card declined. Use the test card 4242 4242 4242 4242.");
return;
}

setError("");
setStatus("processing");
setTimeout(() => {
setCard("");
setExpiry("");
setCvc("");
setStatus("done");
}, 1500);
};

if (status === "done") {
return (
<section className="mx-auto max-w-xl px-4 py-20">
<div className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-xl">
<CheckCircle2 className="mx-auto size-16 text-green-600" />
<h1 className="mt-5 text-3xl font-bold text-slate-900">
{paid ? "Payment successful" : "You're all set"}
</h1>
<p className="mt-3 text-slate-600">
{product.name}, {money(product.price)} {product.billing}
</p>
<p className="mt-2 text-sm text-slate-500">Thank you, {name}.</p>
<p className="mt-4 text-xs text-slate-500">Test mode: no money was taken.</p>
<Link
href="/subscribe/premium"
className="mt-8 inline-block rounded-xl bg-linear-to-r from-blue-600 to-rose-500 px-7 py-3 font-semibold text-white"
>
Return to Memberships
</Link>
</div>
</section>
);
}

return (
<div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
<Link
href="/subscribe/premium"
className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-blue-700"
>
<ArrowLeft className="size-4" />
Back to memberships
</Link>

<h1 className="mt-6 text-3xl font-bold text-slate-900">Checkout</h1>

<form onSubmit={handleSubmit} className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
<div className="space-y-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
<Field label="Full name" value={name} autoComplete="name" onChange={(e) => setName(e.target.value)} />
<Field label="Email address" type="email" value={email} autoComplete="email" onChange={(e) => setEmail(e.target.value)} />

{paid && (
<>
<h2 className="flex items-center gap-2 pt-3 text-xl font-bold text-slate-900">
<CreditCard className="size-5 text-blue-600" />
Payment details
</h2>
<p className="rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-900">
Test mode. Use card 4242 4242 4242 4242, any future date and any CVC.
</p>
<Field
label="Card number"
inputMode="numeric"
autoComplete="off"
placeholder="4242 4242 4242 4242"
value={card.replace(/(.{4})(?=.)/g, "$1 ")}
onChange={(e) => setCard(digits(e.target.value, 16))}
/>
<div className="grid grid-cols-2 gap-4">
<Field
label="Expiry (MM/YY)"
inputMode="numeric"
autoComplete="off"
placeholder="12/30"
pattern="(0[1-9]|1[0-2])/[0-9]{2}"
value={expiry.length > 2 ? `${expiry.slice(0, 2)}/${expiry.slice(2)}` : expiry}
onChange={(e) => setExpiry(digits(e.target.value, 4))}
/>
<Field
label="CVC"
inputMode="numeric"
autoComplete="off"
placeholder="123"
minLength={3}
value={cvc}
onChange={(e) => setCvc(digits(e.target.value, 4))}
/>
</div>
</>
)}

{error && (
<p role="alert" className="text-sm font-semibold text-rose-700">
{error}
</p>
)}
</div>

<aside className="h-fit rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
<h2 className="text-xl font-bold text-slate-900">Order summary</h2>
<p className="mt-5 font-semibold text-slate-800">{product.name}</p>
<p className="mt-1 text-sm text-slate-500">{product.description}</p>

<div className="mt-5 flex items-baseline justify-between border-t border-slate-200 pt-5">
<span className="font-bold text-slate-900">Total</span>
<span>
<span className="text-2xl font-bold text-slate-900">{money(product.price)}</span>
<span className="ml-1 text-sm text-slate-500">{product.billing}</span>
</span>
</div>

<button
type="submit"
disabled={status === "processing"}
className="mt-6 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-linear-to-r from-blue-600 to-rose-500 font-bold text-white disabled:opacity-60"
>
<LockKeyhole className="size-4" />
{status === "processing"
? "Processing..."
: paid
? `Pay ${money(product.price)}`
: "Create free membership"}
</button>
</aside>
</form>
</div>
);
}

export default function CheckoutPage() {
return (
<main className="min-h-screen bg-linear-to-br from-blue-50 via-white to-rose-50">
<Navbar />
<Suspense fallback={<p className="py-24 text-center text-slate-600">Loading checkout...</p>}>
<CheckoutContent />
</Suspense>
<Footer />
</main>
);
}