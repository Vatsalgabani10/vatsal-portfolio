import { EXPERIENCE } from "@/data";
import { Briefcase } from "lucide-react";

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="reveal mb-12">
          <p className="section-label">Experience</p>
          <h2 className="font-display text-3xl sm:text-4xl font-700 text-[var(--text-primary)] leading-tight">
            Real systems.<br />
            <span className="text-[var(--accent)]">Real production impact.</span>
          </h2>
        </div>

        <div className="space-y-6">
          {EXPERIENCE.map((job, i) => (
            <div
              key={i}
              className="reveal card-glass p-6 sm:p-8"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              {/* Header */}
              <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[var(--accent-dim)] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Briefcase size={18} className="text-[var(--accent)]" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-display font-700 text-lg text-[var(--text-primary)]">{job.company}</h3>
                      {job.current && (
                        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-xs border border-emerald-500/20">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                          Current
                        </span>
                      )}
                    </div>
                    <p className="text-[var(--text-secondary)] text-sm">{job.role} · {job.location}</p>
                  </div>
                </div>
                <span className="font-mono text-xs text-[var(--text-muted)] bg-[var(--bg-hover)] px-3 py-1.5 rounded-md border border-[var(--border-subtle)] whitespace-nowrap">
                  {job.period}
                </span>
              </div>

              {/* Bullets */}
              <ul className="space-y-3 mb-6">
                {job.bullets.map((b, j) => (
                  <li key={j} className="flex gap-3 text-sm text-[var(--text-secondary)] leading-relaxed">
                    <span className="text-[var(--accent)] mt-1.5 flex-shrink-0">▸</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              {/* Stack */}
              <div className="flex flex-wrap gap-1.5 pt-4 border-t border-[var(--border-subtle)]">
                {job.stack.map((s) => (
                  <span key={s} className="tag">{s}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
