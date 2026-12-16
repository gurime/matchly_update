"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { getSupabaseBrowserClient, hasSupabaseConfig } from "../utils/supabase/client";


type Mode = "signup" | "login";

// Where people land after signing up or logging in. Change to taste.
const AFTER_AUTH_PATH = "/community/groups";

const inputClass =
  "w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-2 focus:outline-blue-600/30";

export default function AuthForm({ initialMode = "signup" }: { initialMode?: Mode }) {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>(initialMode);
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const switchMode = (next: Mode) => {
    setMode(next);
    setError(null);
    setNotice(null);
  };

  const getClient = () => {
    const configured =
      typeof hasSupabaseConfig === "function"
        ? (hasSupabaseConfig as () => boolean)()
        : Boolean(hasSupabaseConfig);
    if (!configured) return null;
    return getSupabaseBrowserClient() ?? null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setNotice(null);

    const supabase = getClient();
    if (!supabase) {
      setError("Sign in isn't available right now. Please try again later.");
      return;
    }

    setLoading(true);

    if (mode === "signup") {
      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: { first_name: firstName.trim() },
          emailRedirectTo: `${window.location.origin}${AFTER_AUTH_PATH}`,
        },
      });

      if (error) {
        setError(error.message);
      } else if (data.session) {
        // Email confirmation is off: they're signed in already.
        router.push(AFTER_AUTH_PATH);
        router.refresh();
      } else {
        setNotice("Check your email to confirm your account, then come back and log in.");
      }
    } else {
      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error) {
        setError(error.message);
      } else {
        router.push(AFTER_AUTH_PATH);
        router.refresh();
      }
    }

    setLoading(false);
  };

  const tabClass = (active: boolean) =>
    `flex-1 rounded-lg px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
      active ? "bg-white text-slate-900 shadow-sm" : "text-slate-600 hover:text-slate-900"
    }`;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/5 sm:p-8">
      <div role="tablist" aria-label="Sign up or log in" className="mb-6 flex gap-1 rounded-xl bg-slate-100 p-1">
        <button
          type="button"
          role="tab"
          id="tab-signup"
          aria-selected={mode === "signup"}
          aria-controls="auth-panel"
          onClick={() => switchMode("signup")}
          className={tabClass(mode === "signup")}
        >
          Sign up
        </button>
        <button
          type="button"
          role="tab"
          id="tab-login"
          aria-selected={mode === "login"}
          aria-controls="auth-panel"
          onClick={() => switchMode("login")}
          className={tabClass(mode === "login")}
        >
          Log in
        </button>
      </div>

      <form
        id="auth-panel"
        role="tabpanel"
        aria-labelledby={mode === "signup" ? "tab-signup" : "tab-login"}
        onSubmit={handleSubmit}
        className="space-y-4"
      >
        <div>
          <h2 className="text-xl font-semibold text-slate-900">
            {mode === "signup" ? "Create your free account" : "Welcome back"}
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            {mode === "signup"
              ? "Start free, upgrade when you're ready for a coach."
              : "Log in to pick up where you left off."}
          </p>
        </div>

        {mode === "signup" && (
          <div>
            <label htmlFor="first-name" className="mb-1.5 block text-sm font-medium text-slate-700">
              First name
            </label>
            <input
              id="first-name"
              type="text"
              required
              autoComplete="given-name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              className={inputClass}
            />
          </div>
        )}

        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-slate-700">
            Email
          </label>
          <input
            id="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-slate-700">
            Password
          </label>
          <input
            id="password"
            type="password"
            required
            minLength={mode === "signup" ? 8 : undefined}
            autoComplete={mode === "signup" ? "new-password" : "current-password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={inputClass}
          />
          {mode === "signup" && (
            <p className="mt-1.5 text-xs text-slate-500">At least 8 characters.</p>
          )}
        </div>

        {error && (
          <p role="alert" className="rounded-lg bg-rose-50 px-4 py-2.5 text-sm text-rose-700">
            {error}
          </p>
        )}
        {notice && (
          <p role="status" className="rounded-lg bg-blue-50 px-4 py-2.5 text-sm text-blue-800">
            {notice}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-linear-to-r from-blue-600 to-rose-500 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-rose-500/20 transition-all hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "One moment…" : mode === "signup" ? "Create account" : "Log in"}
        </button>

        <p className="text-center text-sm text-slate-600">
          {mode === "signup" ? "Welcome back! " : "New to Matchly? "}
          <button
            type="button"
            onClick={() => switchMode(mode === "signup" ? "login" : "signup")}
            className="font-semibold text-blue-700 hover:underline"
          >
            {mode === "signup" ? "Log in" : "Sign up"}
          </button>
        </p>
      </form>
    </div>
  );
}