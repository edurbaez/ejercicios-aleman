# Revisión pedagógica del itinerario A1 (principiante absoluto hispanohablante)

Fecha: 2026-11-29 · Alcance: `plan.js` (clave `a1`), `teacher/clases-a1.js`, `grammar-data-a1.js`, `DataA1.json`, `reformulaciones-data.json` (A1), `shared-game.js` y las apps enlazadas en el plan. Revisión de solo lectura: no se ha modificado ningún archivo del proyecto.

---

## 0. Resumen ejecutivo

El plan A1 actual es **un calendario de repaso gramatical con una tarea de escritura y otra oral pegadas cada día**, no una secuencia de adquisición. Se entiende bien para el profesor (cuadra con las 21 reglas de `GRAMMAR_DATA.A1`), pero a un principiante absoluto le pide demasiado, demasiado pronto y en el orden equivocado:

- **Días 1–7: 21 reglas en 7 días** (3 por día, 5 min cada una), antes de que el alumno conozca 100 palabras.
- **0 minutos de Hören en los 30 días**, y 0 de Lesen, aunque son 2 de los 4 módulos del examen Goethe A1 y la base del input comprensible.
- **Producción desde el minuto uno sin input previo**: el día 1 se escribe un SMS de 15 min con la consigna entera en alemán y se graba una presentación oral evaluada con nota 0–100.
- **El vocabulario se queda en 5 min al día**, rotando 5 listas genéricas (`esenciales/verbos/sustantivos/adjetivos/expresiones`) sin relación con el tema ni con la gramática del día. Nunca se usan las listas temáticas (`tema: datos personales`, `comida y bebida`…), que justo cubren los temas del examen.
- **Faltan contenidos centrales de A1**: los modales (`können`, `möchten`, `müssen`), el Perfekt básico, las preposiciones de lugar/Dativ (`in`, `mit`, `bei`), la hora, los números y el deletreo. Mientras tanto se dedica tiempo a `Komposita` y `Zusammengesetzte Verben`.
- **El SRS (SM-2) tiene dos fallos de diseño**: cada acierto dentro de la misma sesión infla el intervalo (3 aciertos seguidos programan la palabra a 15 días), y nunca recupera facilidad (*ease*).

Con la misma infraestructura (las apps ya existen) se puede rediseñar el plan para que sea **input → chunks → práctica guiada → producción**, con más audio y menos carga gramatical. Casi todo el trabajo de mayor impacto está en `plan.js`, y en segundo lugar en `shared-game.js`, `escritura.html` y `redemittel-data.js`.

---

## 1. Diagnóstico del plan de 30 días (`plan.js` → `a1`)

### 1.1 Estructura real

Todos los días 1–28 tienen **exactamente la misma plantilla**:

| Bloque | Min | App |
|---|---|---|
| 3 × regla gramatical | 15 | `gramatica.html#…` / `chat-reformulaciones` / `kasus` |
| Vocabulario | 5 | `A1.html?set=<una de 5 listas>` |
| Escritura | 15 | `escritura.html?tipo=sms|postal|email` (rotación fija) |
| Oral | 10 | `mundliche.html?teil=vorstellung|frage-antwort|bitte-formulieren` (rotación fija) |
| **Total** | **45** | |

Los días 29–30 son simulacro: unos 35 y 25 min, solo escritura + Sprechen.

### 1.2 Problemas concretos, con referencia a días

1. **Sobrecarga gramatical en la semana 1 (días 1–7).** Se introducen `a1-01` a `a1-21` (salvo `a1-06`) a razón de 3 reglas por día. El día 5, por ejemplo, junta artículos interrogativos/demostrativos, pronombres en Akkusativ y Dativ y preposiciones temporales. Las semanas 2–4 son solo reciclaje de esas mismas 21 reglas. Para un principiante absoluto es la peor distribución posible: se presenta toda la carga explícita cuando aún no hay vocabulario al que aplicarla, y después ya no entra nada nuevo. Los manuales de referencia lo reparten por unidades temáticas: en *Menschen A1* los modales llegan en las lecciones 17, 18 y 21; en *Nicos Weg* cada lección son 1–2 min de vídeo más ejercicios.
2. **La regla `a1-06` (Acusativo) nunca se enseña en `gramatica.html`.** El día 2 la sustituye un enlace a `kasus.html` (relleno de artículos) sin pasar antes por la explicación. Solo aparece como "Repaso" el día 29. En cambio, el banco de reformulaciones de `a1-01` (día 8) ya exige `den Hund`, y el de `a1-03` mete Dativ (`zur Schule → in der Schule`).
3. **El repaso no está espaciado: es round-robin.** Cada regla vuelve más o menos cada 7 días (día N, N+7, N+14, N+21), con intervalos iguales y sin recuperación activa en la primera revisión (los días 22–28 vuelven a enlazar `gramatica.html#…`, que es releer la ficha, no practicar). Según Cepeda et al. (2008), el hueco óptimo para retener ~1 mes es de aproximadamente 1–2 semanas, pero la *primera* revisión debe llegar pronto (D+1/D+2). El plan C1 ya hace D+3/D+7; el A1 no.
4. **Producción antes que input (días 1–3).**
   - Día 1: SMS de 15 min con la situación y los Leitpunkte **en alemán** (el prompt de `escritura.html` lo fuerza también en A1) y presentación oral grabada y puntuada de 0 a 100. El alumno aún no sabe decir "Ich heiße…" con seguridad.
   - Día 2: postal. El *guia* A1 de `escritura.html` admite "Perfekt básico" y una postal típica lo pide ("Ich war…, ich habe… gesehen"), pero el Perfekt no está en el temario A1 del proyecto.
   - Riesgo motivacional: una nota baja en el día 1 es la principal causa de abandono temprano (ver §3).
