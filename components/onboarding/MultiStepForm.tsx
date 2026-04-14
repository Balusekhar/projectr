"use client";

import * as React from "react";
import { useState, useEffect } from "react";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { MultiSelect, Option } from "./MultiSelect";
import { createClient } from "@/lib/supabase/client";
import { getSession } from "@/lib/supabase/supabaseFunctions";

import {
  step1Schema,
  step2Schema,
  step3Schema,
  step4Schema,
} from "@/lib/schemas/onboarding";
import { OnboardingPayload } from "@/types";

type OnboardingOptions = {
  jobRoles: { id: number; jobRole: string }[];
  experienceLevels: { id: number; experienceLevel: string }[];
  employmentTypes: { id: number; employmentType: string }[];
  workLocations: { id: number; workLocation: string }[];
};

export function MultiStepForm() {
     const supabase = createClient();
     
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(true);
  const [options, setOptions] = useState<OnboardingOptions | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [userEmail, setUserEmail] = useState("");

  console.log(options);
  useEffect(() => {
    const fetchSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session) {
        setUserEmail(session.user?.email || "");
      }
    };
    fetchSession();
  }, [supabase]);

  const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
    linkedinUrl: "",
    targetedRoles: [] as string[],
    workLocationId: "",
    visaSponsorship: "",
    experienceId: "",
    employmentTypeId: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    fetch("/api/onboarding")
      .then((res) => res.json())
      .then((data) => {
        setOptions(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const handleNext = () => {
    let schema;
    if (step === 1) schema = step1Schema;
    if (step === 2) schema = step2Schema;
    if (step === 3) schema = step3Schema;
    
    if (schema) {
      const result = schema.safeParse(formData);
      if (!result.success) {
        const fieldErrors: Record<string, string> = {};
        const flattened: Record<string, string[] | undefined> = result.error.flatten().fieldErrors;
        for (const key in flattened) {
          const errorMsgs = flattened[key];
          if (errorMsgs && errorMsgs.length > 0) {
            fieldErrors[key] = errorMsgs[0];
          }
        }
        setErrors(fieldErrors);
        return;
      }
    }
    setErrors({});
    setStep((s) => s + 1);
  };

  const handleBack = () => setStep((s) => s - 1);

  const handleSubmit = async () => {
    const result = step4Schema.safeParse(formData);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      const flattened: Record<string, string[] | undefined> = result.error.flatten().fieldErrors;
      for (const key in flattened) {
        const errorMsgs = flattened[key];
        if (errorMsgs && errorMsgs.length > 0) {
          fieldErrors[key] = errorMsgs[0];
        }
      }
      setErrors(fieldErrors);
      return;
    }
    setErrors({});
    setSubmitting(true);

    try {
      const payload = {
        email: userEmail,
        ...formData,
        targetedRoles: formData.targetedRoles.map(Number),
        workLocationId: Number(formData.workLocationId),
        visaSponsorship: formData.visaSponsorship === "true",
        experienceId: Number(formData.experienceId),
        employmentTypeId: Number(formData.employmentTypeId),
      };

      console.log("Onboarding Form Submitting Payload:", payload);

      const res = await fetch("/api/onboarding", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        router.push("/dashboard");
      } else {
        const data = await res.json();
        setErrors({ submit: data.error || "Something went wrong." });
      }

    } catch (e) {
      setErrors({ submit: "Failed to submit." });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="p-8 text-center text-muted-foreground animate-pulse">Loading....</div>;
  }

  if (!options) {
    return <div className="p-8 text-center text-destructive">Failed to load</div>;
  }

  const roleOptions: Option[] = options.jobRoles.map((r) => ({
    value: String(r.id),
    label: r.jobRole,
  }));

  const stepsCount = 4;

  const contentVariants = {
    initial: { opacity: 0, x: 20 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 },
  };

  return (
    <div className="w-full max-w-lg mx-auto bg-card rounded-xl border border-border/50 shadow-lg p-6 sm:p-8 flex flex-col min-h-[400px]">
      <div className="mb-8">
        <div className="flex gap-2 mb-2">
          {Array.from({ length: stepsCount }).map((_, i) => (
            <div
              key={i}
              className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${
                i + 1 <= step ? "bg-primary" : "bg-primary/20"
              }`}
            />
          ))}
        </div>
        <p className="text-sm font-medium text-muted-foreground mt-2">
          Step {step} of {stepsCount}
        </p>
      </div>

      <div className="flex-1 relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            variants={contentVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.3 }}
            className="flex flex-col gap-5 h-full"
          >
            {step === 1 && (
              <>
                <div className="mb-2">
                  <h2 className="text-2xl font-bold tracking-tight text-foreground">Welcome to ProjectR</h2>
                  <p className="text-sm text-muted-foreground mt-1">First, let's get your details.</p>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="firstname">First name <span className="text-destructive">*</span></Label>
                  <Input
                    id="firstname"
                    placeholder="Jane"
                    value={formData.firstname}
                    onChange={(e) => setFormData({ ...formData, firstname: e.target.value })}
                    className={`h-12 ${errors.firstname ? "border-destructive focus-visible:ring-destructive/50" : ""}`}
                  />
                  {errors.firstname && <p className="text-xs text-destructive">{errors.firstname}</p>}
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="lastname">Last name <span className="text-destructive">*</span></Label>
                  <Input
                    id="lastname"
                    placeholder="Doe"
                    value={formData.lastname}
                    onChange={(e) => setFormData({ ...formData, lastname: e.target.value })}
                    className={`h-12 ${errors.lastname ? "border-destructive focus-visible:ring-destructive/50" : ""}`}
                  />
                  {errors.lastname && <p className="text-xs text-destructive">{errors.lastname}</p>}
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="linkedinUrl">LinkedIn URL</Label>
                  <Input
                    id="linkedinUrl"
                    placeholder="https://linkedin.com/in/janedoe"
                    value={formData.linkedinUrl}
                    onChange={(e) => setFormData({ ...formData, linkedinUrl: e.target.value })}
                    className={`h-12 ${errors.linkedinUrl ? "border-destructive focus-visible:ring-destructive/50" : ""}`}
                  />
                  {errors.linkedinUrl && <p className="text-xs text-destructive">{errors.linkedinUrl}</p>}
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <div className="mb-2">
                  <h2 className="text-2xl font-bold tracking-tight text-foreground">Career Ambition</h2>
                  <p className="text-sm text-muted-foreground mt-1">What roles are you looking to match with?</p>
                </div>
                <div className="grid gap-2 items-start mt-2">
                  <Label>Targeted roles (up to 3) <span className="text-destructive">*</span></Label>
                  <MultiSelect
                    options={roleOptions}
                    selected={formData.targetedRoles}
                    onChange={(selected) => setFormData({ ...formData, targetedRoles: selected })}
                    maxSelected={3}
                    placeholder="Search roles..."
                  />
                  {errors.targetedRoles && <p className="text-xs text-destructive">{errors.targetedRoles}</p>}
                </div>
              </>
            )}

            {step === 3 && (
              <>
                <div className="mb-2">
                  <h2 className="text-2xl font-bold tracking-tight text-foreground">Sponsorship & Location</h2>
                  <p className="text-sm text-muted-foreground mt-1">This helps us narrow down your search.</p>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="workLocation">Work Location <span className="text-destructive">*</span></Label>
                  <Select
                    value={formData.workLocationId}
                    onValueChange={(val) => setFormData({ ...formData, workLocationId: val || "" })}
                  >
                    <SelectTrigger id="workLocation" className={`w-full h-12 ${errors.workLocationId ? "border-destructive focus:ring-destructive/50" : ""}`}>
                      <SelectValue placeholder="Select location">
                        {(value) => {
                          if (value == null || value === "") {
                            return "Select location";
                          }
                          const loc = options.workLocations.find(
                            (l) => String(l.id) === String(value),
                          );
                          return loc?.workLocation ?? "";
                        }}
                      </SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      {options.workLocations.map((loc) => (
                        <SelectItem key={loc.id} value={String(loc.id)}>
                          {loc.workLocation}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.workLocationId && <p className="text-xs text-destructive">{errors.workLocationId}</p>}
                </div>
                
                <div className="grid gap-4 mt-4">
                  <Label>Do you require Visa Sponsorship? <span className="text-destructive">*</span></Label>
                  <RadioGroup
                    value={formData.visaSponsorship}
                    onValueChange={(val) => setFormData({ ...formData, visaSponsorship: val })}
                    className="flex gap-4"
                  >
                    <Label 
                      htmlFor="visa-yes" 
                      className="flex items-center space-x-2 border rounded-md p-3 flex-1 border-input hover:bg-accent hover:text-accent-foreground cursor-pointer transition-colors has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-primary/5 font-normal"
                    >
                      <RadioGroupItem value="true" id="visa-yes" />
                      <span>Yes</span>
                    </Label>
                    <Label 
                      htmlFor="visa-no" 
                      className="flex items-center space-x-2 border rounded-md p-3 flex-1 border-input hover:bg-accent hover:text-accent-foreground cursor-pointer transition-colors has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-primary/5 font-normal"
                    >
                      <RadioGroupItem value="false" id="visa-no" />
                      <span>No</span>
                    </Label>
                  </RadioGroup>
                  {errors.visaSponsorship && <p className="text-xs text-destructive">{errors.visaSponsorship}</p>}
                </div>
              </>
            )}

            {step === 4 && (
              <>
                <div className="mb-2">
                  <h2 className="text-2xl font-bold tracking-tight text-foreground">Finish Up</h2>
                  <p className="text-sm text-muted-foreground mt-1">Tell us about your background.</p>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="experienceId">Experience Level <span className="text-destructive">*</span></Label>
                  <Select
                    value={formData.experienceId}
                    onValueChange={(val) => setFormData({ ...formData, experienceId: val || "" })}
                  >
                    <SelectTrigger id="experienceId" className={`w-full h-12 ${errors.experienceId ? "border-destructive" : ""}`}>
                      <SelectValue placeholder="Select level" />
                    </SelectTrigger>
                    <SelectContent>
                      {options.experienceLevels.map((exp) => (
                        <SelectItem key={exp.id} value={String(exp.id)}>
                          {exp.experienceLevel}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.experienceId && <p className="text-xs text-destructive">{errors.experienceId}</p>}
                </div>

                <div className="grid gap-2 mt-4">
                  <Label htmlFor="employmentTypeId">Employment Type <span className="text-destructive">*</span></Label>
                  <Select
                    value={formData.employmentTypeId}
                    onValueChange={(val) => setFormData({ ...formData, employmentTypeId: val || "" })}
                  >
                    <SelectTrigger id="employmentTypeId" className={`w-full h-12 ${errors.employmentTypeId ? "border-destructive" : ""}`}>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      {options.employmentTypes.map((emp) => (
                        <SelectItem key={emp.id} value={String(emp.id)}>
                          {emp.employmentType}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.employmentTypeId && <p className="text-xs text-destructive">{errors.employmentTypeId}</p>}
                </div>
                {errors.submit && (
                  <div className="mt-4 p-3 bg-destructive/10 text-destructive text-sm rounded-md">
                    {errors.submit}
                  </div>
                )}
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-8 pt-4 border-t border-border flex justify-between gap-4">
        <Button
          type="button"
          variant="outline"
          onClick={handleBack}
          disabled={step === 1 || submitting}
          className="w-24"
        >
          Back
        </Button>
        {step < stepsCount ? (
          <Button type="button" onClick={handleNext} className="w-24 text-[var(--button-text)]">
            Next
          </Button>
        ) : (
          <Button type="button" onClick={handleSubmit} disabled={submitting} className="w-32 text-[var(--button-text)]">
            {submitting ? "Submitting..." : "Complete"}
          </Button>
        )}
      </div>
    </div>
  );
}
