"use client";

import { useState } from "react";
import Link from "next/link";
import {
ArrowLeft,
MessageSquareWarning,
Flag,
UserX,
ShieldAlert,
CheckCircle2,
Eye,
XCircle,
} from "lucide-react";

type ReportSource = "discussion" | "user" | "safety";
type ReportSeverity = "low" | "medium" | "high";
type ReportStatus = "open" | "reviewing" | "resolved" | "dismissed";

type ModerationReport = {
id: number;
source: ReportSource;
severity: ReportSeverity;
reason: string;
targetLabel: string;
reporter: string;
submittedAt: string;
status: ReportStatus;
notes?: string;
};

const initialReports: ModerationReport[] = [
{
id: 1,
source: "discussion",
severity: "medium",
reason: "Off-topic promotional link in reply",
targetLabel: "Thread: First-date green flags",
reporter: "Jordan M.",
submittedAt: "35m ago",
status: "open",
},
{
id: 2,
source: "user",
severity: "high",
reason: "Repeated unsolicited messages after decline",
targetLabel: "Member: @alex_k (blocked by 2 users)",
reporter: "Elena M.",
submittedAt: "2h ago",
status: "reviewing",
notes: "Checking message logs and prior block history.",
},
{
id: 3,
source: "safety",
severity: "high",
reason: "Venue mismatch / unverified meetup request",
targetLabel: "Event RSVP: Downtown Lounge",
reporter: "Taylor R.",
submittedAt: "6h ago",
status: "open",
},
{
id: 4,
source: "discussion",
severity: "low",
reason: "Duplicate prompt submission",
targetLabel: "Prompt: Best coffee spots",
reporter: "Chris K.",
submittedAt: "1d ago",
status: "resolved",
notes: "Merged with existing Date Ideas thread.",
},
];

const statusStyles: Record<ReportStatus, string> = {
open: "bg-amber-50 text-amber-700",
reviewing: "bg-blue-50 text-blue-700",
resolved: "bg-emerald-50 text-emerald-700",
dismissed: "bg-slate-100 text-slate-600",
};

const severityStyles: Record<ReportSeverity, string> = {
low: "bg-slate-100 text-slate-600",
medium: "bg-amber-50 text-amber-700",
high: "bg-rose-50 text-rose-700",
};

const sourceIcons: Record<
ReportSource,
React.ComponentType<{ className?: string }>
> = {
discussion: Flag,
user: UserX,
safety: ShieldAlert,
};

