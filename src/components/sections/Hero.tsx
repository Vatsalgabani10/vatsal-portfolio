"use client";

import { ArrowDown, Github, Linkedin, Mail, Download, ArrowRight } from "lucide-react";
import { PERSONAL } from "@/data";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center pt-24 pb-12 px-6 dot-grid overflow-hidden">
      {/* Glow blobs */}
      <div
        className="glow-blob w-[700px] h-[500px] opacity-20"
        style={{
          background: "radial-gradient(ellipse, #1a4bff 0%, transparent 70%)",
          top: "-10%",
          left: "-15%",
        }}
      />
      <div
        className="glow-blob w-[500px] h-[400px] opacity-10"
        style={{
          background: "radial-gradient(ellipse, #4f9eff 0%, transparent 70%)",
          bottom: "10%",
          right: "-10%",
        }}
      />

      <div className="max-w-6xl mx-auto w-full relative z-10">
        {/* Status badge */}
        <div className="inline-flex items-center gap-2 mb-8 px-3.5 py-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-card)] text-xs text-[var(--text-secondary)]">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse2" />
          Open to new opportunities · San Jose, CA
        </div>

        {/* Name */}
        <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl font-800 leading-none tracking-tight mb-4">
          <span className="text-gradient">Vatsal</span>
          <br />
          <span className="text-[var(--text-primary)]">Gabani</span>
        </h1>

        {/* Title */}
        <p className="font-mono text-[var(--accent)] text-sm sm:text-base tracking-widest uppercase mb-6">
          Software Engineer
        </p>

        {/* Tagline */}
        <p className="text-[var(--text-secondary)] text-lg sm:text-xl max-w-xl leading-relaxed mb-10">
          Building scalable backend systems, AI-enabled workflows, and cloud-ready applications for production-grade platforms.
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap gap-3 mb-16">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[var(--accent)] text-white font-medium text-sm hover:opacity-90 transition-opacity"
          >
            View Projects <ArrowRight size={15} />
          </a>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg card-glass font-medium text-sm text-[var(--text-primary)] hover:bg-[var(--bg-hover)] transition-all"
          >
            <Download size={15} /> Resume
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg card-glass font-medium text-sm text-[var(--text-primary)] hover:bg-[var(--bg-hover)] transition-all"
          >
            <Mail size={15} /> Contact
          </a>
          <a
            href={PERSONAL.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg card-glass font-medium text-sm text-[var(--text-primary)] hover:bg-[var(--bg-hover)] transition-all"
          >
            <Github size={15} /> GitHub
          </a>
          <a
            href={PERSONAL.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg card-glass font-medium text-sm text-[var(--text-primary)] hover:bg-[var(--bg-hover)] transition-all"
          >
            <Linkedin size={15} /> LinkedIn
          </a>
        </div>

        {/* Scroll cue */}
        <a
          href="#metrics"
          className="inline-flex flex-col items-center gap-2 text-[var(--text-muted)] hover:text-[var(--text-secondary)] transition-colors"
        >
          <span className="font-mono text-xs tracking-widest uppercase">Scroll</span>
          <ArrowDown size={14} className="animate-bounce" />
        </a>
      </div>
    </section>
  );
}
