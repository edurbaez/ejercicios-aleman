# diccionario.html

Detail doc split out of the root `CLAUDE.md` (which keeps a one-line index entry per file). Keep this file in sync per the root Maintenance rule.

## Active Files rows

| File | Purpose |
|------|---------|
| `diccionario.html` | German dictionary: searches a word via the serverless API (`gpt-6-luna`) and caches results in Supabase + IndexedDB. |
| `diccionario.js` | All JS logic for `diccionario.html`: uses `window.sb` from `auth.js` (no Supabase client propio), IndexedDB cache, autocomplete suggestions, API fetch (robust `text()` → `JSON.parse` pattern), and result rendering. |

## diccionario.html — Implementation Notes

### Core concept
Looks up a German word and returns: translation (ES), CEFR level badge, definition (DE), synonyms, and antonym. Results are cached to avoid redundant API calls. All logic lives in `diccionario.js`.

### Data flow
1. User types a word → `buscar()` fires.
2. Check **IndexedDB** cache first (`cacheGet()`).
3. If miss, check **Supabase** table (`supaGet()`).
4. If still miss, call `POST /api/chat` with `{ action: "lookup-word", palabra }` → the server builds the prompt, sanitizes the `gpt-6-luna` JSON and writes `diccionario_cache` with the service role (clients only SELECT it, migration 025).
5. The returned `entry` is stored in IndexedDB (`cacheSet()`); all user-facing values are escaped (`escHtml()`) before `innerHTML`.

### API fetch pattern
Uses `res.text()` → manual `JSON.parse()` (same pattern as `chat-voz.html`) to avoid silent failures when the server returns an empty or non-JSON body. Error message includes the raw response for easier debugging.

### External dependencies (CDN)
- `@supabase/supabase-js@2` — cloud persistence of dictionary results.

### Key functions (in `diccionario.js`)
- `buscar()` — orchestrates the lookup chain (IndexedDB → Supabase → API).
- `supaGet(palabra)` — Supabase read (ignores translate-only rows without `definicion`).
- `cacheGet(palabra)` / `cacheSet(palabra, info)` — IndexedDB read/write.
- `abrirDB()` — opens/upgrades the local IndexedDB store.
- `mostrarResultado(palabra, info)` — renders the result card.
- `actualizarActivo(items)` / `seleccionarSugerencia(palabra)` — autocomplete from cached words.

### `?q=` deep link
`diccionario.js` reads `?q=<word>` on load, fills the input and runs `buscar()`. Used by the popup's "Abrir en el diccionario" link.

### `dict-popup.js` (`window.DictPopup`)
Floating dictionary card for reading pages. API: `attach(container, {skip})`, `show(word, rect)`, `close()`.
- Triggers on `pointerup` inside an attached container: a text selection of up to 3 words, or a click (moved < 5px) on a single word (`caretPositionFromPoint`/`caretRangeFromPoint`). Ignores targets matching `skip` (default `input,textarea,button,select,a,[contenteditable="true"]`).
- Lookup chain same as `buscar()`: IndexedDB `diccionario`/`palabras` → Supabase `diccionario_cache` (only rows with `definicion`) → `/api/chat` `lookup-word`; result memoized per session. Needs `window.sb` and `window.getAuthToken` (auth.js). Logs `logEvent('diccionario','lookup',{source:'popup'})`.
- Card shows translation, CEFR level, definition, synonyms, antonym and a link to `diccionario.html?q=`. Injects its own CSS (`#dict-popup`, dark-mode aware); closes on Escape, outside mousedown or scroll.
- Loaded after `auth.js`; currently attached in `lectura veloz.html` (see `docs/apps/lectura-veloz.md`) and `escritura.html` (see `docs/apps/escritura.md`).

### Security
`api/chat.js` applies three layers of protection to prevent API key abuse:
1. **Rate limit** — 20 req/min per IP via in-memory `Map` (sliding window). Resets on cold start; no external dependency.
2. **Origin check** — if `ALLOWED_ORIGIN` is set in Vercel env vars, requests from other origins are rejected with `403`.
3. **Payload cap** — `system` prompt limited to 4 000 characters.
