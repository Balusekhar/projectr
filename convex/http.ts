import { httpRouter } from "convex/server";
import { authComponent, createAuth } from "./betterAuth/auth";
import { httpAction } from "./_generated/server";
import { internal } from "./_generated/api";

const http = httpRouter();

authComponent.registerRoutes(http, createAuth);

type SaveOxylabsJobInput = {
  createdAt: number;
  cronJobId: string;
  jobBoard?: string;
  oxylabsJobId: string;
  status: "pending" | "completed" | "faulted";
  submittedQuery?: string;
  submittedUrl?: string;
  updatedAt: number;
};

type UpdateOxylabsJobStatusInput = {
  oxylabsJobId: string;
  status: "pending" | "completed" | "faulted";
};

export const getScrapingData = httpAction(async (ctx, request) => {
  const apiKey = request.headers.get("x-api-key") || request.headers.get("authorization")?.replace("Bearer ", "");
  
  if (apiKey !== process.env.PROJECTR_API_SECRET) {
    return new Response("Unauthorized", { status: 401 });
  }

  const data = await ctx.runQuery(internal.jobs.getScrapingDataInternal);
  
  return new Response(JSON.stringify(data), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
    },
  });
});

export const saveOxylabsJobs = httpAction(async (ctx, request) => {
  const apiSecret = process.env.PROJECTR_API_SECRET;
  if (!apiSecret) {
    return new Response("Server misconfigured: PROJECTR_API_SECRET is missing", { status: 500 });
  }

  const apiKey = request.headers.get("x-api-key");
  if (!apiKey || apiKey !== apiSecret) {
    return new Response("Unauthorized", { status: 401 });
  }

  let inputs: SaveOxylabsJobInput[];
  try {
    const body = await request.json();
    if (!Array.isArray(body)) {
      return new Response("Expected body to be an array", { status: 400 });
    }
    inputs = body as SaveOxylabsJobInput[];
  } catch {
    return new Response("Invalid JSON body", { status: 400 });
  }

  if (inputs.length === 0) {
    return new Response(JSON.stringify({ saved: 0, created: 0, updated: 0 }), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
      },
    });
  }

  const result = await ctx.runMutation(internal.jobs.saveOxylabsJobsInternal, { jobs: inputs });
  return new Response(JSON.stringify(result), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
    },
  });
});

export const updateOxylabsJobStatus = httpAction(async (ctx, request) => {
  const apiSecret = process.env.PROJECTR_API_SECRET;
  if (!apiSecret) {
    return new Response("Server misconfigured: PROJECTR_API_SECRET is missing", { status: 500 });
  }

  const apiKey = request.headers.get("x-api-key");
  if (!apiKey || apiKey !== apiSecret) {
    return new Response("Unauthorized", { status: 401 });
  }

  let input: UpdateOxylabsJobStatusInput;
  try {
    input = await request.json();
  } catch {
    return new Response("Invalid JSON body", { status: 400 });
  }

  if (
    !input ||
    typeof input !== "object" ||
    typeof input.oxylabsJobId !== "string" ||
    (input.status !== "pending" &&
      input.status !== "completed" &&
      input.status !== "faulted")
  ) {
    return new Response(
      'Expected body shape: { "oxylabsJobId": string, "status": "pending" | "completed" | "faulted" }',
      { status: 400 },
    );
  }

  const result = await ctx.runMutation(internal.jobs.updateOxylabsJobStatusInternal, {
    oxylabsJobId: input.oxylabsJobId,
    status: input.status,
  });

  if (!result) {
    return new Response("Oxylabs job not found", { status: 404 });
  }

  return new Response(JSON.stringify(result), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
    },
  });
});

http.route({
  path: "/api/scraping-data",
  method: "GET",
  handler: getScrapingData,
});

http.route({
  path: "/api/oxylabs-jobs",
  method: "POST",
  handler: saveOxylabsJobs,
});

http.route({
  path: "/api/oxylabs-jobs",
  method: "PATCH",
  handler: updateOxylabsJobStatus,
});

export default http;