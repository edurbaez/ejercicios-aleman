# Revisión lingüística del contenido A1 (DaF para hispanohablantes)

Fecha: 2026-11-29 · Revisión de solo lectura, sin cambios en el repo.
Perfil de referencia: principiante absoluto, hispanohablante. Marco: Goethe-Zertifikat A1 / Start Deutsch 1 (SD1). El inventario gramatical y la Wortliste oficiales se han leído directamente de los PDF de goethe.de (ver §6).

Archivos revisados: `DataA1.json`, `grammar-data-a1.js`, `plan.js` (`a1`), `teacher/clases-a1.js`, `aussprache-data.js`, `redemittel-data.js`, `reformulaciones-data.json` (A1), `api/_kasus.js`, `api/_practice.js`, `api/_reading-topics.js`, y las especificaciones A1 de `escritura.html` y `mundliche.html`.

---

## 0. Diagnóstico general

- **El vocabulario está bien.** `DataA1.json` cubre aproximadamente el 90 % de las ~650 entradas principales de la Wortliste SD1. Las traducciones son, en general, correctas.
  - Falla la **Wortgruppenliste**: números del 11 al 99, ordinales, Uhrzeit (halb/Viertel), países y nacionalidades.
  - Faltan varias fórmulas comunicativas clave.
  - No hay **plurales**.
- **La gramática A1 tiene un desfase de nivel respecto a Goethe.** Faltan en A1 cosas que el inventario SD1 sí pide (Modalverben, möchte, Perfekt de verbos seleccionados, war/hatte, artículo en Dativ, preposiciones locales, Entscheidungsfrage, es gibt). Están todas en A2 (`grammar-data-a2.js`). En cambio, A1 incluye contenido menos prioritario (Komposita, Zusammengesetzte Verben, Genusregeln como regla aparte).
- **Hay 4–5 errores de contenido** en la explicación gramatical y en las fichas del profesor (ver §1).
- **El banco de reformulaciones A1 (a1-03, a1-04, a1-05) es el material de peor calidad.** Enseña posiciones incorrectas de *nicht*, colocaciones no idiomáticas y transformaciones sin sentido, y tiene un error ortográfico de español repetido 20 veces.
- **El plan de 30 días es demasiado denso** para un principiante absoluto: 21 reglas en 7 días.
  - Sin Hören ni Lesen.
  - Sin Schreiben Teil 1 (Formular).
  - Sin pronunciación.
  - No usa las listas temáticas del quiz.
- **`redemittel-data.js` no tiene entrada A1.**

---

## 1. Errores concretos (archivo:línea — actual → corregido)

### 1.1 `grammar-data-a1.js`

| Línea | Actual | Corregido / motivo |
|---|---|---|
| 31 | `Sie sind Lehrerin. / Sie sind Lehrer.` → «Ella es profesora. / Ustedes son profesores.» | **Error.** «Ella es profesora» es `Sie ist Lehrerin.` Con *sind* solo cabe «ellos/ellas» o «usted(es)». Propuesta: `{ de: 'Sie ist Lehrerin. / Sie sind Lehrer.', es: 'Ella es profesora. / Ellos son (o usted es) profesor(es).' }` |
| 228 | «im es la contracción de in + dem (dativo neutro): por eso se usa con meses y estaciones (neutros). am … días (también neutros/masculinos)» | **Error.** Los meses, las estaciones y los días son **masculinos** (der Januar, der Winter, der Montag). *dem* es dativo masculino **y** neutro. Corregir: «im = in + dem (dativo masc./neutro); meses y estaciones son masculinos → im Januar. am = an + dem; los días son masculinos → am Montag.» Añadir también la excepción `in der Nacht` (frente a `am Abend`, `am Morgen`). |
| 212 | «wir, ihr(objeto) y du(dat.) coinciden parcialmente con formas ya conocidas…» | Frase confusa e inexacta: *dir* no coincide con nada. La trampa real para el alumno es que **ihr** es a la vez «vosotros» (Nom.), «a ella» (Dat.) y «su (de ella)» (posesivo). Reescribir: «uns/euch son iguales en Akk. y Dat. Cuidado: *ihr* = vosotros (Nom.) = a ella (Dat.) = su/de ella (posesivo).» |
| 273, 275, 282 | «sustantivo o adjetivo + verbo… la parte no verbal (Rad, spazieren, fern, kennen)» | *spazieren* y *kennen* **son verbos** (spazieren gehen y kennenlernen son verbo + verbo). Corregir: «sustantivo, adjetivo/adverbio **o verbo** + verbo»; «la primera parte (Rad, fern, spazieren, kennen)». |
| 280 | Ejemplo en Perfekt `Ich habe ihn … kennengelernt` | El Perfekt no está introducido en A1 (en este repo es a2-02). Usar `Ich lerne heute viele Leute kennen.` o marcarlo como «adelanto». |
| 41 | «auxiliares … Perfekt y **Plusquamperfekt**» | Fuera de nivel. Dejar solo «Perfekt (lo verás pronto)». |
| 71 | `keiner (fem. Gen./Dat.)` | Genitivo fuera de nivel, y la lista está incompleta. Para A1 basta con Nom./Akk. (+ Dat. *keinem/keiner/keinen* si se quiere). |
| 72 | «Nicht se coloca generalmente al final de la frase, antes del elemento que niega…» | Contradictorio. Mejor: «nicht va al final si niega toda la frase (Ich komme heute **nicht**); va **delante** de adjetivos, adverbios de modo y complementos con preposición (nicht gut, nicht nach Berlin).» |
| 103, 104 | `wer … wessen (Gen.)` | Genitivo fuera de nivel. SD1 pide wer/wen/wem/was. Quitar *wessen*. |
| 56 | Excepciones del presente regular | Falta *-chn/-tm/-gn* (rechnen → du rechnest, atmen, regnen → es regnet). Falta también **heißen → du heißt** como ejemplo de -ß (es el verbo más usado en A1). |
| 164 | Tabla de Vokalwechsel | Faltan verbos A1 de alta frecuencia que están en `DataA1.json`: **nehmen** (du nimmst, er nimmt — también cambia la consonante), **laufen** (au→äu: läufst), **helfen, treffen, vergessen, empfehlen** (e→i), y **wissen** (ich/er weiß), **werden** (du wirst, er wird), **mögen** (ich/er mag). |
| 320–323 | Imperativo «du: raíz sola» | Falta la excepción de raíz en -t/-d/-m/-n: **Warte! Arbeite! Öffne!** Falta también **sein**: Sei! / Seid! / Seien Sie! (solo se cita Sei). Conviene añadir «bitte» y su posición (Komm bitte!), que es el uso real en A1. |
| 247 | `Ich lerne Deutsch, und ich lerne Englisch.` | Ejemplo poco natural, con coma opcional y sujeto repetido. Mejor: `Ich lerne Deutsch und mein Bruder lernt Englisch.` |
| 291 | «colores **e idiomas** usados como sustantivo (das Rot, das Deutsch)» | Correcto, pero la tabla (línea 289) no menciona los idiomas. Añadir «das Deutsch, das Spanisch» a la fila. |
| 294 | `die Wohnung` → «el piso» | Variedad inconsistente: el quiz usa «el departamento». Ver §1.6. |