5. **Ni una tarea de Hören ni de Lesen en 30 días.** No se enlaza nunca `lectura veloz.html` (ni la Comprensión con los 3 Teile reales de Lesen A1, ni el Sprint, ni Mi texto), ni `chat-voz.html`, ni `aussprache.html`, ni `oraciones.html`. B1, B2 y C1 cierran cada día con Lectura extensiva; A1, que es el nivel que más input necesita, no. El examen Goethe A1 tiene Hören (3 Teile, unos 20 min) y Lesen (3 Teile, 25 min), así que el simulacro de los días 29–30 tampoco los incluye.
6. **El vocabulario va desconectado del resto.** Se rotan 5 listas genéricas, siempre 5 min y sin relación con el foco: el día 1 trabaja `esenciales` (números) mientras la tarea oral es presentarse, y la lista útil sería `tema: datos personales` (28 palabras). El progreso por bloques de 10 (`vocab_unlock_*`) va por combinación de listas, así que alternar listas cada día fragmenta el avance. Con 5 min al día no se llega a las ~650 entradas de la Wortliste de Start Deutsch 1 (de las que la mitad deben ser activas): 5 min son unas 3–6 palabras nuevas por día, unas 150 en un mes.
7. **El oral es una rotación mecánica de los 3 Teile del examen** (vorstellung / frage-antwort / bitte-formulieren), repetidos unas 10 veces cada uno, siempre en formato examen. No hay drills de chunks, ni shadowing, ni conversación guiada (`chat-voz` A1 sí explica palabras en español y habla al 0.85×).
8. **El calendario no casa con el modelo de clases.** `teacher/clases-a1.js` supone clase en vivo los días 2, 4, 9, 11, 16, 18, 23 y 25, es decir, que el alumno empieza un lunes y hace un día del plan por día natural. Pero `plan.html` avanza por progreso (`getCurrentDayIndex(progress)`), no por fecha. Un alumno que se salta un día ya llega al martes con el contenido desfasado. Además, el contenido del martes (día 2: presente, negación, acusativo) ya lo ha visto el alumno solo el mismo día. Lo ideal sería que la app *preparase* la clase (input y vocabulario antes) y *consolidase* después (práctica 24–48 h más tarde).
9. **Las semanas 2–4 no añaden nada.** No hay progresión temática (familia → comida → compras → ciudad → citas), que es como se organiza el examen (temas de Sprechen Teil 2) y como lo hacen *Menschen*, *Netzwerk* y *Nicos Weg*.
10. **No hay días de recuperación.** C1 los tiene (días 7/14/21). A1, el nivel con más abandono, no.
11. **El simulacro de los días 29–30 está incompleto y no tiene línea base.** No hay pre-test el día 1 (C1 sí lo tiene), así que no se puede mostrar progreso, que es el gran motivador del día 30.

### 1.3 Lo que está bien

- Hay mucha práctica de producción del formato real de Sprechen y Schreiben (Teil 2).
- Los labels están en español y las tareas cortas (5 min) bajan la barrera de entrada.
- `clases-a1.js` es un material docente excelente, con contrastes con el español, errores típicos y la sugerencia de colores por género (paso 5 de `a1-01`). Ese consejo, sin embargo, no está implementado en ninguna app de alumno.

---

## 2. Diagnóstico por app/ejercicio en A1

