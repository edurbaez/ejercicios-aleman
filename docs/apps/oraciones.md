# Oraciones (`oraciones.html`)

Detail doc split out of the root `CLAUDE.md` (which keeps a one-line index entry per file). Keep this file in sync per the root Maintenance rule.

## Files

| File | Purpose |
|------|---------|
| `oraciones.html` | Page shell (body `#page-ora`, in the editorial theme list of `styles.css`), three tabs: ✨ Crear, 📚 Mis oraciones, 🔁 Repetición. Loads `personal-lists.js` + `oraciones.js`. |
| `oraciones.js` | All page logic: source-list loading, batched generation, review, IndexedDB sets, TTS repetition player. |
| `api/_sentences.js` | Server-side prompts + validation for the `generate-sentences` action of `api/chat.js`. |

## Flow

1. **Crear**: the student picks any list — system lists of all six levels (`PersonalLists.systemLists(level)`: `sys-cache` → `word_lists` → `Data{LEVEL}.json`, same order/cache key as `shared-game.js` `loadSystemLists()`) or their own personal lists (`PersonalLists.getLists()`, read-only) — a free-text topic (suggestion chips), the CEFR level of the sentences (independent of the list's level) and how many words (1–100, random or in order).
2. Words are sent in batches of `BATCH` = 15 (`MAX_WORDS_PER_CALL` server-side) to `/api/chat` `{ action: 'generate-sentences', level, tema, words }`, sequentially, with progress in `#or-status`.
3. Review: each card shows the word, the assigned grammar rule, the German sentence with the rule fragment (`uso`) highlighted in `<mark>`, the Spanish translation and a ⚠ `aviso` when the word may be missing. Buttons: 🔊 listen, ↻ regenerate that single word, ✕ remove.
4. **Guardar set** → IndexedDB `oraciones-db` / store `sets` (keyPath `id`): `{ id, nombre, nivel, tema, listaOrigen, items: [{ word, de, es, uso, ruleId, ruleTitle }], createdAt }`. **Local only** (student's decision): no Supabase sync, sets don't follow the student across devices and are lost if site data is cleared. The quiz's `listas-personales` DB is never written.
5. **Mis oraciones**: list of sets (Repetir / Ver / Borrar with an inline confirm, no `confirm()`).
6. **Repetición**: own player (deliberately not shared with `shared-game.js`'s Repetición tab, so the quiz engine stays untouched; if the TTS loop changes in both, extract a shared module). Browser `speechSynthesis` only (no `/api/tts`). Controls: ◀ / 🔊 Leer / ▶, Auto ON/OFF with a counter limit and Wake Lock, DE vs ES-DE, in order vs random, show/hide translation (tap the hidden line to reveal), German speech rate 0.6–1.1 and a "repeat after me" pause that is a multiple of how long the German sentence took to say (0 / 1× / 1.5× / 2.5×, capped at 15 s). `Rep.runId` cancels a running loop when the student navigates or stops.

Preferences (tab, last list, level, count, player settings) persist in `localStorage` key `oraciones_prefs`. Events: `logEvent('oraciones', 'generate' | 'save_set' | 'auto_session_start')`.

## Server (`generate-sentences`)

- `normalizeSentenceRequest()`: level in whitelist, `tema` ≤80 chars, words ≤60 chars, ≤15 per call, `<>`/newlines stripped. The client never sends prompt text.
- `assignRules(level, n)`: rotates through a shuffled copy of `GRAMMAR_DATA[level]` (loaded with `levelRules()` from `_practice.js`) so each batch covers as many distinct rules as possible. The prompt gives each word its rule `titulo` + `regla_base`.
- Optional `ruleIds` (from the page deep link `?nivel=&lista=&tema=&n=&reglas=`, used by the A1 plan): `assignRules()` only picks those rules and the prompt forbids structures outside them (above A1 it states that lower levels are already known). Unknown ids are ignored; none valid → all rules. The page drops them if the student changes the level.
- Generation with `SENTENCES_MODEL` (`gpt-6-luna`, temp 0.8, JSON): `{ i, de, es, uso }`. `gpt-4o-mini` was tried first and ignored the assigned rule in about half the sentences (2026-11-23).
- Correction pass with `SENTENCES_REVIEW_MODEL` (`gpt-6-luna`, low reasoning): returns the corrected version of each sentence (correcting beats judging, same finding as `kasus`); forcing a rule onto a word otherwise produced ungrammatical sentences at A2. Best-effort: if it fails, unreviewed sentences are returned.
- `validateSentences()` / `applySentenceReview()`: one item per word, `cleanSentence()` on all text, `uso` kept only if it is a literal substring of `de`, `aviso` from `wordAppears()` (stem match, also separable-verb prefixes; strong-verb vowel changes still produce false warnings, hence a warning and not a rejection).
- Measured 2026-11-23: 15 words ≈ 15–20 s per batch (both calls), well under `maxDuration` 60.
- Rate limit: 6/min, 60/day (`rl:sentences`). Nothing stored server-side.
