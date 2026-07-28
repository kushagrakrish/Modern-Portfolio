"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { skills } from "@/data/portfolio-data";

// Tool display data — emoji icons + category colours
const toolCategories = [
  {
    key: "design" as const,
    label: "Design Tools",
    description: "The core of every pixel",
    emoji: "🎨",
    accent: "rose",
    border: "border-rose-400/20 hover:border-rose-400/50",
    iconBg: "bg-rose-500/10",
    iconText: "text-rose-400",
    barColor: "bg-rose-400",
    toolEmojis: ["🖌️", "📐", "✏️", "⚡", "🤖", "🎞️"],
  },
  {
    key: "uxProcess" as const,
    label: "UX Process",
    description: "Research to insights",
    emoji: "🔍",
    accent: "orange",
    border: "border-orange-400/20 hover:border-orange-400/50",
    iconBg: "bg-orange-500/10",
    iconText: "text-orange-400",
    barColor: "bg-orange-400",
    toolEmojis: ["👥", "🗺️", "🔬", "📊", "📋"],
  },
  {
    key: "prototyping" as const,
    label: "Prototyping & Systems",
    description: "From sketch to spec",
    emoji: "⚡",
    accent: "violet",
    border: "border-violet-400/20 hover:border-violet-400/50",
    iconBg: "bg-violet-500/10",
    iconText: "text-violet-400",
    barColor: "bg-violet-400",
    toolEmojis: ["📝", "🎯", "🧩", "✨"],
  },
  {
    key: "collaboration" as const,
    label: "Collaboration",
    description: "Handoff & teamwork",
    emoji: "🤝",
    accent: "sky",
    border: "border-sky-400/20 hover:border-sky-400/50",
    iconBg: "bg-sky-500/10",
    iconText: "text-sky-400",
    barColor: "bg-sky-400",
    toolEmojis: ["📌", "🔗", "🚀"],
  },
  {
    key: "fundamentals" as const,
    label: "Fundamentals",
    description: "Speaking dev's language",
    emoji: "💻",
    accent: "emerald",
    border: "border-emerald-400/20 hover:border-emerald-400/50",
    iconBg: "bg-emerald-500/10",
    iconText: "text-emerald-400",
    barColor: "bg-emerald-400",
    toolEmojis: ["🌐", "⌨️", "📱"],
  },
];

export function Skills() {
  const { ref, inView } = useInView({ threshold: 0.05, triggerOnce: true });

  return (
    <SectionWrapper
      id="skills"
      className="py-24 lg:py-32 bg-secondary/20 relative overflow-hidden"
    >
      {/* Decorative background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
        {/* Abstract design-tool shapes */}
        <div className="absolute top-16 right-16 w-32 h-32 rounded-full border border-primary/5 opacity-60" />
        <div className="absolute top-20 right-20 w-20 h-20 rounded-full border border-primary/10 opacity-40" />
        <div className="absolute bottom-20 left-10 w-24 h-24 rounded-full bg-primary/3 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Editorial header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
          <div>
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-primary mb-3 border-l-2 border-primary pl-3"
            >
              Design Expertise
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
            Every great design starts with the right tools and a deeper understanding of the user.
          </motion.p>
        </div>

        {/* Skills grid — designer-first layout */}
        <motion.div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5"
        >
          {toolCategories.map((cat, catIdx) => {
            const catSkills = skills[cat.key] ?? [];
            return (
              <motion.div
                key={cat.key}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: catIdx * 0.1, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className={`glass rounded-2xl p-6 border transition-all duration-500 group ${cat.border} hover:shadow-xl relative overflow-hidden`}
              >
                {/* Hover gradient overlay */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
                  style={{
                    background: `radial-gradient(circle at top right, hsl(var(--primary)/0.04), transparent 60%)`,
                  }}
                />

                <div className="relative z-10">
                  {/* Category header */}
                  <div className="flex items-start justify-between mb-5">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl ${cat.iconBg} flex items-center justify-center text-xl group-hover:scale-110 transition-transform duration-300`}>
                        {cat.emoji}
                      </div>
                      <div>
                        <h3 className="font-bold text-base">{cat.label}</h3>
                        <p className={`text-xs ${cat.iconText} mt-0.5`}>{cat.description}</p>
                      </div>
                    </div>
                    <span className="text-xs text-muted-foreground/50 font-mono">
                      {catSkills.length} tools
                    </span>
                  </div>

                  {/* Tool list with animated proficiency bars */}
                  <div className="space-y-3">
                    {catSkills.map((skill, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -10 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: catIdx * 0.1 + idx * 0.06 + 0.2 }}
                        className="group/skill"
                      >
                        <div className="flex items-center justify-between mb-1.5">
                          <div className="flex items-center gap-2">
                            <span className="text-base">{cat.toolEmojis[idx] ?? "🔧"}</span>
                            <span className="text-sm font-medium">{skill.name}</span>
                          </div>
                          <span className="text-xs text-muted-foreground font-mono">
                            {skill.level}%
                          </span>
                        </div>
                        {/* Animated bar */}
                        <div className="h-1 rounded-full bg-secondary/80 overflow-hidden">
                          <motion.div
                            className={`h-full rounded-full ${cat.barColor}`}
                            initial={{ width: 0 }}
                            animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
                            transition={{
                              delay: catIdx * 0.1 + idx * 0.06 + 0.3,
                              duration: 0.8,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                          />
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
