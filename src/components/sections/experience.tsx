"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { experiences, education, certifications } from "@/data/portfolio-data";
import { Calendar, MapPin, GraduationCap, ChevronRight, Award } from "lucide-react";

const roleEmojis = ["🎨", "📐", "✏️"];

export function Experience() {
  const { ref, inView } = useInView({ threshold: 0.05, triggerOnce: true });

  return (
    <SectionWrapper
      id="experience"
      className="py-24 lg:py-32 bg-secondary/20 relative overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/4 rounded-full blur-[140px]" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-fuchsia-400/4 rounded-full blur-[120px]" />
        {/* Decorative dots column */}
        <div className="absolute top-1/4 right-8 flex flex-col gap-3 opacity-10 hidden xl:flex">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="w-1.5 h-1.5 rounded-full bg-primary" />
          ))}
        </div>
      </div>

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Editorial header */}
        <div className="mb-16">
          <motion.span
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-primary mb-3 border-l-2 border-primary pl-3"
          >
            Career Journey
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05]"
          >
            Work{" "}
            <span className="gradient-text">Experience</span>
          </motion.h2>
        </div>

        {/* Experience cards — vertical stack, full width */}
        <div className="space-y-5 mb-20">
          {experiences.map((exp, i) => (
            <ExperienceCard key={exp.id} exp={exp} index={i} inView={inView} emoji={roleEmojis[i] ?? "🎨"} />
          ))}
        </div>

        {/* Education + Certifications row */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Education */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 rounded-xl bg-primary/10">
                <GraduationCap size={20} className="text-primary" />
              </div>
              <h3 className="text-xl font-bold">Education</h3>
            </div>

            {education.map((edu, i) => (
              <div key={i} className="glass rounded-2xl p-6 hover:border-primary/20 transition-all duration-300 group">
                <div className="flex items-center gap-2 mb-3">
                  <Calendar size={12} className="text-muted-foreground" />
                  <span className="text-xs text-muted-foreground font-medium">{edu.period}</span>
                </div>
                <h4 className="font-semibold mb-1 group-hover:text-primary transition-colors text-sm leading-snug">
                  {edu.degree}
                </h4>
                <p className="text-muted-foreground text-sm">{edu.institution}</p>
                <div className="flex items-center gap-1.5 mt-2">
                  <MapPin size={11} className="text-muted-foreground/60" />
                  <span className="text-xs text-muted-foreground/60">{edu.location}</span>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.5, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 rounded-xl bg-primary/10">
                <Award size={20} className="text-primary" />
              </div>
              <h3 className="text-xl font-bold">Certifications</h3>
            </div>

            <div className="space-y-3">
              {certifications.map((cert, i) => (
                <div key={i} className={`glass rounded-2xl p-5 transition-all duration-300 group ${cert.border} hover:shadow-lg`}>
                  <div className="flex items-start gap-4">
                    <span className="text-2xl flex-shrink-0">{cert.icon}</span>
                    <div>
                      <div className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-semibold ${cert.accent} bg-current/10 mb-1.5`} style={{ backgroundColor: "transparent" }}>
                        <Award size={10} />
                        <span className={cert.accent}>{cert.issuer}</span>
                      </div>
                      <p className="text-sm font-medium leading-snug">{cert.title}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}

function ExperienceCard({
  exp,
  index,
  inView,
  emoji,
}: {
  exp: (typeof experiences)[0];
  index: number;
  inView: boolean;
  emoji: string;
}) {
  const isActive = index === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`group glass rounded-2xl overflow-hidden transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/5 ${
        isActive ? "border-primary/20 hover:border-primary/40" : "hover:border-primary/15"
      }`}
    >
      <div className="grid md:grid-cols-12 gap-0">
        {/* Left accent panel */}
        <div className={`md:col-span-1 flex md:flex-col items-center justify-start md:justify-between gap-4 p-4 md:p-5 border-b md:border-b-0 md:border-r border-border/30 ${
          isActive ? "bg-primary/5" : "bg-secondary/20"
        }`}>
          <span className="text-3xl">{emoji}</span>
          {isActive && (
            <span className="hidden md:flex items-center justify-center">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            </span>
          )}
        </div>

        {/* Main content */}
        <div className="md:col-span-11 p-5 lg:p-7">
          <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
            <div>
              {isActive && (
                <span className="inline-block text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-400/10 text-emerald-400 border border-emerald-400/20 mb-2">
                  Current Role
                </span>
              )}
              <h3 className="text-lg lg:text-xl font-bold group-hover:text-primary transition-colors">
                {exp.role}
              </h3>
              <p className="text-muted-foreground font-medium text-sm mt-0.5">{exp.company}</p>
            </div>
            <div className="text-right flex-shrink-0">
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-1">
                <Calendar size={11} />
                <span>{exp.period}</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <MapPin size={11} />
                <span>{exp.location}</span>
              </div>
            </div>
          </div>

          {/* Highlights */}
          <div className="space-y-2 mb-5">
            {exp.highlights.map((h, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -8 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: index * 0.12 + i * 0.07 + 0.2 }}
                className="flex items-start gap-2"
              >
                <ChevronRight size={13} className="text-primary mt-1 flex-shrink-0" />
                <p className="text-sm text-muted-foreground leading-relaxed">{h}</p>
              </motion.div>
            ))}
          </div>

          {/* Tool tags */}
          <div className="flex flex-wrap gap-1.5">
            {exp.techStack.map((tool, i) => (
              <span
                key={i}
                className="text-xs px-2.5 py-1 rounded-full bg-primary/5 border border-primary/15 text-primary/80 font-medium"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
