# escritura.html

Detail doc split out of the root `CLAUDE.md` (which keeps a one-line index entry per file). Keep this file in sync per the root Maintenance rule.

## Active Files row

| File | Purpose |
|------|---------|
| `escritura.html` | Writing practice app. Level selector (A1–C2) + task-type selector; generates Goethe/telc-style writing tasks (situation and Leitpunkte fully in German, vocabulary adapted to the selected level) via `/api/chat` using per-level specs (`LEVEL_SPECS`) and per-level topic banks (`TEMAS`). Next task is prefetched in background; task + draft persisted in `localStorage` (`esc_tarea`, `esc_draft`) across reloads. User writes in a textarea with live word count showing progress against the task's range ("62 / 70–100 palabras"); a second `/api/chat` call evaluates the text (always at the task's level `t.level`, not the currently selected pill — a hint warns when both diverge) and returns JSON: score 0–100, Leitpunkte checklist, register check, error cards (original → correction + explanation + category), improved version (corrected fragments highlighted via `highlightImproved()`), and overall comment. Inline warnings replace `alert`/`confirm`. Optional "⏱️ Modo examen" countdown per level (A1 15 min → C2 80 min, persisted as `esc_exam`). Local history of last 20 evaluations in IndexedDB `escritura-db` (panel "📚 Mis textos", same pattern as `corrector.js`; entries reload task + text + evaluation). Alternatively the student can handwrite the text and submit a photo (upload/camera/drag-and-drop, client-side compression to JPEG ≤1600px) which is evaluated via `/api/vision` with `type: 'escritura'` — same evaluation schema plus a transcription of the handwriting. Every evaluation (text or photo) is also inserted into Supabase `writing_submissions` by the server (`api/_writing.js`, migrations 024/030 — the browser can't insert; text grading uses `/api/chat` action `evaluate-writing` with the prompt built server-side, and the score is recomputed from the subscores) so the teacher can review it in `admin/index.html`; best-effort, never blocks the result. Level persisted as `esc_level` (falls back to `onboarding_level`). All JS inline. Indigo theme (`#303F9F`). |

## Dictionary popup

`dict-popup.js` (loaded after `auth.js`; see `docs/apps/diccionario.md`) is attached once, in `initDictPopup()` at the end of the script, to `#esc-task-area` (title, situation, Leitpunkte, A1 help/model) and `#esc-result` (comment, checklist, error cards, transcription, `version_mejorada`). Both are re-rendered via `innerHTML`, so the listeners live on the stable containers. `#esc-editor` (textarea, photo drop) is a sibling and is deliberately not attached; `skip` also adds `summary` so toggling `<details>` doesn't open the card.

## A1 (Goethe Start Deutsch 1) specifics

- `LEVEL_SPECS.A1.tipos` adds `formular` (Schreiben Teil 1: 5 form fields from a short German text, `palabras: [5, 25]` per-tipo override, exactly 5 `puntos`) and `nachricht-formell` (Teil 2, semiformal `Sie` message to a teacher/landlord/school/hotel). `buildTaskPrompt()` adds A1-only type blocks and asks for extra fields `consigna_es` (Venezuelan Spanish), `ayuda[]` (Redemittel) and `modelo`; `renderTarea()` shows them in an open `<details>` (`a1AyudaHtml()`) BEFORE writing. Other levels never request or keep those fields.
- `LEVEL_SPECS.A2.tipos` includes the two real Goethe A2 tasks: `sms` (Teil 1, `palabras: [20, 30]`) and `email-semiformal` (Teil 2, Sie, `palabras: [30, 40]`). In B1, `email-formal` (Aufgabe 3) overrides `palabras: [35, 50]`, and each B1 tipo sets `minutos` (20/25/15), which wins over `EXAM_MINUTES` in the exam timer. `EXAM_MINUTES.A2` is 15, i.e. per task (the exam gives 30 min for both).
- `api/_writing.js` `writingEvalUser()` prepends a Formular note (A1 + `tipoId === 'formular'`): grade data accuracy, no greeting/closing required.
- A1 `guia` allows only a very simple Perfekt; no Nebensätze/Präteritum/Konjunktiv.
