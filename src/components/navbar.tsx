"use client";

import { SectionId, sections } from "@/lib/constants";
import { useActiveSection } from "@/hooks/use-active-section";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/ui/theme-toggle";

const labels: Record<SectionId, string> = {
  home: "Home",
  about: "About",
  projects: "Projects",
  experience: "Experience",
  contact: "Contact",
};

export function Navbar() {
  const activeSection = useActiveSection();

  return (
    <header className="fixed inset-x-0 top-4 z-40 mx-auto w-[min(95%,1100px)] rounded-2xl border border-black/10 bg-white/50 p-3 backdrop-blur-md dark:border-white/20 dark:bg-black/30">
      <nav className="flex items-center justify-between gap-4">
        <a href="#home" className="text-sm font-semibold tracking-[0.25em] text-foreground">
          PORTFOLIO
        </a>
        <div className="hidden items-center gap-2 md:flex">
          {sections.map((section) => (
            <a
              key={section}
              href={`#${section}`}
              className={cn(
                "rounded-full px-4 py-2 text-sm transition",
                activeSection === section
                  ? "bg-gradient-to-r from-pink-500 to-violet-500 text-white"
                  : "text-foreground/70 hover:bg-black/5 hover:text-foreground dark:hover:bg-white/10",
              )}
            >
              {labels[section]}
            </a>
          ))}
        </div>
        <div className="flex max-w-[52vw] items-center gap-2 overflow-x-auto md:hidden">
          {sections.map((section) => (
            <a
              key={`m-${section}`}
              href={`#${section}`}
              className={cn(
                "whitespace-nowrap rounded-full px-3 py-1.5 text-xs transition",
                activeSection === section
                  ? "bg-gradient-to-r from-pink-500 to-violet-500 text-white"
                  : "text-foreground/70",
              )}
            >
              {labels[section]}
            </a>
          ))}
        </div>
        <ThemeToggle />
      </nav>
    </header>
  );
}
