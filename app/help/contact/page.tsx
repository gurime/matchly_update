
"use client";

import { SubmitEvent, useState} from "react";
import Link from "next/link";
import Navbar from "../../Components/Navbar";
import Footer from "../../Components/Footer";
import {
getSupabaseBrowserClient,
hasSupabaseConfig,
} from "../../utils/supabase/client";
import { Loader } from "lucide-react";
import toast from "react-hot-toast";

const inquiryTypes = [
"General Question",
"Account Assistance",
"Membership & Billing",
"Technical Support",
"Dating Coaching",
"Workshops & Events",
"Safety Concern",
"Feedback or Suggestion",
"Other",
];

export default function Contact() {
const [form, setForm] = useState({
name: "",
email: "",
category: "General Question",
subject: "",
message: "",
website: "",
});

const [submitting, setSubmitting] = useState(false);
const [success, setSuccess] = useState("");
const [error, setError] = useState("");

function updateField(
field: keyof typeof form,
value: string
) {
setForm((current) => ({
...current,
[field]: value,
}));
}

async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
event.preventDefault();

setSuccess("");
setError("");

// Basic honeypot spam check.
if (form.website.trim()) {
toast(
"Your message has been submitted. Thank you for contacting Matchli."
);
return;
}

if (!hasSupabaseConfig()) {
toast(
"The contact service is not configured yet. Please try again later."
);
return;
}

setSubmitting(true);

try {
const supabase = getSupabaseBrowserClient();

const { error: insertError } = await supabase
.from("contact_messages")
.insert({
name: form.name.trim(),
email: form.email.trim().toLowerCase(),
category: form.category,
subject: form.subject.trim(),
message: form.message.trim(),
});

if (insertError) {
throw insertError;
}

toast(
"Thank you for contacting Matchli! Your message has been received."
);

setForm({
name: "",
email: "",
category: "General Question",
subject: "",
message: "",
website: "",
});
} catch (err) {
console.error("Contact form submission failed:", err);

toast(
"We couldn't submit your message. Please check your information and try again."
);
} finally {
setSubmitting(false);
}
}

