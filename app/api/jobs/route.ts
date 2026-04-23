/*
import prisma from "@/lib/prisma";
import { authClient } from "@/lib/auth-client";
import { headers } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const { data: session, error: authError } = await authClient.getSession({
    fetchOptions: {
      headers: await headers(),
    },
  });

  const user = session?.user;


  if (authError || !user) {
    return NextResponse.json(
      { error: "You must be logged in to access this resource" },
      { status: 401 },
    );
  }

  try {
    const searchParams = request.nextUrl.searchParams;
    const page = parseInt(searchParams.get("page") || "1", 10);
    const limit = parseInt(searchParams.get("limit") || "10", 10);

    const skip = (page - 1) * limit;

    const [jobs, total] = await Promise.all([
      prisma.jobs.findMany({
        skip,
        take: limit,
        orderBy: { createdAt: "desc" },
        include: {
          workLocation: true,
          employmentType: true,
          source: true,
        },
      }),
      prisma.jobs.count(),
    ]);

    const totalPages = Math.ceil(total / limit);

    // Convert BigInt to Number or String for JSON stringification
    // Prisma serialize BigInt issue workaround:
    const serializedJobs = jobs.map(job => ({
      ...job,
      id: job.id.toString(), // Convert BigInt to string
    }));

    return NextResponse.json({
      data: serializedJobs,
      meta: {
        total,
        page,
        limit,
        totalPages,
      },
    });
  } catch (e) {
    console.error("[api/jobs]", e);
    return NextResponse.json(
      { error: "Failed to load jobs." },
      { status: 500 },
    );
  }
}
*/
