# aussprache.html (Pronunciación)

Detail doc split out of the root `CLAUDE.md` (which keeps a one-line index entry per file). Keep this file in sync per the root Maintenance rule.

## Active Files rows

| File | Purpose |
|------|---------|
| `aussprache.html` | Pronunciation reference for Spanish speakers. Body `#page-aus` (in the EDITORIAL THEME LAYER list), magenta accent `#AD1457`. Header + collapsible legend explaining the approximation conventions, sticky category chips (Todas / Vocales y diptongos / Umlaute / Consonantes / Final de palabra), then one card per rule. Gated by the normal access modal (no `data-access-free`). Listed in `auth.js` `NAV_ITEMS` ("Pronunciación") and in the Sprechen group of `index.html`. Daily time is tracked as app `aussprache` (`_DT_BODY_APP`). |
| `aussprache-data.js` | `window.AUSSPRACHE_CATEGORIAS` (`{ id, label }`) and `window.AUSSPRACHE`: `{ id, categoria, grafia, suenaComo, explicacion, ejemplos: [{ palabra, aproximacion, traduccion }] }`. In `palabra`, `[brackets]` mark the letters the rule is about: they are highlighted with `<mark>` and stripped before TTS. `aproximacion` uses Spanish spelling: doubled vowel = long, accent mark = stress, `j` = Spanish j (softer for Ich-Laut / initial h), `sch` = "sh"; ö/ü are kept as is. |
| `aussprache.js` | All JS (IIFE, no Supabase calls). Renders chips and cards with DOM nodes (no `innerHTML`). 🔊 uses the browser's `speechSynthesis` (`de-DE`, rate 0.85), picking a German voice on `voiceschanged`; shows a warning if the browser has voices but none German, or has no `speechSynthesis` (then the 🔊 buttons are not rendered). Defines `window.toggleDarkMode` for the navbar button. |

## Alphabet and deep link

Category `alfabeto` (first chip): cards `abc-*` with the letter names (`palabra` is the letter itself, so 🔊 says its name; example words use the long vowel), spelling phrases, help phrases (`abc-auxilio`) and du-questions (`abc-du`, not in `DataA1.json`). `?cat=<categoria>` opens the page with that chip selected; used by the A0 plan.

## Adding a rule

Append an object to `window.AUSSPRACHE` with an existing `categoria`; cards are grouped by category in `AUSSPRACHE_CATEGORIAS` order and keep array order within a category. No other file needs changes.

## Conventions update (A1 review)

`aproximacion`: `h` = soft aspirated h (air only), `ç` = Ich-Laut (very soft "sh"), `j` = Spanish j only for the Ach-Laut, `ŋ` = «ng». New category `ritmo` ("Acento y pausas": word stress, Knacklaut) plus cards `larga-abierta`, `sin-e-protetica`, `schwa`. Note: the legend in `aussprache.html` (line ~35) still describes the old `j` convention and should be updated to match.
