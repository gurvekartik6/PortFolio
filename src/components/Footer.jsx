import { profile } from "../data/content";

export default function Footer() {
  return (
    <footer className="border-t-[3px] px-5 py-8" style={{ borderColor: "var(--border)" }}>
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono font-bold uppercase" style={{ color: "var(--muted)" }}>
        <span>© {new Date().getFullYear()} {profile.name}. Built from scratch, not a template.</span>
        <span>Wardha, India</span>
      </div>
    </footer>
  );
}
