import prisma from "@/lib/prisma";
import { OnboardingPayload } from "@/types";
import { onboardingApiSchema } from "@/lib/schemas/onboarding";
import { createClient } from "@/lib/supabase/server";
import { NextRequest, NextResponse } from "next/server";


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

export async function POST(request: NextRequest) {
    const supabase = await createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
        return NextResponse.json({ error: "You must be logged in to access this resource" }, { status: 401 });
    }
    try {
        const rawBody = await request.json();
        const body: OnboardingPayload = onboardingApiSchema.parse(rawBody);
        const { firstname, lastname, linkedinUrl, targetedRoles, workLocationId, visaSponsorship, experienceId, employmentTypeId } = body;

        if (!user.email) {
            return NextResponse.json({ error: "Authenticated user is missing an email address." }, { status: 400 });
        }

        const dbUser = await prisma.users.upsert({
            where: { email: user.email },
            update: {
                firstname,
                lastname,
                linkedinUrl: linkedinUrl || null,
                visaSponsorship,
                work_location_id: workLocationId,
                employment_type_id: employmentTypeId,
                experience_id: experienceId,
                job_roles: {
                    set: targetedRoles.map(id => ({ id }))
                },
                onboardingStatus: true
            },
            create: {
                email: user.email,
                firstname,
                lastname,
                linkedinUrl: linkedinUrl || null,
                visaSponsorship,
                work_location_id: workLocationId,
                employment_type_id: employmentTypeId,
                experience_id: experienceId,
                job_roles: {
                    connect: targetedRoles.map(id => ({ id }))
                },
                onboardingStatus: true
            }
        });

        return NextResponse.json({ success: true });
    } catch (e) {
        console.error("[api/onboarding/submit]", e);
        return NextResponse.json(
            { error: "Failed to submit onboarding form." },
            { status: 500 },
        );
    }
} 