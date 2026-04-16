import prisma from "../prisma";
import { inngest } from "./client";
import { generateSearchUrls } from "./jobRoleMapping";

export const processTask = inngest.createFunction(
  { id: "process-scrape-jobs", triggers: { event: "app/jobs.scrape" } },

  async ({ event, step }) => {
    const { activeRoles, jobSources } = await step.run(
      "get-active-roles-and-sources",
      async () => {
        const [roles, sources] = await Promise.all([
          prisma.job_roles.findMany({
            where: { users: { some: {} } },
          }),
          prisma.job_sources.findMany({
            select: {
              id: true,
              sourceName: true,
              searchString: true,
            },
          }),
        ]);
        return { activeRoles: roles, jobSources: sources };
      },
    );

    const scrapeTargets = await step.run("get-urls-to-scrape", async () => {
      return jobSources.flatMap((source) =>
        generateSearchUrls(activeRoles, source.searchString).map((target) => ({
          ...target,
          source: source.sourceName,
        })),
      );
    });

    return scrapeTargets;
  },
);
