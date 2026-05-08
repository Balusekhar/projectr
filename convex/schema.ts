import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { tables as authTables } from "./betterAuth/schema";

// The defineSchema method expects an object containing your table definitions.
export default defineSchema({
  employment_types: defineTable({
    employmentType: v.string(),
  }),

  experience_levels: defineTable({
    experienceLevel: v.string(),
  }),

  job_roles: defineTable({
    jobRole: v.string(),
  }),

  work_locations: defineTable({
    workLocation: v.string(),
  }),

  job_sources: defineTable({
    sourceName: v.string(),
    searchString: v.string(),
  }).index("by_sourceName", ["sourceName"]),

  // Application User Profile Table
  // (Note: Better Auth automatically uses the singular "user" table for auth,
  // so this "users" table will act perfectly as your application profile data!)
  users: defineTable({
    firstname: v.optional(v.string()),
    lastname: v.optional(v.string()),
    resumeUrl: v.optional(v.string()),
    onboardingStatus: v.optional(v.boolean()),
    linkedinUrl: v.optional(v.string()),
    visaSponsorship: v.boolean(),

    // Relationships (Using Convex IDs instead of Ints)
    employmentTypeId: v.id("employment_types"),
    experienceId: v.id("experience_levels"),
    workLocationId: v.id("work_locations"),
  })
    // Indexes for fast relational querying
    .index("by_employmentType", ["employmentTypeId"])
    .index("by_experience", ["experienceId"])
    .index("by_workLocation", ["workLocationId"]),

  jobs: defineTable({
    title: v.string(),
    description: v.string(),
    location: v.string(), // e.g. "Remote", "New York"
    visaSponsorship: v.boolean(),
    jobSkills: v.array(v.string()),

    // One-to-many relationships
    workLocationId: v.id("work_locations"),
    employmentTypeId: v.id("employment_types"),
    sourceId: v.id("job_sources"),

    applicationUrl: v.optional(v.string()),
    company: v.string(),
  })
    // Indexes for fast relational querying
    .index("by_workLocation", ["workLocationId"])
    .index("by_employmentType", ["employmentTypeId"])
    .index("by_source", ["sourceId"]),

  // Explicit Join Table: Users <-> Job Roles
  user_job_roles: defineTable({
    userId: v.id("users"),
    jobRoleId: v.id("job_roles"),
  })
    .index("by_user", ["userId"])
    .index("by_role", ["jobRoleId"])
    .index("by_user_and_role", ["userId", "jobRoleId"]),

  // Explicit Join Table: Jobs <-> Job Roles
  job_job_roles: defineTable({
    jobId: v.id("jobs"),
    jobRoleId: v.id("job_roles"),
  })
    .index("by_job", ["jobId"])
    .index("by_role", ["jobRoleId"])
    .index("by_job_and_role", ["jobId", "jobRoleId"]),

  oxylabs_jobs: defineTable({
    oxylabsJobId: v.string(),
    cronJobId: v.string(),
    jobBoard: v.optional(v.string()),
    submittedUrl: v.optional(v.string()),
    submittedQuery: v.optional(v.string()),
    status: v.union(
      v.literal("pending"),
      v.literal("completed"),
      v.literal("faulted"),
    ),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_oxylabsJobId", ["oxylabsJobId"])
    .index("by_cronJobId", ["cronJobId"]),
});