export default function ReportsAdminPage() {
const [reports, setReports] = useState<ModerationReport[]>(initialReports);
const [statusFilter, setStatusFilter] = useState<"all" | ReportStatus>("all");
const [sourceFilter, setSourceFilter] = useState<"all" | ReportSource>("all");
const [activeNoteId, setActiveNoteId] = useState<number | null>(null);
const [noteDraft, setNoteDraft] = useState("");

const updateStatus = (id: number, status: ReportStatus) => {
setReports((prev) =>
prev.map((r) => (r.id === id ? { ...r, status } : r))
);
};

const openNoteEditor = (report: ModerationReport) => {
setActiveNoteId(report.id);
setNoteDraft(report.notes ?? "");
};

const saveNote = (id: number) => {
setReports((prev) =>
prev.map((r) => (r.id === id ? { ...r, notes: noteDraft.trim() } : r))
);
setActiveNoteId(null);
setNoteDraft("");
};

const filtered = reports.filter((r) => {
if (statusFilter !== "all" && r.status !== statusFilter) return false;
if (sourceFilter !== "all" && r.source !== sourceFilter) return false;
return true;
});

const openCount = reports.filter((r) => r.status === "open").length;
const highSeverityCount = reports.filter(
(r) => r.severity === "high" && r.status !== "resolved" && r.status !== "dismissed"
).length;
const resolvedCount = reports.filter((r) => r.status === "resolved").length;

return (
<main className="min-h-screen bg-slate-50 pb-20 text-slate-900">
<section className="border-b border-slate-200 bg-linear-to-br from-blue-50 via-purple-50 to-rose-50">
<div className="mx-auto max-w-6xl px-6 py-12">
<Link
href="/admin"
className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:underline"
>
<ArrowLeft className="h-4 w-4" aria-hidden="true" />
Back to Admin Hub
</Link>

<div className="mt-4">
<span className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-white px-4 py-1.5 text-sm font-semibold text-amber-700">
<MessageSquareWarning className="h-4 w-4" aria-hidden="true" />
Reports &amp; Moderation
</span>
<h1 className="mt-3 text-3xl font-bold tracking-tight">
Safety &amp; Moderation Queue
</h1>
<p className="mt-1 max-w-2xl text-slate-600">
Handle flagged discussions, blocked user reports, and community
safety reviews.
</p>
</div>

{/* Quick Stats */}
<div className="mt-8 grid gap-4 sm:grid-cols-3">
<div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
<p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
Open Reports
</p>
<p className="mt-1 text-2xl font-bold text-amber-600">
{openCount}
</p>
</div>
<div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
<p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
High Severity Active
</p>
<p className="mt-1 text-2xl font-bold text-rose-600">
{highSeverityCount}
</p>
</div>
<div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
<p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
Resolved
</p>
<p className="mt-1 text-2xl font-bold text-emerald-700">
{resolvedCount}
</p>
</div>
</div>

{/* Filters */}
<div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
<div className="flex flex-wrap gap-2">
{(["all", "open", "reviewing", "resolved", "dismissed"] as const).map(
(tab) => (
<button
key={tab}
type="button"
onClick={() => setStatusFilter(tab)}
className={`rounded-full px-4 py-2 text-sm font-semibold capitalize transition ${
statusFilter === tab
? "bg-linear-to-r from-blue-600 to-rose-500 text-white shadow-sm"
: "border border-slate-200 bg-white text-slate-600 hover:bg-slate-100"
}`}
>
{tab}
</button>
)
)}
</div>

<div className="flex flex-wrap gap-2">
{(["all", "discussion", "user", "safety"] as const).map((src) => (
<button
key={src}
type="button"
onClick={() => setSourceFilter(src)}
className={`rounded-xl border px-3 py-1.5 text-xs font-semibold capitalize transition ${
sourceFilter === src
? "border-blue-600 bg-blue-50 text-blue-700"
: "border-slate-200 bg-white text-slate-600 hover:bg-slate-100"
}`}
>
{src === "all" ? "All Sources" : src}
</button>
))}
</div>
</div>
</div>
</section>

<section className="mx-auto max-w-6xl px-6 pt-10">
<div className="space-y-4">
{filtered.map((report) => {
const Icon = sourceIcons[report.source];

return (
<article
key={report.id}
className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
>
<div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
<div className="space-y-2">
<div className="flex flex-wrap items-center gap-2">
<span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold capitalize text-slate-700">
<Icon className="h-3.5 w-3.5" aria-hidden="true" />
{report.source}
</span>
<span
className={`rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${severityStyles[report.severity]}`}
>
{report.severity} severity
</span>
<span
className={`rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${statusStyles[report.status]}`}
>
{report.status}
</span>
<span className="text-xs text-slate-400">
{report.submittedAt}
</span>
</div>

<h2 className="text-base font-semibold text-slate-900">
{report.reason}
</h2>
<p className="text-sm text-slate-600">{report.targetLabel}</p>
<p className="text-xs text-slate-400">
Reported by {report.reporter}
</p>

{report.notes && activeNoteId !== report.id && (
<div className="mt-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-700">
<span className="font-semibold text-slate-900">
Mod Note:{" "}
</span>
{report.notes}
</div>
)}

{activeNoteId === report.id && (
<div className="mt-3 flex flex-col gap-2 sm:flex-row">
<input
type="text"
value={noteDraft}
onChange={(e) => setNoteDraft(e.target.value)}
placeholder="Add internal moderation note..."
className="min-w-0 flex-1 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
/>
<div className="flex gap-2">
<button
type="button"
onClick={() => saveNote(report.id)}
className="rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
>
Save Note
</button>
<button
type="button"
onClick={() => setActiveNoteId(null)}
className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
>
Cancel
</button>
</div>
</div>
)}
</div>

<div className="flex shrink-0 flex-wrap items-center gap-2">
<button
type="button"
onClick={() => openNoteEditor(report)}
className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
>
<Eye className="h-3.5 w-3.5" aria-hidden="true" />
{report.notes ? "Edit Note" : "Add Note"}
</button>

{report.status === "open" && (
<button
type="button"
onClick={() => updateStatus(report.id, "reviewing")}
className="inline-flex items-center gap-1 rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 transition hover:bg-blue-100"
>
Start Review
</button>
)}

{report.status !== "resolved" && (
<button
type="button"
onClick={() => updateStatus(report.id, "resolved")}
className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-100"
>
<CheckCircle2
className="h-3.5 w-3.5"
aria-hidden="true"
/>
Resolve
</button>
)}

{report.status !== "dismissed" && (
<button
type="button"
onClick={() => updateStatus(report.id, "dismissed")}
className="inline-flex items-center gap-1 rounded-lg bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 transition hover:bg-rose-100"
>
<XCircle className="h-3.5 w-3.5" aria-hidden="true" />
Dismiss
</button>
)}
</div>
</div>
</article>
);
})}

{filtered.length === 0 && (
<div className="rounded-2xl border border-slate-200 bg-white p-12 text-center text-sm text-slate-500 shadow-sm">
No reports match the selected filters.
</div>
)}
</div>
</section>
</main>
);
}