| App | Utilidad para A1 cero | Puntos fuertes | Problemas para A1 |
|---|---|---|---|
| **`A1.html` + `shared-game.js`** (quiz) | Alta, es el núcleo | Desbloqueo progresivo de 10 en 10 con 80 % de precisión (buena gestión de la carga cognitiva, ver Nakata & Webb sobre sets pequeños). Modo Escritura (recuperación productiva). SRS SM-2 sincronizado. TTS de-DE. Repetición Auto/Dual. | (a) **El audio no suena al responder**: el TTS solo se activa con "Leer" o en Repetición, así que la forma sonora no se asocia a la palabra (doble codificación perdida). (b) **SM-2 se actualiza en cada respuesta**, también al repetir la misma palabra varias veces en una sesión: `reps` sube por cada acierto, y 3 aciertos seguidos programan la palabra a 6 y luego a 15 días. Es el patrón "masivo en sesión = olvido" (Nakata 2017: la repetición dentro de una sesión tiene rendimientos decrecientes). (c) **El *ease* solo baja** (−0.2 por fallo, sin subida en `q=5`), y la nota es binaria: un acierto por reconocimiento con 4 opciones cuenta igual que una producción escrita. (d) **El Levenshtein ≤1 acepta errores de caso/género que importan**: `der`↔`den`, `ein`↔`eine`, `kein`↔`keinen`. A1 es justo cuando se fija el artículo. (e) Por defecto la dirección es ES → 4 opciones DE (reconocimiento); falta el paso DE-audio → ES (comprensión auditiva). (f) El género no tiene ninguna señal visual (color der/die/das). |
| **`gramatica.html`** | Media | Explicaciones en español contrastivas. "🎯 Practicar" con dificultad creciente (reconocer → completar → reordenar → producir) y distractores de par mínimo con `por_que_mal`: muy buen diseño. | En el plan se enlaza como `#a1-XX` (leer la ficha); nada obliga a pulsar Practicar, así que el uso real es lectura pasiva. 3 fichas en 15 min es mucha teoría para un día. |
| **`kasus.html`** | Media-baja en semanas 1–2 | Intercalado adaptativo por error, cola de reintento a +3, opciones o escritura, pista sin revelar el género. | Se le lanza el día 2 sin explicación previa de `a1-06`. Para A1 conviene restringirlo a Nom/Akk en las semanas 1–3 (Dat solo con pronombres). |
| **`chat-reformulaciones.html`** | Baja en A1 | Banco de unas 20 transformaciones por regla (a1-01…a1-10) y evaluación híbrida. | La transformación (Umformung) es una tarea metalingüística de nivel B. En A1 es mejor el drill de sustitución o de patrón. Algunos ítems salen del nivel (Dativ en `a1-03`, Akk en `a1-01`). |
| **`escritura.html`** | Media | Evaluación detallada con versión mejorada, foto de texto manuscrito, contador de palabras, envío al profesor. | (a) **Falta la tarea Formular** (Schreiben Teil 1 del examen A1). (b) Solo hay registro informal, cuando en Teil 2 del A1 es habitual uno formal ("Sehr geehrte…"). (c) La consigna va solo en alemán, sin un botón "ver en español". (d) No hay andamiaje: ni texto modelo antes de escribir, ni banco de frases, ni plantilla con huecos. (e) Pide 15 min el día 1. |
| **`mundliche.html`** | Media-alta desde la semana 2 | Teile reales de A1 (deletrear apellido y número en Teil 1, tarjetas de palabras en Teil 2). Evaluación indulgente en A1. "📖 Ver respuesta modelo" con 🔊, reproducción de la propia grabación y checklist fonológica A1. | (a) **No hay Redemittel A1** (`redemittel-data.js` solo tiene B1/C1). (b) El modelo se consulta después, no antes (debería ser escuchar → repetir → producir). (c) Teil 3 en el examen real usa tarjetas con imágenes, no texto. (d) La nota 0–100 desde el día 1 desmotiva. |
| **`chat-voz.html`** | Alta (sin usar en el plan) | A1: frases de ≤8 palabras, solo presente, palabras desconocidas explicadas en español, TTS a 0.85×, escenarios de roleplay, 💬 Expresiones → listas personales. | No aparece en el plan A1. Es la mejor herramienta disponible para Hören + Sprechen interactivo de bajo riesgo. Comparte el límite de 10 min de STT al día en trial. |
| **`aussprache.html`** | Alta en la semana 1 (sin usar) | Reglas grafía → sonido con aproximaciones en ortografía española y 🔊, pensado para hispanohablantes. | No está en el plan. Para un hispanohablante, ü/ö, ch, vocal larga/corta, z/s/sch y la r vocalizada son la barrera nº 1 en Hören. No hay ejercicio de discriminación (solo referencia). |
| **`oraciones.html`** | Alta (sin usar) | Frases por palabra al nivel A1, con TTS, pausa "repite después de mí" y velocidad 0.6–1.1. Es casi un **reproductor de shadowing**. | No está en el plan. El generador fuerza una regla gramatical aleatoria por palabra, y en A1 eso introduce estructuras que el alumno aún no ha visto (debería limitarse a reglas ya vistas). Los sets solo se guardan en local. |
| **`lectura veloz.html`** | Media (sin usar) | Comprensión Modo B con los 3 Teile reales de Lesen A1. RSVP a 120 ppm en A1. Mi texto (lectura extensiva por lista) con TTS sincronizado. | No está en el plan A1. El "Modo examen con tiempo" viene activado por defecto, y en A1 debería venir desactivado. El RSVP no tiene valor para un A1 cero (la decodificación aún no está automatizada). |
| **Racha (`auth.js`)** | — | Racha calculada a partir de la actividad. | Solo se ve en el panel de estadísticas. No hay "protector de racha" ni objetivo mínimo diario visible en `plan.html`. |

---

## 3. Problemas específicos para un principiante absoluto

1. **No hay "día 0" ni onboarding de supervivencia**: ni alfabeto/deletreo (que se examina en Teil 1), ni números (`esenciales` los tiene, pero la tarea no los usa), ni sonidos básicos, ni cómo usar las apps.
2. **Consignas en alemán sin red** (`escritura.html`, `mundliche.html`). Para un A1 de la semana 1 es ininteligible. Hace falta un toggle "🇪🇸 Ver consigna en español".
3. **La evaluación numérica llega demasiado pronto.** Recibir notas de 0–100 en la primera semana, cuando inevitablemente salen bajas, mina la autoeficacia. Conviene usar feedback formativo ("✅ cumpliste 2/3 puntos, prueba a añadir…") y reservar la nota para los simulacros.
4. **Carga cognitiva extrínseca**: 6 tareas en 5 apps distintas al día, cada una con su propia interfaz y sus selectores. El cambio de contexto cuesta más que la tarea en sí.
5. **Muy poca exposición auditiva.** Sin Hören, el alumno no construye la segmentación de palabras, y el primer audio real que oye es el del examen.
6. **El artículo no se automatiza.** Las listas incluyen el artículo ("der Mann"), pero en opción múltiple las 4 opciones son sustantivos distintos, así que el género nunca se pone a prueba. En el modo escritura, `der`/`den` pasa como correcto.
7. **El temario deja fuera lo que el examen y la vida real piden antes**: `möchte` (pedir en el café), `können`, `Wie spät ist es?`, `in/an/auf + Dativ` (dónde está algo), `mit dem Bus`, Perfekt de `sein/haben` + 10 verbos frecuentes (receptivo). Sin ellos, las tareas de escritura y Sprechen del propio plan (pedir algo, la postal, la cita) se quedan sin herramientas.
8. **No hay forma de recuperar el ritmo** si el alumno pierde días: el plan simplemente se alarga, y la sincronía con martes/jueves se rompe.
9. **Las metas no se ven** ("hoy aprenderás a presentarte y a pedir un café"). El `focus` del día es metalingüístico ("Artikel interrogativ und demonstrativ + …"). Los descriptores "Kann-Beschreibungen" ("puedo…") motivan más y son el estándar del MCER y de Netzwerk neu.

