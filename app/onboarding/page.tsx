"use client";

import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function OnboardingPage() {
  const [pending, setPending] = useState(false);
  const router = useRouter();

  async function handleLogout() {
    setPending(true);
    await authClient.signOut();
    router.push("/");
  }

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 text-center font-sans">
      <h1 className="text-2xl font-bold mb-6">Complete your profile</h1>
      <button
        onClick={handleLogout}
        disabled={pending}
        className="bg-red-500 hover:bg-red-600 disabled:opacity-70 text-white px-6 py-3 rounded-full font-medium transition-colors"
      >
        {pending ? "Logging out..." : "Logout"}
      </button>
    </div>
  );
}