return (
<>
<Navbar />

<main className="bg-white text-slate-800">
{/* Hero */}
<section className="bg-linear-to-br from-blue-50 via-white to-rose-50 px-6 py-20 text-center sm:py-24">
<div className="mx-auto max-w-3xl">
<span className="text-sm font-bold uppercase tracking-widest text-blue-600">
Matchli Support
</span>

<h1 className="mt-5 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
We&apos;d Love to
<span className="block bg-linear-to-r from-blue-600 to-rose-500 bg-clip-text text-transparent">
Hear From You.
</span>
</h1>

<p className="mt-6 text-lg leading-8 text-slate-600">
Have a question, need assistance, or want to share feedback?
Send us a message and we&apso;ll be glad to hear from you.
</p>
</div>
</section>

{/* Contact form */}
<section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
<div>
<span className="text-sm font-bold uppercase tracking-widest text-rose-500">
Get in Touch
</span>

<h2 className="mt-4 text-3xl font-bold text-slate-900">
How Can We Help?
</h2>

<p className="mt-5 leading-8 text-slate-600">
Whether you have a question about your account, membership,
coaching, or the Matchli experience, use the form to tell us
how we can assist.
</p>

<div className="mt-10 space-y-6">
<div className="flex gap-4">
<div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-xl">
✉
</div>
<div>
<h3 className="font-bold text-slate-900">
General Inquiries
</h3>
<p className="mt-1 text-sm leading-6 text-slate-600">
Questions about Matchli, your account, or our services.
</p>
</div>
</div>

<div className="flex gap-4">
<div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-xl">
🛡️
</div>
<div>
<h3 className="font-bold text-slate-900">
Safety Concerns
</h3>
<p className="mt-1 text-sm leading-6 text-slate-600">
For immediate danger, contact local emergency services.
A contact form is not an emergency reporting service.
</p>
<Link
href="/help/safety"
className="mt-2 inline-block text-sm font-semibold text-blue-700 hover:text-rose-600"
>
Visit our Safety Center →
</Link>
</div>
</div>

<div className="flex gap-4">
<div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-xl">
❓
</div>
<div>
<h3 className="font-bold text-slate-900">
Common Questions
</h3>
<p className="mt-1 text-sm leading-6 text-slate-600">
You may find an answer in our frequently asked questions.
</p>
<Link
href="/help/faq"
className="mt-2 inline-block text-sm font-semibold text-blue-700 hover:text-rose-600"
>
Browse FAQs →
</Link>
</div>
</div>
</div>
</div>

{/* Form */}
<div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-xl sm:p-9">
<h2 className="text-2xl font-bold text-slate-900">
Send Us a Message
</h2>

<p className="mt-2 text-sm leading-6 text-slate-500">
Complete the form below. Fields marked with * are required.
</p>

<form onSubmit={handleSubmit} className="mt-8 space-y-6">
{/* Honeypot field */}
<div
aria-hidden="true"
className="absolute left-[-9999px] h-px w-px overflow-hidden"
>
<label htmlFor="website">Website</label>
<input
id="website"
name="website"
type="text"
tabIndex={-1}
autoComplete="off"
value={form.website}
onChange={(event) =>
updateField("website", event.target.value)
}
/>
</div>

<div className="grid gap-6 sm:grid-cols-2">
<div>
<label
htmlFor="name"
className="mb-2 block text-sm font-semibold text-slate-700"
>
Your Name *
</label>
<input
id="name"
name="name"
type="text"
autoComplete="name"
required
maxLength={100}
value={form.name}
onChange={(event) =>
updateField("name", event.target.value)
}
placeholder="Enter your name"
className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
/>
</div>

<div>
<label
htmlFor="email"
className="mb-2 block text-sm font-semibold text-slate-700"
>
Email Address *
</label>
<input
id="email"
name="email"
type="email"
autoComplete="email"
required
maxLength={254}
value={form.email}
onChange={(event) =>
updateField("email", event.target.value)
}
placeholder="you@example.com"
className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
/>
</div>
</div>

<div>
<label
htmlFor="category"
className="mb-2 block text-sm font-semibold text-slate-700"
>
What Can We Help You With? *
</label>
<select
id="category"
name="category"
required
value={form.category}
onChange={(event) =>
updateField("category", event.target.value)
}
className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
>
{inquiryTypes.map((type) => (
<option key={type} value={type}>
{type}
</option>
))}
</select>
</div>

<div>
<label
htmlFor="subject"
className="mb-2 block text-sm font-semibold text-slate-700"
>
Subject *
</label>
<input
id="subject"
name="subject"
type="text"
required
minLength={3}
maxLength={150}
value={form.subject}
onChange={(event) =>
updateField("subject", event.target.value)
}
placeholder="What is your message about?"
className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
/>
</div>

<div>
<label
htmlFor="message"
className="mb-2 block text-sm font-semibold text-slate-700"
>
Your Message *
</label>
<textarea
id="message"
name="message"
required
minLength={10}
maxLength={5000}
rows={6}
value={form.message}
onChange={(event) =>
updateField("message", event.target.value)
}
placeholder="Tell us how we can help..."
className="w-full resize-y rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
/>
<p className="mt-2 text-right text-xs text-slate-400">
{form.message.length}/5000 characters
</p>
</div>

{error && (
<div
role="alert"
className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
>
{error}
</div>
)}

{success && (
<div
role="status"
className="rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700"
>
{success}
</div>
)}

<p className="text-xs leading-6 text-slate-500">
Please don&apos;t include passwords, financial information, or
other sensitive personal information in your message.
See our{" "}
<Link
href="/privacy"
className="font-semibold text-blue-700 hover:underline"
>
Privacy Policy
</Link>
{" "}for information about how submitted information is handled.
</p>

<button
type="submit"
disabled={submitting}
className="flex w-full items-center justify-center gap-2 rounded-full bg-linear-to-r from-blue-600 to-rose-500 px-8 py-4 font-semibold text-white shadow-md transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
>
{submitting ? (
<>
<Loader />
<span>Sending Message...</span>
</>
) : (
"Submit Message"
)}
</button>
</form>
</div>
</section>
</main>

<Footer />
</>
);
}
