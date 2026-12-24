    "use client";

    import { useState } from "react";
    import Navbar from "@/app/Components/Navbar";
    import Footer from "@/app/Components/Footer";
    import Link from "next/link";
    import {
    Users,
    Sparkles,
    Plus,
    Check,
    X,
    Lock,
    ArrowRight,
    } from "lucide-react";

    type GroupTab = "Explore" | "Suggested" | "My Groups" | "Invitations";

    type Group = {
    id: number;
    name: string;
    category: string;
    members: number;
    description: string;
    joined?: boolean;
    suggested?: boolean;
    invited?: boolean;
    };

    const initialGroups: Group[] = [
    {
    id: 1,
    name: "Intentional Daters",
    category: "Long-Term",
    members: 142,
    description:
    "For members focused on building meaningful, committed relationships with clear communication.",
    joined: true,
    suggested: true,
    },
    {
    id: 2,
    name: "Foodies & First Dates",
    category: "Lifestyle",
    members: 98,
    description:
    "Share your favorite dinner spots, coffee shops, and weekend date ideas around town.",
    suggested: true,
    },
    {
    id: 3,
    name: "Active & Outdoors",
    category: "Hobbies",
    members: 76,
    description:
    "Meet singles who love hiking, morning walks, fitness classes, and outdoor adventures.",
    invited: true,
    },
    {
    id: 4,
    name: "Young Professionals",
    category: "Career",
    members: 121,
    description:
    "Balancing ambition with dating? Connect with others navigating busy schedules and real goals.",
    joined: false,
    suggested: true,
    },
    ];

    const tabs: GroupTab[] = ["Explore", "Suggested", "My Groups", "Invitations"];

    export default function Groups() {
    const [activeTab, setActiveTab] = useState<GroupTab>("Explore");
    const [groups, setGroups] = useState<Group[]>(initialGroups);

    const toggleJoin = (id: number) => {
    setGroups((prev) =>
    prev.map((g) =>
    g.id === id ? { ...g, joined: !g.joined, invited: false } : g
    )
    );
    };

    const declineInvite = (id: number) => {
    setGroups((prev) =>
    prev.map((g) => (g.id === id ? { ...g, invited: false } : g))
    );
    };

    const filtered = groups.filter((g) => {
    if (activeTab === "Explore") return true;
    if (activeTab === "Suggested") return g.suggested;
    if (activeTab === "My Groups") return g.joined;
    if (activeTab === "Invitations") return g.invited;
    return true;
    });

    return (
    <>
    <Navbar />

    <main className="min-h-screen bg-slate-50 pb-20 text-slate-900">
    {/* Header */}
    <section className="border-b border-slate-200 bg-linear-to-br from-blue-50 via-purple-50 to-rose-50">
    <div className="mx-auto max-w-5xl px-6 py-14">
    <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-1.5 text-sm font-semibold text-blue-700">
    <Users className="h-4 w-4" aria-hidden="true" />
    Dating Groups
    </span>

    <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
    <div>
    <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
    Find Your People
    </h1>
    <p className="mt-3 max-w-2xl text-slate-600">
    Join interest-based groups to meet like-minded singles in a
    relaxed, intentional space.
    </p>
    </div>

    <Link
    href="/community/groups/create"
    className="inline-flex w-fit shrink-0 items-center gap-2 rounded-xl bg-linear-to-r from-blue-600 to-rose-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:brightness-110"
    >
    <Plus className="h-4 w-4" aria-hidden="true" />
    Create a Group
    <Lock className="h-3.5 w-3.5 opacity-90" aria-hidden="true" />
    </Link>
    </div>

    {/* Tabs */}
    <div className="mt-8 flex flex-wrap gap-2">
    {tabs.map((tab) => {
    const count =
    tab === "Invitations"
    ? groups.filter((g) => g.invited).length
    : 0;

    return (
    <button
    key={tab}
    type="button"
    onClick={() => setActiveTab(tab)}
    className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${
    activeTab === tab
    ? "bg-linear-to-r from-blue-600 to-rose-500 text-white shadow-sm"
    : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-100"
    }`}
    >
    {tab}
    {count > 0 && (
    <span
    className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
    activeTab === tab
    ? "bg-white/25 text-white"
    : "bg-rose-100 text-rose-600"
    }`}
    >
    {count}
    </span>
    )}
    </button>
    );
    })}
    </div>
    </div>
    </section>

    {/* Groups Grid */}
    <section className="mx-auto max-w-5xl px-6 pt-10">
    {filtered.length === 0 ? (
    <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center shadow-sm">
    <Sparkles
    className="mx-auto h-8 w-8 text-slate-300"
    aria-hidden="true"
    />
    <h2 className="mt-3 text-lg font-semibold text-slate-900">
    Nothing here yet
    </h2>
    <p className="mt-1 text-sm text-slate-500">
    {activeTab === "My Groups"
    ? "Join a group from Explore to see it here."
    : "You have no pending group invitations."}
    </p>
    <button
    type="button"
    onClick={() => setActiveTab("Explore")}
    className="mt-5 inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
    >
    Explore Groups
    <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </button>
    </div>
    ) : (
    <div className="grid gap-6 md:grid-cols-2">
    {filtered.map((group) => (
    <article
    key={group.id}
    className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
    >
    <div className="flex items-center justify-between gap-2">
    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
    {group.category}
    </span>
    <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
    <Users className="h-3.5 w-3.5" aria-hidden="true" />
    {group.members} members
    </span>
    </div>

    <h2 className="mt-3 text-lg font-semibold text-slate-900">
    {group.name}
    </h2>
    <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">
    {group.description}
    </p>

    <div className="mt-5 flex gap-2">
    {activeTab === "Invitations" && group.invited ? (
    <>
    <button
    type="button"
    onClick={() => toggleJoin(group.id)}
    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-linear-to-r from-blue-600 to-rose-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
    >
    <Check className="h-4 w-4" aria-hidden="true" />
    Accept
    </button>
    <button
    type="button"
    onClick={() => declineInvite(group.id)}
    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
    >
    <X className="h-4 w-4" aria-hidden="true" />
    Decline
    </button>
    </>
    ) : (
    <button
    type="button"
    onClick={() => toggleJoin(group.id)}
    className={`w-full rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
    group.joined
    ? "border border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
    : "bg-linear-to-r from-blue-600 to-rose-500 text-white hover:brightness-110"
    }`}
    >
    {group.joined ? "Joined" : "Join Group"}
    </button>
    )}
    </div>
    </article>
    ))}
    </div>
    )}
    </section>
    </main>

    <Footer />
    </>
    );
    }