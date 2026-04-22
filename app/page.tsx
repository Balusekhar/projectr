import { BentoFeatures } from "@/components/landing/BentoFeatures";
import { Header } from "@/components/landing/Header";
import { Hero } from "@/components/landing/Hero";
import { PartnersSection } from "@/components/landing/PartnersSection";
import { PricingSection } from "@/components/landing/PricingSection";
import { FAQSection } from "@/components/landing/FAQSection";
import { Footer } from "@/components/landing/Footer";
import { SmoothScroll } from "@/components/landing/SmoothScroll";

export default function Home() {
  return (
    <SmoothScroll>
      <div className="min-h-screen bg-background text-foreground flex flex-col font-sans overflow-hidden relative">
      {/* <div className="absolute bottom-0 left-0 right-0 top-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)] z-0 pointer-events-none"></div> */}
      <Header />
      <Hero />
      <BentoFeatures />
      <PartnersSection />
      <PricingSection />
        <FAQSection />
        <Footer />
      </div>
    </SmoothScroll>
  );
}
