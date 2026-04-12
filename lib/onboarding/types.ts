/** Draft collected by the onboarding UI; wire to Supabase when you implement persistence. */
export type OnboardingDraft = {
  firstName: string;
  lastName: string;
  linkedinUrl: string;
  targetRoles: string[];
  workLocation: string;
  visaSponsorship: boolean;
  experience: string;
  employmentType: string;
  resumeFileName: string | null;
};
