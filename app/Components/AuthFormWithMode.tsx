
"use client";

import { useSearchParams } from "next/navigation";
import AuthForm from "./AuthForm";

export default function AuthFormWithMode() {
  const searchParams = useSearchParams();

  const mode = searchParams.get("mode");
  const initialMode = mode === "login" ? "login" : "signup";

  return <AuthForm initialMode={initialMode} />;
}
