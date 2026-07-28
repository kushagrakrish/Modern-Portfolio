"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { SectionWrapper } from "@/components/ui/section-wrapper";

/* ──────────────────────────────────────────────────
   Tool data with emojis, proficiency labels & colours
   Not pulled from portfolio-data so we can style freely
────────────────────────────────────────────────── */
const toolGroups = [
  {
    category: "Design Tools",
    icon: "🎨",
    description: "Where every idea begins",
    accentClass: "border-rose-400/30 bg-rose-400/5",
    tagClass: "bg-rose-400/10 text-rose-300 border-rose-400/20",
    dotClass: "bg-rose-400",
    tools: [
      { name: "Figma", emoji: "🖌️", level: "Expert", stars: 5 },
      { name: "FigJam", emoji: "📐", level: "Advanced", stars: 4 },
      { name: "Adobe Illustrator", emoji: "✏️", level: "Proficient", stars: 3 },
      { name: "Figma AI", emoji: "🤖", level: "Advanced", stars: 4 },
      { name: "Lottiefiles", emoji: "🎞️", level: "Proficient", stars: 3 },
      { name: "Framer", emoji: "⚡", level: "Learning", stars: 3 },
    ],
  },
  {
    category: "UX Process",
    icon: "🔍",
    description: "Research → insight → decision",
    accentClass: "border-orange-400/30 bg-orange-400/5",
    tagClass: "bg-orange-400/10 text-orange-300 border-orange-400/20",
    dotClass: "bg-orange-400",
    tools: [
      { name: "User Research", emoji: "👥", level: "Advanced", stars: 4 },
      { name: "Journey Mapping", emoji: "🗺️", level: "Advanced", stars: 4 },
      { name: "Usability Testing", emoji: "📊", level: "Advanced", stars: 4 },
      { name: "A/B Testing", emoji: "🔬", level: "Proficient", stars: 3 },
      { name: "Information Architecture", emoji: "🏗️", level: "Advanced", stars: 4 },
    ],
  },
  {
    category: "Prototyping",
    icon: "⚡",
    description: "From lo-fi sketch to dev handoff",
    accentClass: "border-violet-400/30 bg-violet-400/5",
    tagClass: "bg-violet-400/10 text-violet-300 border-violet-400/20",
    dotClass: "bg-violet-400",
    tools: [
      { name: "Wireframing", emoji: "📝", level: "Expert", stars: 5 },
      { name: "Hi-Fi Prototyping", emoji: "🎯", level: "Expert", stars: 5 },
      { name: "Design Systems", emoji: "🧩", level: "Advanced", stars: 4 },
      { name: "Micro-Interactions", emoji: "✨", level: "Proficient", stars: 3 },
      { name: "Developer Handoff", emoji: "🚀", level: "Expert", stars: 5 },
    ],
  },
  {
    category: "Collaboration",
    icon: "🤝",
    description: "Tools that keep teams aligned",
    accentClass: "border-sky-400/30 bg-sky-400/5",
    tagClass: "bg-sky-400/10 text-sky-300 border-sky-400/20",
    dotClass: "bg-sky-400",
    tools: [
      { name: "Notion", emoji: "📌", level: "Advanced", stars: 4 },
      { name: "Google Stitch", emoji: "🔗", level: "Proficient", stars: 3 },
      { name: "Dev Collaboration", emoji: "💬", level: "Expert", stars: 5 },
    ],
  },
  {
    category: "Fundamentals",
    icon: "💻",
    description: "Speaking the developer's language",
    accentClass: "border-emerald-400/30 bg-emerald-400/5",
    tagClass: "bg-emerald-400/10 text-emerald-300 border-emerald-400/20",
    dotClass: "bg-emerald-400",
    tools: [
      { name: "HTML & CSS", emoji: "🌐", level: "Proficient", stars: 3 },
      { name: "Responsive Design", emoji: "📱", level: "Advanced", stars: 4 },
      { name: "VS Code", emoji: "⌨️", level: "Proficient", stars: 3 },
    ],
  },
];