---

## 4. Ejercicios nuevos o rediseños propuestos (con evidencia)

Ordenados por relación impacto/esfuerzo. Todos reutilizan la infraestructura existente.

### 4.1 Audio automático y modo "Escuchar → elegir" en el quiz (`shared-game.js`)
- **Qué:** reproducir el TTS de-DE de la palabra al mostrar el feedback (acierto o fallo) y añadir una dirección **🎧 DE-audio → ES** (se oye la palabra sin texto y se eligen 4 traducciones).
- **Por qué:** asocia forma fonológica + ortográfica + significado (doble codificación) y entrena el reconocimiento auditivo, que es la base de Hören (Field: el procesamiento *bottom-up* es el cuello de botella de los principiantes).
- **Esfuerzo:** bajo (1–2 h). `speakOnce()` ya existe.

### 4.2 Corrección del SRS (`shared-game.js` → `updateSRSCard`)
- Actualizar la tarjeta SM-2 **solo en la primera respuesta del día** de esa palabra. Los aciertos posteriores en la misma sesión no deben subir `reps`. Es la práctica estándar (Anki, SuperMemo).
- Subir el *ease* (+0.1) en una producción escrita correcta sin ayuda. Usar `q=3` en el reconocimiento por opción múltiple y `q=5` en la escritura correcta, de modo que el reconocimiento por sí solo no amplíe el intervalo tanto como la producción.
- Primeros intervalos para principiantes de 1 → 3 → 7 días (expansión moderada; Nakata 2015 encuentra resultados mixtos entre espaciado expansivo y constante, pero el espaciado en sí duplica las ganancias a 1 semana).
- **Esfuerzo:** bajo-medio (2–4 h, más una prueba).

### 4.3 Género visible y evaluado ("Der-Die-Das Trainer")
- **Qué:** (a) colorear el artículo en todas las listas, opciones y tablas (azul der / rojo die / verde das), tal como recomienda `clases-a1.js`; (b) un minijuego de 3 botones (der/die/das) sobre los sustantivos desbloqueados; (c) en el modo escritura, exigir el artículo exacto (excluirlo del margen Levenshtein).
- **Evidencia:** el color como pista redundante mejora la retención de asociaciones arbitrarias (codificación dual y *von Restorff*). El propio material del profesor lo recomienda. Los errores de género son el error nº 1 en A1.
- **Esfuerzo:** medio (4–6 h) en `shared-game.js` y `styles.css`.

### 4.4 Chunks / Redemittel A1 por tarea comunicativa
- **Qué:** poblar `REDEMITTEL.A1` (`vorstellung`, `frage-antwort`, `bitte-formulieren`) con unas 20–30 fórmulas: *Ich heiße…, Ich komme aus…, Ich wohne in…, Mein Name ist…, Wie schreibt man das?, Ich möchte…, Können Sie mir bitte… geben?, Haben Sie…?, Was kostet…?, Wann…?, Ja, gern. / Nein, leider nicht.* Crear también una lista `tema: frases útiles A1` en `DataA1.json` para el quiz y un set de `oraciones.html` para repetirlas.
- **Evidencia:** Boers et al. (2006): enseñar secuencias formulaicas mejora la fluidez oral percibida. Los aprendices procesan los chunks como unidades más rápido, también en nivel principiante (Lang. Sci. 2022). Para A1, los chunks permiten comunicar *antes* de dominar la gramática (por ejemplo, *möchte* como bloque léxico antes del tema de modales).
- **Esfuerzo:** bajo-medio (contenido 3–4 h; código ya preparado en `mundliche.html`).

### 4.5 Shadowing / "escucha y repite" diario
- **Qué:** 5 min al día con `oraciones.html` en modo Repetición (velocidad 0.7–0.8, pausa 1.5×) sobre las frases del tema de la semana, o con un **set predefinido por semana** que el profesor genera una vez y el plan enlaza (`oraciones.html?set=a1-semana1`, requiere admitir sets compartidos).
- **Evidencia:** Hamada (2018, *RELC Journal*): el shadowing mejora el procesamiento *bottom-up* (reconocimiento de palabras), con más efecto en niveles bajos; recomienda empezar con shadowing para comprensión. Su efecto en la pronunciación segmental no es concluyente, pero los alumnos lo valoran como motivador.
- **Esfuerzo:** bajo si se usan sets locales; medio si hay que compartirlos (Supabase).

