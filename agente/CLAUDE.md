# agente/

Loaded automatically by Claude Code when files in this directory are read. Keep in sync per the root Maintenance rule.

## Active Files row

| File | Purpose |
|------|---------|
| `agente/index.html` | Admin-only agentic-loop harness at `/agente/` (linked from the admin menu in `auth.js` `ADMIN_LINKS`). Same admin gate as `teacher/index.html` (`profiles.role = 'admin'` on load, else redirect to `/`) and teal theme; self-contained styles (no `styles.css`). Two tabs: **Preparar clase** (one grammar rule → plan) and free-form **Chat** over the same read-only tools. |

## Architecture

- The loop lives in the page (`runLoop()`); tools run client-side with the admin's Supabase session (RLS admin SELECT policies). No server code besides the existing `/api/deepseek-chat` proxy.
- DeepSeek has no native tool calling, so the model must answer JSON: `{"accion":"<tool>","args":{...}}` or `{"final":{...plan...}}`. `parseModelJson()` tolerates code fences and truncation (`repairTruncated()` closes open strings/brackets). The tool name is checked against the `TOOLS` whitelist; the result goes back as the next `user` message (`RESULTADO <tool>:` + text, truncated to 3000 chars).
- Request: `POST /api/deepseek-chat` with `Authorization: Bearer <access_token>`, body `{ messages, system, max_tokens: 4096, json: true }`, read via `res.text()` → `JSON.parse`. `SYSTEM_PROMPT` is capped at 1950 chars (API limit 2000); the rule content travels in the first user message. `fitMessages()` shrinks old messages when the total passes 28000 chars (API limit 30000).
- Caps: `MAX_STEPS = 8` (the last step appends a "deliver the final plan" notice), abort after `MAX_INVALID = 2` invalid JSON / unknown tool / incomplete plan. API limits are 20 req/min and 300/day; a 429 surfaces as an error row with a "Reintentar" button that resumes from the current message state (resets the invalid counter). "Detener" aborts the fetch via `AbortController`.
- Final plan schema: `{ objetivo, duracion_min, explicacion_breve, ejemplos[{de,es}], ejercicios[{tipo,enunciado,solucion}], preguntas_orales[], errores_tipicos_alumnos[], notas_profesor }`, normalized by `normalizePlan()` (needs `objetivo` plus at least one example or exercise). Rendered in the page, exported with `PdfWorksheet` (`downloadPdf()`) or copied as markdown (`copyPlan()`).
- **Chat tab** (`S.mode = 'chat'`): reuses `runLoop()`/`callModel()`/`parseModelJson()`/`TOOLS`/`fitMessages()` with `CHAT_SYSTEM_PROMPT` and the final shape `{"respuesta":"<text>"}`. Per question: `MAX_STEPS` / `MAX_INVALID` apply and reset; 429 -> "Reintentar", "Detener" aborts. History lives in `C.messages` (swapped into `S.messages` by `setMode()`), the rendered view in `C.view`; both persisted in `sessionStorage` (`agente_chat`). The first question carries a compact rule index (id + title, ≤6000 chars) so the model can pick rule ids. Tool calls render as collapsed `<details>` rows; all text is inserted with `textContent` (no raw `innerHTML`). "Nueva conversación" clears history.

## Tools (all read-only)

| Tool | Source | Notes |
|------|--------|-------|
| `get_rule(rule_id)` | `window.GRAMMAR_DATA` | No network. `ruleText()` flattens titulo/regla_base/tabla/excepciones/explicación/ejemplos. |
| `get_student_progress(rule_id)` | `grammar_rule_progress` | Table has no level column: the level is the `rule_id` prefix (`b1-%`, post migration 010 remap). Students are those with rows at the rule's level. Returns counts (touched / mastered = `reps>=3 && interval>=21` / failing = `reps=0` / `ease<2.0` / overdue by `due`), mean ease, up to 10 anonymized rows, and the 3 weakest rules of the level. Paginated to 5000 rows. |
| `get_student_errors(rule_id)` | `writing_submissions` | Last 200 submissions with `level = <rule level>`; aggregates `evaluacion.errores[]` (`original`, `correccion`, `explicacion`, `categoria`) by correction+category, ranks first those whose text mentions words of the rule title (marked `*`), top 12. |

## Anonymization

Data goes to an external LLM: tools never return `user_id`, emails or names; students are labelled `Alumno 1..n` per call (the label map is local to each tool call, so numbering is not stable across tools). Free text from student writing (`original`/`correccion`) is clipped but not scrubbed; it could contain a name a student typed.

## Adding a tool

1. Write `async function toolX(args)` returning a short string (aggregates, no PII, ideally under 3000 chars).
2. Register it in `TOOLS`.
3. Document its signature in `SYSTEM_PROMPT` (stay ≤1950 chars) and in the table above.
Out of scope for v1: Kasus / Reformulaciones data, any write action.

## Pending

- Marketing read-only tools for the chat: `get_marketing_posts` (`marketing_posts`: status/kind/channel, recent pieces) and `get_marketing_kpis` (`marketing_*` views). Same admin RLS as the other tools; aggregates only, no PII. Add them to `TOOLS`, `CHAT_SYSTEM_PROMPT` (≤1950 chars) and the tools table above.
- Later, separately: `signup_attribution` / `nps_responses` / `marketing_trial_funnel`. These can carry emails or names, so anonymize before sending to DeepSeek.
- Known limits of the chat: `fitMessages` only trims user messages (never assistant ones), and the "ÚLTIMO PASO" notice stays in the chat history.
