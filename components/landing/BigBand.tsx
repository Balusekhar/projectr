"use client";

import { motion } from "framer-motion";

export function BigBand() {
  return (
    <div className="w-full relative z-20 -mt-8 md:-mt-16 lg:-mt-24">
      <motion.div
        className="w-full relative overflow-hidden bg-gradient-to-b from-[#2a68ff] to-[#0040c1] flex flex-col items-center justify-center py-24 min-h-[450px]"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Big Word - Marquee */}
        <div className="absolute top-0 left-0 w-full flex pointer-events-none overflow-hidden pt-6">
          <motion.div
            className="flex whitespace-nowrap"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ repeat: Infinity, ease: "linear", duration: 25 }}
          >
            <h2 className="text-[4rem] md:text-[9rem] lg:text-[14rem] font-bold bg-gradient-to-b from-white/20 to-white/0 bg-clip-text text-transparent leading-[0.85] select-none pr-12">
              NEVER MISS ANY ALERT.
            </h2>
            <h2 className="text-[4rem] md:text-[9rem] lg:text-[14rem] font-bold bg-gradient-to-b from-white/20 to-white/0 bg-clip-text text-transparent leading-[0.85] select-none pr-12">
              NEVER MISS ANY ALERT.
            </h2>
            <h2 className="text-[4rem] md:text-[9rem] lg:text-[14rem] font-bold bg-gradient-to-b from-white/20 to-white/0 bg-clip-text text-transparent leading-[0.85] select-none pr-12">
              NEVER MISS ANY ALERT.
            </h2>
            <h2 className="text-[4rem] md:text-[9rem] lg:text-[14rem] font-bold bg-gradient-to-b from-white/20 to-white/0 bg-clip-text text-transparent leading-[0.85] select-none pr-12">
              NEVER MISS ANY ALERT.
            </h2>
          </motion.div>
        </div>

        {/* Copy and Logos */}
        <div className="relative z-10 flex flex-col items-center mt-28 md:mt-40">
          <hr className="w-[80vw] max-w-[800px] border-t border-white/10 mb-10" />
          <p className="text-white text-lg md:text-xl font-medium text-center px-4 max-w-2xl mb-10 leading-relaxed">
            Get instant notifications across your favorite platforms the second a matching role is posted.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10 px-4">
            {['Email', 'WhatsApp', 'Telegram', 'Discord'].map(n => (
              <span className="flex items-center gap-2.5 text-white font-medium text-sm md:text-base tracking-wide" key={n}>
                <span className="w-2 h-2 rounded-full bg-white/70" />
                {n}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
