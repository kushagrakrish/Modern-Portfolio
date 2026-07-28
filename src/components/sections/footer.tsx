"use client";

import { personalInfo } from "@/data/portfolio-data";
import { Github, Linkedin, Mail, Heart, ArrowUp } from "lucide-react";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-border bg-background/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8 items-center">
          {/* Left - Brand */}
          <div>
            <a href="#home" className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                <span className="text-primary font-bold">K</span>
              </div>
              <span className="font-semibold">
                Kushagra<span className="text-primary">.</span>
              </span>
            </a>
            <p className="text-sm text-muted-foreground mt-2 max-w-xs">
              Building scalable SaaS & performance-optimized frontend systems
              for enterprise clients.
            </p>
          </div>

          {/* Center - Links */}
          <div className="flex justify-center gap-4">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg hover:bg-secondary text-muted-foreground hover:text-foreground transition-all hover:-translate-y-0.5"
              aria-label="GitHub"
            >
              <Github size={20} />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg hover:bg-secondary text-muted-foreground hover:text-foreground transition-all hover:-translate-y-0.5"
              aria-label="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="p-2.5 rounded-lg hover:bg-secondary text-muted-foreground hover:text-foreground transition-all hover:-translate-y-0.5"
              aria-label="Email"
            >
              <Mail size={20} />
            </a>
          </div>

          {/* Right - Copyright + Back to top */}
          <div className="flex flex-col items-end gap-3">
            <button
              onClick={scrollToTop}
              className="p-2.5 rounded-lg glass hover:border-primary/30 text-muted-foreground hover:text-primary transition-all hover:-translate-y-0.5"
              aria-label="Back to top"
            >
              <ArrowUp size={18} />
            </button>
            <p className="text-xs text-muted-foreground text-right">
              &copy; {new Date().getFullYear()} Kushagra Krishna. Made with{" "}
              <Heart
                size={12}
                className="inline text-red-500 fill-red-500"
              />{" "}
              in India
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
