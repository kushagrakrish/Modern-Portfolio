"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { useInView } from "react-intersection-observer";
import Image from "next/image";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { Badge } from "@/components/ui/badge";
import { experiences, education } from "@/data/portfolio-data";
import { Briefcase, GraduationCap, ChevronRight, Calendar, MapPin } from "lucide-react";

export function Experience() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start center", "end center"],
  });

  // Animated timeline line that fills as user scrolls
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <SectionWrapper id="experience" className="py-24 lg:py-32 bg-secondary/30 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/3 rounded-full blur-[150px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-sm font-medium text-primary mb-2 tracking-wider uppercase"
          >
            Career Journey
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight"
          >
            Work{" "}
            <span className="gradient-text">Experience</span>
          </motion.h2>
        </div>

        {/* Timeline */}
        <div ref={timelineRef} className="relative max-w-4xl mx-auto">
          {/* Static timeline track */}
          <div className="absolute left-4 lg:left-1/2 top-0 bottom-0 w-px bg-border/50 lg:-translate-x-px" />

          {/* Animated fill line */}
          <motion.div
            style={{ height: lineHeight }}
            className="absolute left-4 lg:left-1/2 top-0 w-px bg-gradient-to-b from-primary via-fuchsia-500 to-primary lg:-translate-x-px origin-top"
          />

          <div className="space-y-16">
            {experiences.map((exp, index) => (
              <ExperienceCard
                key={exp.id}
                experience={exp}
                index={index}
                isLeft={index % 2 === 0}
              />
            ))}
          </div>
        </div>

        {/* Education Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-24 max-w-4xl mx-auto"
        >
          <div className="flex items-center gap-3 mb-8">
            <motion.div
              className="p-2.5 rounded-xl bg-primary/10"
              whileHover={{ rotate: 15, scale: 1.1 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <GraduationCap size={24} className="text-primary" />
            </motion.div>
            <h3 className="text-2xl font-bold">Education</h3>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {education.map((edu, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -4 }}
                className="glass rounded-2xl p-6 hover:border-primary/30 transition-all duration-300 group"
              >
                <div className="flex items-center gap-2 mb-3">
                  <Calendar size={14} className="text-primary" />
                  <Badge variant="glass">
                    {edu.period}
                  </Badge>
                </div>
                <h4 className="text-lg font-semibold group-hover:text-primary transition-colors">
                  {edu.degree}
                </h4>
                <p className="text-muted-foreground text-sm mt-1">
                  {edu.institution}
                </p>
                <div className="flex items-center gap-1 mt-2">
                  <MapPin size={12} className="text-muted-foreground" />
                  <p className="text-muted-foreground text-xs">
                    {edu.location}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}

function ExperienceCard({
  experience,
  index,
  isLeft,
}: {
  experience: (typeof experiences)[0];
  index: number;
  isLeft: boolean;
}) {
  const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: true });

  return (
    <div
      ref={ref}
      className={`relative flex flex-col lg:flex-row gap-8 ${
        isLeft ? "lg:flex-row" : "lg:flex-row-reverse"
      }`}
    >
      {/* Timeline dot — animated pulse */}
      <motion.div
        initial={{ scale: 0 }}
        animate={inView ? { scale: 1 } : { scale: 0 }}
        transition={{ type: "spring", stiffness: 400, damping: 15, delay: 0.2 }}
        className="absolute left-4 lg:left-1/2 w-4 h-4 -translate-x-2 lg:-translate-x-2 top-8 z-10"
      >
        <div className="w-4 h-4 bg-primary rounded-full shadow-lg shadow-primary/50" />
        <div className="absolute inset-0 bg-primary/50 rounded-full animate-ping" />
      </motion.div>

      {/* Empty space */}
      <div className="hidden lg:block lg:w-1/2" />

      {/* Card */}
      <motion.div
        initial={{
          opacity: 0,
          x: isLeft ? 50 : -50,
          rotateY: isLeft ? 10 : -10,
        }}
        animate={
          inView
            ? { opacity: 1, x: 0, rotateY: 0 }
            : { opacity: 0, x: isLeft ? 50 : -50, rotateY: isLeft ? 10 : -10 }
        }
        transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className="ml-12 lg:ml-0 lg:w-1/2"
      >
        <motion.div
          whileHover={{ y: -4 }}
          className="glass rounded-2xl p-6 lg:p-8 hover:border-primary/30 transition-all duration-500 group hover:shadow-2xl hover:shadow-primary/5"
        >
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-3">
                <Calendar size={14} className="text-muted-foreground" />
                <Badge variant="glass">
                  {experience.period}
                </Badge>
              </div>
              <div className="flex items-center gap-2 mb-1">
                <Briefcase size={16} className="text-primary" />
                <h3 className="text-xl font-bold group-hover:text-primary transition-colors">
                  {experience.role}
                </h3>
              </div>
              {experience.companyUrl ? (
                <a
                  href={experience.companyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground font-medium hover:text-primary transition-colors inline-block"
                >
                  {experience.company}
                </a>
              ) : (
                <p className="text-muted-foreground font-medium">
                  {experience.company}
                </p>
              )}
              {experience.project && (
                <div className="flex items-center gap-2 mt-1">
                  {experience.clientUrl ? (
                    <a
                      href={experience.clientUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-primary/80 hover:text-primary transition-colors"
                    >
                      {experience.project}
                    </a>
                  ) : (
                    <p className="text-sm text-primary/80">
                      {experience.project}
                    </p>
                  )}
                </div>
              )}
              <div className="flex items-center gap-1 mt-1">
                <MapPin size={12} className="text-muted-foreground" />
                <p className="text-xs text-muted-foreground">
                  {experience.location}
                </p>
              </div>
            </div>

            {/* Company logos */}
            <div className="flex flex-col items-end gap-2 flex-shrink-0">
              {experience.secondaryLogo && (
                <div className="relative w-20 h-8">
                  <Image
                    src={experience.secondaryLogo}
                    alt="Company logo"
                    fill
                    className="object-contain"
                    sizes="80px"
                  />
                </div>
              )}
              {experience.logo && (
                <div className="relative w-16 h-16 rounded-xl overflow-hidden border border-border/50">
                  <Image
                    src={experience.logo}
                    alt={experience.company}
                    fill
                    className="object-contain p-1"
                    sizes="64px"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Highlights — stagger in */}
          <div className="space-y-2 mb-5">
            {experience.highlights.map((highlight, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -10 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.3 + idx * 0.08, duration: 0.4 }}
                className="flex items-start gap-2 group/item"
              >
                <ChevronRight
                  size={14}
                  className="text-primary mt-1 flex-shrink-0 group-hover/item:translate-x-0.5 transition-transform"
                />
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {highlight}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-1.5">
            {experience.techStack.map((tech, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.5 + idx * 0.05 }}
              >
                <Badge
                  variant="secondary"
                  className="text-xs hover:bg-primary/10 hover:text-primary transition-colors"
                >
                  {tech}
                </Badge>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
