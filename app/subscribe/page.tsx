import  { Suspense } from "react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import AuthFormWithMode from "../Components/AuthFormWithMode";

export const metadata = {
  title: "Join Matchly",
};

function Check() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" className="mt-0.5 shrink-0 text-blue-600">
      <path d="m3.5 8.5 3 3 6-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const freeFeatures = [
  "Chat with some members in selected communities",
  "Browse and join the free community spaces",
  // More free features to be added.
];

const memberFeatures = [
  "A personal Matchly coach who guides you from start to finish",
  "Your coach helps choose the right partner to begin your journey",
  "Milestones, couple space and relationship goals",
  "Matchly pays for your date when you reach that point in the journey",
  "Support until you and your partner say you're ready to go on your own",
];

export default function Subscribe() {
  return (
    <>
      <Navbar />

      <main className="bg-linear-to-br from-[#eff6ff] via-[#F5F0FF] to-[#FFF1F5]">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <header className="mb-10 max-w-2xl">
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Join Matchly
            </h1>
            <p className="mt-3 text-base text-slate-600 sm:text-lg">
              Create a free account to meet people in our communities. Subscribe when you want
              a coach beside you every step of the way.
            </p>
          </header>

          <div className="grid gap-8 lg:grid-cols-5 lg:items-start">
            {/* Auth form comes first on mobile */}
           <div className="order-1 lg:order-2 lg:col-span-2">
  <Suspense
    fallback={
      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        Loading account form...
      </div>
    }
  >
    <AuthFormWithMode />
  </Suspense>
</div>
            <div className="order-2 grid gap-4 sm:grid-cols-2 lg:order-1 lg:col-span-3">
              <section className="rounded-2xl border border-slate-200 bg-white/70 p-6">
                <h2 className="text-lg font-semibold text-slate-900">Free</h2>
                <p className="mt-1 text-sm text-slate-600">Get a feel for Matchly.</p>
                <ul className="mt-4 space-y-3 text-sm text-slate-700">
                  {freeFeatures.map((f) => (
                    <li key={f} className="flex gap-2">
                      <Check />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="rounded-2xl border border-blue-200 bg-white p-6 shadow-lg shadow-blue-900/5">
                <h2 className="text-lg font-semibold text-slate-900">Matchly subscription</h2>
                <p className="mt-1 text-sm text-slate-600">The full guided dating journey.</p>
                <ul className="mt-4 space-y-3 text-sm text-slate-700">
                  {memberFeatures.map((f) => (
                    <li key={f} className="flex gap-2">
                      <Check />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}