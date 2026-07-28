"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { skills } from "@/data/portfolio-data";
import { Code2, Server, Layers, Palette, GitBranch } from "lucide-react";
import { getSkillIcon } from "@/lib/skill-icons";

const categories = [
  {
    key: "frontend" as const,
    label: "Frontend",
    icon: <Code2 size={20} />,
    gradient: "from-violet-500/20 to-purple-500/20",
    border: "hover:border-violet-500/40",
    accent: "text-violet-400",
    glow: "group-hover:shadow-violet-500/10",
  },
  {
    key: "stateManagement" as const,
    label: "State Management",
    icon: <Layers size={20} />,
    gradient: "from-fuchsia-500/20 to-pink-500/20",
    border: "hover:border-fuchsia-500/40",
    accent: "text-fuchsia-400",
    glow: "group-hover:shadow-fuchsia-500/10",
  },
  {
    key: "backendTools" as const,
    label: "Backend & Tools",
    icon: <Server size={20} />,
    gradient: "from-emerald-500/20 to-green-500/20",
    border: "hover:border-emerald-500/40",
    accent: "text-emerald-400",
    glow: "group-hover:shadow-emerald-500/10",
  },
  {
    key: "uiLibraries" as const,
    label: "UI Libraries",
    icon: <Palette size={20} />,
    gradient: "from-amber-500/20 to-orange-500/20",
    border: "hover:border-amber-500/40",
    accent: "text-amber-400",
    glow: "group-hover:shadow-amber-500/10",
  },
  {
    key: "versionControl" as const,
    label: "Version Control",
    icon: <GitBranch size={20} />,
    gradient: "from-sky-500/20 to-blue-500/20",
    border: "hover:border-sky-500/40",
    accent: "text-sky-400",
    glow: "group-hover:shadow-sky-500/10",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, rotateX: 15 },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

export function Skills() {
  const { ref, inView } = useInView({ threshold: 0.05, triggerOnce: true });

  return (
    <SectionWrapper id="skills" className="py-24 lg:py-32 bg-secondary/30 relative overflow-hidden">
      {/* Background dots */}
      <div className="absolute inset-0 dot-pattern opacity-30" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-sm font-medium text-primary mb-2 tracking-wider uppercase"
          >
            Technical Expertise
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight"
          >
            Skills &{" "}
            <span className="gradient-text">Technologies</span>
          </motion.h2>
        </div>

        {/* Skills Grid — tag cloud style */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
          style={{ perspective: "1000px" }}
        >
          {categories.map((category) => {
            const categorySkills = skills[category.key];
            if (!categorySkills || categorySkills.length === 0) return null;
            return (
              <SkillCard
                key={category.key}
                category={category}
                skills={categorySkills}
              />
            );
          })}
        </motion.div>
      </div>
    </SectionWrapper>
  );
}

function SkillCard({
  category,
  skills: skillList,
}: {
  category: (typeof categories)[0];
  skills: { name: string; level: number }[];
}) {
  return (
    <motion.div
      variants={cardVariants}
      className={`glass rounded-2xl p-6 lg:p-8 transition-all duration-500 group ${category.border} hover:shadow-2xl ${category.glow} relative overflow-hidden`}
    >
      {/* Gradient overlay on hover */}
      <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl`} />

      <div className="relative z-10">
        {/* Category Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className={`p-2.5 rounded-xl bg-secondary/80 ${category.accent} group-hover:scale-110 transition-transform duration-300`}>
            {category.icon}
          </div>
          <div>
            <h3 className="text-lg font-bold">{category.label}</h3>
            <span className="text-xs text-muted-foreground">
              {skillList.length} skills
            </span>
          </div>
        </div>

        {/* Skill Tags */}
        <div className="flex flex-wrap gap-2">
          {skillList.map((skill, idx) => {
            const IconComponent = getSkillIcon(skill.name);
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  delay: 0.4 + idx * 0.06,
                  duration: 0.4,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-secondary/60 border border-border/50 hover:border-primary/40 hover:bg-primary/10 transition-all duration-300 cursor-default group/tag"
                whileHover={{ scale: 1.05, y: -2 }}
              >
                <IconComponent size={14} className="text-primary flex-shrink-0 group-hover/tag:scale-110 transition-transform" />
                <span className="text-xs font-medium whitespace-nowrap">{skill.name}</span>
                {/* Skill level dot indicator */}
                <div className="flex gap-0.5 ml-1">
                  {[...Array(5)].map((_, i) => (
                    <div
                      key={i}
                      className={`w-1 h-1 rounded-full transition-colors ${
                        i < Math.round(skill.level / 20)
                          ? "bg-primary"
                          : "bg-muted-foreground/20"
                      }`}
                    />
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
