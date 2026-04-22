"use client";

import { motion } from "framer-motion";
import { FileText, Clock, Target } from "lucide-react";

export function PartnersSection() {
  return (
    <section id="about" className="w-full min-h-[90vh] flex items-center justify-center bg-gradient-to-b from-[#0630b1] to-[#4a81ed] relative z-20 py-24 px-6 md:px-12 xl:px-20 overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -right-[10%] w-[60%] h-[60%] rounded-full bg-white/5 blur-[100px]" />
        <div className="absolute -bottom-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-[#001f82]/20 blur-[120px]" />
      </div>

      <div className="max-w-[1200px] mx-auto relative z-10 w-full flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-center max-w-4xl mb-20"
        >
          <h2 className="text-5xl md:text-6xl xl:text-[80px] font-medium text-white mb-8 tracking-tight leading-[1.05]">
            Increase your chances by <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-white drop-shadow-sm">90%</span>
          </h2>
          <p className="text-xl md:text-2xl text-blue-100/90 font-normal leading-relaxed max-w-3xl mx-auto">
            ProjectR gives you the ultimate unfair advantage in the modern job market by automating the hardest parts of your search.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 w-full">
          {/* Card 1 */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="flex flex-col items-center text-center p-8 lg:p-10 rounded-[2rem] bg-white/5 border border-white/10 backdrop-blur-md shadow-2xl hover:bg-white/10 transition-colors"
          >
            <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center mb-8 shadow-inner border border-white/20">
              <Clock className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-medium text-white mb-4 min-h-[64px] flex items-center justify-center w-full">First Mover Advantage</h3>
            <p className="text-blue-100/80 font-normal leading-relaxed text-lg">
              Be the first in line. By applying within the first 4 hours of a job posting, you bypass the crowd and guarantee recruiter visibility.
            </p>
          </motion.div>

          {/* Card 2 */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.4, ease: "easeOut" }}
            className="flex flex-col items-center text-center p-8 lg:p-10 rounded-[2rem] bg-white/5 border border-white/10 backdrop-blur-md shadow-2xl hover:bg-white/10 transition-colors"
          >
            <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center mb-8 shadow-inner border border-white/20">
              <FileText className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-medium text-white mb-4 min-h-[64px] flex items-center justify-center w-full">Tailored Resumes</h3>
            <p className="text-blue-100/80 font-normal leading-relaxed text-lg">
              Generate a perfectly tailored resume for each specific role, optimizing for ATS keywords and highlighting your most relevant experience.
            </p>
          </motion.div>

          {/* Card 3 */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.6, ease: "easeOut" }}
            className="flex flex-col items-center text-center p-8 lg:p-10 rounded-[2rem] bg-white/5 border border-white/10 backdrop-blur-md shadow-2xl hover:bg-white/10 transition-colors"
          >
            <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center mb-8 shadow-inner border border-white/20">
              <Target className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-medium text-white mb-4 min-h-[64px] flex items-center justify-center w-full">Targeted Matches</h3>
            <p className="text-blue-100/80 font-normal leading-relaxed text-lg">
              Our AI continuously scans career pages to deliver only the high-quality roles that strictly match your unique profile.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
