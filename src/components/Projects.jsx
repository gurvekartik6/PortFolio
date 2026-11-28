import { useMemo, useState } from "react";
import { ExternalLink, Search } from "lucide-react";
import Reveal from "./Reveal";
import Tag from "./Tag";
import { GithubIcon } from "./SocialIcons";
import { usePortfolioContent } from "../context/PortfolioContentContext";
import { Link } from "react-router-dom";

const TAG_COLORS = ["var(--blue)", "var(--pink)", "var(--green)"];

export default function Projects() {
  const { content: { categories, projects } } = usePortfolioContent();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const matchesCategory = category === "All" || p.category === category;
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });
  }, [projects, query, category]);

  return (
    <section id="projects" className="scroll-mt-24 py-16 px-5">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div className="flex items-baseline gap-3 mb-2">
            <h2 className="font-display uppercase text-3xl sm:text-4xl">Projects</h2>
            <span className="font-mono text-xs" style={{ color: "var(--muted)" }}>// {projects.length}</span>
          </div>
          <p className="text-sm mb-8 font-semibold" style={{ color: "var(--muted)" }}>
            {projects.length} projects across {categories.length - 1} stacks.
          </p>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="flex flex-col sm:flex-row gap-3 mb-8">
            <div className="flex items-center gap-2 px-3.5 py-2.5 flex-1 block-surface" style={{ boxShadow: "none" }}>
              <Search size={16} style={{ color: "var(--muted)" }} />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects, tech, keywords…"
                className="bg-transparent outline-none text-sm w-full font-medium"
                aria-label="Search projects"
              />
            </div>
            <div className="flex flex-wrap gap-2 overflow-x-auto">
              {categories.map((c) => (
                <button
                  key={c}
                  onClick={() => setCategory(c)}
                  className="px-3 py-1.5 font-mono text-xs font-bold uppercase whitespace-nowrap border-[3px]"
                  style={{
                    borderColor: "var(--border)",
                    background: category === c ? "var(--ink)" : "var(--surface)",
                    color: category === c ? "var(--bg)" : "var(--ink)",
                  }}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        {filtered.length === 0 ? (
          <p className="text-sm py-16 text-center font-semibold" style={{ color: "var(--muted)" }}>
            No projects match "{query}" in {category}. Try a different search or category.
          </p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-6 gap-5">
            {filtered.map((p, i) => (
              <Reveal
                key={p.id}
                delay={(i % 6) * 0.05}
                className={p.featured ? "lg:col-span-3" : "lg:col-span-2"}
              >
                <article className="block-surface p-5 h-full flex flex-col">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-display uppercase text-base leading-snug"><Link to={`/projects/${p.id}`}>{p.title}</Link></h3>
                    {p.featured && (
                      <span
                        className="text-[10px] font-mono font-bold px-1.5 py-0.5 border-2 shrink-0"
                        style={{ borderColor: "var(--border)", background: "var(--yellow)", color: "var(--ink)" }}
                      >
                        FLAGSHIP
                      </span>
                    )}
                  </div>
                  {p.image && <img className="project-card-image" src={p.image} alt={`${p.title} preview`} />}
                  <p className="text-xs font-mono font-bold mb-3" style={{ color: "var(--pink)" }}>
                    {p.category}
                  </p>
                  <p className="text-sm leading-relaxed mb-4 flex-1" style={{ color: "var(--muted)" }}>
                    {p.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {p.tags.map((t, idx) => (
                      <Tag key={t} color={TAG_COLORS[idx % TAG_COLORS.length]}>
                        {t}
                      </Tag>
                    ))}
                  </div>
                  <div className="flex items-center gap-3 pt-3 border-t-2" style={{ borderColor: "var(--border)" }}>
                    <a
                      href={p.repo}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold hover:underline"
                    >
                      <GithubIcon width={14} height={14} /> Code
                    </a>
                    {p.demo && (
                      <a
                        href={p.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold hover:underline"
                        style={{ color: "var(--pink)" }}
                      >
                        <ExternalLink size={14} /> Live
                      </a>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
