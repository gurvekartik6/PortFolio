import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Moon, Sun, Menu, X, ArrowUpRight } from "lucide-react";
import { usePortfolioContent } from "../context/PortfolioContentContext";
import { useTheme } from "../context/ThemeContext";

const LINKS = [
  ["projects", "Work"],
  ["about", "About"],
  ["skills", "Skills"],
  ["experience", "Experience"],
  ["achievements", "Achievements"],
  ["contact", "Contact"],
];

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function Navbar() {
  const { content: { profile } } = usePortfolioContent();
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const go = (id) => { scrollTo(id); setOpen(false); };

  return (
    <header className="site-header">
      <div className="nav-inner">
        <button className="brand" onClick={() => go("about")} aria-label="Go to home">
          <span className="brand-mark"><span /></span>
          <span>kartik<span className="brand-accent">.dev</span></span>
        </button>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {LINKS.map(([id, label]) => <button key={id} onClick={() => go(id)}>{label}</button>)}
        </nav>
        <div className="nav-cta">
          <a className="nav-resume" href={profile.resumeUrl} target="_blank" rel="noreferrer">Resume <ArrowUpRight size={13} /></a>
          <button className="theme-toggle" onClick={toggleTheme} aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}>
            {theme === "light" ? <Moon size={15} /> : <Sun size={15} />}
          </button>
          <button className="menu-btn" onClick={() => setOpen(v => !v)} aria-expanded={open} aria-label="Toggle menu">
            {open ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && <motion.nav className="mobile-nav" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}>
          {LINKS.map(([id, label]) => <button key={id} onClick={() => go(id)}>{label}</button>)}
          <a href={profile.resumeUrl} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>View resume ↗</a>
        </motion.nav>}
      </AnimatePresence>
    </header>
  );
}
