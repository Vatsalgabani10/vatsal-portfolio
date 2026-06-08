import { EDUCATION, PERSONAL } from "@/data";
import { MapPin, GraduationCap } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Text */}
          <div className="reveal">
            <p className="section-label">About</p>
            <h2 className="font-display text-3xl sm:text-4xl font-700 text-[var(--text-primary)] mb-6 leading-tight">
              Software Engineer
              <br />
              <span className="text-[var(--accent)]">who ships reliable software.</span>
            </h2>
            <div className="space-y-4 text-[var(--text-secondary)] leading-relaxed">
              <p>
                I&apos;m a backend-focused Software Engineer based in San Jose, CA with 3+ years of experience designing
                scalable APIs, microservices, AI-assisted backend workflows, and cloud-ready systems.
              </p>
              <p>
                I enjoy turning complex business workflows into reliable, observable, and high-performing software
                systems — from optimizing API latency and building data-processing pipelines, to integrating LLM-powered
                automation into production services.
              </p>
              <p>
                Currently at Scale AI, building backend systems that support 10,000+ active users with 99.9% uptime.
                Open to senior backend, AI backend, and cloud engineering roles at Fortune 500 companies and high-growth
                engineering teams.
              </p>
            </div>

            <div className="flex items-center gap-2 mt-6 text-[var(--text-muted)] text-sm">
              <MapPin size={14} />
              <span>{PERSONAL.location} · Open to relocate</span>
            </div>
          </div>

          {/* Education cards */}
          <div className="reveal space-y-4">
            <p className="section-label">Education</p>
            {EDUCATION.map((e, i) => (
              <div key={i} className="card-glass p-5 flex gap-4 items-start">
                <div className="w-9 h-9 rounded-lg bg-[var(--accent-dim)] flex items-center justify-center flex-shrink-0">
                  <GraduationCap size={18} className="text-[var(--accent)]" />
                </div>
                <div>
                  <p className="text-[var(--text-primary)] font-medium text-sm leading-snug">{e.degree}</p>
                  <p className="text-[var(--text-secondary)] text-sm mt-0.5">{e.school}</p>
                  <p className="text-[var(--text-muted)] text-xs mt-0.5">{e.location}</p>
                </div>
              </div>
            ))}

            {/* Open-to badges */}
            <div className="card-glass p-5">
              <p className="text-xs text-[var(--text-muted)] font-mono uppercase tracking-widest mb-3">Open to roles</p>
              <div className="flex flex-wrap gap-2">
                {PERSONAL.openTo.map((r) => (
                  <span key={r} className="tag">{r}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
