"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { certifications } from "@/data/portfolio-data";
import { Award, CheckCircle2 } from "lucide-react";

export function Certifications() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <SectionWrapper
      id="certifications"
      className="py-24 lg:py-32 relative overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-1/3 w-80 h-80 bg-primary/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-10 right-1/4 w-60 h-60 bg-fuchsia-500/5 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Editorial header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div>
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-primary mb-3 border-l-2 border-primary pl-3"
            >
              Credentials
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05]"
            >
              Certifi<span className="gradient-text">cations</span>
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center gap-2 px-4 py-2 rounded-full border border-emerald-400/20 bg-emerald-400/5"
          >
            <CheckCircle2 size={14} className="text-emerald-400" />
            <span className="text-sm text-emerald-400 font-medium">Verified credentials</span>
          </motion.div>
        </div>

        {/* Cert cards — side by side large panels */}
        <motion.div
          ref={ref}
          className="grid sm:grid-cols-2 gap-6 max-w-3xl"
        >
          {certifications.map((cert, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ delay: i * 0.15, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6 }}
              className={`glass rounded-2xl p-7 transition-all duration-400 group ${cert.border} hover:shadow-2xl relative overflow-hidden cursor-default`}
            >
              {/* Top gradient accent */}
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${cert.color}`} />

              {/* Hover bg */}
              <div className={`absolute inset-0 bg-gradient-to-br ${cert.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl`} />

              <div className="relative z-10">
                {/* Issuer badge */}
                <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${cert.accent} border mb-5`}
                  style={{ borderColor: "currentColor", opacity: 1 }}>
                  <Award size={11} />
                  {cert.issuer}
                </div>

                {/* Big emoji */}
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {cert.icon}
                </div>

                <h3 className="font-bold text-base leading-snug">{cert.title}</h3>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
