import { useCallback, useEffect, useMemo, useState } from "react";
import Reveal from "./Reveal";

const API = "https://api.github.com";
const USERNAME = "gurvekartik6";

function GithubMark({ size = 18 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.49.5.09.68-.22.68-.48v-1.69c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.64-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02A9.58 9.58 0 0 1 12 6.84c.85 0 1.71.12 2.5.34 1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 22 12c0-5.52-4.48-10-10-10Z" /></svg>;
}

function relativeTime(date) {
  const diff = Math.max(0, Date.now() - new Date(date).getTime());
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
}

export default function GithubSection() {
  const [state, setState] = useState({ loading: true, error: "", user: null, repos: [], events: [], updatedAt: null });

  const load = useCallback(async () => {
    setState((s) => ({ ...s, loading: true, error: "" }));
    try {
      const headers = { Accept: "application/vnd.github+json" };
      const [userRes, reposRes, eventsRes] = await Promise.all([
        fetch(`${API}/users/${USERNAME}`, { headers, cache: "no-store" }),
        fetch(`${API}/users/${USERNAME}/repos?per_page=100&sort=updated`, { headers, cache: "no-store" }),
        fetch(`${API}/users/${USERNAME}/events/public?per_page=10`, { headers, cache: "no-store" }),
      ]);
      if (!userRes.ok || !reposRes.ok) throw new Error("GitHub API is temporarily unavailable.");
      const [user, repos, events] = await Promise.all([
        userRes.json(),
        reposRes.json(),
        eventsRes.ok ? eventsRes.json() : Promise.resolve([]),
      ]);
      setState({ loading: false, error: "", user, repos, events, updatedAt: new Date() });
    } catch (error) {
      setState((s) => ({ ...s, loading: false, error: error.message || "Could not load GitHub data." }));
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const topRepos = useMemo(() => [...state.repos].sort((a, b) => (b.stargazers_count + b.forks_count) - (a.stargazers_count + a.forks_count)).slice(0, 6), [state.repos]);
  const stars = state.repos.reduce((sum, repo) => sum + repo.stargazers_count, 0);
  const forks = state.repos.reduce((sum, repo) => sum + repo.forks_count, 0);

  return (
    <section id="github" className="section-shell">
      <div className="container-wide">
        <Reveal>
          <div className="section-kicker">09 · Live developer footprint</div>
          <div className="section-heading-row">
            <div>
              <h2 className="section-title inline-icon"><GithubMark size={34} /> GitHub</h2>
              <p className="section-lead">Live public data pulled directly from <strong>github.com/gurvekartik6</strong>.</p>
            </div>
            <div className="github-actions">
              {state.updatedAt && <span className="live-dot">LIVE · {state.updatedAt.toLocaleTimeString()}</span>}
              <button className="soft-btn" onClick={load} disabled={state.loading}>{state.loading ? "Refreshing…" : "Refresh data ↻"}</button>
            </div>
          </div>
        </Reveal>

        {state.loading ? <div className="github-loading">Fetching live GitHub data…</div> : state.error ? (
          <div className="github-error"><strong>Could not load GitHub right now.</strong><span>{state.error}</span><button className="soft-btn primary" onClick={load}>Try again</button></div>
        ) : (
          <>
            <div className="github-stats">
              {[
                ["Public repos", state.user?.public_repos ?? 0],
                ["Followers", state.user?.followers ?? 0],
                ["Stars", stars],
                ["Forks", forks],
              ].map(([label, value]) => <div className="github-stat" key={label}><span>{label}</span><strong>{value}</strong></div>)}
            </div>
            <div className="github-grid">
              <div className="panel-card">
                <div className="panel-head"><div><span className="eyebrow">Repository signal</span><h3>Top repositories</h3></div><a href={`https://github.com/${USERNAME}`} target="_blank" rel="noreferrer">View profile ↗</a></div>
                <div className="repo-list">
                  {topRepos.map((repo) => <a className="repo-row" href={repo.html_url} target="_blank" rel="noreferrer" key={repo.id}><div><strong>{repo.name}</strong><span>{repo.language || "Code"} · updated {relativeTime(repo.updated_at)}</span></div><div className="repo-metrics">★ {repo.stargazers_count} · fork {repo.forks_count}</div></a>)}
                </div>
              </div>
              <div className="panel-card">
                <div className="panel-head"><div><span className="eyebrow">Public activity</span><h3>Recent events</h3></div><span className="muted-small">API feed</span></div>
                <div className="event-list">
                  {state.events.length ? state.events.slice(0, 6).map((event) => <div className="event-row" key={event.id}><span className="event-dot" /><div><strong>{event.type.replace("Event", "")}</strong><span>{event.repo?.name || "GitHub"}</span></div><time>{relativeTime(event.created_at)}</time></div>) : <p className="muted-copy">No recent public events returned by GitHub.</p>}
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
