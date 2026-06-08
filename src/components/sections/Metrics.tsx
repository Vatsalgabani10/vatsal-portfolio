import { METRICS } from "@/data";

export default function Metrics() {
  return (
    <section id="metrics" className="py-20 px-6 border-y border-[var(--border)]">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {METRICS.map((m, i) => (
            <div
              key={i}
              className="reveal card-glass p-5 flex flex-col gap-1.5 text-center"
              style={{ transitionDelay: `${i * 70}ms` }}
            >
              <span className="font-display text-2xl sm:text-3xl font-700 text-gradient">
                {m.value}
              </span>
              <span className="text-xs text-[var(--text-muted)] leading-snug">{m.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
