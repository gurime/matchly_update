"use client";

import { useState } from "react";
import Navbar from "@/app/Components/Navbar";
import Footer from "@/app/Components/Footer";
import Link from "next/link";
import {
  Target,
  CheckCircle2,
  Circle,
  Plus,
  Sparkles,
  ArrowRight,
  Heart,
} from "lucide-react";

type Goal = {
  id: number;
  title: string;
  category: string;
  completed: boolean;
};

const initialGoals: Goal[] = [
  {
    id: 1,
    title: "Complete my dating profile & add 3 genuine photos",
    category: "Profile",
    completed: true,
  },
  {
    id: 2,
    title: "Define my top 3 non-negotiables in a partner",
    category: "Clarity",
    completed: true,
  },
  {
    id: 3,
    title: "Go on at least 1 intentional first date this month",
    category: "Dating",
    completed: false,
  },
  {
    id: 4,
    title: "Book a discovery check-in with a Matchli Coach",
    category: "Coaching",
    completed: false,
  },
];

export default function Goals() {
  const [goals, setGoals] = useState<Goal[]>(initialGoals);
  const [newGoal, setNewGoal] = useState("");

  const toggleGoal = (id: number) => {
    setGoals((prev) =>
      prev.map((g) => (g.id === id ? { ...g, completed: !g.completed } : g))
    );
  };

  const addGoal = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newGoal.trim();
    if (!trimmed) return;
    setGoals((prev) => [
      ...prev,
      { id: Date.now(), title: trimmed, category: "Personal", completed: false },
    ]);
    setNewGoal("");
  };

  const completedCount = goals.filter((g) => g.completed).length;
  const progress = goals.length
    ? Math.round((completedCount / goals.length) * 100)
    : 0;

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-50 pb-20 text-slate-900">
        {/* Header */}
        <section className="border-b border-slate-200 bg-linear-to-br from-blue-50 via-purple-50 to-rose-50">
          <div className="mx-auto max-w-5xl px-6 py-14">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-1.5 text-sm font-semibold text-blue-700">
              <Target className="h-4 w-4" aria-hidden="true" />
              Relationship Goals
            </span>
            <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Date with Intention
            </h1>
            <p className="mt-3 max-w-2xl text-slate-600">
              Set personal goals for your dating journey, track your progress,
              and stay focused on the relationship you want to build.
            </p>

            {/* Progress Card */}
            <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between text-sm font-semibold">
                <span className="text-slate-700">Overall Goal Progress</span>
                <span className="text-blue-700">
                  {completedCount} of {goals.length} completed ({progress}%)
                </span>
              </div>
              <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-linear-to-r from-blue-600 to-rose-500 transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Goals List */}
        <section className="mx-auto max-w-5xl px-6 pt-10">
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <form onSubmit={addGoal} className="mb-6 flex gap-2">
                <input
                  type="text"
                  value={newGoal}
                  onChange={(e) => setNewGoal(e.target.value)}
                  placeholder="Add a new dating goal..."
                  className="min-w-0 flex-1 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm focus:border-blue-600 focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-linear-to-r from-blue-600 to-rose-500 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:brightness-110"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  Add
                </button>
              </form>

              <ul className="space-y-3">
                {goals.map((goal) => (
                  <li
                    key={goal.id}
                    className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-blue-200"
                  >
                    <button
                      type="button"
                      onClick={() => toggleGoal(goal.id)}
                      className="flex flex-1 items-center gap-3 text-left"
                    >
                      {goal.completed ? (
                        <CheckCircle2 className="h-6 w-6 shrink-0 text-emerald-500" />
                      ) : (
                        <Circle className="h-6 w-6 shrink-0 text-slate-300" />
                      )}
                      <span
                        className={`text-sm font-medium sm:text-base ${
                          goal.completed
                            ? "text-slate-400 line-through"
                            : "text-slate-800"
                        }`}
                      >
                        {goal.title}
                      </span>
                    </button>
                    <span className="shrink-0 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                      {goal.category}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Sidebar */}
            <aside className="space-y-4">
              <div className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm">
                <Heart className="h-6 w-6 text-rose-500" aria-hidden="true" />
                <h2 className="mt-3 text-lg font-semibold">My Intention</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Looking for a meaningful, long-term relationship built on
                  trust, communication, and shared experiences.
                </p>
              </div>

              <div className="rounded-2xl bg-linear-to-br from-blue-600 to-rose-500 p-6 text-white shadow-sm">
                <Sparkles className="h-6 w-6" aria-hidden="true" />
                <h2 className="mt-3 text-lg font-semibold">
                  Turn Goals into Rewards
                </h2>
                <p className="mt-2 text-sm leading-6 text-white/90">
                  As you hit relationship milestones, Matchli unlocks funded
                  dinners, club nights, and hotel getaways.
                </p>
                <Link
                  href="/journey/milestones"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-white underline-offset-4 hover:underline"
                >
                  View Milestones
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </aside>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}