"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { projects, projectsData } from "@/data/portfolio-data";
import { useState } from "react";
import { ArrowRight, Search, Pencil, MousePointer2, Code2, X, ChevronRight } from "lucide-react";

// Design process steps — shown on each card
const processSteps = [
  { icon: <Search size={12} />, label: "Research" },
  { icon: <Pencil size={12} />, label: "Wireframe" },
  { icon: <MousePointer2 size={12} />, label: "Prototype" },
  { icon: <Code2 size={12} />, label: "Handoff" },
];

// Project emoji icons for placeholder visuals
const projectVisuals = ["🎨", "📱", "🗺️"];

export function Projects() {
  const [selected, setSelected] = useState<(typeof projects)[0] | null>(null);
  const { ref, inView } = useInView({ threshold: 0.05, triggerOnce: true });

  return (
    <SectionWrapper
      id="projects"
      className="py-24 lg:py-32 relative overflow-hidden bg-secondary/20"
    >
      {/* Decorative elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full bg-primary/5 blur-[100px]" />
        <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-fuchsia-500/5 blur-[120px]" />
        {/* Dot grid top right */}
        <div className="absolute top-10 right-10 grid grid-cols-5 gap-3 opacity-20">
          {[...Array(25)].map((_, i) => (
            <div key={i} className="w-1 h-1 rounded-full bg-primary" />
          ))}
        </div>
      </div>

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header — editorial style */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-primary mb-3 border-l-2 border-primary pl-3"
            >
              Selected Work
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05]"
            >
              Design{" "}
              <span className="gradient-text">Case Studies</span>
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground max-w-sm text-sm leading-relaxed md:text-right"
          >
            {projectsData.description}
          </motion.p>
        </div>

        {/* Process legend */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="flex items-center gap-2 mb-10 flex-wrap"
        >
          <span className="text-xs text-muted-foreground mr-1">Design Process:</span>
          {processSteps.map((step, i) => (
            <span key={i} className="flex items-center gap-1.5">
              <span className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary/8 border border-primary/15 text-primary text-xs font-medium">
                {step.icon}
                {step.label}
              </span>
              {i < processSteps.length - 1 && (
                <ChevronRight size={10} className="text-muted-foreground/40" />
              )}
            </span>
          ))}
        </motion.div>

        {/* Case Study Cards — horizontal editorial layout */}
        <div className="space-y-6">
          {projects.map((project, index) => (
            <CaseStudyCard
              key={project.id}
              project={project}
              index={index}
              visual={projectVisuals[index] ?? "🎨"}
              inView={inView}
              onOpen={() => setSelected(project)}
            />
          ))}
        </div>
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selected && (
          <CaseStudyModal project={selected} onClose={() => setSelected(null)} />
        )}
      </AnimatePresence>
    </SectionWrapper>
  );
}

