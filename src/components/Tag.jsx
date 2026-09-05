export default function Tag({ children, color = "var(--blue)" }) {
  return (
    <span
      className="inline-flex items-center px-2 py-0.5 text-[11px] font-mono font-bold uppercase border-2"
      style={{ borderColor: "var(--border)", background: color, color: "var(--on-accent)" }}
    >
      {children}
    </span>
  );
}
