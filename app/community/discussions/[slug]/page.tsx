"use client";

import { Suspense, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import Navbar from "@/app/Components/Navbar";
import Footer from "@/app/Components/Footer";
import {
ArrowLeft,
Heart,
MessageCircle,
Send,
Sparkles,
} from "lucide-react";
import { initialTopics } from "../page";

type Reply = {
id: number;
author: string;
body: string;
time: string;
};

const starterReplies: Reply[] = [
{
id: 1,
author: "Jordan M.",
body: "When they actually ask follow-up questions and put their phone away during dinner.",
time: "2h ago",
},
{
id: 2,
author: "Maya L.",
body: "How they treat the server or barista tells you a lot right away!",
time: "5h ago",
},
];

function DiscussionDetailContent() {
const params = useParams();
const slug = decodeURIComponent(String(params?.slug ?? ""));
const topic = initialTopics.find((t) => t.slug === slug);

const [likes, setLikes] = useState(topic?.likes ?? 0);
const [liked, setLiked] = useState(false);
const [sparks, setSparks] = useState(topic?.sparks ?? 0);
const [sparked, setSparked] = useState(false);

const [replies, setReplies] = useState<Reply[]>(starterReplies);
const [draft, setDraft] = useState("");

const handleReply = (e: React.FormEvent) => {
e.preventDefault();
const trimmed = draft.trim();
if (!trimmed) return;

setReplies((prev) => [
{ id: Date.now(), author: "You", body: trimmed, time: "Just now" },
...prev,
]);
setDraft("");
};

if (!topic) {
return (
<main className="mx-auto max-w-3xl px-6 py-20 text-center">
<h1 className="text-2xl font-bold text-slate-900">
Discussion not found
</h1>
<p className="mt-2 text-slate-600">
This prompt may have been moved or doesn&apos;t exist yet.
</p>
<Link
href="/community/discussions"
className="mt-6 inline-flex items-center gap-2 rounded-xl bg-linear-to-r from-blue-600 to-rose-500 px-5 py-2.5 text-sm font-semibold text-white"
>
<ArrowLeft className="h-4 w-4" aria-hidden="true" />
Back to Discussions
</Link>
</main>
);
}

return (
<main className="min-h-screen bg-slate-50 pb-20 text-slate-900">
<section className="border-b border-slate-200 bg-linear-to-br from-blue-50 via-purple-50 to-rose-50">
<div className="mx-auto max-w-3xl px-6 py-12">
<Link
href="/community/discussions"
className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:underline"
>
<ArrowLeft className="h-4 w-4" aria-hidden="true" />
Back to Discussions
</Link>

<div className="mt-5">
<span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
{topic.tag}
</span>
</div>

<h1 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
{topic.prompt}
</h1>

<div className="mt-5 flex flex-wrap items-center gap-3">
<span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-600">
<MessageCircle
className="h-4 w-4 text-blue-600"
aria-hidden="true"
/>
{replies.length} replies
</span>

<button
type="button"
onClick={() => {
setLiked((v) => !v);
setLikes((n) => (liked ? n - 1 : n + 1));
}}
className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
liked
? "border-rose-300 bg-rose-50 text-rose-600"
: "border-slate-200 bg-white text-slate-600 hover:bg-slate-100"
}`}
>
<Heart className="h-4 w-4 text-rose-500" aria-hidden="true" />
{likes} likes
</button>

<button
type="button"
onClick={() => {
setSparked((v) => !v);
setSparks((n) => (sparked ? n - 1 : n + 1));
}}
className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
sparked
? "border-violet-300 bg-violet-50 text-violet-600"
: "border-slate-200 bg-white text-slate-600 hover:bg-slate-100"
}`}
>
<Sparkles
className="h-4 w-4 text-violet-500"
aria-hidden="true"
/>
{sparks} Sparks
</button>
</div>
</div>
</section>

<section className="mx-auto max-w-3xl px-6 pt-10">
<form onSubmit={handleReply} className="mb-8 flex gap-2">
<input
type="text"
value={draft}
onChange={(e) => setDraft(e.target.value)}
placeholder="Share your answer..."
className="min-w-0 flex-1 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm focus:border-blue-600 focus:outline-none"
/>
<button
type="submit"
className="inline-flex items-center gap-1.5 rounded-xl bg-linear-to-r from-blue-600 to-rose-500 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:brightness-110"
>
<Send className="h-4 w-4" aria-hidden="true" />
Reply
</button>
</form>

<div className="space-y-4">
{replies.map((reply) => (
<article
key={reply.id}
className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
>
<div className="flex items-center justify-between text-xs text-slate-500">
<span className="font-semibold text-slate-900">
{reply.author}
</span>
<span>{reply.time}</span>
</div>
<p className="mt-2 text-sm leading-6 text-slate-700">
{reply.body}
</p>
</article>
))}
</div>
</section>
</main>
);
}

function DiscussionFallback() {
return (
<main className="min-h-screen bg-slate-50 pb-20 text-slate-900">
<div className="mx-auto max-w-3xl px-6 py-16">
<div className="h-6 w-28 animate-pulse rounded-full bg-slate-200" />
<div className="mt-4 h-10 w-3/4 animate-pulse rounded-xl bg-slate-200" />
<div className="mt-8 space-y-4">
<div className="h-28 animate-pulse rounded-2xl bg-white" />
<div className="h-28 animate-pulse rounded-2xl bg-white" />
</div>
</div>
</main>
);
}

export default function DiscussionDetailPage() {
return (
<>
<Navbar />
<Suspense fallback={<DiscussionFallback />}>
<DiscussionDetailContent />
</Suspense>
<Footer />
</>
);
}