function CaseStudyCard({
  project,
  index,
  visual,
  inView,
  onOpen,
}: {
  project: (typeof projects)[0];
  index: number;
  visual: string;
  inView: boolean;
  onOpen: () => void;
}) {
  const colors = [
    { bg: "from-rose-500/10 to-pink-500/5", accent: "bg-rose-500/10 text-rose-400", border: "hover:border-rose-400/30", num: "text-rose-500/20" },
    { bg: "from-violet-500/10 to-purple-500/5", accent: "bg-violet-500/10 text-violet-400", border: "hover:border-violet-400/30", num: "text-violet-500/20" },
    { bg: "from-sky-500/10 to-cyan-500/5", accent: "bg-sky-500/10 text-sky-400", border: "hover:border-sky-400/30", num: "text-sky-500/20" },
  ];
  const c = colors[index % colors.length]!;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      onClick={onOpen}
      className={`group relative glass rounded-2xl overflow-hidden cursor-pointer transition-all duration-500 ${c.border} hover:shadow-2xl hover:shadow-primary/5 hover:-translate-y-1`}
    >
      <div className="grid md:grid-cols-5 gap-0">
        {/* Left: visual panel */}
        <div className={`md:col-span-1 relative bg-gradient-to-br ${c.bg} flex items-center justify-center min-h-[120px] md:min-h-[160px] border-r border-border/30`}>
          <span className="text-5xl md:text-6xl">{visual}</span>
          {/* Case number watermark */}
          <span className={`absolute bottom-3 right-3 text-5xl font-black ${c.num} select-none leading-none`}>
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        {/* Right: content */}
        <div className="md:col-span-4 p-6 lg:p-8 flex flex-col justify-between gap-4">
          <div>
            {/* Category + process flow */}
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${c.accent}`}>
                {project.category}
              </span>
              <span className="text-muted-foreground/40 text-xs hidden sm:inline">—</span>
              {processSteps.map((step, i) => (
                <span key={i} className="text-xs text-muted-foreground/50 flex items-center gap-1 hidden sm:flex">
                  {step.icon} {step.label}
                  {i < processSteps.length - 1 && <ChevronRight size={8} />}
                </span>
              ))}
            </div>

            <h3 className="text-xl lg:text-2xl font-bold mb-2 group-hover:text-primary transition-colors duration-300">
              {project.title}
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed line-clamp-2">
              {project.problem}
            </p>
          </div>

          <div className="flex items-center justify-between">
            {/* Tool tags */}
            <div className="flex flex-wrap gap-1.5">
              {project.techStack.slice(0, 3).map((t, i) => (
                <span key={i} className="text-xs px-2.5 py-1 rounded-lg bg-secondary/70 border border-border/50 text-muted-foreground">
                  {t}
                </span>
              ))}
            </div>

            {/* CTA */}
            <button className="flex items-center gap-2 text-sm font-semibold text-primary group/btn ml-4 flex-shrink-0">
              <span className="hidden sm:inline">View Case Study</span>
              <span className="sm:hidden">View</span>
              <span className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center group-hover/btn:bg-primary group-hover/btn:text-primary-foreground transition-all duration-300">
                <ArrowRight size={13} />
              </span>
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function CaseStudyModal({
  project,
  onClose,
}: {
  project: (typeof projects)[0];
  onClose: () => void;
}) {
  const sections = [
    { emoji: "🔍", title: "The Problem", content: project.problem },
    { emoji: "💡", title: "The Solution", content: project.solution },
    { emoji: "📈", title: "Impact & Outcome", content: project.impact },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ backdropFilter: "blur(0px)" }}
        animate={{ backdropFilter: "blur(12px)" }}
        exit={{ backdropFilter: "blur(0px)" }}
        className="absolute inset-0 bg-background/75"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 30 }}
        transition={{ type: "spring", stiffness: 280, damping: 28 }}
        onClick={(e) => e.stopPropagation()}
        className="relative glass-strong rounded-2xl max-w-2xl w-full max-h-[88vh] overflow-y-auto shadow-2xl"
      >
        {/* Header bar */}
        <div className="sticky top-0 z-10 glass-strong border-b border-border/50 px-6 py-4 flex items-center justify-between rounded-t-2xl">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🎨</span>
            <div>
              <p className="text-xs text-muted-foreground">{project.category}</p>
              <h3 className="font-bold leading-tight">{project.title}</h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Design process bar */}
        <div className="px-6 py-4 border-b border-border/30 bg-secondary/20">
          <div className="flex items-center gap-1 overflow-x-auto">
            {processSteps.map((step, i) => (
              <div key={i} className="flex items-center gap-1 flex-shrink-0">
                <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary/10 text-primary text-xs font-medium">
                  {step.icon}
                  {step.label}
                </span>
                {i < processSteps.length - 1 && (
                  <ChevronRight size={12} className="text-muted-foreground/30" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="p-6 lg:p-8 space-y-6">
          {sections.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 }}
              className="flex gap-4"
            >
              <span className="text-2xl flex-shrink-0 mt-0.5">{s.emoji}</span>
              <div>
                <h4 className="font-semibold mb-2 text-sm text-primary">{s.title}</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">{s.content}</p>
              </div>
            </motion.div>
          ))}

          {/* Tools used */}
          <div className="pt-5 border-t border-border/50">
            <p className="text-xs text-muted-foreground uppercase tracking-widest mb-3 font-semibold">Tools & Methods</p>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((t, i) => (
                <span key={i} className="text-xs px-3 py-1.5 rounded-full bg-primary/8 border border-primary/15 text-primary font-medium">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