### 1.2 `teacher/clases-a1.js`

| Línea | Actual | Corregido / motivo |
|---|---|---|
| 26 | Práctica: `Ich sehe Sie oft.` (incorrecto) → `Ich sehe sie oft.` | **Las dos frases son correctas** («le veo a usted» / «la/los veo»). Es un falso error. Sustituir por `Kommen sie aus Spanien, Herr Ruiz?` → `Kommen Sie…` |
| 77 | «…"Das ist nicht gut", **"Ich komme nicht heute"**» | **Error.** Lo neutro es `Ich komme heute nicht.` *Nicht heute* solo funciona en contraste (… nicht heute, sondern morgen). |
| 37, 46, 49 | «tener hambre… el riesgo es usar sein por calco de "estoy con hambre"»; resumen: «aunque el español sugiera "estar"» | Ese ejemplo no ilustra una interferencia: el español también dice *tener* hambre. Las interferencias reales son: **edad** (*Ich habe 30 Jahre* → `Ich bin 30 Jahre alt`), **frío/calor** (*Ich habe kalt* → `Mir ist kalt`) y *tener razón* (`Recht haben`, que sí coincide). Cambiar la práctica a `Ich habe 25 Jahre.` → `Ich bin 25 Jahre alt.` |
| 41 | Práctica `Wir sind zwei Kinder` → `Wir haben zwei Kinder` | La frase «incorrecta» es gramatical (significa «somos dos niños»). Es ambigua como error. Usar `Ich bin ein Auto.` → `Ich habe ein Auto.`, o mejor el caso de la edad. |
| 213 | «wir, ihr y du(dat.)… reduce el esfuerzo a la mitad» | Mismo error que `grammar-data-a1.js:212`. |
| 226 | «"im" = in + dem (dativo neutro) → por eso se usa con meses» | Mismo error que `grammar-data-a1.js:228` (son masculinos). |
| 263, 270, 273 | «sustantivo o adjetivo + verbo… parte no verbal (… spazieren, kennen)» | Mismo error que en `grammar-data-a1.js:273`. |
| 293 | «"te llamo", no "te llam-o -o al final"» | Frase sin sentido. Mejor: «en español no partimos el verbo; en alemán `an|rufen` → Ich **rufe** dich **an**». |
| 319 | «"Sei ruhig!" (sé tranquilo)» | Calco. Mejor: «¡Cállate! / ¡Tranquilo!» |
| 236 | Práctica `…denn ich bin krank weil.` | Frase incorrecta artificial (nadie produce eso). Mejor: `…, weil ich bin krank.` → `…, weil ich krank bin.` (es el error real). |
| 177 | `Das sind meine Kind.` → `Das ist mein Kind.` | Aceptable, pero la corrección cambia el número. Alternativa más clara: `Das sind meine Kinder.` |

### 1.3 `reformulaciones-data.json` (banco A1, también sembrado en `reformulaciones_exercises`: hay que re-sembrar tras corregir)