### 4.6 Dictado / Lückendiktat (nuevo modo, Hören + Schreiben)
- **Qué:** se oye una frase A1 (TTS) y se escribe entera, o solo las palabras que faltan (las funcionales: *ich, nicht, den, ein, mit*). Corrección carácter a carácter con diff visual. Puede ser un modo de `oraciones.html` (ya tiene frases, TTS y velocidad) o un modo "✍️ Dictado" del quiz con frases de ejemplo.
- **Evidencia:** Field (2008): el dictado (no la *dictée* tradicional) es el trabajo remedial de comprensión más eficaz para la segmentación. Siegel & Siegel encuentran mejoras en comprensión con actividades *bottom-up*. La transcripción de palabras funcionales átonas es el mejor predictor de la comprensión auditiva.
- **Esfuerzo:** medio (6–10 h).

### 4.7 Discriminación de sonidos (pares mínimos) en `aussprache.html`
- **Qué:** un minijuego "¿Qué oyes?": *Bahn/Bann, schon/schön, Mutter/Mütter, lesen/lösen, Kuchen/Küchen, ich/isch*. Se oye una palabra y se elige entre 2. Se puede añadir un modo "lee y graba", con Whisper como comprobación de inteligibilidad.
- **Evidencia:** el entrenamiento perceptivo con alta variabilidad mejora tanto la percepción como la producción. La instrucción explícita de pronunciación mejora el procesamiento *bottom-up* en principiantes (J. of Second Language Pronunciation, 2024).
- **Esfuerzo:** medio (contenido + 4–6 h).

### 4.8 Hören A1 con formato de examen (sustituto de la herramienta que falta)
- **Qué:** reutilizar el generador de Leseverstehen A1 (Modo B, `reading_texts`) para generar **Hörtexte**: 6 minidiálogos con pregunta de 3 opciones (Teil 1, se oyen 2 veces), 4 anuncios con richtig/falsch (Teil 2, se oyen 1 vez) y 5 mensajes de contestador con 3 opciones (Teil 3, 2 veces). El texto se oculta y se reproduce con TTS (`/api/tts` para alternar voces de hombre y mujer en diálogos). La transcripción se muestra al terminar.
- **Evidencia:** formato oficial Goethe A1 (Hören, unos 20 min, 3 Teile). Sin práctica de formato, el alumno pierde puntos por la tarea, no por la lengua.
- **Esfuerzo:** alto (2–3 días), pero es la carencia más grande del proyecto en todos los niveles.

### 4.9 Formular (Schreiben Teil 1) y tarea formal en `escritura.html`
- **Qué:** tipo `formular`: un texto breve con los datos de una persona más un formulario de 5 campos para rellenar (corrección local, sin IA). Tipo `email-formal`: "Sehr geehrte Damen und Herren…" (escuela, hotel). Añadir el toggle "Ver consigna en español" y "Ver texto modelo" *antes* de escribir.
- **Evidencia:** formato oficial (Schreiben = Formular + mensaje breve). Los textos modelo y las plantillas reducen la carga cognitiva en tareas complejas (*worked-example effect*, Sweller).
- **Esfuerzo:** medio (4–8 h).

### 4.10 Input comprensible: historias A1 graduadas con audio
- **Qué:** usar `lectura veloz.html?modo=mitexto&level=A1&lista=<tema de la semana>` (ya existe para B1+) con un texto de 80–150 palabras, TTS sincronizado a 0.8× y, como novedad, pulsar una palabra para ver su traducción y añadirla a la lista personal. Idealmente, una *historia serializada* (un mismo personaje cada semana, como Nico) para generar enganche narrativo.
- **Evidencia:** la comprensión requiere un 95–98 % de cobertura léxica (Nation 2006; Hu & Nation). Por eso los textos deben generarse **desde las palabras ya desbloqueadas** en el quiz, no solo desde la lista. La lectura con audio simultáneo (*reading-while-listening*) mejora la comprensión y la adquisición incidental en niveles bajos.
- **Esfuerzo:** bajo para enlazarlo en el plan; medio si se añade "solo palabras conocidas" al prompt.

### 4.11 Intercalado gramatical en lugar de bloques
- **Qué:** sustituir las 3 fichas diarias por **1 regla nueva + un mini-quiz mixto de 5 ítems** con las reglas vistas (usar el "Mixto" del Modo Examen limitado a las reglas ya introducidas, o encadenar "Practicar").
- **Evidencia:** Nakata & Suzuki (2019, *MLJ*): mezclar ejercicios de gramática mejora la retención a largo plazo frente a la práctica en bloques. Karpicke & Roediger (2008): la recuperación, y no el reestudio, consolida, y los alumnos no lo perciben (de ahí que el plan deba *obligar* a practicar y no a releer).
- **Esfuerzo:** bajo en `plan.js` (cambiar los enlaces); medio si se añade a `gramatica.js` un parámetro `?mix=a1-01,a1-03,…`.

