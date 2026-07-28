"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { useInView } from "react-intersection-observer";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { aboutData, personalInfo } from "@/data/portfolio-data";
import { MapPin, Mail, Phone, Globe, CheckCircle2, Zap, Users, Code2, Layers } from "lucide-react";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

export function About() {
  const { ref, inView } = useInView({ threshold: 0.05, triggerOnce: true });
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

  return (
    <SectionWrapper id="about" className="py-24 lg:py-32 relative overflow-hidden">
      {/* Parallax background decoration */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 pointer-events-none"
      >
        <div className="absolute top-20 right-10 w-72 h-72 bg-primary/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-fuchsia-500/5 rounded-full blur-[120px]" />
      </motion.div>

      <div ref={sectionRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-medium text-primary mb-2 tracking-wider uppercase"
          >
            About Me
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight"
          >
            Know Me{" "}
            <span className="gradient-text">Better</span>
          </motion.h2>
        </div>

        {/* Bento Grid Layout */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5 auto-rows-auto"
        >
          {/* Large card — Introduction (spans 2 cols on lg) */}
          <motion.div
            variants={itemVariants}
            className="md:col-span-2 lg:col-span-2 glass rounded-2xl p-6 lg:p-8 hover:border-primary/20 transition-all duration-500 group relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-40 h-40 bg-primary/5 rounded-full blur-[60px] group-hover:bg-primary/10 transition-colors duration-500" />
            <div className="relative z-10">
              <h3 className="text-2xl sm:text-3xl font-semibold mb-4">
                I&apos;m{" "}
                <span className="text-primary">{personalInfo.name}</span>, a
                passionate{" "}
                <span className="gradient-text">{personalInfo.title}</span>
              </h3>
              <p className="text-muted-foreground leading-relaxed text-base lg:text-lg">
                {aboutData.summary}
              </p>
            </div>
          </motion.div>

          {/* Stats cards — 2 stacked on the right */}
          <motion.div variants={itemVariants} className="glass rounded-2xl p-6 hover:border-primary/20 transition-all duration-500 flex flex-col items-center justify-center text-center group">
            <div className="p-3 rounded-xl bg-primary/10 text-primary mb-3 group-hover:scale-110 transition-transform duration-300">
              <Zap size={24} />
            </div>
            <p className="text-4xl font-bold text-primary mb-1">3+</p>
            <p className="text-sm text-muted-foreground">Years Experience</p>
          </motion.div>

          <motion.div variants={itemVariants} className="glass rounded-2xl p-6 hover:border-primary/20 transition-all duration-500 flex flex-col items-center justify-center text-center group">
            <div className="p-3 rounded-xl bg-fuchsia-500/10 text-fuchsia-500 mb-3 group-hover:scale-110 transition-transform duration-300">
              <Users size={24} />
            </div>
            <p className="text-4xl font-bold text-fuchsia-500 mb-1">25+</p>
            <p className="text-sm text-muted-foreground">Companies Served</p>
          </motion.div>

          {/* Description card — full width on mobile, 2 cols on lg */}
          <motion.div
            variants={itemVariants}
            className="md:col-span-2 glass rounded-2xl p-6 lg:p-8 hover:border-primary/20 transition-all duration-500"
          >
            <p className="text-muted-foreground leading-relaxed">
              {aboutData.description}
            </p>
          </motion.div>

          {/* Highlights — interactive pills (2 cols) */}
          <motion.div
            variants={itemVariants}
            className="md:col-span-2 glass rounded-2xl p-6 lg:p-8 hover:border-primary/20 transition-all duration-500"
          >
            <h4 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Code2 size={20} className="text-primary" />
              Core Strengths
            </h4>
            <div className="flex flex-wrap gap-2">
              {aboutData.highlights.map((highlight, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.3 + index * 0.07, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary/5 border border-primary/10 hover:border-primary/30 hover:bg-primary/10 transition-all duration-300 cursor-default group"
                >
                  <CheckCircle2
                    size={16}
                    className="text-primary flex-shrink-0 group-hover:scale-110 transition-transform"
                  />
                  <span className="text-sm font-medium">{highlight}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Quick info card */}
          <motion.div
            variants={itemVariants}
            className="md:col-span-2 lg:col-span-4 glass rounded-2xl p-6 hover:border-primary/20 transition-all duration-500"
          >
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { icon: <MapPin size={18} />, label: "Location", value: "India" },
                { icon: <Mail size={18} />, label: "Email", value: personalInfo.email, href: `mailto:${personalInfo.email}` },
                { icon: <Phone size={18} />, label: "Phone", value: personalInfo.phone, href: `tel:${personalInfo.phone.replace(/\s/g, "")}` },
                { icon: <Globe size={18} />, label: "Website", value: personalInfo.website, href: `https://${personalInfo.website}` },
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-secondary/50 transition-all duration-300 group"
                  whileHover={{ x: 3 }}
                >
                  <div className="p-2 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                    {item.icon}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-muted-foreground">{item.label}</p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-sm font-medium hover:text-primary transition-colors truncate block"
                        target={item.href.startsWith("http") ? "_blank" : undefined}
                        rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-sm font-medium">{item.value}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
