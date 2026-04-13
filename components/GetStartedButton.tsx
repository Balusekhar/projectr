"use client";

import { useState } from "react";

import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

const checkUserStatus = async () => {
  try {
    const res = await fetch("/api/auth/status");
    if (res.ok) {
      return await res.json();
    }
  } catch(e) {}
  return { authenticated: false, onboardingStatus: false };
};

export function GetStartedButton() {
  const [pending, setPending] = useState(false);
  const router = useRouter();

  async function handleGoogleLogin() {
    setPending(true);
    const status = await checkUserStatus();
    if (status.authenticated) {
      if (status.onboardingStatus) {
        router.push("/dashboard");
      } else {
        router.push("/onboarding");
      }
      setPending(false);
      return;
    }
    try {
      const supabase = createClient();
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}/auth/callback?next=/onboarding`,
        },
      });
      if (error) throw error;
      if (data.url) {
        window.location.href = data.url;
        return;
      }
    } catch (e) {
      console.error(e);
    } finally {
      setPending(false);
    }
  }

  return (
    <button
      type="button"
      disabled={pending}
      onClick={handleGoogleLogin}
      className="bg-primary hover:bg-primary/90 disabled:opacity-70 text-[var(--button-text)] px-6 py-3 rounded-full font-medium text-sm transition-colors shadow-md shadow-primary/20">
      {pending ? "Redirecting…" : "Get Started"}
    </button>
  );
}
