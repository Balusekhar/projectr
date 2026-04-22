"use client";

import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What do we do?",
    answer: "We scan all the job boards, once we find any job with matches with your target role, we send an alert.",
  },
  {
    question: "Is there a trial?",
    answer: "Yes.",
  },
  {
    question: "Can I customise the alerts?",
    answer: "Yes.",
  },
  {
    question: "Can I cancel anytime?",
    answer: "Absolutely! You can cancel your subscription anytime from your dashboard. No hidden fees, no commitments. We're here to help you get hired, not to empty your wallet.",
  },
];

export function FAQSection() {
  return (
    <section id="faq" className="w-full py-24 px-6 md:px-12 xl:px-20 relative z-20 bg-[var(--color-primary-light)]/40">
      <div className="max-w-[800px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-medium text-[var(--color-foreground)] leading-tight mb-4">
            Frequently Asked <span className="text-[var(--color-primary)]">Questions</span>
          </h2>
          <p className="text-[var(--color-muted)] text-lg">
            Everything you need to know about ProjectR and how it works.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <Accordion className="w-full flex flex-col gap-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`} 
                className="bg-white rounded-2xl px-6 border border-border/40 shadow-sm data-[state=open]:border-[var(--color-primary)]/30 data-[state=open]:shadow-md transition-all"
              >
                <AccordionTrigger className="text-lg font-semibold text-left hover:no-underline hover:text-[var(--color-primary)] transition-colors py-6 data-[state=open]:text-[var(--color-primary)]">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-[var(--color-muted)] text-base leading-relaxed pb-6 pt-0">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
