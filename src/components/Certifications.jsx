import { useState } from "react";
import { usePortfolioContent } from "../context/PortfolioContentContext";
import Reveal from "./Reveal";

const accentMap = {
  rose: "var(--rose)",
  olive: "var(--olive)",
  green: "var(--green)",
  blue: "var(--blue)",
};

export default function Certifications() {
  const { content: { certifications } } = usePortfolioContent();
  const [selected, setSelected] = useState(null);
  return (
    <section id="certifications" className="section-shell section-tint">
      <div className="container-wide">
        <Reveal>
          <div className="section-kicker">05 · Verified learning</div>
          <div className="section-heading-row">
            <div>
              <h2 className="section-title">Certifications</h2>
              <p className="section-lead">Credentials I can actually show — open any certificate to inspect the original document.</p>
            </div>
            <div className="section-count">{certifications.length} CREDENTIALS</div>
          </div>
        </Reveal>

        <div className="cert-grid">
          {certifications.map((cert, index) => (
            <Reveal key={cert.id} delay={index * 0.05}>
              <article className="cert-card">
                <div className="cert-topline">
                  <span className="cert-mark" style={{ background: accentMap[cert.accent] }}>✓</span>
                  <span className="eyebrow">{cert.issuer}</span>
                  <span className="cert-date">{cert.date}</span>
                </div>
                <h3>{cert.title}</h3>
                <p>{cert.description}</p>
                <div className="cert-actions">
                  <button className="soft-btn primary" onClick={() => setSelected(cert)}>View certificate</button>
                  <a className="soft-btn" href={cert.file} target="_blank" rel="noreferrer">Open {cert.type === "image" ? "certificate" : "PDF"} ↗</a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {selected && (
        <div className="modal-backdrop" onClick={() => setSelected(null)}>
          <div className="certificate-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <div>
                <div className="eyebrow">{selected.issuer} · {selected.date}</div>
                <h3>{selected.title}</h3>
              </div>
              <button className="icon-btn" onClick={() => setSelected(null)} aria-label="Close">×</button>
            </div>
            {selected.type === "image" ? (
              <div className="certificate-image-wrap">
                <img src={selected.file} alt={`${selected.title} certificate`} className="certificate-image" />
              </div>
            ) : (
              <iframe title={selected.title} src={selected.file} className="certificate-frame" />
            )}
            <div className="modal-actions">
              <a className="soft-btn primary" href={selected.file} target="_blank" rel="noreferrer">Open full document ↗</a>
              <button className="soft-btn" onClick={() => setSelected(null)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
