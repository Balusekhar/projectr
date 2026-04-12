/**
 * TODO: Replace every export below with values from your Supabase enums:
 * - jobRolesEnum → PLACEHOLDER_JOB_ROLES
 * - workLocationEnum → PLACEHOLDER_WORK_LOCATIONS
 * - experienceEnum → PLACEHOLDER_EXPERIENCE_LEVELS
 * - employmentTypeEnum → PLACEHOLDER_EMPLOYMENT_TYPES
 *
 * Keep { value, label } shape so the UI can map cleanly to DB inserts.
 */

export type LabeledOption = { value: string; label: string };

export const PLACEHOLDER_JOB_ROLES: LabeledOption[] = [
  { value: "software_engineer", label: "Software engineer" },
  { value: "product_manager", label: "Product manager" },
  { value: "data_scientist", label: "Data scientist" },
  { value: "designer", label: "Designer" },
  { value: "devops", label: "DevOps / platform" },
  { value: "qa_engineer", label: "QA engineer" },
];

export const PLACEHOLDER_WORK_LOCATIONS: LabeledOption[] = [
  { value: "remote", label: "Remote" },
  { value: "hybrid", label: "Hybrid" },
  { value: "onsite", label: "On-site" },
];

export const PLACEHOLDER_EXPERIENCE_LEVELS: LabeledOption[] = [
  { value: "entry", label: "Entry level" },
  { value: "mid", label: "Mid level" },
  { value: "senior", label: "Senior" },
  { value: "lead", label: "Lead / staff" },
];

export const PLACEHOLDER_EMPLOYMENT_TYPES: LabeledOption[] = [
  { value: "full_time", label: "Full-time" },
  { value: "part_time", label: "Part-time" },
  { value: "contract", label: "Contract" },
];
