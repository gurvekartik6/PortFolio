import { motion } from "framer-motion";
import { usePortfolioContent } from "../context/PortfolioContentContext";
import ResumeViewer from "./ResumeViewer";
import Reveal from "./Reveal";
import { GithubIcon, LinkedinIcon } from "./SocialIcons";

export default function About() {
  const { content: { profile } } = usePortfolioContent();
  return (
    <section id="about" className="hero-section">
      {/* Background decoration */}
      <div className="hero-grid-bg" aria-hidden="true" />
      <div className="hero-glow hero-glow-one" aria-hidden="true" />
      <div className="hero-glow hero-glow-two" aria-hidden="true" />

      <div className="hero-container">
        {/* =========================
            LEFT — INTRODUCTION
        ========================== */}
        <div className="hero-content">
          <Reveal>
            <div className="hero-status">
              <span className="hero-status-dot" />
              <span>Available for opportunities · 2026</span>
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <p className="hero-kicker">
              COMPUTER SCIENCE · BUILDER · PROBLEM SOLVER
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <h1 className="hero-title">
              Designing
              <span>useful</span>
              software
              <strong>with intent.</strong>
            </h1>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="hero-description">
              {profile.tagline}
            </p>
          </Reveal>

          <Reveal delay={0.22}>
            <div className="hero-buttons">
              <ResumeViewer />

              <button
                type="button"
                className="hero-secondary-button"
                onClick={() =>
                  document
                    .getElementById("projects")
                    ?.scrollIntoView({
                      behavior: "smooth",
                      block: "start",
                    })
                }
              >
                Explore my work
                <span>↓</span>
              </button>
            </div>
          </Reveal>

          <Reveal delay={0.28}>
            <div className="hero-socials">
              <span>{profile.location}</span>

              <span className="hero-social-divider" />

              {Object.entries(profile.social).map(([key, url]) => (
                <a
                  key={key}
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={key}
                >
                  {key === "github" ? (
                    <GithubIcon width={18} height={18} />
                  ) : (
                    <LinkedinIcon width={18} height={18} />
                  )}
                </a>
              ))}
            </div>
          </Reveal>
        </div>

        {/* =========================
            RIGHT — PORTRAIT
        ========================== */}
        <Reveal delay={0.12} className="hero-media-wrap">
          <div className="hero-media">
            <div className="hero-photo">
              <img
                src={profile.image || "/kartik1.png"}
                alt={profile.name}
              />

              <div className="hero-photo-overlay" />

              <div className="hero-photo-footer">
                <span>01</span>
                <strong>{profile.name}</strong>
                <span>FULL STACK</span>
              </div>
            </div>

            <motion.div
              className="hero-note"
              animate={{
                y: [0, -7, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <span>BUILD</span>
              <span>→ LEARN</span>
              <span>→ SHIP</span>
            </motion.div>
          </div>
        </Reveal>
      </div>

      {/* Bottom information strip */}
      <div className="hero-bottom-bar">
        <div className="hero-bottom-inner">
          <span>SCROLL TO EXPLORE</span>

          <div className="hero-bottom-line" />

          <span>
            10+ TECHNOLOGIES · REAL PROJECTS · LIVE CODE
          </span>
        </div>
      </div>
    </section>
  );
}