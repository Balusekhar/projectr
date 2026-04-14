import { GetStartedButton } from "@/components/landing/GetStartedButton";

export function Header() {
  return (
    <header className="flex justify-between items-center py-6 md:px-12 xl:px-20 max-w-[1400px] w-full mx-auto relative z-50 bg-transparent">
      <div className="flex items-center gap-2 text-2xl font-bold tracking-tight">
        {/* logo icon */}
        <div className="flex justify-center items-center gap-1">
          <div className="w-3 h-4 bg-primary transform -skew-x-[20deg] rounded-[2px]" />
          <div className="w-3 h-4 bg-primary transform -skew-x-[20deg] rounded-[2px] opacity-70" />
        </div>
        ProjectR
      </div>
      <nav className="hidden lg:flex items-center rounded-full bg-muted/50 p-1.5 gap-1 text-sm font-medium shadow-sm ring-1 ring-border/60">
        <div className="flex items-center gap-2 rounded-full bg-primary-light px-4 py-2 font-semibold text-primary cursor-pointer">
          <span className="w-1.5 h-1.5 bg-primary rounded-full" /> Home
        </div>
        {["Features", "About", "Pricing", "Blog", "All pages"].map((item) => (
          <div
            key={item}
            className="relative group flex items-center px-4 py-2 cursor-pointer text-muted hover:text-foreground transition-colors overflow-hidden rounded-full">
            <span className="absolute left-2.5 top-1/2 w-1.5 h-1.5 bg-foreground rounded-full opacity-0 -translate-y-[300%] group-hover:-translate-y-1/2 transition-all duration-300 ease-out" />
            <span className="transition-transform duration-300 ease-out group-hover:translate-x-2">
              {item}
            </span>
          </div>
        ))}
      </nav>
      <div>
        <GetStartedButton />
      </div>
    </header>
  );
}
