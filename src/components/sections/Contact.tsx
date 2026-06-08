import { PERSONAL } from "@/data";
import { Mail, MapPin, Github, Linkedin, ArrowRight } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 bg-[var(--bg-secondary)]">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left */}
          <div className="reveal">
            <p className="section-label">Contact</p>
            <h2 className="font-display text-3xl sm:text-4xl font-700 text-[var(--text-primary)] leading-tight mb-4">
              Let&apos;s build reliable
              <br />
              <span className="text-[var(--accent)]">software together.</span>
            </h2>
            <p className="text-[var(--text-secondary)] leading-relaxed mb-8 text-sm">
              I&apos;m open to Software Engineer, Backend Engineer, Python Developer, AI Backend Engineer, and Cloud Backend
              Engineering roles at companies building production-grade systems. Let&apos;s connect.
            </p>

            <div className="space-y-4">
              <a
                href={`mailto:${PERSONAL.email}`}
                className="flex items-center gap-3 text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors group"
              >
                <Mail size={16} className="text-[var(--accent)]" />
                <span>{PERSONAL.email}</span>
                <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
              <div className="flex items-center gap-3 text-sm text-[var(--text-secondary)]">
                <MapPin size={16} className="text-[var(--accent)]" />
                <span>{PERSONAL.location} · Open to relocate</span>
              </div>
            </div>
          </div>

          {/* Right — links */}
          <div className="reveal grid sm:grid-cols-2 gap-4">
            <a
              href={`mailto:${PERSONAL.email}`}
              className="card-glass p-5 flex flex-col gap-3 group hover:bg-[var(--bg-hover)] transition-all"
            >
              <div className="w-9 h-9 rounded-lg bg-[var(--accent-dim)] flex items-center justify-center">
                <Mail size={18} className="text-[var(--accent)]" />
              </div>
              <div>
                <p className="font-medium text-sm text-[var(--text-primary)] mb-0.5">Email</p>
                <p className="text-xs text-[var(--text-muted)] break-all">{PERSONAL.email}</p>
              </div>
              <ArrowRight size={14} className="text-[var(--accent)] opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>

            <a
              href={PERSONAL.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="card-glass p-5 flex flex-col gap-3 group hover:bg-[var(--bg-hover)] transition-all"
            >
              <div className="w-9 h-9 rounded-lg bg-[var(--accent-dim)] flex items-center justify-center">
                <Linkedin size={18} className="text-[var(--accent)]" />
              </div>
              <div>
                <p className="font-medium text-sm text-[var(--text-primary)] mb-0.5">LinkedIn</p>
                <p className="text-xs text-[var(--text-muted)]">vatsal-gabani-5a793a2a0</p>
              </div>
              <ArrowRight size={14} className="text-[var(--accent)] opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>

            <a
              href={PERSONAL.github}
              target="_blank"
              rel="noopener noreferrer"
              className="card-glass p-5 flex flex-col gap-3 group hover:bg-[var(--bg-hover)] transition-all"
            >
              <div className="w-9 h-9 rounded-lg bg-[var(--accent-dim)] flex items-center justify-center">
                <Github size={18} className="text-[var(--accent)]" />
              </div>
              <div>
                <p className="font-medium text-sm text-[var(--text-primary)] mb-0.5">GitHub</p>
                <p className="text-xs text-[var(--text-muted)]">Vatsalgabani10</p>
              </div>
              <ArrowRight size={14} className="text-[var(--accent)] opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>

            <div className="card-glass p-5 flex flex-col gap-3">
              <div className="w-9 h-9 rounded-lg bg-[var(--accent-dim)] flex items-center justify-center">
                <MapPin size={18} className="text-[var(--accent)]" />
              </div>
              <div>
                <p className="font-medium text-sm text-[var(--text-primary)] mb-0.5">Location</p>
                <p className="text-xs text-[var(--text-muted)]">{PERSONAL.location}</p>
                <p className="text-xs text-[var(--text-muted)]">Open to relocate</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
