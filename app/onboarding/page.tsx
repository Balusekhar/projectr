"use client";

import Link from "next/link";

import { OnboardingWizard } from "@/components/onboarding/onboarding-wizard";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function OnboardingPage() {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <div
        className="pointer-events-none fixed inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:24px_32px] opacity-50 [mask-image:radial-gradient(ellipse_75%_55%_at_50%_0%,black_45%,transparent)]"
        aria-hidden
      />
      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-lg flex-col px-4 py-10 md:px-6">
        <header className="mb-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-lg font-semibold tracking-tight">
            <span className="inline-flex size-2 rounded-full bg-primary" />
            <span>ProjectR</span>
          </div>
          <Link
            href="/"
            className={cn(buttonVariants({ variant: "ghost", size: "sm" }))}
          >
            Home
          </Link>
        </header>
        <main className="flex flex-1 flex-col pb-10">
          <OnboardingWizard />
        </main>
      </div>
    </div>
  );
}
