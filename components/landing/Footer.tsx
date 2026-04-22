import Link from "next/link";
import { Mountain } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full relative overflow-hidden bg-gradient-to-b from-[#0630b1] to-[#4a81ed] pt-24 pb-12 px-6 md:px-12 xl:px-20">
      <div className="max-w-[1400px] mx-auto relative z-10 flex flex-col md:flex-row justify-between gap-16 mb-24 md:mb-40">
        {/* Left side */}
        <div className="flex flex-col gap-6 max-w-sm">
          <div className="flex items-center gap-2 font-bold text-2xl text-white">
            <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center">
              <Mountain className="w-5 h-5 text-[#0630b1]" strokeWidth={2.5} />
            </div>
            ProjectR
          </div>
          <p className="text-blue-100/80 text-sm font-medium leading-relaxed mt-2">
            © copyright ProjectR 2024. All rights reserved.
          </p>
        </div>

        {/* Right side links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-16 lg:gap-24">
          <div className="flex flex-col gap-5">
            <h4 className="font-bold text-white mb-2">Pages</h4>
            <Link href="#" className="text-[15px] font-medium text-blue-100/80 hover:text-white transition-colors">All Products</Link>
            <Link href="#" className="text-[15px] font-medium text-blue-100/80 hover:text-white transition-colors">Studio</Link>
            <Link href="#" className="text-[15px] font-medium text-blue-100/80 hover:text-white transition-colors">Clients</Link>
            <Link href="#" className="text-[15px] font-medium text-blue-100/80 hover:text-white transition-colors">Pricing</Link>
            <Link href="#" className="text-[15px] font-medium text-blue-100/80 hover:text-white transition-colors">Blog</Link>
          </div>
          <div className="flex flex-col gap-5">
            <h4 className="font-bold text-white mb-2">Socials</h4>
            <Link href="#" className="text-[15px] font-medium text-blue-100/80 hover:text-white transition-colors">Facebook</Link>
            <Link href="#" className="text-[15px] font-medium text-blue-100/80 hover:text-white transition-colors">Instagram</Link>
            <Link href="#" className="text-[15px] font-medium text-blue-100/80 hover:text-white transition-colors">Twitter</Link>
            <Link href="#" className="text-[15px] font-medium text-blue-100/80 hover:text-white transition-colors">LinkedIn</Link>
          </div>
          <div className="flex flex-col gap-5">
            <h4 className="font-bold text-white mb-2">Legal</h4>
            <Link href="#" className="text-[15px] font-medium text-blue-100/80 hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="text-[15px] font-medium text-blue-100/80 hover:text-white transition-colors">Terms of Service</Link>
            <Link href="#" className="text-[15px] font-medium text-blue-100/80 hover:text-white transition-colors">Cookie Policy</Link>
          </div>
          <div className="flex flex-col gap-5">
            <h4 className="font-bold text-white mb-2">Register</h4>
            <Link href="#" className="text-[15px] font-medium text-blue-100/80 hover:text-white transition-colors">Sign Up</Link>
            <Link href="#" className="text-[15px] font-medium text-blue-100/80 hover:text-white transition-colors">Login</Link>
            <Link href="#" className="text-[15px] font-medium text-blue-100/80 hover:text-white transition-colors">Forgot Password</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
