"use client";

import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  const handleSignOut = async () => {
    await authClient.signOut();
    router.push("/");
  };

  if (isPending) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <p className="text-muted-foreground animate-pulse">Loading...</p>
      </div>
    );
  }

  if (!session) {
    router.push("/");
    return null;
  }

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center p-6">
      <div className="bg-card border border-border rounded-xl p-8 max-w-md w-full shadow-sm text-center">
        <h1 className="text-2xl font-bold mb-4">Welcome to your Dashboard</h1>
        
        <div className="space-y-4 mb-8">
          <p className="text-muted-foreground">
            <span className="font-semibold text-foreground">Name:</span> {session.user.name || "N/A"}
          </p>
          <p className="text-muted-foreground">
            <span className="font-semibold text-foreground">Email:</span> {session.user.email}
          </p>
        </div>

        <button
          onClick={handleSignOut}
          className="bg-primary hover:bg-primary/90 text-[var(--button-text)] px-6 py-2 rounded-full font-medium transition-colors w-full"
        >
          Sign Out
        </button>
      </div>
    </div>
  );
}