| Línea | Actual | Corregido / motivo |
|---|---|---|
| 670–831 (20 ítems, a1-05) | Instrucción «**Nega** la …» | Error de español: **«Niega»** (imperativo de *negar*). Los 20 ítems de a1-05 lo tienen. |
| 715 | `Ich trinke nicht Wasser.` | **Incorrecto según la propia regla a1-05**: sustantivo sin artículo → `Ich trinke kein Wasser.` |
| 779 | `Ich sehe nicht den Film.` | Lo neutro es `Ich sehe den Film nicht.` La versión actual solo vale en contraste y enseña la posición equivocada. |
| 803 | `Ich mag nicht den Film.` | `Ich mag den Film nicht.` |
| a1-05 #3 | `Sie spielt nicht Fußball.` | Aceptable, pero debe aceptar también `Sie spielt kein Fußball.` (variante muy frecuente). |
| a1-05 #9, #10, #19 | «Niega **la acción** de comer usando kein» | Conceptualmente contradictorio: *kein* niega el sustantivo. Cambiar a «Niega el objeto (einen Apfel) con kein». |
| 346–507 (a1-03) | Transformaciones que cambian el significado o no son idiomáticas: 407 `Er ist beim Fußballspielen`, 439 `Du bist bei den Hausaufgaben`, 479 `Der Lehrer ist bei der Aufgabe`, 503 `Du bist bei der Musik`, `Sie haben Abendessen`, `Du hast Wasser`, `Ihr seid im Kino` (exige Wechselpräposition, A2) | **Reescribir el bloque entero.** Formato propuesto: completar con la forma correcta de sein/haben (`Ich ___ 30 Jahre alt.` → bin; `___ du Zeit?` → Hast), o cambiar el sujeto (`Ich bin müde.` → `Wir …` → `Wir sind müde.`). |
| 513 | `Ich spiele jeden Tag Sport.` | Calco (*Sport spielen* no es idiomático): `Ich mache jeden Tag Sport.` |
| 521 | `Du lernst deine Hausaufgaben.` | Colocación incorrecta (Hausaufgaben **machen**). |
| 529 | `Er macht das Bett` → `Er baut das Bett` | Cambia el significado (hacer la cama → construir la cama). |
| 609 | `Ich schließe die Tür zu.` | *zuschließen* = cerrar con llave. Lo que corresponde es `Ich schließe die Tür.` |
| a1-04 #4 | `Ihr putzt die Fenster sauber.` | Redundante: `Ihr putzt die Fenster.` |
| a1-04 #14 | `Er macht das Buch auf` → `Er liest das Buch` | Cambia el significado. |
| 508–669 (a1-04) | Bloque entero | Además, **no practica la regla** (terminaciones de presente): es sustitución léxica con verbos B1 (*erledigen*) y separables (a1-20). Reescribir con cambio de sujeto: `Ich lerne Deutsch.` → `Er …` → `Er lernt Deutsch.`, incluyendo -t/-d (arbeiten), -s/-ß (heißen, reisen) y Sie formal. |
| 174 y sig. (a1-02) | `Kommt aus Italien.` → solo Er/Sie | Faltan soluciones válidas: **ihr** (Ihr kommt…) y **es**. Lo mismo pasa con Geht, Lernt, Kocht, Schreibt, Spielt, Hört (#2, #4, #11, #13, #15, #17, #19). |
| 832–993 (a1-06) | `Der Hund spielt mit dem Ball` → «haz que el perro sea objeto directo» → `Das Kind sieht den Hund.` | Respuesta abierta e impredecible: no hay una solución deducible de la instrucción. Mejor: `Das ist der Hund.` → `Ich sehe ___` → `den Hund`. |
| a1-07 #2, #13, #16, #19 | `wem`, `wen`, `womit` | *womit* (wo-Kompositum) es A2/B1. *wem/wen* están en SD1 pero aún no se han enseñado en a1-07. |
| a1-08 #5 | `Mit dem Bus gehst du zur Schule.` | Más idiomático: `fährst`. |
| a1-08 #11 | `am liebsten` | Superlativo: a2-07 en este repo. |

### 1.4 `aussprache-data.js`

| Línea | Actual | Corregido / motivo |
|---|---|---|
| 78 | `M[ä]dchen` → `médjen` | La ä de *Mädchen* es **larga**: `méet-jen` (ˈmɛːtçən). Con la convención del propio archivo debería escribirse `méedjen`. |
| 3, 37, 40, 88, 155–158, 282, 311… | Se usa «j» a la vez para **h** (junt, jóite, jöören), para el **Ich-Laut** (ij, milj) y para el **Ach-Laut** (buuj) | Para un hablante de España, «junt» produce [xʊnt], con una *j* raspada que es incorrecta para la *h*. Solo funciona para hablantes con *j* aspirada (Caribe, Centroamérica, Colombia…). Recomendación: usar «**h**» con nota («h = aire suave, como al empañar un cristal») y reservar «j» para el Ach-Laut. Alternativa: marcar `ʝ`/`x`/`h` en una línea aparte. |
| 252 | «La r … **Nunca** vibra con la punta de la lengua» | Demasiado absoluto: la r alveolar es estándar regional (Baviera, Austria, Suiza) y se entiende sin problema. Mejor: «Lo más habitual es la r uvular; una r española **simple** (no la rr múltiple) también se entiende. Lo importante es la r vocalizada al final (§-er).» |
| 207–214 | s sonora delante de vocal | Correcto para el estándar del norte. Añadir que en el sur de Alemania, Austria y Suiza es sorda, para no desconcertar al alumno con audios de esas variedades. |
| 53–61 | «Vocal larga = doble o + h» | **Falta el caso más frecuente**: vocal larga en sílaba abierta o ante una sola consonante (Name, Tag, lesen, gut, Brot). Así como está, el alumno deduce que el resto de vocales son cortas. |
| 116 (sp/st) | No se menciona la epéntesis | Para hispanohablantes es *el* error típico: «**e**Sport», «**e**Straße», «**e**Schule». Añadir: «no pongas e- delante: Schpórt, no eschpórt». |
| 243–245 | `síng-en` | El guion sugiere pronunciar la g. Mejor `síŋen` o «sin-en, con la n de *tengo*». |

### 1.5 `DataA1.json` (traducciones mejorables)

| Línea | Actual | Corregido / motivo |
|---|---|---|
| 1768 | `der Abend` = «el anochecer» | *Abend* es «la tarde-noche / la noche (antes de dormir)», no el crepúsculo. Mejor: «la noche (de las 18 h a las 22 h aprox.)», coherente con «Guten Abend = Buenas noches (al llegar)» (línea 1044). |
| 895 | `böse` = «enojado» | El sentido principal es «malo / malvado». *Enfadado* se dice `böse auf jdn. sein` o `sauer`. Mejor: «malo, malvado / enfadado (con alguien)». |
| 86 | `es` = «ello (neutro)» | *Ello* casi no se usa como sujeto en español. Mejor: «él/ella/eso (sustantivo neutro); sujeto impersonal: *es regnet* = llueve». |
| 298 | `dürfen` = «tener permiso» | «poder (tener permiso)». En negación significa «no se puede / está prohibido» (Hier darf man nicht rauchen). |
| 933 | `gleich` = «igual» | Falta el uso A1 más frecuente: «enseguida» (Ich komme gleich). Mejor: «igual / enseguida». |
| 1634 | `die Stelle` = «la vacante» | «el puesto (de trabajo); el lugar». |
| 589/733 | `das Haar` = «el cabello» | En A1 se usa sobre todo en plural: `die Haare` («el pelo»). |
| 1100 | `Ich nehme...` = «Me llevo...» | En un restaurante: «Para mí… / Tomo…». Mejor: «Me llevo… / Para mí…». |
| 251 | `umziehen` en la lista «verbos» | Es **separable** (zieht … um). Moverlo a «verbos separables». Lo mismo con `spazieren gehen`, `Rad fahren` (263–264) si se quiere coherencia con a1-18. |
| 267/403 | `sich kümmern` = «ocuparse de» | Sin la preposición no es útil: `sich kümmern um + Akk.` Además es A2 en la Wortliste. |
| 1168–1171 | Posesivos: `mein, dein, unser, euer` | **Faltan `sein`, `ihr`, `Ihr`**, que son justo los críticos para hispanohablantes («su» = sein/ihr/Ihr). |
| 1196 | `kein` = «ningún / no (+ sustantivo)» | Correcto. Conviene añadir el ejemplo `Ich habe kein Auto` = «no tengo carro», porque *ningún* induce un calco raro. |

### 1.6 Coherencia de variedad del español (decisión del profesor)

El quiz usa léxico latinoamericano (carro, celular, departamento, papa, jugo, mesero, estufa, computadora, boleto, línea 1483 «el carro»…). Pero gramática y fichas usan **vosotros/os/venid/aprendéis** y también «coche» (`grammar-data-a1.js:76, 154`) y «piso» (`:294`, `aussprache-data.js:185`). Para un alumno latinoamericano, *vosotros* es pasivo. Hay que elegir una variedad (o mostrar «ihr = ustedes (informal) / vosotros») y unificar «coche/carro» y «piso/departamento». **Pregunta para el dueño: ¿alumnado latinoamericano o mixto?**

### 1.7 Fallos menores de etiqueta o comentario

- `plan.js:173` — comentario «consolidación de los **10** puntos gramaticales de A1»: son 21.
- `plan.js:224` / `teacher/clases-a1.js:361` — «Pronombres interrogativos: wer, wo, welcher **y dieser**»: *dieser* es demostrativo.
- `escritura.html:157` — guía A1: «Solo presente y **Perfekt básico**». Es coherente con Goethe, pero el Perfekt no se enseña en la gramática A1 del repo (está en a2-02).

---

## 2. Huecos de cobertura frente a Goethe A1 (Start Deutsch 1)

### 2.1 Gramática (inventario oficial SD1, Prüfungsziele pp. 101–105)

Lo que **SD1 pide en A1** y no tiene regla en `grammar-data-a1.js`:

| Estructura SD1 | Estado en el repo | Prioridad |
|---|---|---|
| **Modalverben en presente**: können, wollen, müssen, dürfen, sollen, möchten + Satzklammer | Solo en A2 (a2-01). **`api/_kasus.js:16` ya genera frases A1 con modales**, así que es incoherente con la gramática A1. | **Alta** |
| **möchte / hätte gern / würde gern** como bloques léxicos para pedir educadamente | Ausente como regla. «Ich hätte gern» está en el vocabulario, pero **falta «Ich möchte…»**. | **Alta** |
| **Entscheidungsfrage** (Ja/Nein-Frage, verbo en posición 1) + respuesta con **doch** | Ausente. a1-07 solo trata W-Fragen. | **Alta** |
| **Artículo en Dativ** (dem/der/dem/den -n) tras mit, bei, zu, aus, von, nach + contracciones zum/zur/beim/vom | Solo en A2 (a2-03/a2-05). Kasus A1 ya pide Dativ (`_kasus.js:10, 20`). | **Alta** |
| **Preposiciones locales**: in/auf/an + Dat (Wo?), in + Akk (Wohin?), nach/zu/aus/von con ciudades, países y personas | Solo en A2 (a2-14…16). Es básico en SD1 Hören/Lesen («in die Stadt fahren», «zur Schule», «bei Familie Müller»). | **Alta** |
| **es gibt + Akk.** | Ausente. | Media |
| **Perfekt de verbos seleccionados** (arbeiten, bleiben, essen, fahren, fragen, glauben, haben, lesen, lernen, machen, schlafen, sehen, passieren, trinken, verstehen) — al menos receptivo | Solo en A2. | Media |
| **Präteritum war / hatte** (1.ª y 3.ª persona) | Solo en A2 (a2-12). | Media |
| **Zahlwörter / Uhrzeit / Datum** (offiziell, inoffiziell, halb/Viertel; ordinales: am ersten Mai) | Ausente como regla y casi ausente en el vocabulario. Es la principal fuente de puntos en SD1 Hören. | **Alta** |
| **Nullartikel** (Ich esse gern Fleisch) | Mencionado de pasada en a1-10. | Baja |
| **gern / lieber** con verbo (Ich lese gern) | Ausente como regla. Superlativo en A2. | Media |
| **man**, **etwas/nichts/alles**, **welch-** como pronombre | Vocabulario sí, regla no. | Baja |
| Pronombre **sich/uns recíproco** (Wir sehen uns morgen) | Ausente. | Baja |
| **dann** como conector (posición 1) | Solo en A2 (a2-17). SD1 lo lista en A1. | Baja |
| Wortbildung: -in, -ung, -er, un-, -los | Parcial (a1-17, a1-19). | Baja |

### 2.2 Vocabulario (`DataA1.json` frente a la Wortliste SD1)

El comparador automático de cabeceras de la lista alfabética SD1 da ~60 entradas reales ausentes. Lo importante:

- **Números**: faltan **11–19, 21 (einundzwanzig), 30–90, Million**, y los **ordinales** (erste, zweite, dritte…). Solo están 0–10, 20, 100, 1000. **Prioridad alta.**
- **Uhrzeit**: `halb`, `Viertel`, `vor/nach` (con la hora), `morgens / mittags / abends / nachts`, `die Sekunde`, `Uhrzeit`.
- **Países, nacionalidades e idiomas**: no hay ninguno, salvo `Englisch` dentro de una frase. Faltan `Deutschland, Österreich, die Schweiz, Spanien` + el país del alumno, `der/die Deutsche`, `Spanier/-in`, `Deutsch, Spanisch`, `Europa`. **Imprescindible para el Teil 1 «Sich vorstellen».**
- **Puntos cardinales**: Norden, Süden, Osten, Westen. **Medidas**: Meter, Kilometer, Grad, Quadratmeter, Prozent.
- **Entradas de la lista alfabética ausentes** (selección): `die Nummer`, `zahlen`, `die Ansage`, `die Auskunft`, `die Aussage`, `der Teil`, `das Ergebnis`, `der Bogen / Antwortbogen`, `der Gruß`, `das Apartment`, `die Autobahn`, `die CD`, `der Doktor`, `das Feuer`, `die Führung`, `das Gewicht`, `international`, `Lieblings-` (Lieblingsessen), `meist-`, `die Ordnung` (**in Ordnung**), `der Schluss`, `tot / gestorben`, `die Zigarette`, `wehtun`, `(Auf) Wiederhören/Wiedersehen` como entradas sueltas.
- **Fórmulas comunicativas ausentes** (Sprechhandlungen SD1). Las más rentables para hispanohablantes:
  - `Es tut mir leid. / Entschuldigung, das tut mir leid.`
  - `Ich möchte …`
  - `Ich bin … von Beruf.`
  - `Wie schreibt man das?`
  - `Wie sagt man … auf Deutsch?`
  - `Was bedeutet …?`
  - `Noch einmal, bitte.`
  - `Zusammen oder getrennt?`
  - `Stimmt so.`
  - `Haben Sie …? / Gibt es hier …?`
  - `Ich suche …`
  - `Hast du am … Zeit?`
  - `Wann/Wo treffen wir uns?`
  - `Kann ich … ? / Darf ich …?`
  - `Ja, gern. / Nein, leider nicht.`
  - `In Ordnung.`
  - `(Das ist) schade!`
  - `Toll! / Super!`
  - `Einen Moment, bitte.`
  - `Hier ist … (al teléfono)`
  - `Bis später.`
  - `Ich habe Kopfschmerzen / Bauchschmerzen.`
  - `doch` (como respuesta)
- **Plurales**: ningún sustantivo trae plural. La Wortliste los da («der Tag, -e») y la propia regla a1-09 dice «aprende siempre artículo + singular + plural». Recomendación: añadir un campo o sufijo de plural en `de` (p. ej. `der Tag, -e`), o un `plural[]` paralelo si el motor no admite comas.
- **Femeninos**: la Wortliste los incluye implícitamente (Lehrer/-in). El quiz trae algunos (Lehrerin, Ärztin, Verkäuferin). Faltan Kollegin, Kundin, Studentin, Freundin (sí está), Nachbar/-in (ausente).

### 2.3 Destrezas y formatos de examen

- **Schreiben Teil 1 (Formular)**: rellenar 5 datos en un formulario. **Ausente** en `escritura.html:150–157` (solo hay sms/postal/email). Es el ítem más fácil de puntuar para un principiante.
- **Schreiben Teil 2**: SD1 incluye mensajes **semiformales** (a una escuela, un hotel, el casero: «Sehr geehrte Damen und Herren»). Los tres tipos A1 son `registro: 'informal'`. Falta al menos un tipo formal.
- **Hören** (Teil 1 Alltagsgespräche, Teil 2 Durchsagen, Teil 3 Telefonansagen): no hay herramienta, y el plan A1 no tiene ninguna sustitución (B1/C1 usan chat-voz como apaño).
- **Lesen**: `_reading-topics.js:84–100` replica bien los 3 Teile SD1 (Richtig/Falsch, emparejar webs, avisos), pero **el plan A1 nunca enlaza Lectura**.
- **Sprechen**: `mundliche.html` replica bien los 3 Teile SD1, incluido buchstabieren y un número en Teil 1. Pero **no hay Redemittel A1** (`redemittel-data.js` solo tiene B1 y C1). Propuesta mínima:
  - `vorstellung`: Name, Alter, Land, Wohnort, Sprachen, Beruf, Hobby + «Mein Name ist… Das schreibt man…».
  - `frage-antwort`: patrones W-Frage / Ja-Nein sobre la tarjeta (Thema: Einkaufen → «Was kaufst du gern?»).
  - `bitte-formulieren`: «Kannst du/Können Sie bitte…? · Gib mir bitte… · Ja, gern. / Hier, bitte. / Tut mir leid, …».

### 2.4 Listas temáticas no usadas

El plan solo rota las 5 listas base. Nunca enlaza `tema: comida y bebida`, `ropa y compras`, `transporte y viajes`, `datos personales`, `trabajo y servicios`, `clase`, `hora y calendario`, `vivienda` ni `tiempo libre`, que coinciden 1:1 con los Themen SD1 (Person, Wohnen, Essen/Trinken, Einkaufen, Reisen/Verkehr…).

---

## 3. Contenido fuera de nivel (A2+ dentro de A1)

- `grammar-data-a1.js:39–41`: Plusquamperfekt (B1).
- `:71`: kein en Genitivo. `:103–104`: *wessen* (Genitivo, B1).
- `:134`: Dativo plural -n (correcto como nota, pero el Dativ plural es A2).
- `:118`, `:244–245`, `:252`: subordinadas con *weil/dass/wenn* (A2, a2-20 en el repo). Correcto como aviso contrastivo, pero no deberían usarse en ejercicios A1.
- `:305` / `clases-a1.js:300`: **Infinitivo con zu** (`…dich anzurufen`): B1. Quitar la fila «Infinitivo» o reemplazarla por la forma con modal (`Ich muss dich anrufen`), que **sí** es A1.
- `:280`, `:312`: ejemplos en Perfekt sin haber introducido el Perfekt en A1.
- `reformulaciones-data.json`: *womit* (a1-07), *am liebsten* (a1-08), *erledigen* y *einschalten/ausschalten* (a1-04), Wechselpräpositionen implícitas (a1-03 #6).
- `clases-a1.js:336` y en general las **semanas 1–2**: 3 reglas nuevas al día para un principiante absoluto. No es exactamente «fuera de nivel», sino fuera de ritmo (ver §5).

Lo contrario, contenido A1 relegado a A2: Modalverben, Perfekt seleccionado, war/hatte, Dativ, preposiciones locales y temporales con Dativ, *dann* (ver §2.1).

---

## 4. Interferencias ES→DE que el material debería atacar

Las ya bien cubiertas son: género no traducible, pronombre sujeto obligatorio, wo/wohin/woher, V2, du/Sie, Satzklammer de separables y nicht/kein. Las que faltan o están débiles:

**Gramática y léxico**

1. **Edad con *sein***: *Ich habe 25 Jahre* → `Ich bin 25 Jahre alt.` (la ficha a1-03 usa un ejemplo que no es interferencia).
2. **Sensaciones con dativo**: *Ich habe kalt / Ich bin kalt* → `Mir ist kalt / warm`.
3. **Sujeto expletivo *es***: *Regnet / Ist kalt / Gibt einen Park* → `Es regnet`, `Es ist kalt`, `Es gibt einen Park`.
4. **«su» ambiguo**: el español tiene un solo *su*. El alemán distingue `sein` (de él), `ihr` (de ella/ellos) e `Ihr` (de usted). Falta en a1-12 y faltan `sein/ihr/Ihr` en el vocabulario.
5. **Posición de *nicht***: el español pone *no* delante del verbo (*Ich nicht komme*). El banco a1-05 refuerza el error con *nicht den Film*.
6. **kein frente a «no + sustantivo»**: *Ich habe nicht Zeit* → `keine Zeit`. Está bien en la teoría y mal en el banco (`Ich trinke nicht Wasser`).
7. **Ja/Nein-Frage con entonación española**: *Du kommst?* (orden SVO con entonación subida) → `Kommst du?` Y la respuesta **doch** a una pregunta negativa (no existe en español).
8. **Doble negación**: *Ich habe nicht nichts* / *Niemand kommt nicht* → `Ich habe nichts`.
9. **Artículo con profesiones**: *Ich bin ein Lehrer* → `Ich bin Lehrer.` Sin artículo, como en español, pero los alumnos con inglés lo calcan. Y al revés: *Ich trinke den Kaffee* (genérico, calco de «tomo **el** café») → `Ich trinke gern Kaffee` (Nullartikel).
10. **Hora y «a las»**: *Um die drei* / *Es ist die drei* → `um drei (Uhr)`. **halb drei = 2:30, no 3:30**: es el error clásico de los hispanohablantes.
11. **Números**: unidades antes que decenas (*einundzwanzig*). Los hispanohablantes escriben y oyen «zwanzigeins». También la confusión `zwei/drei`, `siebzehn/siebzig`. No hay material sobre esto.
12. **Stunde ≠ Uhr**: «¿Qué hora es?» → `Wie spät ist es / Wie viel Uhr ist es?`, no *Welche Stunde?*
13. **gustar**: *Mir gefällt Fußball spielen* / *Ich gefalle Pizza* → `Ich spiele gern Fußball`, `Ich mag Pizza`, `Die Pizza schmeckt mir`. Está la palabra *gefallen*, pero no la estructura inversa (sujeto = cosa).
14. **Verbos con Dativo que en español llevan OD**: helfen, danken (bien en a1-14). Añadir `gratulieren` y `gehören`, que están en el vocabulario.
15. **Mayúscula en sustantivos**: falta una regla o tip explícito (todos los sustantivos con mayúscula; los adjetivos de nacionalidad y los idiomas como adjetivo, no). Es el error ortográfico n.º 1 en el Schreiben A1.
16. **Falsos amigos A1**: `bekommen` ≠ convertirse; `also` ≠ también; `Rente` ≠ renta; `Gift` ≠ regalo; `aktuell` ≠ actual (en sentido de «real»); `Kollege`; `sensibel`; `Kompass`. Al menos *bekommen* y *also* deberían tener un tip, porque están en A1.

**Pronunciación** (`aussprache-data.js`)

17. **Cantidad vocálica** (Miete/Mitte, Staat/Stadt, Ofen/offen). Está cubierta en parte, pero falta la regla «vocal en sílaba abierta = larga».
18. **ö frente a o** (schön/schon) y **ü frente a u/i** (Tür/Tier, müde): falta practicarlo como pares mínimos, no solo describir el sonido.
19. **Ich-Laut sustituido por [ʃ]/[k]/[x]** (ich → *isch/ik/ij* raspado). Añadir el par Kirche/Kirsche.
20. **h aspirada inicial** y **Knacklaut** (glottal stop: *ein | Apfel*, no *einapfel*). El Knacklaut falta por completo.
21. **e-epéntesis ante s + consonante** (*eSport, eStraße, eSchule*). No está mencionada.
22. **Schwa** final y en -e/-el (bitte, Name) frente a «e» plena española. Solo está -en.
23. **b/w/v**: el español no distingue [b]/[v]. Están las tarjetas w y v, pero falta el par mínimo `Bein/Wein`.
24. **Oclusivas sordas aspiradas** p/t/k (Tee, Kaffee). El español no aspira, y sin aspiración el oyente alemán puede entender *d/g* (Tank/Dank).
25. **Acento de palabra**: falta una tarjeta «finales». En palabras germánicas la primera sílaba es tónica, y el prefijo separable siempre es tónico (AN-rufen) frente a be-/ver- átonos. En préstamos el acento es final (Universi-TÄT, Informa-TION). Hirschfeld recomienda priorizar lo suprasegmental (acento y ritmo).
26. **Melodía de frase**: descendente en W-Frage, ascendente en Ja/Nein-Frage.

---

## 5. Recomendaciones priorizadas

Las estimaciones de esfuerzo son orientativas: «h» son horas de edición o revisión por un profesor, sin incluir QA en navegador.

### Alta

1. **Corregir los errores de contenido de §1.1–1.2**: ejemplo «Sie sind Lehrerin», im/am «neutro», «Ich komme nicht heute», «Ich sehe Sie oft», *ihr* triple, a1-18 «no verbal», y Mädchen larga en §1.4. **Esfuerzo: 1 h.** Archivos: `grammar-data-a1.js`, `teacher/clases-a1.js`, `aussprache-data.js`, y transcripción a `gramaticaA1.html`, que es copia manual.
2. **Rehacer los bancos de reformulación a1-03, a1-04 y a1-05 y corregir a1-02 y a1-06** (§1.3), y luego **re-sembrar** `reformulaciones_exercises` (`scripts/seed-reformulaciones.js` solo inserta los que faltan: habrá que borrar las filas A1 antiguas). **Esfuerzo: 3–4 h** (60–100 ítems, generación guiada + revisión manual).
3. **Añadir al vocabulario la Wortgruppenliste SD1**: números 11–99 y ordinales, Uhrzeit, países/nacionalidades/idiomas, puntos cardinales; más `sein/ihr/Ihr`, `Ich möchte`, `Es tut mir leid` y las ~20 fórmulas de §2.2. Nueva lista sugerida: `tema: números y hora` y `tema: países y idiomas`. **Esfuerzo: 2 h.** No usar `generate-vocab.js`: el archivo es curado a mano.
4. **Reequilibrar el inventario gramatical A1 frente a SD1.** Opción mínima: añadir 4 reglas A1 nuevas, aprovechando el contenido A2 existente como base y dejando la profundización en A2:
   - (a) Modalverben + möchte + Satzklammer.
   - (b) Ja/Nein-Fragen + doch.
   - (c) Números, hora y fecha (ordinales, halb).
   - (d) Dativ básico tras mit/bei/zu/aus/von/nach + zum/zur, más in/nach/zu para lugares.
   - (opcional) es gibt; war/hatte como bloque léxico.

   Afecta a `grammar-data-a1.js`, `gramaticaA1.html`, `gramatica.js` (conteos 21→25), `plan.js`, `teacher/clases-a1.js`, docs, y la whitelist de `_practice.js`, que se construye sola desde el archivo. **Esfuerzo: 1 día.** *Pregunta para el dueño: ¿mantener la frontera A1/A2 actual (alineada con algún manual) o alinearse con Goethe SD1?*
5. **Desdensificar el plan A1**: no más de 1–2 reglas nuevas al día en la semana 1, empezando por «sich vorstellen» (sein, heißen, kommen aus, wohnen in, números). Añadir en las semanas 1–3:
   - `aussprache.html`
   - `lectura veloz.html` (Leseverstehen A1)
   - una tarea de Schreiben **Formular**
   - las listas temáticas por día (lunes Person, martes Essen…)
   - algún sustituto de Hören (chat-voz A1 con dictado de números y horas)

   **Esfuerzo: 3–4 h** (`plan.js` + `teacher/clases-a1.js`, que debe seguir alineado día a día).

### Media

6. **Escritura A1**: añadir el tipo `formular` (5 campos a partir de un texto) y un tipo `nachricht-formell` (registro semiformal). **Esfuerzo: 2–3 h** (`escritura.html` + `api/_writing.js` si valida tipos).
7. **Redemittel A1** para los 3 Teile de `mundliche.html` (§2.3). **Esfuerzo: 1 h** (`redemittel-data.js`). Comprobar que `mundliche.html` muestra el panel en A1.
8. **Ampliar a1-11 (Vokalwechsel)** con nehmen, laufen, helfen, treffen, wissen, werden, mögen. **Ampliar a1-21 (Imperativo)** con -e en -t/-d, sein completo y «bitte». **Ampliar a1-04** con heißen y -chn/-tm. **Esfuerzo: 1 h.**
9. **Aussprache**: añadir tarjetas de acento de palabra, Knacklaut, schwa, epéntesis sp/st y pares mínimos (o/ö, u/ü, i/ü, b/w, Kirche/Kirsche, Miete/Mitte). Replantear la «j» de la *h* (§1.4) y matizar la *r*. **Esfuerzo: 2 h.**
10. **Plurales en el vocabulario** (`der Tag, -e`): ~350 sustantivos. Requiere comprobar cómo `shared-game.js` compara las respuestas en Modo Escritura. **Esfuerzo: 3–4 h** de datos + ajuste del motor si se separa el plural en otro campo.
11. **Unificar la variedad del español** (§1.6). **Esfuerzo: 1–2 h** (buscar y reemplazar con criterio en 5 archivos), una vez tomada la decisión.
12. **`api/_practice.js:9`**: ampliar `LEVEL_TOPICS.A1` a los Themen SD1 (Person, Wohnen, Essen/Trinken, Einkaufen, Reisen/Verkehr, Freizeit, Arbeit, Termine/Uhrzeit). Añadir al prompt la restricción A1 explícita: «solo Präsens (salvo la regla), frases ≤ 8 palabras, vocabulario de la Goethe-Wortliste A1». Hoy solo dice «apropiado al nivel». **Esfuerzo: 15 min.**

### Baja

13. Quitar Plusquamperfekt, wessen, Genitivo de kein y zu-Infinitiv de A1 (§3). **Esfuerzo: 20 min.**
14. Retocar traducciones de §1.5 (Abend, böse, es, dürfen, gleich, Stelle, Haare, «Ich nehme…») y mover `umziehen` a separables. **Esfuerzo: 20 min.**
15. Corregir los comentarios y etiquetas de §1.7. **Esfuerzo: 5 min.**
16. Añadir un tip de mayúsculas en sustantivos y falsos amigos (bekommen, also) en a1-01 o en una regla «Ortografía». **Esfuerzo: 30 min.**

---

## 6. Fuentes consultadas

**Leídas en texto completo** (PDF descargados y extraídos):
- Goethe-Institut, *Start Deutsch 1 – Prüfungsziele, Testbeschreibung*: inventario de grammatik pp. 100–105, Themen p. 76, formato de Schreiben Teil 1 (Formular) y Teil 2: https://goethe.de/pro/relaunch/prf/et/Pruefungsziele_Testbeschreibung_A1_SD1.pdf
- Goethe-Institut, *Goethe-Zertifikat A1: Start Deutsch 1 – Wortliste*: Wortgruppenliste, ~650 entradas alfabéticas; comparada automáticamente con `DataA1.json`: https://www.goethe.de/pro/relaunch/prf/ca/A1_SD1_Wortliste_02.pdf

**Consultadas como referencia o resultado de búsqueda** (no leídas íntegras):
- Página de materiales de práctica de Goethe A1: https://www.goethe.de/de/spr/prf/ueb/pa1.html y el Übungssatz 01: https://www.goethe.de/pro/relaunch/prf/materialien/A1_sd1/sd_1_uebungssatz01.pdf
- ÖIF, *Rahmencurriculum A1* (referencia; el Perfekt de verbos seleccionados con haben/sein aparece en su matriz A1): https://www.integrationsfonds.at/fileadmin/user_upload/A1_Rahmencurriculum.pdf y https://www.integrationsfonds.at/fileadmin/user_upload/A1_OEIF-Einstufungsmatrix_modular.pdf
- BAMF / Goethe, *Rahmencurriculum für Integrationskurse* (solo índice visible en la búsqueda): https://www.goethe.de/resources/files/pdf209/rahmencurriculum-integrationskurs_20171.pdf
- S. Dahmen, *Aussprachetraining für spanischsprachige DaF-Lernende* (DLT Barcelona 2023): cantidad vocálica, o/ö, Ich-Laut → [ʃ, x, s, k], oclusivas no aspiradas, orientación a la grafía. Resumen de búsqueda; el enlace daba 404 al abrirlo: https://www.goethe.de/resources/files/pdf315/dahmen_aussprachetraining-fuer-spanischsprachige-daf-lernende_dlt-barcelona-2023.pdf
- U. Hirschfeld, *Workshop Kontrastive Phonologie Spanisch–Deutsch* (DLT Barcelona 2023): prioridad de lo suprasegmental (acento de palabra y frase, ritmo). Resumen de búsqueda; 404 al abrirlo: https://www.goethe.de/resources/files/pdf315/hirschfeld_workshop_kontrastive-phonologie-spanisch-deutsch_dlt-barcelona-20232023.pdf
- Universidad de Valladolid, TFG 2019 sobre el orden de constituyentes en aprendientes hispanohablantes de alemán: https://uvadoc.uva.es/bitstream/handle/10324/39631/TFG_F_2019_116.pdf?sequence=1

El resto de las interferencias de §4 (edad con *sein*, *Mir ist kalt*, *halb*, *doch*, números invertidos, epéntesis, falsos amigos) proceden de la práctica estándar de DaF para hispanohablantes, no de una fuente concreta consultada en esta sesión.
