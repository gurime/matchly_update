import Navbar from "@/app/Components/Navbar";
import Footer from "@/app/Components/Footer";
import Link from "next/link";
import {
  Trophy,
  CheckCircle2,
  Lock,
  Wine,
  Utensils,
  Music,
  Hotel,
  ArrowRight,
  Sparkles,
} from "lucide-react";

const milestones = [
  {
    step: "01",
    title: "Profile Verified & Ready",
    description: "Completed your profile and set your relationship goals.",
    status: "unlocked" as const,
    perk: "Ready to Match",
    icon: CheckCircle2,
  },
  {
    step: "02",
    title: "First Spark",
    description: "Complete your first verified date through Matchli.",
    status: "next" as const,
    perk: "Tier 01 Perk: Coffee, cocktails, or casual bites",
    icon: Wine,
  },
  {
    step: "03",
    title: "Milestone Dinner",
    description: "Reach your 3rd–5th verified date with the same match.",
    status: "locked" as const,
    perk: "Tier 02 Perk: Upscale dinner for two",
    icon: Utensils,
  },
  {
    step: "04",
    title: "VIP Night Out",
    description: "30+ days together and a check-in with a Matchli Coach.",
    status: "locked" as const,
    perk: "Tier 03 Perk: Club lounge or live event tickets",
    icon: Music,
  },
  {
    step: "05",
    title: "The Grand Getaway",
    description: "Hit a committed relationship milestone in Our Space.",
    status: "locked" as const,
    perk: "Tier 04 Perk: Luxury hotel dinner & weekend stay",
    icon: Hotel,
  },
];

export default function Milestones() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-50 pb-20 text-slate-900">
        {/* Header */}
        <section className="border-b border-slate-200 bg-linear-to-br from-blue-50 via-purple-50 to-rose-50">
          <div className="mx-auto max-w-5xl px-6 py-14">
            <span className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-white px-4 py-1.5 text-sm font-semibold text-rose-600">
              <Trophy className="h-4 w-4" aria-hidden="true" />
              Relationship Milestones
            </span>
            <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Your Journey & Unlocked Perks
            </h1>
            <p className="mt-3 max-w-2xl text-slate-600">
              Every step forward brings you closer to real-world Date Perks.
              Track what you&apos;ve completed and see what&apos;s next.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/date-perks"
                className="inline-flex items-center gap-2 rounded-xl bg-linear-to-r from-blue-600 to-rose-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:brightness-110"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                Explore Date Perks
              </Link>
              <Link
                href="/couples"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Go to Our Space
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="mx-auto max-w-4xl px-6 pt-12">
          <div className="space-y-4">
            {milestones.map((item) => {
              const Icon = item.icon;
              const isUnlocked = item.status === "unlocked";
              const isNext = item.status === "next";

              return (
                <article
                  key={item.step}
                  className={`flex flex-col gap-4 rounded-2xl border p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between ${
                    isUnlocked
                      ? "border-emerald-200 bg-white"
                      : isNext
                      ? "border-blue-300 bg-white ring-2 ring-blue-100"
                      : "border-slate-200 bg-white/70"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
                        isUnlocked
                          ? "bg-emerald-50 text-emerald-600"
                          : isNext
                          ? "bg-blue-50 text-blue-600"
                          : "bg-slate-100 text-slate-400"
                      }`}
                    >
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-bold tracking-wider text-slate-400">
                          STEP {item.step}
                        </span>
                        {isUnlocked && (
                          <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                            Completed
                          </span>
                        )}
                        {isNext && (
                          <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700">
                            Up Next
                          </span>
                        )}
                      </div>
                      <h2 className="mt-1 text-lg font-semibold text-slate-900">
                        {item.title}
                      </h2>
                      <p className="mt-1 text-sm text-slate-600">
                        {item.description}
                      </p>
                      <p className="mt-2 text-xs font-semibold text-rose-600">
                        {item.perk}
                      </p>
                    </div>
                  </div>

                  <div className="shrink-0 sm:text-right">
                    {isUnlocked ? (
                      <CheckCircle2 className="h-6 w-6 text-emerald-500 sm:ml-auto" />
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-500">
                        <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                        Locked
                      </span>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}