import { Component } from "react";

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    // eslint-disable-next-line no-console
    console.error("Portfolio crashed:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
          <p className="font-mono text-xs uppercase tracking-widest mb-3 text-red-500">Error</p>
          <h1 className="font-display uppercase text-2xl mb-3">Something broke on this page.</h1>
          <p className="text-sm mb-6 font-semibold" style={{ color: "var(--muted)" }}>
            Refresh to try again, or reach me directly if it keeps happening.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="block-btn inline-flex px-5 py-2.5 font-mono text-sm font-bold uppercase"
            style={{ background: "var(--pink)", color: "var(--on-accent)" }}
          >
            Reload page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
