"use client";

import { techTicker } from "@/data/portfolio-data";
import { getSkillIcon } from "@/lib/skill-icons";

export function TechTicker() {
  const row1 = [...techTicker, ...techTicker, ...techTicker];
  const row2 = [...techTicker.slice().reverse(), ...techTicker.slice().reverse(), ...techTicker.slice().reverse()];

  return (
    <div className="py-6 overflow-hidden border-y border-border/50 bg-secondary/10 relative">
      {/* Fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-background to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-background to-transparent z-10" />

      {/* Row 1 — scrolls left */}
      <div className="flex gap-6 whitespace-nowrap animate-marquee mb-3">
        {row1.map((tech, index) => {
          const Icon = getSkillIcon(tech);
          return (
            <div
              key={`r1-${index}`}
              className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-border/40 bg-secondary/30 text-muted-foreground/70 hover:text-primary hover:border-primary/30 hover:bg-primary/5 transition-all duration-300 cursor-default group"
            >
              <Icon size={14} className="group-hover:text-primary transition-colors" />
              <span className="text-xs font-medium">{tech}</span>
            </div>
          );
        })}
      </div>

      {/* Row 2 — scrolls right */}
      <div className="flex gap-6 whitespace-nowrap animate-marquee-reverse">
        {row2.map((tech, index) => {
          const Icon = getSkillIcon(tech);
          return (
            <div
              key={`r2-${index}`}
              className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-border/40 bg-secondary/30 text-muted-foreground/70 hover:text-primary hover:border-primary/30 hover:bg-primary/5 transition-all duration-300 cursor-default group"
            >
              <Icon size={14} className="group-hover:text-primary transition-colors" />
              <span className="text-xs font-medium">{tech}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
