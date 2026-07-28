"use client";

import { techTicker } from "@/data/portfolio-data";

// Emoji map for design tools
const toolEmojis: Record<string, string> = {
  "Figma": "🎨",
  "FigJam": "📐",
  "Adobe Illustrator": "✏️",
  "Framer": "⚡",
  "Figma AI": "🤖",
  "Lottiefiles": "🎞️",
  "User Research": "👥",
  "Journey Mapping": "🗺️",
  "A/B Testing": "🔬",
  "Wireframing": "📝",
  "Prototyping": "🎯",
  "Design Systems": "🧩",
  "Micro-Interactions": "✨",
  "Notion": "📌",
  "HTML & CSS": "🌐",
  "Usability Testing": "📊",
  "Information Architecture": "🏗️",
};

export function TechTicker() {
  const row1 = [...techTicker, ...techTicker, ...techTicker];
  const row2 = [...techTicker.slice().reverse(), ...techTicker.slice().reverse(), ...techTicker.slice().reverse()];

  return (
    <div className="py-5 overflow-hidden border-y border-border/40 bg-secondary/8 relative">
      {/* Fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-28 bg-gradient-to-r from-background to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-28 bg-gradient-to-l from-background to-transparent z-10" />

      {/* Row 1 — left scroll */}
      <div className="flex gap-4 whitespace-nowrap animate-marquee mb-2.5">
        {row1.map((tool, i) => (
          <div
            key={`r1-${i}`}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-primary/10 bg-primary/4 text-muted-foreground/70 hover:text-primary hover:border-primary/30 hover:bg-primary/8 transition-all duration-300 cursor-default group"
          >
            <span className="text-sm">{toolEmojis[tool] ?? "🔧"}</span>
            <span className="text-xs font-medium">{tool}</span>
          </div>
        ))}
      </div>

      {/* Row 2 — right scroll */}
      <div className="flex gap-4 whitespace-nowrap animate-marquee-reverse">
        {row2.map((tool, i) => (
          <div
            key={`r2-${i}`}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-border/40 bg-secondary/25 text-muted-foreground/60 hover:text-primary hover:border-primary/25 transition-all duration-300 cursor-default"
          >
            <span className="text-sm">{toolEmojis[tool] ?? "🔧"}</span>
            <span className="text-xs font-medium">{tool}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
