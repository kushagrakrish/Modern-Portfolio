"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { heroData, personalInfo } from "@/data/portfolio-data";
import { Download, Mail, Linkedin, ExternalLink, Brush } from "lucide-react";

const swatchColors = ["#f43f5e", "#fb923c", "#a855f7", "#38bdf8", "#34d399"];

// Floating design UI micro-cards shown around profile
const floatingCards = [
  {
    id: "research",
    emoji: "🔍",
    label: "User Research",
    sub: "10+ interviews",
    color: "border-sky-400/30 bg-sky-400/5",
    accent: "text-sky-400",
    position: "top-4 -left-4 sm:-left-10",
  },
  {
    id: "figma",
    emoji: "🎨",
    label: "Figma",
    sub: "Expert",
    color: "border-rose-400/30 bg-rose-400/5",
    accent: "text-rose-400",
    position: "-bottom-2 -left-2 sm:-left-8",
  },
  {
    id: "components",
    emoji: "🧩",
    label: "Components",
    sub: "20+ built",
    color: "border-violet-400/30 bg-violet-400/5",
    accent: "text-violet-400",
    position: "top-8 -right-4 sm:-right-10",
  },
  {
    id: "proto",
    emoji: "⚡",
    label: "Prototyping",
    sub: "4+ products",
    color: "border-emerald-400/30 bg-emerald-400/5",
    accent: "text-emerald-400",
    position: "-bottom-4 -right-4 sm:-right-12",
  },
];

export function Hero() {
  const handleScroll = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-fuchsia-500/5" />
        <div className="absolute inset-0 grid-pattern opacity-20" />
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

      {/* Floating colour swatches — far left */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.4, duration: 0.7 }}
        className="absolute top-[12%] left-[4%] hidden xl:flex flex-col gap-2"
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
        <div className="text-[8px] text-muted-foreground/40 mt-1 font-mono tracking-wide">PALETTE</div>
      </motion.div>

      {/* Wireframe sketch — far left bottom */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-[22%] left-[3%] hidden xl:block"
      >
        <div className="flex flex-col gap-1.5 opacity-25">
          {[100, 72, 88, 56, 80].map((w, i) => (
            <div key={i} className="h-1.5 rounded-full bg-primary/60" style={{ width: `${w * 0.45}px` }} />
          ))}
        </div>
        <div className="text-[8px] text-muted-foreground/30 mt-2 font-mono">WIREFRAME</div>
      </motion.div>

      {/* Main layout */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* ─── LEFT: text ─── */}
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
              <p className="text-xs text-muted-foreground/60 mt-2 ml-1">{personalInfo.locationDetail}</p>
            </motion.div>

            <RotatingHeading />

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
              <Button size="lg" variant="glow" onClick={() => handleScroll("#projects")} className="group">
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

            {/* Socials */}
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
                ].map((s, i) => (
                  <motion.a
                    key={s.label}
                    href={s.href}
                    target={s.href.startsWith("mailto") ? undefined : "_blank"}
                    rel={s.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                    className="p-2.5 rounded-xl glass hover:border-primary/30 text-muted-foreground hover:text-primary transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/10"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 + i * 0.1 }}
                    aria-label={s.label}
                  >
                    {s.icon}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* ─── RIGHT: Creative designer visual ─── */}
          <div className="order-1 lg:order-2 flex flex-col items-center">
            <DesignerVisual />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────────
   Designer Visual — Figma-canvas inspired right panel
───────────────────────────────────────────────────────────────── */
function DesignerVisual() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.88 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="relative w-full max-w-sm mx-auto"
    >
      {/* ── Figma canvas frame ── */}
      <div className="relative">
        {/* Canvas border with ruler-tick feel */}
        <div className="absolute -inset-3 rounded-[28px] border border-dashed border-primary/15" />
        <div className="absolute -inset-6 rounded-[34px] border border-dashed border-primary/6" />

        {/* Main photo card — Figma artboard style */}
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="relative"
        >
          {/* Glow behind */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-fuchsia-400/20 to-rose-400/20 rounded-3xl blur-3xl scale-110 animate-pulse-glow" />

          {/* Artboard title strip (like Figma) */}
          <div className="relative z-10 bg-secondary/30 border-b border-border/40 px-4 py-2 rounded-t-2xl flex items-center gap-2 backdrop-blur-sm">
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-rose-400/70" />
              <div className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
            </div>
            <span className="text-xs text-muted-foreground/60 font-mono ml-2">disha_portfolio — Figma</span>
          </div>

          {/* Photo */}
          <div className="relative w-full aspect-[4/5] overflow-hidden rounded-b-2xl shadow-2xl border border-border/30 border-t-0">
            <Image
              src="/images/disha.png"
              alt="Disha Sorathiya – UI/UX Designer"
              fill
              className="object-cover object-top"
              priority
              sizes="(max-width: 640px) 320px, 400px"
            />
            {/* Subtle gradient fade at bottom */}
            <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent" />
          </div>
        </motion.div>

        {/* ── Floating micro-cards ── */}
        {floatingCards.map((card, i) => (
          <motion.div
            key={card.id}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 18, delay: 0.7 + i * 0.15 }}
            className={`absolute ${card.position} z-20`}
          >
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut", delay: i * 0.6 }}
              className={`glass rounded-xl px-3 py-2.5 border ${card.color} shadow-xl backdrop-blur-md flex items-center gap-2.5 min-w-[100px]`}
            >
              <span className="text-lg flex-shrink-0">{card.emoji}</span>
              <div>
                <p className={`text-xs font-bold ${card.accent} leading-tight`}>{card.label}</p>
                <p className="text-[10px] text-muted-foreground">{card.sub}</p>
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>

      {/* ── Stats row below the frame ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.85 }}
        className="grid grid-cols-4 gap-2 mt-8"
      >
        {heroData.stats.map((stat, i) => (
          <motion.div
            key={i}
            className="text-center p-2.5 rounded-xl bg-secondary/30 border border-border/50 hover:border-primary/30 transition-all duration-300 hover:-translate-y-1 group"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.95 + i * 0.08 }}
          >
            <p className="text-lg sm:text-xl font-bold group-hover:text-primary transition-colors">{stat.value}</p>
            <p className="text-[9px] sm:text-[10px] text-muted-foreground mt-0.5 leading-tight">{stat.label}</p>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────────────────────────
   Rotating heading
───────────────────────────────────────────────────────────────── */
function RotatingHeading() {
  const keywords = ["Intuitive UIs", "User Research", "Design Systems", "Figma Prototypes", "Mobile Experiences", "Developer Handoffs"];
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
        <span className="relative inline-block min-w-[190px] sm:min-w-[260px] text-left align-bottom">
          <AnimatePresence mode="wait">
            <AnimatedWord key={idx} text={keywords[idx]!} />
          </AnimatePresence>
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
