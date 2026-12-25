
  import { Suspense } from "react";
  import Navbar from "../Components/Navbar";
  import Footer from "../Components/Footer";
  import AuthFormWithMode from "../Components/AuthFormWithMode";
  import { Loader } from "lucide-react";

  export const metadata = {
  title: "Start Your Matchli Journey - Sign Up or Log In",
  };

  export default function Subscribe() {
  return (
  <>
  <Navbar />

  <main className="min-h-screen bg-linear-to-br from-[#eff6ff] via-brand-lavender to-[#FFF1F5]">
  <div className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
  <Suspense
  fallback={
  <div className="mx-auto max-w-lg rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
  <p className="text-sm text-slate-600">
  <Loader className="mx-auto h-6 w-6 animate-spin text-slate-400" />
  </p>
  </div>
  }
  >
  <AuthFormWithMode />
  </Suspense>
  </div>
  </main>

  <Footer />
  </>
  );
  }
