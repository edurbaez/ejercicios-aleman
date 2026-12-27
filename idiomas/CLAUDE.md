# idiomas/

Loaded automatically by Claude Code when files in this directory are read. Keep in sync per the root Maintenance rule.

| File | Purpose |
|------|---------|
| `index.html` | Admin-only hub at `/idiomas/` (linked from `ADMIN_LINKS` in `auth.js`): one card per gym with its levels. Add a card for every new gym, and update the levels when a gym grows. |
| `gate.js` | Admin gate shared by the hub and all gyms: hides `body` until `profiles.role = 'admin'` is confirmed, otherwise (or on any error) redirects to `/`. Client-side only, like the other admin pages: the static HTML is still downloadable by URL. |
| `gimnasio-{ingles,frances,italiano,ruso,ruso-avanzado,ucraniano,ucraniano-avanzado}.html` | Self-contained oral training decks (shadowing + drills, browser speech). Progress only in `localStorage` (`language-gym-*`). No serverless calls. |
| `plantilla.md` | Recipe for building a new gym (not deployed). |

**Gotcha**: the gyms are generated from sources in another project. After copying a regenerated or new gym here, re-apply two edits: before `</head>`, the `noindex` meta plus the three scripts (supabase-js, `/config.js`, `/idiomas/gate.js`); and the ⌂ link `../index.html` → `/idiomas/`.
