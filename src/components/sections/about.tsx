"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { aboutData, personalInfo } from "@/data/portfolio-data";
import { MapPin, Mail, Phone, CheckCircle2 } from "lucide-react";

export function About() {
  const { ref, inView } = useInView({ threshold: 0.05, triggerOnce: true });

  return (
    <SectionWrapper
      id="about"
      className="py-24 lg:py-32 relative overflow-hidden"
    >
      {/* Background blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/4 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-fuchsia-500/4 rounded-full blur-[130px]" />
      </div>

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Editorial header */}
        <motion.span
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-primary mb-5 border-l-2 border-primary pl-3"
        >
          About Me
        </motion.span>

        {/* Two-column editorial layout */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">

          {/* LEFT col — large heading + quote */}
          <div className="lg:col-span-5">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05] mb-8"
            >
              Know Me{" "}
              <span className="gradient-text">Better</span>
            </motion.h2>

            {/* Pull quote */}
            <motion.blockquote
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.15, duration: 0.6 }}
              className="border-l-4 border-primary/40 pl-5 py-1 mb-8"
            >
              <p className="text-lg font-medium text-foreground/80 italic leading-relaxed">
                &ldquo;Design is not just what it looks like — it&apos;s how it works for the people who use it.&rdquo;
              </p>
            </motion.blockquote>

            {/* Quick contact info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.25, duration: 0.5 }}
              className="space-y-3"
            >
              {[
                { icon: <MapPin size={14} />, label: "Location", value: personalInfo.location + ", India" },
                { icon: <Mail size={14} />, label: "Email", value: personalInfo.email, href: `mailto:${personalInfo.email}` },
                { icon: <Phone size={14} />, label: "Phone", value: personalInfo.phone, href: `tel:${personalInfo.phone.replace(/\s/g, "")}` },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span className="p-1.5 rounded-lg bg-primary/10 text-primary flex-shrink-0">{item.icon}</span>
                  <span className="text-xs text-muted-foreground w-14 flex-shrink-0">{item.label}</span>
                  {item.href ? (
                    <a href={item.href} className="text-sm font-medium hover:text-primary transition-colors truncate">
                      {item.value}
                    </a>
                  ) : (
                    <span className="text-sm font-medium">{item.value}</span>
                  )}
                </div>
              ))}
            </motion.div>

            {/* Mini stat cards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.35, duration: 0.5 }}
              className="grid grid-cols-2 gap-3 mt-8"
            >
              {[
                { value: "1+", label: "Year of Experience", color: "text-primary" },
                { value: "4+", label: "Products Designed", color: "text-fuchsia-400" },
                { value: "10+", label: "User Interviews", color: "text-sky-400" },
                { value: "20+", label: "UI Components", color: "text-emerald-400" },
              ].map((s, i) => (
                <div
                  key={i}
                  className="glass rounded-xl p-4 text-center border border-border/30 hover:border-primary/20 transition-all group"
                >
                  <p className={`text-2xl font-bold ${s.color} group-hover:scale-110 transition-transform inline-block`}>{s.value}</p>
                  <p className="text-xs text-muted-foreground mt-1 leading-tight">{s.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* RIGHT col — bio + strengths */}
          <div className="lg:col-span-7 space-y-8">
            {/* Bio summary */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.1, duration: 0.6 }}
            >
              <p className="text-lg leading-relaxed text-foreground/90 mb-4">
                {aboutData.summary}
              </p>
              <p className="text-base leading-relaxed text-muted-foreground">
                {aboutData.description}
              </p>
            </motion.div>

            {/* Design philosophy strip */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="glass rounded-2xl p-5 border border-primary/10 bg-primary/3 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full blur-2xl" />
              <p className="text-xs font-bold uppercase tracking-widest text-primary mb-3">Design Philosophy</p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Every design decision should start with empathy — understanding who the user is, what they need, and where they struggle. I combine research insights with visual craft to create interfaces that feel invisible and effortless.
              </p>
            </motion.div>

            {/* Core strengths — pill cloud */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4">Core Competencies</p>
              <div className="flex flex-wrap gap-2">
                {aboutData.highlights.map((item, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.3 + i * 0.06, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-primary/15 bg-primary/5 text-sm font-medium hover:border-primary/40 hover:bg-primary/10 transition-all duration-300 cursor-default"
                  >
                    <CheckCircle2 size={12} className="text-primary flex-shrink-0" />
                    {item}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
