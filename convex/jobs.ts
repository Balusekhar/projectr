import { query } from "./_generated/server";
import { paginationOptsValidator } from "convex/server";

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
