import { Trophy, Users } from "lucide-react";
import Reveal from "./Reveal";
import Tag from "./Tag";
import { usePortfolioContent } from "../context/PortfolioContentContext";

const ROTATE = [-1.2, 1, -0.8, 1.4];

export default function Hackathons() {
  const { content: { hackathons, team } } = usePortfolioContent();
  return (
    <section id="hackathons" className="scroll-mt-24 py-16 px-5">
      <div className="max-w-5xl mx-auto">
        <Reveal>
          <div className="flex items-baseline gap-3 mb-2">
            <h2 className="font-display uppercase text-3xl sm:text-4xl">Hackathons</h2>
            <span className="font-mono text-xs" style={{ color: "var(--muted)" }}>// 05</span>
          </div>
          <p className="text-sm mb-10 flex items-center gap-2 font-semibold" style={{ color: "var(--muted)" }}>
            <Users size={15} /> Competing as <span style={{ color: "var(--ink)" }}>{team.name}</span> —{" "}
            {team.members.map((m) => m.name).join(", ")}
          </p>
        </Reveal>

        <div className="grid sm:grid-cols-2 gap-8">
          {hackathons.map((h, i) => (
            <Reveal key={h.id} delay={i * 0.06}>
              <div
                className="block-surface p-6 transition-transform duration-200 hover:rotate-0"
                style={{ transform: `rotate(${ROTATE[i % ROTATE.length]}deg)` }}
              >
                <div className="flex items-center gap-2 mb-3">
                  <Trophy size={16} style={{ color: "var(--yellow)" }} />
                  <h3 className="font-display uppercase text-lg">{h.name}</h3>
                  <span className="ml-auto font-mono text-xs font-bold" style={{ color: "var(--muted)" }}>
                    {h.venue}
                  </span>
                </div>
                <p className="font-bold text-sm mb-2" style={{ color: "var(--pink)" }}>
                  {h.project}
                </p>
                <p className="text-sm leading-relaxed mb-4">{h.blurb}</p>
                <div className="flex flex-wrap gap-2">
                  {h.tags.map((t, idx) => (
                    <Tag key={t} color={[ "var(--blue)", "var(--green)", "var(--pink)" ][idx % 3]}>
                      {t}
                    </Tag>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
