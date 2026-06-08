import { PERSONAL } from "@/data";
import { Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-10 px-6 border-t border-[var(--border)]">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <p className="font-display font-700 text-sm text-[var(--text-primary)]">
            Vatsal Gabani
          </p>
          <p className="text-xs text-[var(--text-muted)]">Software Engineer</p>
        </div>

        <div className="flex items-center gap-3">
          <a href={PERSONAL.github} target="_blank" rel="noopener noreferrer"
            className="p-2 rounded-md text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)] transition-all" aria-label="GitHub">
            <Github size={16} />
          </a>
          <a href={PERSONAL.linkedin} target="_blank" rel="noopener noreferrer"
            className="p-2 rounded-md text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)] transition-all" aria-label="LinkedIn">
            <Linkedin size={16} />
          </a>
          <a href={`mailto:${PERSONAL.email}`}
            className="p-2 rounded-md text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)] transition-all" aria-label="Email">
            <Mail size={16} />
          </a>
        </div>

        <p className="text-xs text-[var(--text-muted)]">© 2026 Vatsal Gabani</p>
      </div>
    </footer>
  );
}
