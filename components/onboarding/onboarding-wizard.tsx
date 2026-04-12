"use client";

import * as React from "react";
import { ChevronLeft, Plus, X } from "lucide-react";

import { Button, buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  PLACEHOLDER_EMPLOYMENT_TYPES,
  PLACEHOLDER_EXPERIENCE_LEVELS,
  PLACEHOLDER_JOB_ROLES,
  PLACEHOLDER_WORK_LOCATIONS,
} from "@/lib/onboarding/placeholder-options";
import type { OnboardingDraft } from "@/lib/onboarding/types";
import { cn } from "@/lib/utils";

const TOTAL_STEPS = 5;

const STEP_TITLES = [
  "Your profile",
  "Target roles",
  "Work preferences",
  "Experience",
  "Resume",
];

function normalizeLinkedin(input: string) {
  const t = input.trim();
  if (!t) return "";
  if (/^https?:\/\//i.test(t)) return t;
  return `https://${t}`;
}

function isValidLinkedin(input: string) {
  const href = normalizeLinkedin(input);
  if (!href) return false;
  try {
    const u = new URL(href);
    return u.hostname.toLowerCase().includes("linkedin.com");
  } catch {
    return false;
  }
}

function labelFor(
  options: { value: string; label: string }[],
  value: string,
) {
  return options.find((o) => o.value === value)?.label ?? value;
}

function stubComplete(draft: OnboardingDraft) {
  if (process.env.NODE_ENV === "development") {
    globalThis.console?.info?.(
      "[onboarding] draft — wire to Supabase + set onboardingStatus",
      draft,
    );
  }
}

export function OnboardingWizard() {
  const [step, setStep] = React.useState(0);
  const [firstName, setFirstName] = React.useState("");
  const [lastName, setLastName] = React.useState("");
  const [linkedinUrl, setLinkedinUrl] = React.useState("");
  const [targetRoles, setTargetRoles] = React.useState<string[]>([]);
  const [rolesOpen, setRolesOpen] = React.useState(false);
  const [workLocation, setWorkLocation] = React.useState<string | null>(null);
  const [visaSponsorship, setVisaSponsorship] = React.useState(false);
  const [experience, setExperience] = React.useState<string | null>(null);
  const [employmentType, setEmploymentType] = React.useState<string | null>(
    null,
  );
  const [resumeName, setResumeName] = React.useState<string | null>(null);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const progressValue = ((step + 1) / TOTAL_STEPS) * 100;

  const step1Valid =
    firstName.trim().length > 0 &&
    lastName.trim().length > 0 &&
    isValidLinkedin(linkedinUrl);

  const step2Valid = targetRoles.length >= 1 && targetRoles.length <= 3;

  const step3Valid = workLocation !== null && workLocation.length > 0;

  const step4Valid =
    experience !== null &&
    experience.length > 0 &&
    employmentType !== null &&
    employmentType.length > 0;

  const step5Valid = resumeName !== null && resumeName.length > 0;

  const canContinue = React.useMemo(() => {
    switch (step) {
      case 0:
        return step1Valid;
      case 1:
        return step2Valid;
      case 2:
        return step3Valid;
      case 3:
        return step4Valid;
      default:
        return false;
    }
  }, [step, step1Valid, step2Valid, step3Valid, step4Valid]);

  function addRole(value: string) {
    if (targetRoles.includes(value)) return;
    if (targetRoles.length >= 3) return;
    setTargetRoles((prev) => [...prev, value]);
    setRolesOpen(false);
  }

  function removeRole(value: string) {
    setTargetRoles((prev) => prev.filter((v) => v !== value));
  }

  function goNext() {
    if (step < TOTAL_STEPS - 1) setStep((s) => s + 1);
  }

  function goBack() {
    if (step > 0) setStep((s) => s - 1);
  }

  function handleComplete() {
    const draft: OnboardingDraft = {
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      linkedinUrl: normalizeLinkedin(linkedinUrl),
      targetRoles,
      workLocation: workLocation ?? "",
      visaSponsorship,
      experience: experience ?? "",
      employmentType: employmentType ?? "",
      resumeFileName: resumeName,
    };
    stubComplete(draft);
  }

  return (
    <Card className="border-border/80 shadow-lg shadow-foreground/5">
      <CardHeader className="gap-3 border-b border-border/60 pb-4">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Onboarding
            </p>
            <CardTitle className="text-xl sm:text-2xl">
              {STEP_TITLES[step]}
            </CardTitle>
            <CardDescription>
              Step {step + 1} of {TOTAL_STEPS} — a few details before your
              workspace is ready.
            </CardDescription>
          </div>
          <p className="text-sm tabular-nums text-muted-foreground">
            {Math.round(progressValue)}%
          </p>
        </div>
        <Progress value={progressValue} className="gap-2">
          <span className="sr-only">
            Progress: step {step + 1} of {TOTAL_STEPS}
          </span>
        </Progress>
      </CardHeader>

      <CardContent className="space-y-6 pt-2">
        {step === 0 && (
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="firstName">First name</Label>
                <Input
                  id="firstName"
                  autoComplete="given-name"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="Ada"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Last name</Label>
                <Input
                  id="lastName"
                  autoComplete="family-name"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="Lovelace"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="linkedin">LinkedIn profile URL</Label>
              <Input
                id="linkedin"
                type="url"
                inputMode="url"
                autoComplete="url"
                value={linkedinUrl}
                onChange={(e) => setLinkedinUrl(e.target.value)}
                placeholder="linkedin.com/in/your-profile"
              />
              <p className="text-xs text-muted-foreground">
                Use your public LinkedIn URL (we will normalize{" "}
                <span className="font-mono text-foreground/80">https://</span>
                ).
              </p>
              {linkedinUrl.trim().length > 0 && !isValidLinkedin(linkedinUrl) ? (
                <p className="text-xs text-destructive" role="alert">
                  Enter a valid LinkedIn URL (hostname must include linkedin.com).
                </p>
              ) : null}
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Choose up to three roles you are targeting. Search and add each
              role.
            </p>
            <div className="flex flex-wrap gap-2">
              {targetRoles.length === 0 ? (
                <span className="text-sm text-muted-foreground">
                  No roles selected yet.
                </span>
              ) : (
                targetRoles.map((value) => (
                  <span
                    key={value}
                    className="inline-flex items-center gap-1 rounded-full border border-border bg-muted/60 px-3 py-1 text-xs font-medium text-foreground"
                  >
                    {labelFor(PLACEHOLDER_JOB_ROLES, value)}
                    <button
                      type="button"
                      className="rounded-full p-0.5 text-muted-foreground transition-colors hover:bg-background hover:text-foreground"
                      onClick={() => removeRole(value)}
                      aria-label={`Remove ${labelFor(PLACEHOLDER_JOB_ROLES, value)}`}
                    >
                      <X className="size-3.5" />
                    </button>
                  </span>
                ))
              )}
            </div>
            <Popover open={rolesOpen} onOpenChange={setRolesOpen}>
              <PopoverTrigger
                type="button"
                disabled={targetRoles.length >= 3}
                className={cn(
                  buttonVariants({ variant: "outline", size: "default" }),
                  "h-auto min-h-10 w-full justify-between gap-2 border-dashed py-2.5 font-medium",
                )}
              >
                <span className="flex items-center gap-2">
                  <Plus className="size-4 shrink-0" />
                  Add role
                </span>
                <span className="text-xs font-normal text-muted-foreground">
                  {targetRoles.length}/3
                </span>
              </PopoverTrigger>
              <PopoverContent className="w-[min(100vw-2rem,22rem)] p-0" align="start">
                <Command>
                  <CommandInput placeholder="Search roles…" />
                  <CommandList>
                    <CommandEmpty>No matching roles.</CommandEmpty>
                    <CommandGroup heading="Roles">
                      {PLACEHOLDER_JOB_ROLES.map((opt) => (
                        <CommandItem
                          key={opt.value}
                          value={`${opt.label} ${opt.value}`}
                          disabled={targetRoles.includes(opt.value)}
                          onSelect={() => addRole(opt.value)}
                        >
                          {opt.label}
                        </CommandItem>
                      ))}
                    </CommandGroup>
                  </CommandList>
                </Command>
              </PopoverContent>
            </Popover>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <div className="space-y-2">
              <Label id="work-location-label">Work location</Label>
              <Select
                value={workLocation}
                onValueChange={(v) => setWorkLocation(v)}
              >
                <SelectTrigger
                  id="work-location"
                  className="w-full min-w-0"
                  aria-labelledby="work-location-label"
                >
                  <SelectValue placeholder="Select work location" />
                </SelectTrigger>
                <SelectContent>
                  {PLACEHOLDER_WORK_LOCATIONS.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Separator />
            <div className="flex items-start gap-3">
              <Checkbox
                id="visa"
                checked={visaSponsorship}
                onCheckedChange={(v) => setVisaSponsorship(Boolean(v))}
                className="mt-0.5"
              />
              <div className="space-y-1">
                <Label htmlFor="visa" className="cursor-pointer font-medium">
                  I need visa sponsorship
                </Label>
                <p className="text-xs text-muted-foreground">
                  Check this if you will need employer support for a work visa.
                </p>
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="grid gap-6 sm:grid-cols-1">
            <div className="space-y-2">
              <Label id="experience-label">Experience level</Label>
              <Select
                value={experience}
                onValueChange={(v) => setExperience(v)}
              >
                <SelectTrigger
                  id="experience"
                  className="w-full min-w-0"
                  aria-labelledby="experience-label"
                >
                  <SelectValue placeholder="Select experience" />
                </SelectTrigger>
                <SelectContent>
                  {PLACEHOLDER_EXPERIENCE_LEVELS.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label id="employment-label">Employment type</Label>
              <Select
                value={employmentType}
                onValueChange={(v) => setEmploymentType(v)}
              >
                <SelectTrigger
                  id="employment"
                  className="w-full min-w-0"
                  aria-labelledby="employment-label"
                >
                  <SelectValue placeholder="Select employment type" />
                </SelectTrigger>
                <SelectContent>
                  {PLACEHOLDER_EMPLOYMENT_TYPES.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Upload your resume (UI only — file is not sent anywhere yet).
            </p>
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.doc,.docx,application/pdf"
              className="sr-only"
              onChange={(e) => {
                const f = e.target.files?.[0];
                setResumeName(f?.name ?? null);
              }}
            />
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button
                type="button"
                variant="outline"
                className="w-full sm:w-auto"
                onClick={() => fileInputRef.current?.click()}
              >
                Choose file
              </Button>
              <span
                className={cn(
                  "truncate text-sm",
                  resumeName ? "text-foreground" : "text-muted-foreground",
                )}
              >
                {resumeName ?? "No file selected"}
              </span>
            </div>
          </div>
        )}
      </CardContent>

      <CardFooter className="flex flex-col gap-3 border-t border-border/60 bg-muted/30 pt-4 sm:flex-row sm:justify-between">
        <Button
          type="button"
          variant="ghost"
          className="w-full sm:w-auto"
          disabled={step === 0}
          onClick={goBack}
        >
          <ChevronLeft className="size-4" />
          Back
        </Button>
        {step < TOTAL_STEPS - 1 ? (
          <Button
            type="button"
            className="w-full sm:w-auto"
            disabled={!canContinue}
            onClick={goNext}
          >
            Continue
          </Button>
        ) : (
          <Button
            type="button"
            className="w-full sm:w-auto"
            disabled={!step5Valid}
            onClick={handleComplete}
          >
            Complete
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
