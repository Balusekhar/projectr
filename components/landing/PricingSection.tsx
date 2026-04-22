"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Starter Plan",
    tag: "Free",
    price: "$0",
    period: "/lifetime",
    description: "Starter Plan grants you access to exclusive features",
    features: [
      "Access 14+ Features",
      "Support 24/7",
      "Get Personalized Insights",
      "3 Months Data Storage"
    ],
    buttonText: "Get Started Now",
    buttonStyle: "outline",
    bgStyle: "light"
  },
  {
    name: "Standard Plan",
    tag: "Popular",
    price: "$20",
    period: "/Month",
    description: "Standard Plan grants you access to exclusive features",
    features: [
      "Access 23+ Features",
      "Priority Support",
      "AI Resume Tailoring",
      "Unlimited Data Storage"
    ],
    buttonText: "Get Started Now",
    buttonStyle: "solid",
    bgStyle: "dark"
  },
  {
    name: "Advanced Plan",
    tag: "Best Choice",
    price: "$40",
    period: "/Month",
    description: "Advanced Plan grants you access to all exclusive features",
    features: [
      "Access All Features",
      "Priority Support",
      "Auto-Apply Assistant",
      "Unlimited Data Storage"
    ],
    buttonText: "Get Started Now",
    buttonStyle: "outline",
    bgStyle: "light"
  }
];

export function PricingSection() {
  return (
    <section id="pricing" className="w-full py-24 px-6 md:px-12 xl:px-20 relative z-20">
      <div className="max-w-[1400px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16 flex flex-col items-center"
        >
          <h2 className="text-4xl md:text-5xl font-medium text-[var(--color-foreground)] leading-tight mb-6">
            Pricing <span className="text-[var(--color-primary)]">Plans</span>
          </h2>
          
          <div className="relative">
            {/* Crosshair decoration behind subtitle */}
            <div className="absolute left-1/2 -top-6 -translate-x-1/2 flex items-center justify-center opacity-30">
              <div className="w-6 h-px bg-[var(--color-primary)] absolute"></div>
              <div className="w-px h-6 bg-[var(--color-primary)] absolute"></div>
            </div>
            <p className="text-[var(--color-foreground)]/80 font-medium max-w-lg mx-auto text-sm md:text-base leading-relaxed pt-2">
              Use ProjectR for free. Upgrade to access additional features, and increase limits.
            </p>
          </div>
        </motion.div>

        <div className="flex flex-col lg:flex-row justify-center items-center lg:items-stretch gap-6 lg:gap-8 w-full">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-[416px] lg:w-[416px] bg-white rounded-[24px] shadow-sm border border-border/40 overflow-hidden flex flex-col hover:shadow-xl transition-shadow duration-300 flex-shrink-0"
            >
              {/* Top Gradient Header */}
              <div className={`relative px-10 py-7 h-[204px] flex flex-col justify-center overflow-hidden text-white ${plan.bgStyle === "light" ? "bg-gradient-to-br from-[#71a0ff] to-[#5185ff]" : "bg-gradient-to-br from-[#1948d3] to-[#0d2e93]"}`}>
                {/* Grid pattern overlay */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_0%,#000_60%,transparent_110%)]" />
                <div className="relative z-10 flex flex-col">
                  <div className="flex items-center gap-2 mb-4 text-white/90 font-medium text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-white" /> {plan.tag}
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-5xl md:text-[64px] font-medium leading-none tracking-tight">{plan.price}</span>
                    <span className="text-white/80 text-sm font-medium">{plan.period}</span>
                  </div>
                </div>
              </div>

              {/* Bottom Content */}
              <div className="p-10 flex-1 flex flex-col bg-white">
                <h3 className="text-[22px] font-semibold mb-2 text-[var(--color-foreground)]">{plan.name}</h3>
                <p className="text-[var(--color-muted)] text-sm mb-8 leading-relaxed min-h-[40px]">{plan.description}</p>
                <div className="w-full h-px bg-gray-100 mb-8" />
                
                <ul className="flex flex-col gap-4 mb-10 flex-1">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-4 text-[15px] font-medium text-[var(--color-foreground)]/80">
                      <Check className="w-4 h-4 text-gray-400 flex-shrink-0" strokeWidth={2.5} />
                      {feature}
                    </li>
                  ))}
                </ul>

                <button 
                  className={`w-full py-4 rounded-full font-semibold transition-all duration-300 text-[15px] ${
                    plan.buttonStyle === "solid" 
                      ? "bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary)]/90 shadow-md" 
                      : "bg-transparent border border-gray-200 text-[var(--color-primary)] hover:border-[var(--color-primary)] hover:bg-[var(--color-primary)]/5"
                  }`}
                >
                  {plan.buttonText}
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
