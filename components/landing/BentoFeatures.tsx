"use client";

import { motion, Variants } from "framer-motion";
import { Bell, ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
};

/* ─── Reusable card shell ─── */
function BentoCard({
  className = "",
  children,
  index,
}: {
  className?: string;
  children: React.ReactNode;
  index: number;
}) {
  return (
    <motion.div
      custom={index}
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      className={`rounded-3xl overflow-hidden ${className}`}
    >
      {children}
    </motion.div>
  );
}

/* ─── Platform SVGs ─── */
const GmailIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z"/>
  </svg>
);

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
  </svg>
);

const TelegramIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
  </svg>
);

const DiscordIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z"/>
  </svg>
);

/* ─── Card 1 – Instant Job Alerts ─── */
function JobAlertsCard() {
  return (
    <BentoCard
      index={0}
      className="bg-[var(--color-primary-light)] p-8 flex flex-col gap-6 relative"
    >
      <div className="relative z-10">
        <h3 className="text-xl font-semibold text-[var(--color-foreground)] mb-2">
          Instant Job Alerts
        </h3>
        <p className="text-[var(--color-muted)] text-sm leading-relaxed max-w-xs">
          Fresh roles pushed the moment they&apos;re scraped — hours before
          aggregators pick them up.
        </p>
      </div>

      {/* Telegram notification mockup */}
      <div className="flex-1 flex items-end justify-end mt-4">
        <div className="w-full max-w-[320px] rounded-tl-2xl rounded-tr-2xl rounded-bl-2xl bg-[var(--color-primary)] p-5 shadow-xl -mr-4 -mb-4">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
              <Bell className="w-4 h-4 text-white" strokeWidth={1.5} />
            </div>
            <div className="flex flex-col">
              <span className="text-white/60 text-[10px] font-semibold tracking-widest uppercase">
                New Job Alert
              </span>
            </div>
          </div>
          <p className="text-white font-semibold text-sm leading-snug mb-3">
            New match: Senior Full Stack Engineer at Google — 94% fit
          </p>
          <div className="flex items-center gap-1.5">
            <div className="w-3.5 h-3.5 rounded-full border border-white/40 flex items-center justify-center">
              <div className="w-1.5 h-1.5 rounded-full bg-white/60" />
            </div>
            <span className="text-white/50 text-xs">Posted 4 minutes ago</span>
          </div>
        </div>
      </div>
    </BentoCard>
  );
}

/* ─── Card 2 – AI Resume Rewrites ─── */
function ResumeRewritesCard() {
  return (
    <BentoCard
      index={1}
      className="bg-[var(--color-primary-light)] p-8 flex flex-col gap-6"
    >
      <div>
        <h3 className="text-xl font-semibold text-[var(--color-foreground)] mb-2">
          AI Resume Rewrites
        </h3>
        <p className="text-[var(--color-muted)] text-sm leading-relaxed max-w-xs">
          Each strong match ships with a version of your resume tailored to the
          role&apos;s keywords.
        </p>
      </div>

      {/* Resume transformation mockup */}
      <div className="flex-1 flex items-end justify-center mt-4 pb-2">
        <div className="flex items-center gap-3 w-full max-w-sm">
          {/* Original resume */}
          <div className="flex-1 bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <p className="text-[10px] text-[var(--color-muted)] font-medium mb-2.5">
              Resume.pdf
            </p>
            <div className="space-y-1.5">
              <div className="h-1.5 bg-gray-200 rounded-full w-full" />
              <div className="h-1.5 bg-gray-200 rounded-full w-4/5" />
              <div className="h-1.5 bg-gray-200 rounded-full w-full" />
              <div className="h-1.5 bg-gray-200 rounded-full w-3/5" />
              <div className="h-1.5 bg-gray-200 rounded-full w-full" />
            </div>
            <p className="text-[10px] text-[var(--color-muted)] mt-3">
              Original
            </p>
          </div>

          {/* Arrow */}
          <div className="w-9 h-9 rounded-full bg-[var(--color-primary)] flex items-center justify-center flex-shrink-0 shadow-md">
            <ArrowRight className="w-4 h-4 text-white" />
          </div>

          {/* Tailored resume */}
          <div className="flex-1 bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <p className="text-[10px] text-[var(--color-muted)] font-medium mb-2.5">
              Tailored.pdf
            </p>
            <div className="space-y-1.5">
              <div className="h-1.5 bg-[var(--color-primary)]/30 rounded-full w-full" />
              <div className="h-1.5 bg-[var(--color-primary)]/30 rounded-full w-4/5" />
              <div className="h-1.5 bg-[var(--color-primary)]/30 rounded-full w-full" />
              <div className="h-1.5 bg-[var(--color-primary)]/30 rounded-full w-3/5" />
              <div className="h-1.5 bg-[var(--color-primary)]/30 rounded-full w-full" />
            </div>
            <p className="text-[10px] text-[var(--color-primary)] mt-3 font-semibold">
              Google SWE
            </p>
          </div>
        </div>
      </div>
    </BentoCard>
  );
}

/* ─── Card 3 – Direct from Career Pages ─── */

const atsPlatforms = [
  { abbr: "Gh", name: "Greenhouse", logo: "/greenhouse.jpeg" },
  { abbr: "Le", name: "Lever", logo: "/lever.png" },
  { abbr: "As", name: "Ashby", logo: "/ashby.png" },
  { abbr: "Wk", name: "Workday", logo: "/workday.jpeg" },
  { abbr: "Yc", name: "Y Combinator", logo: "/yc.png" },
  { abbr: "+", name: "Career Pages", emoji: "💼" },
];

