import { SKILLS } from "@/data";

const CATEGORY_ICONS: Record<string, string> = {
  "Languages": "⌨️",
  "Backend": "⚙️",
  "AI & Data Engineering": "🧠",
  "Databases & Search": "🗄️",
  "DevOps & Cloud": "☁️",
  "Messaging & Streaming": "📨",
  "Monitoring & Observability": "📊",
  "Testing": "🧪",
  "Frontend": "🖥️",
};

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 bg-[var(--bg-secondary)]">
      <div className="max-w-6xl mx-auto">
        <div className="reveal mb-12">
          <p className="section-label">Technical Skills</p>
          <h2 className="font-display text-3xl sm:text-4xl font-700 text-[var(--text-primary)] leading-tight">
            Built for backend depth.<br />
            <span className="text-[var(--accent)]">Designed for scale.</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SKILLS.map((group, i) => (
            <div
              key={group.category}
              className="reveal card-glass p-5"
              style={{ transitionDelay: `${i * 50}ms` }}
            >
              <div className="flex items-center gap-2 mb-4">
                <span className="text-base">{CATEGORY_ICONS[group.category] ?? "🔧"}</span>
                <h3 className="font-display font-600 text-sm text-[var(--text-primary)] uppercase tracking-wide">
                  {group.category}
                </h3>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="px-2.5 py-1 rounded-md text-xs bg-[var(--bg-hover)] text-[var(--text-secondary)] border border-[var(--border-subtle)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all cursor-default"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
