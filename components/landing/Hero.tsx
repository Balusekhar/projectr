"use client";

import { ArrowUpRight, Plus } from "lucide-react";
import Image from "next/image";
import { useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

export function Hero() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = (e.clientY / window.innerHeight) * 2 - 1;
      mouseX.set(x);
      mouseY.set(y);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  const smoothX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  const rotateX = useTransform(smoothY, [-1, 1], [15, -15]);
  const rotateY = useTransform(smoothX, [-1, 1], [-15, 15]);
  const translateX = useTransform(smoothX, [-1, 1], [-25, 25]);
  const translateY = useTransform(smoothY, [-1, 1], [-25, 25]);

  return (
    <main className="flex-1 flex flex-col w-full mx-auto relative overflow-hidden">
      {/* Background Component for Hero section top */}
      <div className="absolute inset-0 z-0 h-[120%] lg:h-[800px] w-full pointer-events-none">
      </div>
      <div className="max-w-[1400px] w-full mx-auto px-6 md:px-12 xl:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-0 items-center lg:items-start relative z-10 pt-16 xl:pt-24 pb-4 lg:pb-2">
          
          {/* Left Column */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col gap-10 lg:col-span-5 relative z-20"
          >
            <h1 className="text-6xl md:text-7xl xl:text-[80px] tracking-tight leading-[1.05] text-foreground">
              Apply Jobs <br />
              Before Others<br />
              <div className="flex items-center gap-6 mt-4">
                <span className="block h-1 w-12 bg-border" />
                <span className="text-muted text-5xl md:text-6xl xl:text-[70px]">With Job Alerts</span>
              </div>
            </h1>
            
            <div className="pt-4">
              <button className="flex w-fit items-center gap-6 rounded-full bg-primary-light py-2 pr-2 pl-8 text-lg font-semibold text-primary shadow-sm transition-colors hover:bg-primary-light/80">
                Get Started Free
                <span className="flex items-center justify-center rounded-full bg-primary p-3">
                  <ArrowUpRight className="size-5 text-[var(--button-text)]" strokeWidth={2.5} />
                </span>
              </button>
            </div>
          </motion.div>

          {/* Center Column */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="lg:col-span-4 relative z-50 flex justify-center items-start pointer-events-none overflow-visible min-h-[500px] lg:min-h-[650px]"
            style={{
              x: translateX,
              y: translateY,
              rotateX,
              rotateY,
              perspective: 1000
            }}
          >
            <div className="absolute -top-[10%] left-[30%] -translate-x-1/2 w-[800px]">
              <Image 
                src="/mock.png" 
                alt="App Mockup" 
                width={1599} 
                height={1489} 
                className="w-full h-auto object-contain drop-shadow-2xl"
                priority
              />
            </div>
          </motion.div>

          {/* Right Column */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="flex flex-col gap-10 lg:col-span-3 pt-10 xl:pl-10 relative z-20"
          >
            <div className="flex flex-col gap-6">
              <Plus className="size-12 font-light text-primary/60" strokeWidth={1} />
              <p className="text-lg md:text-xl text-foreground/80 font-normal leading-relaxed max-w-[280px]">
                We monitor hundreds of job boards, identify relevant openings early, tailor your resume for the best-fit roles, and notify you instantly.
              </p>
            </div>

            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-5">
                <div className="flex -space-x-3">
                  <div className="w-12 h-12 rounded-full bg-cover bg-center border-2 border-white relative z-30 flex items-center justify-center overflow-hidden shadow-sm" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80')" }}>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-cover bg-center border-2 border-white relative z-20 flex items-center justify-center overflow-hidden shadow-sm" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80')" }}>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-cover bg-center border-2 border-white relative z-10 flex items-center justify-center overflow-hidden shadow-sm" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80')" }}>
                  </div>
                </div>
                <span className="text-4xl xl:text-[42px] font-medium tracking-tight">2.3M+</span>
              </div>
              <p className="text-sm text-muted font-medium max-w-[220px] leading-relaxed">
                Trusted to use by millions users over 140 countries
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </main>
  );
}
