"use client";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const router = useRouter();
  
  const handleSignOut = async () => {
    const supabase = createClient();
    const { error } = await supabase.auth.signOut({ scope: "local" });
    if (error) throw error;
    router.push("/");
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      Hello World
      <button onClick={handleSignOut}>Sign Out</button>
    </div>
  );
}
