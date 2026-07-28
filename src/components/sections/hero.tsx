"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { heroData, personalInfo } from "@/data/portfolio-data";
import { Download, Mail, Linkedin, ExternalLink, Brush } from "lucide-react";

// Palette dots — floating design swatch
const swatchColors = ["#f43f5e", "#fb923c", "#a855f7", "#38bdf8", "#34d399"];

export function Hero() {
  const handleScroll = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Soft gradient background — warm rose-pink */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-fuchsia-500/5" />
        {/* Subtle grid */}
        <div className="absolute inset-0 grid-pattern opacity-20" />
        {/* Glow orbs */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2 }}
          className="absolute top-[20%] left-[8%] w-80 h-80 bg-primary/15 rounded-full blur-[120px] animate-float"
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2, delay: 0.4 }}
          className="absolute bottom-[15%] right-[8%] w-96 h-96 bg-fuchsia-500/10 rounded-full blur-[140px] animate-float-slow"
        />
      </div>

      {/* Floating design artefacts */}
      {/* Color swatches */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.4, duration: 0.7 }}
        className="absolute top-[12%] left-[6%] hidden xl:flex flex-col gap-2"
      >
        {swatchColors.map((c, i) => (
          <motion.div
            key={i}
            className="w-5 h-5 rounded-md shadow-lg"
            style={{ backgroundColor: c }}
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 3, delay: i * 0.3, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
        <div className="text-[8px] text-muted-foreground/50 mt-1 font-mono tracking-wide">PALETTE</div>
      </motion.div>

      {/* Figma-cursor badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.6, type: "spring", stiffness: 200 }}
        className="absolute top-[30%] right-[5%] hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 backdrop-blur-md"
      >
        <span className="text-xs">👆</span>
        <span className="text-xs font-medium text-primary">Figma expert</span>
      </motion.div>

      {/* Wireframe lines decoration */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-[20%] left-[4%] hidden xl:block"
      >
        <div className="flex flex-col gap-1.5 opacity-30">
          {[100, 70, 85, 55].map((w, i) => (
            <div key={i} className="h-1.5 rounded-full bg-primary/50" style={{ width: `${w * 0.5}px` }} />
          ))}
        </div>
        <div className="text-[8px] text-muted-foreground/40 mt-2 font-mono">WIREFRAME</div>
      </motion.div>

      {/* Main content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* LEFT — text content */}
          <div className="order-2 lg:order-1">
            {/* Status pill */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-7"
            >
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-primary/20 bg-primary/5 relative overflow-hidden group">
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/8 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-sm font-medium text-foreground/80">{personalInfo.availability}</span>
              </div>
              <p className="text-xs text-muted-foreground/60 mt-2 ml-1">
                {personalInfo.locationDetail}
              </p>
            </motion.div>

            {/* Main heading */}
            <RotatingHeading />

            {/* Subtext */}
            <motion.p
              initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="text-base sm:text-lg text-muted-foreground max-w-xl mb-3 leading-relaxed"
            >
              {heroData.subtext}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="text-sm text-primary/80 max-w-xl mb-9 leading-relaxed italic"
            >
              {personalInfo.freelancing}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.55 }}
              className="flex flex-wrap gap-3 mb-10"
            >
              <Button
                size="lg"
                variant="glow"
                onClick={() => handleScroll("#projects")}
                className="group"
              >
                View Case Studies
                <ExternalLink size={16} className="ml-2 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href={personalInfo.resumeUrl} download>
                  <Download size={16} className="mr-2" />
                  Download Resume
                </a>
              </Button>
              <Button size="lg" variant="ghost" onClick={() => handleScroll("#contact")}>
                <Mail size={16} className="mr-2" />
                Hire Me
              </Button>
            </motion.div>

            {/* Social links */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.65 }}
              className="flex items-center gap-3"
            >
              <span className="text-sm text-muted-foreground">Connect:</span>
              <div className="flex gap-2">
                {[
                  { href: personalInfo.behance, icon: <Brush size={17} />, label: "Behance" },
                  { href: personalInfo.linkedin, icon: <Linkedin size={17} />, label: "LinkedIn" },
                  { href: `mailto:${personalInfo.email}`, icon: <Mail size={17} />, label: "Email" },
                ].map((social, i) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith("mailto") ? undefined : "_blank"}
                    rel={social.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                    className="p-2.5 rounded-xl glass hover:border-primary/30 text-muted-foreground hover:text-primary transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/10"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 + i * 0.1 }}
                    aria-label={social.label}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* RIGHT — Profile + stats */}
          <div className="order-1 lg:order-2 flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.85, rotate: -3 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              {/* Glow ring */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/40 via-fuchsia-400/20 to-rose-400/30 rounded-3xl blur-3xl scale-125 animate-pulse-glow" />

              {/* Profile image */}
              <div className="relative p-1 rounded-3xl bg-gradient-to-br from-primary/70 via-fuchsia-400/50 to-rose-400/60">
                <div className="relative w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-[1.35rem] overflow-hidden shadow-2xl">
                  <Image
                    src="/images/profile.jpeg"
                    alt="Disha Sorathiya"
                    fill
                    className="object-cover"
                    priority
                    sizes="(max-width: 640px) 256px, (max-width: 1024px) 288px, 320px"
                  />
                  {/* Subtle overlay for polish */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background/10 to-transparent" />
                </div>
              </div>

              {/* Floating badge — experience */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.8 }}
                className="absolute -left-6 sm:-left-12 top-8 glass rounded-xl px-4 py-2.5 shadow-xl border-primary/20"
              >
                <p className="text-sm font-bold">{heroData.badge1.value}</p>
                <p className="text-xs text-muted-foreground">{heroData.badge1.label}</p>
              </motion.div>

              {/* Floating badge — tool */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.95 }}
                className="absolute -right-6 sm:-right-12 bottom-8 glass rounded-xl px-4 py-2.5 shadow-xl border-primary/20 flex items-center gap-2"
              >
                <span className="text-lg">🎨</span>
                <div>
                  <p className="text-sm font-bold">{heroData.badge2.value}</p>
                  <p className="text-xs text-muted-foreground">{heroData.badge2.label}</p>
                </div>
              </motion.div>
            </motion.div>

            {/* Stats row */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.75 }}
              className="grid grid-cols-4 gap-3 mt-10 w-full max-w-md"
            >
              {heroData.stats.map((stat, i) => (
                <motion.div
                  key={i}
                  className="text-center p-3 rounded-xl bg-secondary/30 border border-border/50 hover:border-primary/30 transition-all duration-300 hover:-translate-y-1 group"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.85 + i * 0.1 }}
                >
                  <p className="text-xl sm:text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                    {stat.value}
                  </p>
                  <p className="text-[10px] sm:text-xs text-muted-foreground mt-0.5 leading-tight">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Rotating UX keywords
function RotatingHeading() {
  const keywords = [
    "Intuitive UIs",
    "User Research",
    "Design Systems",
    "Figma Prototypes",
    "Mobile Experiences",
    "Developer Handoffs",
  ];
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIdx((p) => (p + 1) % keywords.length), 2800);
    return () => clearInterval(t);
  }, [keywords.length]);

  return (
    <motion.h1
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold tracking-tight leading-[1.1] mb-6"
    >
      <motion.span
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="gradient-text"
      >
        UI/UX Designer
      </motion.span>
      <br />
      <motion.span
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="inline-block"
      >
        Crafting{" "}
        <span className="relative inline-block min-w-[200px] sm:min-w-[280px] text-left align-bottom">
          <AnimatePresence mode="wait">
            <AnimatedWord key={idx} text={keywords[idx]!} />
          </AnimatePresence>
          {/* Cursor */}
          <motion.span
            animate={{ opacity: [1, 0] }}
            transition={{ duration: 0.7, repeat: Infinity, repeatType: "reverse" }}
            className="inline-block w-[3px] h-[0.85em] bg-primary ml-1 align-middle rounded-full"
          />
        </span>
      </motion.span>
    </motion.h1>
  );
}

function AnimatedWord({ text }: { text: string }) {
  return (
    <motion.span
      key={text}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -12, filter: "blur(4px)" }}
      transition={{ duration: 0.25 }}
      className="inline-block gradient-text-warm"
    >
      {text.split("").map((ch, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.025, duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block"
        >
          {ch === " " ? "\u00A0" : ch}
        </motion.span>
      ))}
    </motion.span>
  );
}
