"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { useInView } from "react-intersection-observer";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { journeyData } from "@/data/portfolio-data";

const cardColors = [
  { bg: "from-violet-500/10 to-purple-500/10", border: "hover:border-violet-500/30", icon: "bg-violet-500/20", number: "text-violet-500/20" },
  { bg: "from-fuchsia-500/10 to-pink-500/10", border: "hover:border-fuchsia-500/30", icon: "bg-fuchsia-500/20", number: "text-fuchsia-500/20" },
  { bg: "from-amber-500/10 to-orange-500/10", border: "hover:border-amber-500/30", icon: "bg-amber-500/20", number: "text-amber-500/20" },
];

export function Journey() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <SectionWrapper id="journey" className="py-24 lg:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/3 left-0 w-80 h-80 bg-primary/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/3 right-0 w-80 h-80 bg-fuchsia-500/5 rounded-full blur-[120px]" />
      </div>

      <div ref={containerRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-sm font-medium text-primary mb-2 tracking-wider uppercase"
          >
            My Story
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-3"
          >
            {journeyData.title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground italic"
          >
            {journeyData.subtitle}
          </motion.p>
        </div>

        {/* Horizontal cards with connecting line */}
        <div className="relative">
          {/* Connecting line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent -translate-y-1/2" />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {journeyData.sections.map((section, index) => (
              <JourneyCard
                key={index}
                section={section}
                index={index}
                color={cardColors[index % cardColors.length]}
              />
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}

function JourneyCard({
  section,
  index,
  color,
}: {
  section: (typeof journeyData.sections)[0];
  index: number;
  color: (typeof cardColors)[0];
}) {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{
        duration: 0.7,
        delay: index * 0.15,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -8 }}
      className="relative"
    >
      {/* Step number - decorative */}
      <div className={`absolute -top-4 -right-2 text-8xl font-black ${color.number} select-none pointer-events-none z-0`}>
        0{index + 1}
      </div>

      <div className={`relative glass rounded-2xl p-6 lg:p-8 ${color.border} transition-all duration-500 group overflow-hidden h-full`}>
        {/* Gradient overlay */}
        <div className={`absolute inset-0 bg-gradient-to-br ${color.bg} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl`} />

        <div className="relative z-10">
          {/* Icon with bounce animation */}
          <motion.div
            className={`text-4xl mb-5 inline-block ${color.icon} p-3 rounded-2xl`}
            whileHover={{ scale: 1.2, rotate: 10 }}
            transition={{ type: "spring", stiffness: 300, damping: 15 }}
          >
            {section.icon}
          </motion.div>

          {/* Title */}
          <h3 className="text-xl lg:text-2xl font-bold mb-4 group-hover:text-primary transition-colors">
            {section.title}
          </h3>

          {/* Description — reveal line by line */}
          <p className="text-muted-foreground leading-relaxed text-sm lg:text-base">
            {section.description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