const levelColors: Record<string, string> = {
  Expert: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
  Advanced: "text-sky-400 bg-sky-400/10 border-sky-400/20",
  Proficient: "text-violet-400 bg-violet-400/10 border-violet-400/20",
  Learning: "text-orange-400 bg-orange-400/10 border-orange-400/20",
};

export function Skills() {
  const { ref, inView } = useInView({ threshold: 0.04, triggerOnce: true });

  return (
    <SectionWrapper
      id="skills"
      className="py-24 lg:py-32 relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/10 to-transparent" />
        <div className="absolute top-20 right-16 w-48 h-48 rounded-full border border-primary/6 opacity-50" />
        <div className="absolute top-28 right-24 w-28 h-28 rounded-full border border-primary/10 opacity-40" />
        <div className="absolute bottom-20 left-12 w-64 h-64 bg-primary/3 rounded-full blur-[80px]" />
        <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-fuchsia-400/4 rounded-full blur-[100px]" />
      </div>

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* ── Editorial header ── */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
          <div>
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-primary mb-3 border-l-2 border-primary pl-3"
            >
              Design Toolkit
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05]"
            >
              Skills &{" "}
              <span className="gradient-text">Tools</span>
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground text-sm max-w-xs leading-relaxed lg:text-right"
          >
            A curated toolkit built from real project work — from research sessions to pixel-perfect handoffs.
          </motion.p>
        </div>

        {/* ── Proficiency legend ── */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="flex flex-wrap items-center gap-2.5 mb-12"
        >
          <span className="text-xs text-muted-foreground mr-1">Proficiency:</span>
          {Object.entries(levelColors).map(([level, cls]) => (
            <span key={level} className={`text-xs px-2.5 py-1 rounded-full border font-medium ${cls}`}>
              {level}
            </span>
          ))}
        </motion.div>

        {/* ── Tool groups grid ── */}
        <div className="space-y-10">
          {toolGroups.map((group, gIdx) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: gIdx * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Group header */}
              <div className="flex items-center gap-3 mb-5">
                <span className="text-2xl">{group.icon}</span>
                <div>
                  <h3 className="font-bold text-base">{group.category}</h3>
                  <p className="text-xs text-muted-foreground">{group.description}</p>
                </div>
                <div className="flex-1 h-px bg-border/40 ml-2" />
              </div>

              {/* Tool tiles */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                {group.tools.map((tool, tIdx) => (
                  <motion.div
                    key={tool.name}
                    initial={{ opacity: 0, scale: 0.85, y: 20 }}
                    animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
                    transition={{
                      delay: gIdx * 0.1 + tIdx * 0.06 + 0.15,
                      duration: 0.4,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    whileHover={{ y: -5, scale: 1.04 }}
                    className={`glass rounded-2xl p-4 flex flex-col items-center text-center gap-2.5 border transition-all duration-300 group cursor-default ${group.accentClass} hover:shadow-xl`}
                  >
                    {/* Big emoji */}
                    <span className="text-3xl group-hover:scale-110 transition-transform duration-300">
                      {tool.emoji}
                    </span>

                    {/* Name */}
                    <p className="text-xs font-semibold leading-tight">{tool.name}</p>

                    {/* Level badge */}
                    <span className={`text-[10px] px-2 py-0.5 rounded-full border font-medium ${levelColors[tool.level] ?? ""}`}>
                      {tool.level}
                    </span>

                    {/* Star dots */}
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <div
                          key={i}
                          className={`w-1.5 h-1.5 rounded-full transition-colors ${
                            i < tool.stars ? group.dotClass : "bg-border"
                          }`}
                        />
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* ── Bottom accent strip — "also comfortable with" ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-14 pt-10 border-t border-border/40"
        >
          <p className="text-xs text-muted-foreground uppercase tracking-widest font-semibold mb-4">
            Also comfortable with
          </p>
          <div className="flex flex-wrap gap-2">
            {[
              "Customer Journey Mapping", "Stakeholder Interviews", "Component Spec Docs",
              "Low-Fidelity Sketching", "Design Reviews", "Cross-functional Collaboration",
            ].map((tag, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="text-xs px-3 py-1.5 rounded-full bg-secondary/60 border border-border/50 text-muted-foreground hover:border-primary/30 hover:text-primary transition-all duration-200 cursor-default"
              >
                {tag}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
