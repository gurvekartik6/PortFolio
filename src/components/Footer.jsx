import { usePortfolioContent } from "../context/PortfolioContentContext";
import { Link } from "react-router-dom";

export default function Footer() {
  const { content: { profile } } = usePortfolioContent();
  return (
    <footer className="border-t-[3px] px-5 py-8" style={{ borderColor: "var(--border)" }}>
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono font-bold uppercase" style={{ color: "var(--muted)" }}>
        <span>© {new Date().getFullYear()} {profile.name}. Built from scratch, not a template.</span>
        <span className="flex items-center gap-4"><span>{profile.location}</span><Link to="/admin">Admin</Link></span>
      </div>
    </footer>
  );
}
