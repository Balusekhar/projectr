
import prisma from "@/lib/prisma";
import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";


export async function GET() {
    const supabase = await createClient();
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();
  
    if (authError || !user) {
      return NextResponse.json({ error: "You must be logged in to access this resource" }, { status: 401 });
    }
  
    try {
      const [jobRoles, experienceLevels, employmentTypes, workLocations] =
        await Promise.all([
          prisma.job_roles.findMany({
            select: { id: true, jobRole: true },
            orderBy: { id: "asc" },
          }),
          prisma.experience_levels.findMany({
            select: { id: true, experienceLevel: true },
            orderBy: { id: "asc" },
          }),
          prisma.employment_types.findMany({
            select: { id: true, employmentType: true },
            orderBy: { id: "asc" },
          }),
          prisma.work_locations.findMany({
            select: { id: true, workLocation: true },
            orderBy: { id: "asc" },
          }),
        ]);
  
      return NextResponse.json({ jobRoles, experienceLevels, employmentTypes, workLocations });
    } catch (e) {
      console.error("[api/onboarding/options]", e);
      return NextResponse.json(
        { error: "Failed to load onboarding options." },
        { status: 500 },
      );
    }
  }