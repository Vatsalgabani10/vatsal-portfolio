"use client";

import { useState } from "react";
import { PROJECTS } from "@/data";
import { Github, ChevronDown, ChevronUp, ExternalLink } from "lucide-react";

const COLOR_MAP: Record<string, { accent: string; bg: string; border: string }> = {
  blue:   { accent: "#4f9eff", bg: "rgba(79,158,255,0.06)",  border: "rgba(79,158,255,0.2)" },
  emerald:{ accent: "#34d399", bg: "rgba(52,211,153,0.06)",  border: "rgba(52,211,153,0.2)" },
  red:    { accent: "#f87171", bg: "rgba(248,113,113,0.06)", border: "rgba(248,113,113,0.2)" },
  cyan:   { accent: "#22d3ee", bg: "rgba(34,211,238,0.06)",  border: "rgba(34,211,238,0.2)" },
  violet: { accent: "#a78bfa", bg: "rgba(167,139,250,0.06)", border: "rgba(167,139,250,0.2)" },
};

function ArchitectureTable({ items }: { items: { label: string; detail: string }[] }) {
  if (!items.length) return null;
  return (
    <div className="mt-6">
      <p className="font-mono text-xs uppercase tracking-widest text-[var(--text-muted)] mb-3">Architecture</p>
      <div className="rounded-lg overflow-hidden border border-[var(--border)]">
        {items.map((row, i) => (
          <div
            key={i}
            className={`flex gap-4 px-4 py-3 text-sm ${
              i !== items.length - 1 ? "border-b border-[var(--border-subtle)]" : ""
            } ${i % 2 === 0 ? "bg-[var(--bg-hover)]" : ""}`}
          >
            <span className="text-[var(--accent)] font-mono text-xs w-36 flex-shrink-0 font-medium mt-0.5">
              {row.label}
            </span>
            <span className="text-[var(--text-secondary)] leading-relaxed">{row.detail}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProjectCard({ project, expanded, onToggle }: {
  project: typeof PROJECTS[0];
  expanded: boolean;
  onToggle: () => void;
}) {
  const c = COLOR_MAP[project.color] ?? COLOR_MAP.blue;
  return (
    <div
      className="card-glass overflow-hidden h-full flex flex-col"
      style={{ borderColor: expanded ? c.border : undefined }}
    >
      {/* Top color bar */}
      <div className="h-0.5 w-full" style={{ background: `linear-gradient(to right, ${c.accent}, transparent)` }} />

      <div className="p-6 sm:p-8 flex h-full flex-col">
        {/* Header row */}
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <span
              className="font-mono text-xs uppercase tracking-widest mb-2 block"
              style={{ color: c.accent }}
            >
              {project.subtitle}
            </span>
            <h3 className="font-display font-700 text-xl sm:text-2xl text-[var(--text-primary)] leading-snug">
              {project.title}
            </h3>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-md bg-[var(--bg-hover)] border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-all"
                aria-label="GitHub"
              >
                <Github size={16} />
              </a>
            )}
          </div>
        </div>

        {/* Description */}
        <p className="text-[var(--text-secondary)] leading-relaxed text-sm mb-5">{project.description}</p>

        {/* Highlights */}
        <ul className="grid sm:grid-cols-2 gap-2 mb-5">
          {project.highlights.map((h, i) => (
            <li key={i} className="flex gap-2 text-sm text-[var(--text-secondary)]">
              <span style={{ color: c.accent }} className="mt-1 flex-shrink-0">▸</span>
              <span>{h}</span>
            </li>
          ))}
        </ul>

        {/* Stack */}
        <div className="flex flex-wrap gap-1.5 mb-5 mt-auto">
          {project.stack.map((s) => (
            <span
              key={s}
              className="px-2.5 py-1 rounded-md text-xs border font-mono"
              style={{ color: c.accent, background: c.bg, borderColor: c.border }}
            >
              {s}
            </span>
          ))}
        </div>

        {/* Expand toggle (only for featured projects with architecture) */}
        {(project.featured || project.architecture.length > 0) && (
          <button
            onClick={onToggle}
            className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest transition-colors"
            style={{ color: c.accent }}
          >
            {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            {expanded ? "Collapse" : "Deep Dive"}
          </button>
        )}

        {/* Expanded content */}
        {expanded && (
          <div className="mt-6 pt-6 border-t border-[var(--border-subtle)] space-y-5 animate-fade-in">
            {project.problem && (
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-[var(--text-muted)] mb-2">The Problem</p>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{project.problem}</p>
              </div>
            )}
            {project.built && (
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-[var(--text-muted)] mb-2">What I Built</p>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{project.built}</p>
              </div>
            )}
            <ArchitectureTable items={project.architecture} />
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium mt-2 transition-opacity hover:opacity-80"
                style={{ color: c.accent }}
              >
                <Github size={14} /> View on GitHub <ExternalLink size={12} />
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default function Projects() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const featured = PROJECTS.filter((p) => p.featured);
  const secondary = PROJECTS.filter((p) => !p.featured);

  return (
    <section id="projects" className="py-24 px-6 bg-[var(--bg-secondary)]">
      <div className="max-w-6xl mx-auto">
        <div className="reveal mb-12">
          <p className="section-label">Projects</p>
          <h2 className="font-display text-3xl sm:text-4xl font-700 text-[var(--text-primary)] leading-tight">
            Curated work.
            <br />
            <span className="text-[var(--accent)]">Engineering-grade case studies.</span>
          </h2>
        </div>

        {/* Featured */}
        <div className="space-y-6 mb-12">
          {featured.map((p) => (
            <div key={p.id} className="reveal">
              <ProjectCard
                project={p}
                expanded={expandedId === p.id}
                onToggle={() => setExpandedId(expandedId === p.id ? null : p.id)}
              />
            </div>
          ))}
        </div>

        {/* Secondary */}
        <div className="reveal mb-4">
          <p className="section-label">More Projects</p>
        </div>
        <div className="grid items-stretch sm:grid-cols-2 gap-5">
          {secondary.map((p) => (
            <div key={p.id} className="reveal h-full">
              <ProjectCard
                project={p}
                expanded={expandedId === p.id}
                onToggle={() => setExpandedId(expandedId === p.id ? null : p.id)}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
