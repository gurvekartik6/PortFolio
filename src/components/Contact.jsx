import { useState } from "react";
import { Mail, Copy, Check } from "lucide-react";
import Reveal from "./Reveal";
import { usePortfolioContent } from "../context/PortfolioContentContext";

export default function Contact() {
  const { content: { profile } } = usePortfolioContent();
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section id="contact" className="scroll-mt-24 py-16 px-5 relative">
      <div className="paper-grid absolute inset-0 -z-10" />
      <div className="max-w-2xl mx-auto text-center">
        <Reveal>
          <div className="flex items-baseline justify-center gap-3 mb-2">
            <h2 className="font-display uppercase text-3xl sm:text-4xl">Contact</h2>
            <span className="font-mono text-xs" style={{ color: "var(--muted)" }}>// 13</span>
          </div>
          <p className="text-sm mb-10 font-semibold" style={{ color: "var(--muted)" }}>
            Open to full-stack and Android roles, internships, and interesting hackathon teams.
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="block-surface p-8 sm:p-10">
            <p className="font-mono text-xs uppercase tracking-widest mb-3 font-bold" style={{ color: "var(--muted)" }}>
              Reach me at
            </p>
            <p className="font-display text-xl sm:text-2xl mb-8 break-all" style={{ color: "var(--ink)" }}>{profile.email}</p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href={`mailto:${profile.email}`}
                className="block-btn contact-primary inline-flex items-center gap-2 px-6 py-3 font-mono text-sm font-bold uppercase"
              >
                <Mail size={16} /> Send an email
              </a>
              <button onClick={copyEmail} className="block-btn contact-secondary inline-flex items-center gap-2 px-6 py-3 font-mono text-sm font-bold uppercase">
                {copied ? <Check size={16} /> : <Copy size={16} />}
                {copied ? "Copied" : "Copy email"}
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
