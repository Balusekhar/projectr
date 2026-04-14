"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn, timeAgo } from "@/lib/utils";
import {
  Briefcase,
  MapPin,
  Clock,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Globe,
  ExternalLink,
  Loader2,
} from "lucide-react";

interface Job {
  id: string;
  title: string;
  description: string;
  location: string;
  visaSponsorship: boolean;
  jobSkills: string[];
  company: string;
  applicationUrl: string | null;
  workLocation: { workLocation: string };
  employmentType: { employmentType: string };
  source: { sourceName: string };
  createdAt: string;
}

interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export default function DashboardPage() {
  const router = useRouter();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [meta, setMeta] = useState<PaginationMeta | null>(null);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);

  const fetchJobs = async (currentPage: number) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/jobs?page=${currentPage}&limit=9`);
      if (res.status === 401) {
        router.push("/");
        return;
      }
      if (!res.ok) throw new Error("Failed to fetch");
      const json = await res.json();
      if (json.data) {
        setJobs(json.data);
        setMeta(json.meta);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs(page);
  }, [page]);

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut({ scope: "local" });
    router.push("/");
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-30 w-full border-b border-border bg-background/80 backdrop-blur-md">
        <div className="container mx-auto flex h-16 items-center px-4 md:px-8">
          <div className="flex flex-1 items-center justify-between">
            <h1 className="text-xl font-semibold tracking-tight cursor-default">
              Jobs Dashboard
            </h1>
            <Button
              variant="outline"
              size="sm"
              onClick={handleSignOut}
              className="gap-2 text-muted-foreground hover:text-foreground"
            >
              <LogOut className="h-4 w-4" />
              <span className="hidden md:inline">Sign Out</span>
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 md:px-8 py-10">
        <div className="mb-10">
          <h2 className="text-3xl font-bold tracking-tight mb-2">
            Recommended Roles
          </h2>
          <p className="text-muted-foreground text-lg">
            Explore curated opportunities matching your profile.
          </p>
        </div>

        {loading ? (
          <div className="flex grow min-h-[400px] flex-col items-center justify-center space-y-4">
            <Loader2 className="h-10 w-10 animate-spin text-primary" />
            <p className="text-muted-foreground animate-pulse font-medium">
              Loading tailored jobs...
            </p>
          </div>
        ) : jobs.length === 0 ? (
          <div className="flex min-h-[400px] flex-col items-center justify-center text-center p-8 border border-dashed border-border rounded-2xl bg-muted/5">
            <Briefcase className="h-14 w-14 text-muted-foreground/40 mb-5" />
            <h3 className="text-xl font-medium">No jobs found</h3>
            <p className="text-muted-foreground max-w-sm mt-3">
              We couldn't find any roles at the moment. Please check back later.
            </p>
          </div>
        ) : (
          <>
            <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
              {jobs.map((job) => (
                <div
                  key={job.id}
                  className="group relative flex flex-col h-full overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:shadow-md hover:border-primary/40 focus-within:ring-2 focus-within:ring-primary/50"
                  style={{ backgroundColor: "var(--color-background)" }}
                >
                  <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 pointer-events-none" />
                  
                  <div className="flex flex-col flex-1">
                    <div className="mb-4">
                      <h3 className="text-xl font-bold line-clamp-2 leading-tight group-hover:text-primary transition-colors">
                        {job.title}
                      </h3>
                      <div className="flex justify-between items-center mt-1.5">
                        <p className="text-muted-foreground font-medium">
                          {job.company}
                        </p>
                        <span className="text-xs text-muted-foreground/70 font-medium whitespace-nowrap">
                          {timeAgo(job.createdAt)}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-3 mb-6">
                      <div className="flex items-center text-sm font-medium text-muted-foreground gap-3">
                        <MapPin className="h-4 w-4 text-primary/70 shrink-0" />
                        <span className="truncate">{job.location}</span>
                      </div>
                      <div className="flex items-center text-sm font-medium text-muted-foreground gap-3">
                        <Briefcase className="h-4 w-4 text-primary/70 shrink-0" />
                        <span>{job.workLocation?.workLocation || "N/A"}</span>
                      </div>
                      <div className="flex items-center text-sm font-medium text-muted-foreground gap-3">
                        <Clock className="h-4 w-4 text-primary/70 shrink-0" />
                        <span>{job.employmentType?.employmentType || "Full-time"}</span>
                      </div>
                      {job.visaSponsorship && (
                        <div className="flex items-center text-sm font-medium text-blue-600 dark:text-blue-400 gap-3">
                          <Globe className="h-4 w-4 shrink-0" />
                          <span>Visa Sponsorship Available</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="mt-auto flex flex-col">
                    {job.jobSkills && job.jobSkills.length > 0 && (
                      <div className="mb-6 flex flex-wrap gap-2">
                        {job.jobSkills.slice(0, 3).map((skill, idx) => (
                          <span
                            key={idx}
                            className="inline-flex items-center rounded-full bg-muted/20 px-3 py-1 text-xs font-semibold text-foreground ring-1 ring-inset ring-muted/30"
                          >
                            {skill}
                          </span>
                        ))}
                        {job.jobSkills.length > 3 && (
                          <span className="inline-flex items-center rounded-full bg-muted/10 px-3 py-1 text-xs font-semibold text-muted-foreground ring-1 ring-inset ring-muted/20">
                            +{job.jobSkills.length - 3}
                          </span>
                        )}
                      </div>
                    )}

                    <div className="pt-2">
                      {job.applicationUrl ? (
                        <a
                          href={job.applicationUrl}
                          target="_blank"
                          rel="noreferrer noopener"
                          className={cn(
                            buttonVariants({ variant: "default", size: "lg" }),
                            "w-full gap-2 shadow-sm relative overflow-hidden group-hover:before:absolute group-hover:before:inset-0 group-hover:before:bg-white/10 group-hover:before:transition-colors"
                          )}
                          style={{ color: "var(--button-text)" }}
                        >
                          Apply Now
                          <ExternalLink className="h-4 w-4" style={{ color: "var(--button-text)" }} />
                        </a>
                      ) : (
                        <Button
                          variant="secondary"
                          size="lg"
                          className="w-full gap-2 opacity-70 cursor-not-allowed"
                          disabled
                        >
                          No Link Available
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination Controls */}
            {meta && meta.totalPages > 1 && (
              <div className="mt-12 flex items-center justify-center gap-6">
                <Button
                  variant="outline"
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="gap-2 min-w-[120px] rounded-full"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Previous
                </Button>
                <div className="text-sm font-medium px-4">
                  Page <span className="font-bold text-foreground">{page}</span> of{" "}
                  <span className="font-bold text-foreground">{meta.totalPages}</span>
                </div>
                <Button
                  variant="outline"
                  onClick={() => setPage((p) => Math.min(meta.totalPages, p + 1))}
                  disabled={page === meta.totalPages}
                  className="gap-2 min-w-[120px] rounded-full"
                >
                  Next
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