### 4.12 "Kann-Beschreibungen" y el pre-test como motor de motivación
- **Qué:** cada semana arranca con un objetivo de acción ("Puedo presentarme, deletrear mi nombre y dar mi número") y termina con una autoevaluación en `plan.html`. Un mini-diagnóstico el día 1 (5 min: 10 palabras + presentación grabada *sin nota*) se compara el día 30 (grabación del antes y el después).
- **Evidencia:** los datos de Duolingo (de primera mano) indican que bajar la barrera del hábito diario pesa más que la cantidad aprendida al principio: la retención a 7 días sube un 14 % con mecánicas de racha. Según el estudio del INSEAD, poder "reparar" una racha rota reduce la desmotivación tras romperla. La teoría de la autodeterminación sostiene que la percepción de competencia, que se alimenta de progreso visible, predice la persistencia.
- **Esfuerzo:** medio (`plan.html` + `plan.js`).

---

## 5. Propuesta de plan A1 rediseñado (estructura semanal)

### Principios
- **40 min al día de media** (25 los días ligeros, 50 los fuertes), con una **"versión mínima de 10 min"** marcada en cada día para salvar la racha.
- **Orden fijo dentro del día: escuchar → entender → repetir → practicar → producir.**
- **Una regla nueva por día** como máximo, siempre con "Practicar" (recuperación), y repaso intercalado D+1, D+3 y D+7.
- **Un tema comunicativo por semana**, alineado con los temas de Sprechen Teil 2 y con las listas `tema:` de `DataA1.json`.
- **Clase en vivo:** el día anterior a la clase, input y vocabulario; el día de clase, tarea ligera; el día siguiente, práctica de lo visto en clase.
- **Sin nota numérica hasta la semana 3**: solo feedback formativo. Los simulacros, con nota.

### Plantilla diaria (unos 40 min)
| Bloque | Min | App |
|---|---|---|
| 1. Calentamiento SRS (repaso del día) | 5 | `A1.html` (modo SRS) |
| 2. Input: escuchar/leer el texto o el diálogo del tema | 7 | `lectura veloz.html?modo=mitexto&level=A1&lista=tema…` o `chat-voz` (escuchar) |
| 3. Palabras nuevas del tema (bloque de 10, con audio) | 7 | `A1.html?set=tema: …` |
| 4. Shadowing de 5–8 chunks | 5 | `oraciones.html` (Repetición) |
| 5. Gramática: 1 regla con Practicar, o un mix intercalado | 8 | `gramatica.html#…` + Practicar / `kasus` |
| 6. Producción breve (alterna escribir y hablar) | 8 | `escritura` / `mundliche` / `chat-voz` |

### Mapa semanal
| Semana | Tema comunicativo (Kann…) | Gramática (1 por día, repaso intercalado) | Vocabulario | Producción / formato examen | Especial |
|---|---|---|---|---|---|
| **0 (días 1–2)** | Sonidos, alfabeto, números 0–100, saludos | — (solo `a1-02` pronombres y `a1-03` sein/haben como chunks: *ich bin, ich habe*) | `expresiones` (saludos), números de `esenciales` | Deletrear el nombre, decir el teléfono (sin nota) | `aussprache.html` (vocales, Umlaute, ch, ei/ie), pre-test grabado |
| **1 (días 3–7)** | Presentarse y presentar a otros: nombre, país, ciudad, idiomas, profesión | a1-04 presente regular, a1-07 W-Fragen, a1-08 V2, a1-01 artículos (con color) | `tema: datos personales`, `tema: trabajo`, países/idiomas | Mündliche Teil 1 (con Redemittel A1 y modelo *antes*); Formular | Día 7 = recuperación + Kann-check |
| **2 (días 8–14)** | Comer, beber, comprar: *Ich möchte…, Was kostet…?* | a1-10 ein/kein, a1-05 nicht/kein, a1-06 Akkusativ, a1-09 plurales, **(nuevo) möchte/können como chunk** | `tema: comida y bebida`, `tema: ropa y compras`, precios | `chat-voz` (roleplay café/supermercado), SMS/E-Mail informal | Kasus Nom/Akk desde el día 11; día 14 = recuperación + mini-simulacro Lesen Teil 1 |
| **3 (días 15–21)** | Rutina, hora y citas: *Um wie viel Uhr…?, Am Montag…* | a1-15 preposiciones temporales, a1-20 separables (*aufstehen, anrufen*), a1-11 Vokalwechsel, a1-12 posesivos (familia), **(nuevo) Uhrzeit** | `tema: hora y calendario`, `tema: tiempo libre`, `verbos separables` | Mündliche Teil 2 (tarjetas), e-mail formal (cita) | Dictado diario de 3 frases; día 21 = recuperación + Hören Teil 1 |
| **4 (días 22–28)** | Ciudad, vivienda, transporte, pedir y reaccionar | a1-21 imperativo, a1-14 pronombres Akk/Dat, a1-13 welch-/dies-, a1-16 und/aber/denn, **(nuevo) in/an/mit + Dat como chunks** (*mit dem Bus, in der Stadt*) | `tema: transporte`, `tema: vivienda`, `palabras funcionales` | Mündliche Teil 3 (pedir/reaccionar) | Komposita, Genusregeln y Zusammengesetzte Verben solo como "consejos" en el quiz, no como lección |
| **5 (días 29–30)** | Simulacro completo | Mix de todas las reglas (Modo Examen A1) | SRS completo | **Día 29:** Hören + Lesen (Comprensión A1 con tiempo) + Schreiben (Formular + mensaje). **Día 30:** Sprechen, los 3 Teile | Comparar la grabación del día 1 con la del día 30 |

