"use client";

import { useState } from "react";

import { createClient } from "@/lib/supabase/client";
import { useRouter } from 'next/navigation'

const checkUserIfExists = async () => {
  const supabase = createClient();
  const { data, error } = await supabase.auth.getUser();
  if (error) return false; // guest: AuthSessionMissingError, etc.
  return true;
}

export function GetStartedButton() {
  const [pending, setPending] = useState(false);
  const router = useRouter();

  async function handleGoogleLogin() {
    setPending(true);
    const userExists = await checkUserIfExists();
    if(userExists) {
      router.push('/dashboard');
      setPending(false);
      return;
    }
    try {
      const supabase = createClient();
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}/auth/callback?next=/dashboard`,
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
      className="bg-primary hover:bg-primary/90 disabled:opacity-70 text-white px-6 py-3 rounded-full font-medium text-sm transition-colors shadow-md shadow-primary/20"
    >
      {pending ? "Redirecting…" : "Get Started"}
    </button>
  );
}