function CareerPagesCard() {
  return (
    <BentoCard
      index={2}
      className="bg-[var(--color-primary-light)] p-8 flex flex-col gap-6"
    >
      <div>
        <h3 className="text-xl font-semibold text-[var(--color-foreground)] mb-2">
          Direct from Career Pages
        </h3>
        <p className="text-[var(--color-muted)] text-sm leading-relaxed max-w-xs">
          We bypass aggregators. Roles come straight from company sites, so you
          see them first.
        </p>
      </div>

      {/* ATS logos grid */}
      <div className="grid grid-cols-3 gap-3 mt-4">
        {atsPlatforms.map((p) => (
          <div
            key={p.abbr}
            className="bg-white rounded-xl py-4 px-2 flex flex-col items-center justify-center gap-2 shadow-sm border border-white/60 hover:shadow-md transition-shadow"
          >
            {p.logo ? (
              <div className="relative w-8 h-8 flex items-center justify-center mix-blend-multiply">
                <Image src={p.logo} alt={p.name} fill sizes="32px" className="object-contain rounded-md" />
              </div>
            ) : p.emoji ? (
              <span className="text-2xl leading-none">{p.emoji}</span>
            ) : (
              <span className="text-[var(--color-primary)] font-bold text-lg">
                {p.abbr}
              </span>
            )}
            <span className="text-[var(--color-muted)] text-[11px] font-medium text-center leading-tight">
              {p.name}
            </span>
          </div>
        ))}
      </div>
    </BentoCard>
  );
}

/* ─── Card 4 – Get Early Access (CTA) ─── */
function EarlyAccessCard() {
  return (
    <BentoCard
      index={3}
      className="relative bg-[var(--color-primary)] p-8 flex flex-col justify-center overflow-hidden"
    >
      {/* Decorative circle */}
      <div className="absolute -right-12 -top-12 w-64 h-64 rounded-full bg-white/10 blur-2xl pointer-events-none" />
      <div className="absolute -left-12 -bottom-12 w-48 h-48 rounded-full bg-white/5 blur-xl pointer-events-none" />

      <div className="relative z-10 flex flex-col gap-5 items-start">
        <span className="w-fit rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm border border-white/20">
          Free to start
        </span>
        <div className="space-y-2">
          <h3 className="text-3xl md:text-4xl font-medium text-white leading-snug">
            Ready to beat the <br /> competition?
          </h3>
          <p className="text-white/80 text-sm leading-relaxed max-w-[280px]">
Automate your search and secure interviews before others even see the listing.
          </p>
        </div>
      </div>

      <button className="relative z-10 mt-8 w-fit flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[var(--color-primary)] shadow-lg shadow-black/10 transition-transform hover:scale-105 active:scale-95">
        Get Your Unfair Advantage
        <ArrowUpRight className="w-4 h-4" strokeWidth={2.5} />
      </button>
    </BentoCard>
  );
}

/* ─── Card 5 – Supported Platforms ─── */
function SupportedPlatformsCard() {
  const platforms = [
    { name: "Gmail", Icon: GmailIcon },
    { name: "WhatsApp", Icon: WhatsAppIcon },
    { name: "Telegram", Icon: TelegramIcon },
    { name: "Discord", Icon: DiscordIcon },
  ];

  return (
    <BentoCard
      index={4}
      className="md:col-span-2 bg-[var(--color-primary-light)] p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12"
    >
      <div className="flex-1 text-center md:text-left">
        <h3 className="text-2xl md:text-3xl font-medium text-[var(--color-foreground)] mb-3">
          Your favourite platforms supported
        </h3>
        <p className="text-[var(--color-muted)] text-base leading-relaxed max-w-lg mx-auto md:mx-0">
          Get notified instantly wherever you spend your time. We integrate directly with your favorite communication tools.
        </p>
      </div>

      <div className="flex items-center gap-4 md:gap-6 flex-wrap justify-center">
        {platforms.map((p) => (
          <div key={p.name} className="flex flex-col items-center gap-2 group cursor-default">
            <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-white shadow-sm border border-border/40 flex items-center justify-center transition-transform group-hover:-translate-y-1 group-hover:shadow-md">
              <p.Icon className="w-8 h-8 md:w-10 md:h-10 text-[var(--color-primary)] transition-transform group-hover:scale-110" />
            </div>
            <span className="text-sm font-medium text-[var(--color-foreground)]/80">{p.name}</span>
          </div>
        ))}
      </div>
    </BentoCard>
  );
}

/* ─── Main Section ─── */
export function BentoFeatures() {
  return (
    <section id="features" className="w-full py-10 lg:py-16 px-6 md:px-12 xl:px-20 relative z-20">
      <div className="max-w-[1200px] mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-10"
        >
          <h2 className="text-4xl md:text-5xl font-medium text-[var(--color-foreground)] leading-tight">
            Explore Our <br />
            <span className="text-[var(--color-primary)]">
              Standout Features
            </span>
          </h2>
        </motion.div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <JobAlertsCard />
          <ResumeRewritesCard />
          <CareerPagesCard />
          <EarlyAccessCard />
          <SupportedPlatformsCard />
        </div>
      </div>
    </section>
  );
}
