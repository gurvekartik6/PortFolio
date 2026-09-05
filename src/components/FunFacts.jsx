import { BookOpen, Coffee, Sun, Code2 } from "lucide-react";
import Reveal from "./Reveal";

const FACTS = [
  { icon: BookOpen, label: "Off-screen", title: "Book lover", text: "Give me a quiet corner and a good book. Reading helps me slow down, notice details and keep my curiosity alive outside code.", accent: "var(--accent)" },
  { icon: Coffee, label: "Daily essential", title: "I need a chai", text: "A proper chai break is part of the workflow. Sometimes the cleanest solution appears after stepping away from the screen for a few minutes.", accent: "var(--gold)" },
  { icon: Sun, label: "Energy", title: "Morning person", text: "I like starting early, getting the hardest thinking done while everything is quiet, and carrying that momentum into the day.", accent: "var(--sky)" },
  { icon: Code2, label: "How I build", title: "Build, test, refine", text: "I learn best by turning an idea into a small working prototype, then improving it until the details feel right.", accent: "var(--mint)" },
];

export default function FunFacts() {
  return (
    <section id="fun-facts" className="section-shell section-tint">
      <div className="container-wide">
        <Reveal>
          <div className="section-kicker">11 · Beyond the code</div>
          <div className="section-heading-row">
            <div>
              <h2 className="section-title">A few things about me.</h2>
              <p className="section-lead">The small habits, interests and quirks that make the builder behind the screen.</p>
            </div>
            <span className="section-count">PERSONAL NOTES</span>
          </div>
        </Reveal>
        <div className="facts-grid">
          {FACTS.map(({ icon: Icon, label, title, text, accent }, index) => (
            <Reveal key={title} delay={index * 0.05}>
              <article className="fact-card">
                <div className="fact-icon" style={{ color: accent }}><Icon size={20} strokeWidth={1.9} /></div>
                <span className="eyebrow">{label}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
