import Reveal from "./Reveal";
import { usePortfolioContent } from "../context/PortfolioContentContext";

export default function Education() {
  const { content: { education } } = usePortfolioContent();
  return (
    <section id="education" className="scroll-mt-24 py-16 px-5">
      <div className="max-w-4xl mx-auto">
        <Reveal>
          <div className="flex items-baseline gap-3 mb-10">
            <h2 className="font-display uppercase text-3xl sm:text-4xl">Education</h2>
            <span className="font-mono text-xs" style={{ color: "var(--muted)" }}>// 03</span>
          </div>
        </Reveal>

        <div className="space-y-6">
          {education.map((e, i) => (
            <Reveal key={e.id} delay={i * 0.08}>
              <div className="block-surface p-6 grid sm:grid-cols-[120px_1fr] gap-4">
                <p className="font-mono text-xs font-bold uppercase" style={{ color: "var(--pink)" }}>
                  {e.period}
                </p>
                <div>
                  <h3 className="font-display text-xl uppercase mb-1">{e.degree}</h3>
                  <p className="text-sm mb-2 font-semibold" style={{ color: "var(--muted)" }}>
                    {e.institution}
                  </p>
                  <p className="text-sm leading-relaxed">{e.note}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
