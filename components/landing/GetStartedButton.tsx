"use client";

import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";



export function GetStartedButton() {
  const [pending, setPending] = useState(false);
  const router = useRouter();

  async function handleGoogleLogin() {
  setPending(true);
    const {data, error} = await authClient.signIn.social({
      provider: "google",
      callbackURL: `${window.location.origin}/onboarding`,
    },
     {
			onSuccess: (ctx) => {
				// Called when the auth server successfully initiates the OAuth flow
				// This happens BEFORE the user authenticates with Google
        setPending(false)
			}
	  }
    );

     if (data) {
        // Better Auth automatically redirects to the callbackURL
        console.log("OAuth Flow Initiated: ", data);
      }

      if (error) {
        setPending(false);
        console.log("Error: ", error);
        alert(error.message);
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