Cada "día de recuperación" (7, 14, 21) contiene: tareas no abiertas de la semana (el plan ya guarda marcas `plan_opened`), repaso SRS y una actividad lúdica (chat-voz libre).

---

## 6. Recomendaciones priorizadas

| Prioridad | Recomendación | Esfuerzo | Archivo(s) |
|---|---|---|---|
| **Alta** | Rediseñar `PLANS.a1` según §5: 1 regla/día, tema semanal, input diario, listas `tema:`, días de recuperación, simulacro de 4 módulos, pre-test | 1 día (solo datos) + reajustar `clases-a1.js` (otro día) | `plan.js`, `teacher/clases-a1.js`, `docs/apps/plan.md` |
| **Alta** | Añadir a cada día A1 una tarea de input: `lectura veloz.html?modo=mitexto&level=A1&lista=…` como hace B1+. Comprensión A1 con "Modo examen" desactivado por defecto en A1 | 1–2 h | `plan.js`, `lectura veloz.html` (por defecto de `comp_exam` según nivel) |
| **Alta** | Audio automático en el feedback del quiz + dirección 🎧 audio → ES | 2 h | `shared-game.js` |
| **Alta** | SRS: actualizar solo la primera respuesta del día por palabra; *ease* hacia arriba en producción; reconocimiento con menos peso | 3–4 h | `shared-game.js` (`updateSRSCard`, `processAnswer`) |
| **Alta** | Redemittel A1 para los 3 Teile + modelo escuchable *antes* de grabar en A1 + sin nota numérica en las semanas 1–2 (flag `formativo`) | 4–6 h | `redemittel-data.js`, `mundliche.html` |
| **Alta** | Consigna en español (toggle) + texto modelo previo en A1/A2 | 3 h | `escritura.html`, `mundliche.html` |
| **Media** | Ampliar el temario A1: `möchten/können` (modales básicos), Uhrzeit/números, preposiciones locales + `mit` (Dativ como chunk), Perfekt receptivo de sein/haben + 10 verbos. Bajar `Komposita`/`Zusammengesetzte Verben` a "consejos" | 1–2 días (contenido) | `grammar-data-a1.js`, `gramaticaA1.html`, `clases-a1.js`, `reformulaciones-data.json` |
| **Media** | Género con color en todo el quiz + juego der/die/das + artículo exacto en modo escritura | 4–6 h | `shared-game.js`, `styles.css` |
| **Media** | Tipos `formular` y `email-formal` en A1; quitar "Perfekt" del *guia* A1 o enseñarlo | 4–8 h | `escritura.html`, `api/_writing.js` (si valida tipos) |
| **Media** | Set de chunks/frases útiles A1 en `DataA1.json` (`tema: frases útiles`) + shadowing en `oraciones.html` (y en A1, limitar las reglas asignadas a las ya vistas) | 3–5 h | `DataA1.json` (+ `seed-word-lists.js`), `api/_sentences.js` |
| **Media** | Sincronizar el plan con las clases: fecha de inicio en `plan.html` y aviso "tu clase del martes trata X, prepara el día N" | 4–6 h | `plan.html`, `teacher/index.html` |
| **Media** | Incluir `chat-voz.html` (escenarios A1) y `aussprache.html` en el plan | 30 min | `plan.js` |
| **Baja** | Dictado / Lückendiktat | 6–10 h | `oraciones.js` o `shared-game.js` |
| **Baja** | Pares mínimos en `aussprache.html` | 4–6 h + contenido | `aussprache-data.js`, `aussprache.js` |
| **Baja** | Herramienta Hören con formato Goethe (3 Teile) | 2–3 días | `lectura veloz.html` (nueva actividad), `api/_reading-topics.js`, `api/chat.js` |
| **Baja** | Kann-Beschreibungen por semana + protector de racha + racha visible en `plan.html` | 4–6 h | `plan.html`, `plan.js`, `auth.js` |
| **Baja** | Kasus A1: solo Nom/Akk hasta la semana 3; Dativ solo con pronombres | 1 h | `plan.js` (parámetros del enlace) |
| **Baja** | Revisar los ítems de `reformulaciones-data.json` A1 que salen del nivel (Dativ en a1-03, Akk en a1-01) y sustituir en A1 la Umformung por drills de sustitución | 2–3 h | `reformulaciones-data.json`, `scripts/seed-reformulaciones.js` |

**Detalle técnico (una línea):** `processAnswer()` registra el SRS también en Repetición/Juego con palabras repetidas en la misma sesión, lo que distorsiona `srs_progress`, que a su vez alimenta el Sprint de `lectura veloz.html` (`reps >= 2`).

---

## 7. Fuentes

