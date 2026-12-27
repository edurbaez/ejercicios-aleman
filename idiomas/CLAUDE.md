# idiomas/

Loaded automatically by Claude Code when files in this directory are read. Keep in sync per the root Maintenance rule.

| File | Purpose |
|------|---------|
| `index.html` | Admin-only hub at `/idiomas/` (linked from `ADMIN_LINKS` in `auth.js`): one card per gym with its levels. Add a card for every new gym, and update the levels when a gym grows. |
| `gate.js` | Admin gate shared by the hub and all gyms: hides `body` until `profiles.role = 'admin'` is confirmed, otherwise (or on any error) redirects to `/`. Client-side only, like the other admin pages: the static HTML is still downloadable by URL. |
| `gimnasio-{ingles,frances,italiano,ruso,ruso-avanzado,ucraniano,ucraniano-avanzado}.html` | Self-contained oral training decks (shadowing + drills, browser speech). Progress only in `localStorage` (`language-gym-*`). No serverless calls. |
| `vocabulario.html` / `vocabulario.js` | Admin-only vocabulary quiz between any two of es/de/en/fr (4 options or typed, browser TTS). The setup screen shows the whole selected list; the user sets how many words to practise (empty = all, due cards first) and can filter to failed ones (`failed` flag on the card, cleared by the next first-try hit). Auto-advances: a correct answer is spoken and moves on when the speech ends (timer fallback); a wrong one shows the solution for 0.5 s (`WRONG_MS`). Own small engine, independent of `shared-game.js` (which is tied to German). Progress only in `localStorage`, one SM-2-style store per level and direction (`vocab4-srs:<level>:<from>><to>`), keyed by the German word. |
| `vocab-a2.json` / `vocab-b1.json` | English/French translations for `../DataA2.json` / `../DataB1.json`: `{ "<German entry>": [en, fr, 1?] }`. The trailing `1` marks German particles, skipped when German is not in the pair. |
| `plantilla.md` | Recipe for building a new gym (not deployed). |

**Gotcha**: the gyms are generated from sources in another project. After copying a regenerated or new gym here, re-apply two edits: before `</head>`, the `noindex` meta plus the three scripts (supabase-js, `/config.js`, `/idiomas/gate.js`); and the ⌂ link `../index.html` → `/idiomas/`.

## Vocabulary data

- German and Spanish always come from the root `Data{LEVEL}.json`; `vocab-{level}.json` only adds en/fr, matched by the exact German text. If a German entry is renamed or added in `Data*.json`, update its key here too: entries without a translation are silently left out of the quiz.
- Conventions: ` / ` separates accepted alternatives; `(notes)` are shown but ignored when checking typed answers; English verbs start with `to`; French nouns carry their article, with `(m)`/`(f)` after `l'`.
- New level: create `vocab-{level}.json`, add it to `LEVELS` in `vocabulario.js`, and update the hub card.

**Level status** (entries): A2 (713) and B1 (1,124) translated; A1 (1,033), B2 (1,047), C1 (1,088) and C2 (949) still lack en/fr.

## Pending ideas

- **"Improvisa" screen** — postponed by the user on 2026-12-27. Once all six levels are translated, suggest it again in the next session; do not build it without a yes. End-of-session screen in `vocabulario.html` with 5–7 words from the round (failed ones first) and a 2-minute timer, to chain them aloud into an improvised speech. It matches how the user practises: a sentence per word, then linking them into a short talk.
