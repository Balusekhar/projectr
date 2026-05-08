import { query, internalMutation, internalQuery } from "./_generated/server";
import { paginationOptsValidator } from "convex/server";
import { v } from "convex/values";

export const getJobs = query({
  args: { paginationOpts: paginationOptsValidator },
  handler: async (ctx, args) => {
    const results = await ctx.db
      .query("jobs")
      .order("desc")
      .paginate(args.paginationOpts);

    const populatedPage = await Promise.all(
      results.page.map(async (job) => {
        const workLocation = await ctx.db.get(job.workLocationId);
        const employmentType = await ctx.db.get(job.employmentTypeId);
        const source = await ctx.db.get(job.sourceId);

        return {
          ...job,
          id: job._id,
          createdAt: new Date(job._creationTime).toISOString(),
          workLocation: workLocation ?? { workLocation: "Unknown" },
          employmentType: employmentType ?? { employmentType: "Unknown" },
          source: source ?? { sourceName: "Unknown" },
        };
      })
    );

    return { ...results, page: populatedPage };
  },
});

export const getScrapingDataInternal = internalQuery({
  handler: async (ctx) => {
    // get all user job roles
    const userJobRoles = await ctx.db.query("job_job_roles").collect();
    
    // extract unique jobRoleId strings
    const uniqueRoleIds = Array.from(new Set(userJobRoles.map(ujr => ujr.jobRoleId)));
    
    // fetch the actual job role names
    const roles = await Promise.all(
      uniqueRoleIds.map(id => ctx.db.get(id))
    );
    // filter out nulls in case of dangling references
    const validRoles = roles.filter((r): r is NonNullable<typeof r> => r !== null);

    // fetch all job sources
    const jobSources = await ctx.db.query("job_sources").collect();

    return {
      uniqueJobRoles: validRoles.map(r => r.jobRole),
      jobSources: jobSources,
    };
  }
});

export const saveOxylabsJobsInternal = internalMutation({
  args: {
    jobs: v.array(
      v.object({
        createdAt: v.number(),
        cronJobId: v.string(),
        jobBoard: v.optional(v.string()),
        oxylabsJobId: v.string(),
        status: v.union(
          v.literal("pending"),
          v.literal("completed"),
          v.literal("faulted"),
        ),
        submittedQuery: v.optional(v.string()),
        submittedUrl: v.optional(v.string()),
        updatedAt: v.number(),
      }),
    ),
  },
  handler: async (ctx, args) => {
    let created = 0;
    let updated = 0;

    for (const job of args.jobs) {
      const existing = await ctx.db
        .query("oxylabs_jobs")
        .withIndex("by_oxylabsJobId", (q) => q.eq("oxylabsJobId", job.oxylabsJobId))
        .first();

      if (existing) {
        await ctx.db.patch(existing._id, {
          cronJobId: job.cronJobId,
          jobBoard: job.jobBoard,
          submittedQuery: job.submittedQuery,
          submittedUrl: job.submittedUrl,
          status: job.status,
          createdAt: job.createdAt,
          updatedAt: job.updatedAt,
        });
        updated += 1;
      } else {
        await ctx.db.insert("oxylabs_jobs", job);
        created += 1;
      }
    }

    return { saved: args.jobs.length, created, updated };
  },
});

export const updateOxylabsJobStatusInternal = internalMutation({
  args: {
    oxylabsJobId: v.string(),
    status: v.union(
      v.literal("pending"),
      v.literal("completed"),
      v.literal("faulted"),
    ),
    updatedAt: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query("oxylabs_jobs")
      .withIndex("by_oxylabsJobId", (q) => q.eq("oxylabsJobId", args.oxylabsJobId))
      .first();

    if (!existing) {
      return null;
    }

    await ctx.db.patch(existing._id, {
      status: args.status,
      updatedAt: args.updatedAt ?? Date.now(),
    });

    return await ctx.db.get(existing._id);
  },
});


