import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
  const supabase = await createClient();
  const { data: { user }, error } = await supabase.auth.getUser();

  if (error || !user || !user.email) {
    return NextResponse.json({ authenticated: false, onboardingStatus: false });
  }

  const dbUser = await prisma.users.findUnique({
    where: { email: user.email },
    select: { onboardingStatus: true }
  });

  return NextResponse.json({ 
    authenticated: true, 
    onboardingStatus: dbUser?.onboardingStatus || false 
  });
}
