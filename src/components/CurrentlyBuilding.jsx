import Reveal from "./Reveal";
import Tag from "./Tag";
import { usePortfolioContent } from "../context/PortfolioContentContext";

const ACCENTS = ["var(--accent)", "var(--accent-2)", "var(--ink)"];

export default function CurrentlyBuilding() {
  const { content: { currentlyBuilding } } = usePortfolioContent();
  return (
    <section id="building" className="scroll-mt-24 py-16 px-5">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div className="flex items-baseline gap-3 mb-2">
            <h2 className="font-display uppercase text-3xl sm:text-4xl">Currently building</h2>
            <span className="font-mono text-xs" style={{ color: "var(--muted)" }}>// 02</span>
          </div>
          <p className="text-sm mb-8 font-semibold" style={{ color: "var(--muted)" }}>
            A small window into the ideas moving from research to working software.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-5">
          {currentlyBuilding.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.07}>
              <article className="block-surface p-6 h-full">
                <div className="flex justify-between gap-4 mb-3">
                  <h3 className="font-display uppercase text-lg">{p.title}</h3>
                  <span
                    className="font-mono text-[10px] font-bold uppercase px-2 py-1 border h-fit"
                    style={{ borderColor: "var(--border)", color: "var(--ink)", background: "var(--surface-2)" }}
                  >
                    {p.progress}%
                  </span>
                </div>
                <p className="font-mono text-[10px] uppercase font-bold mb-3" style={{ color: ACCENTS[i % ACCENTS.length] }}>
                  {p.status}
                </p>
                <div className="h-2 border mb-4" style={{ borderColor: "var(--border)" }}>
                  <div className="h-full" style={{ width: `${p.progress}%`, background: ACCENTS[i % ACCENTS.length] }} />
                </div>
                <p className="text-sm mb-4" style={{ color: "var(--muted)" }}>{p.note}</p>
                <div className="flex flex-wrap gap-2">
                  {p.stack.map((s, j) => (
                    <Tag key={s} color={ACCENTS[(i + j) % ACCENTS.length]}>{s}</Tag>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
