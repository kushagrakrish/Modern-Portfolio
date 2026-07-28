"use client";

import { motion, AnimatePresence, useMotionValue, useTransform } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { heroData, personalInfo } from "@/data/portfolio-data";
import {
  ArrowDown,
  Download,
  Mail,
  Github,
  Linkedin,
  ExternalLink,
  Sparkles,
} from "lucide-react";

// Floating Orb Component
function FloatingOrb({ className, delay = 0 }: { className: string; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.5, delay, ease: "easeOut" }}
      className={className}
    />
  );
}

// Animated counter for stats
function AnimatedCounter({ value, suffix = "" }: { value: string; suffix?: string }) {
  const numericPart = value.replace(/[^0-9.]/g, "");
  const nonNumericSuffix = value.replace(/[0-9.]/g, "");
  const [count, setCount] = useState(0);
  const target = parseFloat(numericPart) || 0;

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [target]);

  return (
    <span>
      {Number.isInteger(target) ? count : count.toFixed(target % 1 !== 0 ? 1 : 0)}
      {nonNumericSuffix}{suffix}
    </span>
  );
}

export function Hero() {
  const handleScroll = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Animated background orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <FloatingOrb
          className="absolute top-[15%] left-[10%] w-72 h-72 bg-primary/20 rounded-full blur-[120px] animate-float"
          delay={0}
        />
        <FloatingOrb
          className="absolute bottom-[20%] right-[5%] w-96 h-96 bg-violet-600/15 rounded-full blur-[140px] animate-float-slow"
          delay={0.3}
        />
        <FloatingOrb
          className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-fuchsia-500/8 rounded-full blur-[100px] animate-pulse-glow"
          delay={0.6}
        />
        <FloatingOrb
          className="absolute top-[10%] right-[20%] w-48 h-48 bg-indigo-500/10 rounded-full blur-[80px] animate-float"
          delay={0.9}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="order-2 lg:order-1">
            {/* Availability badge with shimmer */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="mb-6"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 relative overflow-hidden group">
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-sm font-medium text-muted-foreground">
                  {personalInfo.availability}
                </span>
                <Sparkles size={14} className="text-primary" />
              </div>
              <p className="text-xs text-muted-foreground/80 mt-2 ml-1">
                {personalInfo.locationDetail}
              </p>
            </motion.div>

            {/* Main heading with staggered word reveal */}
            <RotatingHeading />

            {/* Description with blur reveal */}
            <motion.p
              initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="text-lg sm:text-xl text-muted-foreground max-w-xl mb-4 leading-relaxed"
            >
              {heroData.subtext}
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="text-sm text-primary/90 max-w-xl mb-8 leading-relaxed italic"
            >
              {personalInfo.freelancing}
            </motion.p>

            {/* CTA Buttons with stagger */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex flex-wrap gap-3 mb-10"
            >
              <Button
                size="lg"
                variant="glow"
                onClick={() => handleScroll("#projects")}
                className="group"
              >
                View Projects
                <ExternalLink
                  size={18}
                  className="ml-2 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                />
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href={personalInfo.resumeUrl} download>
                  <Download size={18} className="mr-2" />
                  Download Resume
                </a>
              </Button>
              <Button
                size="lg"
                variant="ghost"
                onClick={() => handleScroll("#contact")}
                className="group"
              >
                <Mail
                  size={18}
                  className="mr-2 group-hover:scale-110 transition-transform"
                />
                Contact Me
              </Button>
            </motion.div>

            {/* Social links — pill style */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="flex items-center gap-3"
            >
              <span className="text-sm text-muted-foreground">
                {heroData.connectLabel}
              </span>
              <div className="flex gap-2">
                {[
                  { href: personalInfo.github, icon: <Github size={18} />, label: "GitHub" },
                  { href: personalInfo.linkedin, icon: <Linkedin size={18} />, label: "LinkedIn" },
                  { href: `mailto:${personalInfo.email}`, icon: <Mail size={18} />, label: "Email" },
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

          {/* Right Content - Profile Image + Stats */}
          <div className="order-1 lg:order-2 flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              {/* Glow ring behind image */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/40 via-fuchsia-500/20 to-violet-500/40 rounded-3xl blur-3xl scale-125 animate-pulse-glow" />

              {/* Profile Image with border gradient */}
              <div className="relative p-1 rounded-3xl bg-gradient-to-br from-primary/60 via-fuchsia-500/40 to-violet-600/60">
                <div className="relative w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-[1.35rem] overflow-hidden shadow-2xl">
                  <Image
                    src="/images/profile.jpeg"
                    alt="Kushagra Krishna"
                    fill
                    className="object-cover"
                    priority
                    sizes="(max-width: 640px) 256px, (max-width: 1024px) 288px, 320px"
                  />
                </div>
              </div>

              {/* Floating badges with spring animation */}
              <motion.div
                initial={{ opacity: 0, x: -30, y: -10 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.8 }}
                className="absolute -left-4 sm:-left-10 top-6 glass rounded-xl px-4 py-2.5 shadow-xl border-primary/20"
              >
                <p className="text-sm font-bold text-foreground">
                  {heroData.badge1.value}
                </p>
                <p className="text-xs text-muted-foreground">
                  {heroData.badge1.label}
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30, y: 10 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.9 }}
                className="absolute -right-4 sm:-right-10 bottom-6 glass rounded-xl px-4 py-2.5 shadow-xl border-primary/20"
              >
                <p className="text-sm font-bold text-foreground">
                  {heroData.badge2.value}
                </p>
                <p className="text-xs text-muted-foreground">
                  {heroData.badge2.label}
                </p>
              </motion.div>
            </motion.div>

            {/* Stats Grid with animated counters */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="grid grid-cols-4 gap-4 mt-10 w-full max-w-md"
            >
              {heroData.stats.map((stat, index) => (
                <motion.div
                  key={index}
                  className="text-center p-3 rounded-xl bg-secondary/30 border border-border/50 hover:border-primary/30 transition-all duration-300 hover:-translate-y-1"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 + index * 0.1 }}
                >
                  <p className="text-xl sm:text-2xl font-bold text-foreground">
                    <AnimatedCounter value={stat.value} />
                  </p>
                  <p className="text-[10px] sm:text-xs text-muted-foreground mt-0.5 leading-tight">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2"
        >
          <span className="text-xs text-muted-foreground">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown size={16} className="text-muted-foreground" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

// Rotating Keywords Animation with typewriter + gradient
function RotatingHeading() {
  const keywords = [
    "Scalable SaaS Apps",
    "CMS Platforms",
    "RBAC Systems",
    "Modern Web Apps",
    "AI-Powered Tools",
    "Enterprise Solutions",
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % keywords.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [keywords.length]);

  return (
    <motion.h1
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold tracking-tight leading-[1.1] mb-6"
    >
      <motion.span
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="gradient-text"
      >
        Frontend Engineer
      </motion.span>
      <br className="hidden sm:block" />
      <motion.span
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="inline-block"
      >
        Building{" "}
        <span className="relative inline-block min-w-[200px] sm:min-w-[300px] lg:min-w-[400px] text-left align-bottom">
          <AnimatePresence mode="wait">
            <AnimatedText key={currentIndex} text={keywords[currentIndex]} />
          </AnimatePresence>
          {/* Blinking cursor */}
          <motion.span
            animate={{ opacity: [1, 0] }}
            transition={{ duration: 0.8, repeat: Infinity, repeatType: "reverse" }}
            className="inline-block w-[3px] h-[0.9em] bg-primary ml-1 align-middle rounded-full"
          />
        </span>
      </motion.span>
    </motion.h1>
  );
}

// Animated text — letter-by-letter reveal
function AnimatedText({ text }: { text: string }) {
  return (
    <motion.span
      key={text}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -15, filter: "blur(5px)" }}
      transition={{ duration: 0.3 }}
      className="inline-block gradient-text-warm"
    >
      {text.split("").map((char, index) => (
        <motion.span
          key={index}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: index * 0.03,
            duration: 0.3,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="inline-block"
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </motion.span>
  );
}
