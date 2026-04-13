import { z } from "zod";

export const step1Schema = z.object({
  firstname: z.string().min(2, "First name is required"),
  lastname: z.string().min(2, "Last name is required"),
  linkedinUrl: z.string().url("Valid URL required").or(z.literal("")),
});

export const step2Schema = z.object({
  targetedRoles: z.array(z.string()).min(1, "Select at least 1 role").max(3, "Select up to 3 roles"),
});

export const step3Schema = z.object({
  workLocationId: z.string().min(1, "Work location is required"),
  visaSponsorship: z.enum(["true", "false"] as const, {
    message: "Sponsorship selection is required",
  }),
});

export const step4Schema = z.object({
  experienceId: z.string().min(1, "Experience is required"),
  employmentTypeId: z.string().min(1, "Employment type is required"),
});

export const onboardingFrontendSchema = step1Schema.merge(step2Schema).merge(step3Schema).merge(step4Schema);

export const onboardingApiSchema = z.object({
  email: z.string().email(),
  firstname: z.string().min(2),
  lastname: z.string().min(2),
  linkedinUrl: z.string().url().or(z.literal("")),
  targetedRoles: z.array(z.number()).min(1).max(3),
  workLocationId: z.number().positive(),
  visaSponsorship: z.boolean(),
  experienceId: z.number().positive(),
  employmentTypeId: z.number().positive(),
});