- Goethe-Institut, Start Deutsch 1 (información del examen): https://www.goethe.de/ins/de/de/prf/gzsd1.cfm
- Goethe-Institut, Durchführungsbestimmungen A1 Start Deutsch 1 (65 min escritos: Hören ~20, Lesen 25, Schreiben 20): https://www.goethe.de/pro/relaunch/prf/ro/Durchfuehrungsbestimmungen_A1_Start_Deutsch_1.pdf
- Goethe-Institut, Übungssatz 01 A1 SD1: https://www.goethe.de/pro/relaunch/prf/materialien/A1_sd1/sd_1_uebungssatz01.pdf
- Goethe-Institut, Prüfungsziele/Testbeschreibung A1 SD1: https://goethe.de/pro/relaunch/prf/et/Pruefungsziele_Testbeschreibung_A1_SD1.pdf
- Goethe-Institut, Wortliste A1 SD1 (~650 entradas, la mitad activas): https://www.goethe.de/pro/relaunch/prf/ca/A1_SD1_Wortliste_02.pdf
- Cepeda, Vul, Rohrer, Wixted & Pashler (2008), Spacing effects in learning: a temporal ridgeline of optimal retention, *Psychological Science*: https://pubmed.ncbi.nlm.nih.gov/19076480/ · PDF: https://www.evullab.org/pdf/CepedaVulRohrerWixtedPashler-PS-2008.pdf
- Karpicke & Roediger (2008), The critical importance of retrieval for learning, *Science*: https://pubmed.ncbi.nlm.nih.gov/18276894/
- Nakata (2017), Does repeated practice make perfect? Within-session repeated retrieval, *SSLA*: https://www.cambridge.org/core/journals/studies-in-second-language-acquisition/article/does-repeated-practice-make-perfect-the-effects-of-withinsession-repeated-retrieval-on-second-language-vocabulary-learning/F14BA8A576CD2563D14CEA46E35D842E
- Nakata (2015), Effects of expanding and equal spacing on L2 vocabulary learning, *SSLA*: https://resolve.cambridge.org/core/journals/studies-in-second-language-acquisition/article/effects-of-expanding-and-equal-spacing-on-second-language-vocabulary-learning/D1D796306985C52F9BE7A1200AC50DB9
- Nakata & Webb, Does studying vocabulary in smaller sets increase learning?, *SSLA*: https://www.cambridge.org/core/journals/studies-in-second-language-acquisition/article/does-studying-vocabulary-in-smaller-sets-increase-learning/E17B75ABAE1300734AF014C363D59FBC
- Nakata & Suzuki (2019), Mixing grammar exercises facilitates long-term retention, *Modern Language Journal* 103(3), DOI 10.1111/modl.12581
- Suzuki (2021?), Dynamic interplay between practice type and practice schedule, *SSLA*: https://www.cambridge.org/core/journals/studies-in-second-language-acquisition/article/dynamic-interplay-between-practice-type-and-practice-schedule-in-a-second-language/C01D682D82EDBD00AF29965FCA57BAF3
- Hamada (2018), Shadowing: What is it? How to use it. Where will it go?, *RELC Journal*: https://journals.sagepub.com/doi/10.1177/0033688218771380
- Revisión sistemática sobre shadowing y pronunciación (Oxford ORA): https://ora.ox.ac.uk/objects/uuid:3104cae1-3a6b-400a-b173-de44384238d2
- Field / Siegel & Siegel, procesamiento bottom-up y dictado (síntesis CATESOL): https://escholarship.org/content/qt91c921b9/qt91c921b9.pdf
- Pronunciación explícita y procesamiento bottom-up en principiantes, *J. of Second Language Pronunciation* (2024): https://www.benjamins.com/catalog/jslp.23052.kis
- Boers et al. / revisión de estudios de intervención sobre secuencias formulaicas, *ARAL*: https://www.cambridge.org/core/journals/annual-review-of-applied-linguistics/article/experimental-and-intervention-studies-on-formulaic-sequences-in-a-second-language/A2ACDF54604CFAC4443240748360C403
- Procesamiento de chunks en principiantes, IRAL (2022): https://www.degruyterbrill.com/document/doi/10.1515/iral-2022-0005/html
- Nation (2006), How large a vocabulary is needed for reading and listening?: https://www.wgtn.ac.nz/__data/assets/pdf_file/0018/1626120/2006-How-large-a-vocab.pdf
- McQuillan, cobertura léxica y lectura libre: https://files.eric.ed.gov/fulltext/EJ1098660.pdf (ver también https://core.ac.uk/download/323110087.pdf)
- Duolingo, How streaks keep learners committed (datos propios: +14 % de retención a 7 días): https://making.duolingo.com/how-streaks-keep-duolingo-learners-committed-to-their-language-goals · https://blog.duolingo.com/improving-the-streak
- INSEAD, rachas y reparación de rachas: https://knowledge.insead.edu/marketing/consumer-streaks-are-motivating-key-keeping-them-alive
- Hueber, *Menschen A1* (modales en L17/L18/L21; L1 "Hallo! Ich bin Nicole"): https://www.hueber.de/media/36/Loesungsschluessel_Menschen_AB_A1-1.pdf
- DW *Nicos Weg* (estructura de lecciones cortas en vídeo + ejercicios; reseña): https://copycatcafe.com/blog/dw-learn-german-review · resumen gramatical: https://www.scribd.com/document/552492695/grammar-overview-nicos-weg-a1
- Lingoda, temario A1 (modales *können/mögen/müssen*, preposiciones de lugar en A1): https://www.lingoda.com/blog/en/german-a1-syllabus/
- Goethe-Institut, A1 Panorama, descripción de contenidos: https://www.goethe.de/resources/files/pdf315/a1-panorama---description-of-course-content.pdf

*Nota sobre las fuentes:* las cifras de Duolingo son de la propia empresa y no están verificadas de forma independiente. Para Nakata & Suzuki (2019) y Hamada (2018) se usaron resúmenes secundarios y el abstract. La estructura detallada de los Teile de Hören/Lesen/Sprechen A1 procede de la descripción oficial del examen (el PDF del Übungssatz está cifrado y no se pudo extraer su texto).
