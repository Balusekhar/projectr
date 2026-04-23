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
    
    // Many-to-many relationship (Array of IDs in Convex)
    jobRoles: v.array(v.id("job_roles")),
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
    
    // Many-to-many relationship
    jobRoles: v.array(v.id("job_roles")),
    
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
});
