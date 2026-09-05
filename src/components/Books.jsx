import { BookOpen, Bookmark, Coffee, Sparkles } from "lucide-react";
import Reveal from "./Reveal";

const NOTES = [
  { icon: BookOpen, label: "WHY I READ", title: "Curiosity outside the screen", text: "Books give me a slower way to explore ideas, people and perspectives that I would not discover while writing code." },
  { icon: Bookmark, label: "MY SHELF", title: "Stories, ideas & technology", text: "I enjoy moving between fiction, technology and thoughtful non-fiction — anything that leaves me with a new question." },
  { icon: Coffee, label: "READING RITUAL", title: "Chai + a quiet corner", text: "A good chai, an uninterrupted hour and a physical book is one of my favourite ways to reset after a busy day of building." },
];

export default function Books() {
  return (
    <section id="books" className="section-shell books-section">
      <div className="container-wide">
        <Reveal>
          <div className="section-kicker">12 · Off the screen</div>
          <div className="section-heading-row books-heading-row">
            <div>
              <h2 className="section-title">Books &amp; reading.</h2>
              <p className="section-lead">A separate little corner for the habit that keeps me curious when the laptop is closed.</p>
            </div>
            <span className="section-count">READING CORNER</span>
          </div>
        </Reveal>

        <div className="books-layout">
          <Reveal className="books-feature">
            <div className="books-paper">
              <div className="books-paper-top">
                <span>PERSONAL LIBRARY</span>
                <Sparkles size={15} />
              </div>
              <div className="books-shelf-art" aria-hidden="true">
                <div className="book-spine spine-a" />
                <div className="book-spine spine-b" />
                <div className="book-spine spine-c" />
                <div className="book-spine spine-d" />
                <div className="book-spine spine-e" />
                <div className="shelf-line" />
              </div>
              <div className="books-feature-copy">
                <span className="eyebrow">A note from Kartik</span>
                <h3>Code is what I build. Reading is what keeps me curious.</h3>
                <p>I like books because they force me to slow down. They make room for imagination, patience and ideas that do not arrive in a browser console.</p>
              </div>
            </div>
          </Reveal>

          <div className="books-notes">
            {NOTES.map(({ icon: Icon, label, title, text }, index) => (
              <Reveal key={title} delay={index * 0.06}>
                <article className="book-note">
                  <div className="book-note-icon"><Icon size={18} /></div>
                  <div>
                    <span className="eyebrow">{label}</span>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
