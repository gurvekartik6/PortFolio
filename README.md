# Kartik Gurve — Portfolio

A polished light-theme React/Vite portfolio with a warm editorial visual system.

## Highlights

- Live GitHub profile, repository, stars, forks and public activity data for `gurvekartik6`.
- Verified certification section with the supplied original PDF documents.
- FlyRank AI internship confirmation included in the experience timeline.
- Interactive JavaScript coding playground that executes locally in the browser.
- Two playable mini-games: Tic-Tac-Toe and Number Hunt.
- Project filtering and dedicated project detail routes.
- Responsive navigation, animated reveals and accessible focus states.
- No achievements section.
- Light theme only; the previous dark/mono theme switcher is intentionally removed.

## Run

```bash
npm install
npm run dev
```

The GitHub section calls the public GitHub API directly from the browser. A manual refresh is provided to pull the latest public data without requiring a backend or token.

## Portfolio admin

The portfolio content editor is available at `/admin`. It supports profile, project, skills, experience, education, certifications, hackathons, team and currently-building content, including project create/edit/delete and photo uploads.

Set `ADMIN_EMAIL`, `ADMIN_PASSWORD`, and `ADMIN_SESSION_SECRET` in `.env.local` for local development and in Vercel Project Settings for deployment. These variables are server-side only; do not prefix them with `VITE_`. Generate a session secret with:

```bash
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

The admin login is verified by the serverless function in `api/admin.js`, which issues an HTTP-only session cookie. Content and uploaded photos are saved in the current browser's localStorage. They are not shared with other browsers or visitors and can be lost when browser storage is cleared; site-wide persistence requires a database or another shared storage service.
