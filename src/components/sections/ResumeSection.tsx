import { Download, FileText } from "lucide-react";

export default function ResumeSection() {
  return (
    <section id="resume" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="reveal card-glass p-8 sm:p-12 text-center relative overflow-hidden">
          {/* Glow */}
          <div
            className="absolute inset-0 opacity-5 pointer-events-none"
            style={{ background: "radial-gradient(ellipse at center, #4f9eff, transparent 70%)" }}
          />

          <div className="relative z-10">
            <div className="w-12 h-12 rounded-xl bg-[var(--accent-dim)] flex items-center justify-center mx-auto mb-5">
              <FileText size={22} className="text-[var(--accent)]" />
            </div>

            <h2 className="font-display text-2xl sm:text-3xl font-700 text-[var(--text-primary)] mb-3">
              Want the full picture?
            </h2>
            <p className="text-[var(--text-secondary)] text-sm max-w-md mx-auto mb-8 leading-relaxed">
              My resume includes additional details on backend development, API design, cloud tooling, observability,
              AI-enabled workflows, and production engineering experience.
            </p>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-lg bg-[var(--accent)] text-white font-medium text-sm hover:opacity-90 transition-opacity"
            >
              <Download size={16} />
              Download Resume
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
