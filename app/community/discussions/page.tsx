"use client";

import { useState } from "react";
import Navbar from "@/app/Components/Navbar";
import Footer from "@/app/Components/Footer";
import { MessageCircle, Heart, Send, Sparkles } from "lucide-react";
import Link from "next/link";

export type Topic = {
id: number;
slug: string;
tag: string;
prompt: string;
replies: number;
likes: number;
sparks: number;
};

export const initialTopics: Topic[] = [
{
id: 1,
slug: "first-date-green-flags",
tag: "First Dates",
prompt: "What is one green flag you notice right away on a first date?",
replies: 24,
likes: 41,
sparks: 10,
},
{
id: 2,
slug: "low-pressure-first-date-spots",
tag: "Date Ideas",
prompt: "What's your favorite low-pressure first date spot?",
replies: 19,
likes: 29,
sparks: 20,
},
{
id: 3,
slug: "talking-about-relationship-goals",
tag: "Relationship Goals",
prompt: "How early do you like to talk about what you're looking for?",
replies: 31,
likes: 53,
sparks: 15,
},
{
id: 4,
slug: "milestone-dinner-dream-spots",
tag: "Date Perks",
prompt: "If Matchli covers your next milestone dinner, where are you going?",
replies: 14,
likes: 37,
sparks: 22,
},
];

function toSlug(text: string) {
return text
.toLowerCase()
.replace(/[^a-z0-9\s-]/g, "")
.trim()
.replace(/\s+/g, "-");
}

export default function Discussions() {
const [topics, setTopics] = useState<Topic[]>(initialTopics);
const [draft, setDraft] = useState("");

const addTopic = (e: React.FormEvent) => {
e.preventDefault();
const trimmed = draft.trim();
if (!trimmed) return;
setTopics((prev) => [
{
id: Date.now(),
slug: `${toSlug(trimmed)}-${Date.now()}`,
tag: "Community Prompt",
prompt: trimmed,
replies: 0,
likes: 0,
sparks: 0,
},
...prev,
]);
setDraft("");
};

return (
<>
<Navbar />

<main className="min-h-screen bg-slate-50 pb-20 text-slate-900">
{/* Header */}
<section className="border-b border-slate-200 bg-linear-to-br from-blue-50 via-purple-50 to-rose-50">
<div className="mx-auto max-w-4xl px-6 py-14">
<span className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-white px-4 py-1.5 text-sm font-semibold text-rose-600">
<MessageCircle className="h-4 w-4" aria-hidden="true" />
Guided Discussions
</span>
<h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
Conversations That Matter
</h1>
<p className="mt-3 max-w-2xl text-slate-600">
Share your perspective on curated dating prompts and connect with
members who think like you—no endless feeds, just real
conversation.
</p>
</div>
</section>

{/* Topics */}
<section className="mx-auto max-w-4xl px-6 pt-10">
<form onSubmit={addTopic} className="mb-8 flex gap-2">
<input
type="text"
value={draft}
onChange={(e) => setDraft(e.target.value)}
placeholder="Suggest a dating prompt for the community..."
className="min-w-0 flex-1 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm focus:border-blue-600 focus:outline-none"
/>
<button
type="submit"
className="inline-flex items-center gap-1.5 rounded-xl bg-linear-to-r from-blue-600 to-rose-500 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:brightness-110"
>
<Send className="h-4 w-4" aria-hidden="true" />
Post
</button>
</form>

<div className="space-y-4">
{topics.map((topic) => (
<article
key={topic.id}
className="rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:border-blue-200"
>
<Link
href={`/community/discussions/${encodeURIComponent(topic.slug)}`}
className="block p-6"
>
<span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
{topic.tag}
</span>
<h2 className="mt-3 text-lg font-semibold text-slate-900">
{topic.prompt}
</h2>
<div className="mt-4 flex items-center gap-5 text-xs font-medium text-slate-500">
<span className="inline-flex items-center gap-1.5">
<MessageCircle
className="h-4 w-4 text-blue-600"
aria-hidden="true"
/>
{topic.replies} replies
</span>
<span className="inline-flex items-center gap-1.5">
<Heart
className="h-4 w-4 text-rose-500"
aria-hidden="true"
/>
{topic.likes} likes
</span>
<span className="inline-flex items-center gap-1.5">
<Sparkles
className="h-4 w-4 text-violet-500"
aria-hidden="true"
/>
{topic.sparks} Sparks
</span>
</div>
</Link>
</article>
))}
</div>
</section>
</main>

<Footer />
</>
);
}