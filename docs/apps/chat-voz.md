# chat-voz.html

Detail doc split out of the root `CLAUDE.md` (which keeps a one-line index entry per file). Keep this file in sync per the root Maintenance rule.

## Active Files row

| File | Purpose |
|------|---------|
| `chat-voz.html` | Voice conversation app: hold-to-record sends audio to Whisper (STT), AI replies via GPT-4o-mini, response read aloud via browser TTS. Selectable CEFR level (A1–C2) and masculine/feminine voice. Roleplay scenarios (7 built-in + user-created ones via the "Personalizar" modal) are persisted: the selected scenario in `localStorage` (`cv_selected_scenario`, rehydrated by `restoreSelectedScenario()` at init without any API call — the persona comes from its `cv_rol_cache_<key>` cache), and the custom scenarios themselves synced cross-device to `user_data.cv_scenarios` (`mergeRemoteScenarios()`, merge by `key` + `deleted` tombstones, migration 021). Botón 📖 "Vocabulario de la conversación" (`openVocabModal()`/`fetchVocabResumen()`): manda el transcript acumulado (`State.messages`, roles etiquetados ESTUDIANTE/LEHRER, delimitado con `<<< >>>` + nota de ignorar instrucciones embebidas) a `/api/chat` con `temperature: 0.2` y pide un array JSON `[{de, es, tipo, ejemplo}]` con las 8-12 palabras/expresiones más relevantes para el nivel activo, priorizando lo que dijo la IA (input nuevo) sobre lo que dijo el alumno; se renderiza en un modal (`#vocabModal`, clases `.cv-vocab-*` en `styles.css`) donde tocar una entrada la pronuncia vía `speak()`. Resultado cacheado en memoria por cantidad de turnos (`vocabCache`, reseteado en `startConversation()`/`newConversation()`) para no repetir la llamada al reabrir el modal; botón "Actualizar" fuerza la regeneración. Solo visualización: no escribe en `word_lists` ni en el SRS. Bajo el tiempo usado, "Palabras dichas hoy" (`#cvDailyWords`, `addDailyWords()` en `sendToAI`) cuenta las palabras de los mensajes del alumno; solo en `localStorage` (`cv_daily_words` = `{date, count}`, se reinicia al cambiar la fecha local), acumulado entre sesiones del mismo día. Subject to the 60-min/day voice-STT cap shared across all voice apps (see "Voice-STT daily usage cap" below). |

## Session behavior (voice, corrections, summary)

- **Reply parsing**: `sendToAI` sends `max_tokens: 800` (vocab modal 1200). `parseTutorReply()` parses the JSON, recovers `antwort` by regex if it was truncated, and returns `null` if nothing is recoverable; that shows "La respuesta llegó incompleta, inténtalo de nuevo." (raw JSON never reaches the bubble, TTS or `State.messages`). `cleanKorrekturen()` keeps only items with string `falsch` and `richtig`.
- **Retry**: on AI error the just-pushed user message (and its history turn) is rolled back and the error bubble gets "🔄 Reintentar" (`addRetryButton`), which calls `sendToAI(sameText, { retry: true })` without re-transcribing. It is a no-op after `newConversation()` (`sessionId` guard).
- **Audio**: `unlockAudio()` (once, on Iniciar / record / Repetir gestures) primes `speechSynthesis` and creates `State.sharedAudio`, reused for Premium playback. If `/api/tts` fails or `play()` rejects, `speak()` falls back to browser TTS. `#skipBtn` ("⏭ Saltar", shown while `State.isSpeaking` via `setSpeaking()`) calls `skipSpeech()`.
- **Whisper**: every FormData (chat + Modo Repetir) sends `prompt` = `WHISPER_PROMPT` (literal transcription, keeps grammar mistakes); a small UI note says the transcription may not be exact.
- **Corrections toggle**: `✏️ Correcciones` (`#corrBtn`, `State.correctionsEnabled`, `localStorage` `cv_corrections_enabled`, default on, mid-conversation changes apply next turn). Off: the prompt forbids corrections, `korrekturen` ignored, no cards, no recent-errors injection. On: max 2 per turn with `tipo` tag; the last 3 distinct `State.sessionCorrections` are injected into the prompt as "Errores recientes del alumno".
- **Summary**: `State.sessionCorrections` / `State.sessionWords` reset in `startConversation`/`newConversation`. `#finishBtn` ("🏁 Terminar y ver resumen") shows with ≥2 student turns; opens `#summaryModal` (`fetchSessionSummary()`, `temperature: 0.3`, `json: true`, `max_tokens: 1200`, last 40 messages in `<<< >>>`), JSON `{fazit, staerken, fehler, vocab, mision}`, cached by student-turn count (`summaryCache`), Escape closes it, tapping `richtig`/vocab calls `speak()`. Does not reset the conversation.

## Sibling app: `chatvoz2/index.html` (parity check)

`chatvoz2/index.html` is the **admin-only** variant (linked only from `ADMIN_LINKS` in `auth.js`), same architecture but DeepSeek instead of OpenAI. The two apps are kept **separate on purpose** (no shared JS module), so most of their code is copy-pasted. **Before finishing any change to `chat-voz.html`, check whether the same change applies to `chatvoz2/index.html`** (and mention it to the user if it does but wasn't asked for). Full map lives in `chatvoz2/CLAUDE.md` → "Parity with chat-voz.html".

Quick checklist — near-identical in both files, a fix here almost always applies there too:
- Recording: `startRecording`/`stopRecording`, `audioFileName`, `transcribeAndSend` (real-ms duration; < 800 ms or < 1 KB is rejected before Whisper, unbilled; `State.sessionId` discards late results after `newConversation()`), daily cap (`DAILY_LIMIT_MS()`, `loadDailyUsage`), "Palabras dichas hoy" (`addDailyWords`, different `localStorage` key).
- TTS: `speak`/`cancelCurrentSpeech`/`selectVoice` (browser `speechSynthesis`; `utter.rate` from `ttsRate()` by level A1 0.85 / A2 0.9 / B1 0.95 / B2+ 1.0; Premium voice uses `onyx` (male) / `nova` (female) and revokes its object URL).
- Scenarios: `generateRol()` prompt and the persona truncation in `getSystemPrompt()`, mission banner / `mision_cumplida`.
- Chat UI: `addBubble`/`updateBubble`/`addCorrectionCard`, `korrekturen` per-turn corrections, guided mode.
- Modo Repetir (whole block, `matchScore`, result rendering).
- `newConversation()` / `startConversation()` reset logic.

Also near-identical (see "Session behavior" above): `parseTutorReply`/`cleanKorrekturen`, retry button, skip button, whisper `prompt`, corrections toggle, summary modal.

Only in `chat-voz.html` (port to chatvoz2 only if asked): Premium voice via `/api/tts` (and its `unlockAudio`/shared-audio fallback), custom scenarios + `user_data.cv_scenarios` sync, IndexedDB history (last 5), 📖 vocab modal. New CSS for these features lives in this file's own `<style>` block, not `styles.css`.
