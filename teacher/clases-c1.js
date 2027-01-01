window.TEACHER_CLASES = window.TEACHER_CLASES || {};

(function () {
  var RULES = {
    'c1-01': {
      intro: '"lassen + sich + Infinitivo" dice que algo se puede hacer, sin nombrar a nadie: "Das Problem lässt sich lösen". Encaja muy bien con el español "se puede resolver" o "tiene arreglo", y por eso es la primera alternativa a la pasiva que conviene automatizar: sustituye a "kann gelöst werden" con menos piezas. Las dos trampas son olvidar el "sich" y dejar el verbo en singular cuando el sujeto es plural, igual que en español se oye "se puede resolver los problemas".',
      practica: [
        { incorrecto: 'Das Problem lässt schnell lösen.', correcto: 'Das Problem lässt sich schnell lösen.' },
        { incorrecto: 'Diese Fragen lässt sich nicht so einfach beantworten.', correcto: 'Diese Fragen lassen sich nicht so einfach beantworten.' },
        { incorrecto: 'Der Fehler lässt sich leicht zu beheben.', correcto: 'Der Fehler lässt sich leicht beheben.' },
        { incorrecto: 'Das lässt sich nicht gemacht werden.', correcto: 'Das lässt sich nicht machen.' }
      ],
      pasos: [
        { titulo: '🟦 1. Tres maneras de decir lo mismo', texto: '', tabla: { headers: ['Estructura', 'Ejemplo', 'Registro'], rows: [['man kann + Inf.', 'Man kann den Fehler beheben.', 'neutro, hablado'], ['kann + Partizip II + werden', 'Der Fehler kann behoben werden.', 'neutro, escrito'], ['lässt sich + Inf.', 'Der Fehler lässt sich beheben.', 'conciso, culto']] } },
        { titulo: '🟩 2. El sujeto manda', texto: 'Lo que se puede hacer es el sujeto gramatical y concuerda con lassen: "Der Fehler lässt sich beheben" / "Die Fehler lassen sich beheben". El infinitivo va al final y sin "zu", porque lassen se comporta como un modal.' },
        { titulo: '🟧 3. No confundir con "mandar hacer"', texto: '"Er lässt sich die Haare schneiden" significa que se corta el pelo en la peluquería: el sujeto es una persona y encarga la acción. En "Das lässt sich machen" el sujeto es una cosa y el sentido es de posibilidad.' },
        { titulo: '🟨 4. Grados y tiempos', texto: 'El matiz se pone con un adverbio: "lässt sich leicht / kaum / nur schwer / nicht erklären". En pasado basta con el Präteritum: "Der Streit ließ sich nicht vermeiden".' },
        { titulo: '🟪 5. Para la clase', texto: 'Ronda rápida "Geht das?": el profesor lanza un problema ("Der Drucker ist kaputt", "Der Termin passt nicht", "Die Miete ist zu hoch") y cada alumno responde en menos de cinco segundos con "Das lässt sich (leicht / kaum / nicht) …": reparieren, verschieben, ändern.' }
      ],
      resumen: 'Cosa (sujeto) + lässt/lassen + sich + … + Infinitivo sin "zu" = se puede hacer. El "sich" es obligatorio y el verbo concuerda con el sujeto. Con una persona como sujeto suele significar "mandar hacer".'
    },
    'c1-02': {
      intro: '"sein + zu + Infinitivo" tiene forma activa y sentido pasivo: "Die Regeln sind zu beachten" = las reglas deben respetarse. Según el verbo y el contexto expresa obligación o posibilidad. El español conserva un pariente directo que ayuda mucho en clase: "es de esperar que…" = "es ist zu erwarten, dass…", "es de agradecer". Lo que no sirve es traducir "hay que" palabra por palabra, ni usar sein cuando el sujeto es la persona que actúa: para eso está "haben + zu".',
      practica: [
        { incorrecto: 'Der Antrag ist bis Freitag zu einreichen.', correcto: 'Der Antrag ist bis Freitag einzureichen.' },
        { incorrecto: 'Die Regeln ist zu beachten.', correcto: 'Die Regeln sind zu beachten.' },
        { incorrecto: 'Das Formular ist vollständig zu ausgefüllt werden.', correcto: 'Das Formular ist vollständig auszufüllen.' },
        { incorrecto: 'Ich bin heute bis acht Uhr zu arbeiten.', correcto: 'Ich habe heute bis acht Uhr zu arbeiten.' }
      ],
      pasos: [
        { titulo: '🟦 1. ¿Obligación o posibilidad?', texto: '', tabla: { headers: ['Señal', 'Lectura', 'Ejemplo'], rows: [['norma, plazo, instrucción', 'obligación (muss … werden)', 'Die Miete ist im Voraus zu zahlen.'], ['kaum, leicht, schwer, nicht', 'posibilidad (kann … werden)', 'Die Schrift ist kaum zu lesen.'], ['nicht + verbo de valoración', 'no conviene / no se debe', 'Diese Lösung ist nicht zu empfehlen.']] } },
        { titulo: '🟩 2. El "zu" se mete dentro del verbo separable', texto: 'einreichen → einzureichen, ausfüllen → auszufüllen, abgeben → abzugeben, todo en una palabra. Es el fallo más repetido, sobre todo al hablar.' },
        { titulo: '🟧 3. sein + zu frente a haben + zu', texto: 'Con sein, el sujeto recibe la acción: "Der Bericht ist zu schreiben". Con haben, el sujeto la realiza: "Ich habe einen Bericht zu schreiben" (tengo que escribir un informe).' },
        { titulo: '🟨 4. Comparación con lassen + sich', texto: '"Das lässt sich lösen" solo expresa posibilidad. "Das ist zu lösen" puede ser también una orden. Si el texto debe ser inequívoco, conviene elegir lassen + sich o un modal.' },
        { titulo: '🟪 5. Para la clase', texto: 'Por parejas, los alumnos redactan en tres minutos la "Hausordnung" de un edificio con cuatro normas ("Die Haustür ist nachts abzuschließen", "Fahrräder sind im Keller abzustellen"). Otra pareja las lee en voz alta y las traduce a la lengua hablada con "Man muss …".' }
      ],
      resumen: 'sein + zu + Infinitivo = pasiva con obligación ("muss … werden") o posibilidad ("kann … werden", sobre todo con kaum, leicht, schwer, nicht). Separables: einzureichen. Si el sujeto actúa: haben + zu.'
    },
    'c1-03': {
      intro: 'El Gerundivum convierte "sein + zu + Infinitivo" en un adjetivo delante del sustantivo: "das Problem, das zu lösen ist" → "das zu lösende Problem". El español dice algo parecido con "el problema a resolver" o "las tareas por hacer", pero siempre detrás del sustantivo y sin concordancia. En alemán va delante y se declina como cualquier adjetivo: ahí se concentran los errores. Es lengua escrita, de contratos, normas y textos técnicos; al alumno le basta con una o dos en una carta formal.',
      practica: [
        { incorrecto: 'das zu lösen Problem', correcto: 'das zu lösende Problem' },
        { incorrecto: 'die bis morgen zu erledigende Aufgaben', correcto: 'die bis morgen zu erledigenden Aufgaben' },
        { incorrecto: 'der bis Freitag zu einreichende Antrag', correcto: 'der bis Freitag einzureichende Antrag' },
        { incorrecto: 'ein nicht zu unterschätzende Risiko', correcto: 'ein nicht zu unterschätzendes Risiko' }
      ],
      pasos: [
        { titulo: '🟦 1. La escalera de la pasiva al adjetivo', texto: '', tabla: { headers: ['Paso', 'Ejemplo'], rows: [['Relativa con modal', 'die Rechnung, die bezahlt werden muss'], ['Relativa con sein + zu', 'die Rechnung, die zu bezahlen ist'], ['Gerundivum', 'die zu bezahlende Rechnung']] } },
        { titulo: '🟩 2. Formación: zu + Infinitivo + d + terminación', texto: 'zu lösen → zu lösend → "das zu lösende Problem", "ein zu lösendes Problem". En los separables el "zu" queda dentro: "die auszufüllenden Formulare".' },
        { titulo: '🟧 3. Obligación, salvo con kaum, leicht o schwer', texto: 'La lectura normal es de obligación: "die zu zahlende Miete" es la que hay que pagar. Con esos adverbios pasa a expresar posibilidad: "eine kaum zu lösende Aufgabe" es una tarea que casi no se puede resolver. Con nicht caben las dos lecturas: "ein nicht zu lösendes Problem" (no se puede) y "ein nicht zu unterschätzendes Risiko" (no se debe).' },
        { titulo: '🟨 4. Solo con verbos de acusativo', texto: 'Como el sentido es pasivo, el verbo tiene que admitir objeto directo: lösen, prüfen, bezahlen, beachten. Con verbos como helfen o ankommen no se puede formar.' },
        { titulo: '🟪 5. Para la clase', texto: 'Cadena de tres: el primero dice la versión con müssen ("Die Unterlagen müssen geprüft werden"), el segundo la pasa a sein + zu ("Die Unterlagen sind zu prüfen") y el tercero al Gerundivum ("die zu prüfenden Unterlagen"). Se rota para que todos pasen por el tercer puesto.' }
      ],
      resumen: 'artículo + (complementos) + zu + Infinitivo + d + terminación de adjetivo + sustantivo. Sentido pasivo de obligación; con kaum/leicht/schwer, de posibilidad; con nicht, según el verbo. Separables: einzureichend-. Registro escrito y formal.'
    },
    'c1-04': {
      intro: 'El atributo participial extendido mete toda una oración de relativo entre el artículo y el sustantivo: "das Gesetz, das von der Regierung beschlossen wurde" → "das von der Regierung beschlossene Gesetz". En español todo eso va detrás ("la ley aprobada por el gobierno"), así que el alumno tiene que leer esperando: ve el artículo y el sustantivo no llega. Para Lesen basta con reconocerlo rápido; para escribir, con uno bien declinado por texto.',
      practica: [
        { incorrecto: 'das beschlossene von der Regierung Gesetz', correcto: 'das von der Regierung beschlossene Gesetz' },
        { incorrecto: 'die seit Jahren diskutiert Frage', correcto: 'die seit Jahren diskutierte Frage' },
        { incorrecto: 'die in Berlin gewohnten Studierenden', correcto: 'die in Berlin wohnenden Studierenden' },
        { incorrecto: 'ein in Deutschland hergestellte Produkt', correcto: 'ein in Deutschland hergestelltes Produkt' }
      ],
      pasos: [
        { titulo: '🟦 1. Partizip I o Partizip II', texto: '', tabla: { headers: ['Participio', 'Qué expresa', 'Relativa', 'Atributo'], rows: [['Partizip II', 'pasivo, resultado', 'der Bericht, der gestern veröffentlicht wurde', 'der gestern veröffentlichte Bericht'], ['Partizip II (verbos con sein)', 'activo, ya terminado', 'der Zug, der verspätet angekommen ist', 'der verspätet angekommene Zug'], ['Partizip I', 'activo, en curso', 'die Preise, die ständig steigen', 'die ständig steigenden Preise']] } },
        { titulo: '🟩 2. Producir en cuatro movimientos', texto: 'Relativa → fuera el pronombre relativo y el auxiliar → verbo al participio que corresponda → todo entre artículo y sustantivo, con el participio declinado justo antes del sustantivo.' },
        { titulo: '🟧 3. Leer: artículo, salto, sustantivo', texto: 'El artículo anuncia género y caso. Se salta hasta el sustantivo que encaja y después se lee lo de en medio. La señal de alarma son dos piezas que no deberían ir juntas: "die in …", "das von …", "der auf …".' },
        { titulo: '🟨 4. El artículo es el del sustantivo final', texto: 'En "das von der Regierung beschlossene Gesetz", "das" pertenece a Gesetz y "der" a Regierung. Quien declina según la palabra más cercana pierde la concordancia.' },
        { titulo: '🟪 5. Para la clase', texto: 'La maleta: se parte de "das Gesetz" y cada alumno añade una pieza repitiendo todo lo anterior: "das beschlossene Gesetz" → "das von der Regierung beschlossene Gesetz" → "das gestern von der Regierung beschlossene Gesetz". Al final alguien la deshace en una relativa.' }
      ],
      resumen: 'artículo + complementos + participio declinado + sustantivo = relativa comprimida. Partizip II para lo pasivo o terminado, Partizip I para lo activo en curso. Al leer: del artículo se salta al sustantivo y luego se vuelve atrás.'
    },
    'c1-05': {
      intro: 'Con "hätte + Infinitivo + modal" se juzga el pasado: lo que se pudo, se debió o convenía hacer y no se hizo. El español reparte la misma idea entre "deberías haberme llamado", "podrías haberlo evitado" y "hubieras podido evitarlo". La trampa está en el infinitivo: en español va compuesto ("haber llamado") y el alumno busca un participio, mientras que en alemán quedan dos infinitivos simples al final: "Du hättest mich anrufen sollen".',
      practica: [
        { incorrecto: 'Du hättest mich angerufen sollen.', correcto: 'Du hättest mich anrufen sollen.' },
        { incorrecto: 'Er wäre früher kommen können.', correcto: 'Er hätte früher kommen können.' },
        { incorrecto: 'Ich hätte sollen früher gehen.', correcto: 'Ich hätte früher gehen sollen.' },
        { incorrecto: 'Ich weiß, dass ich früher gehen sollen hätte.', correcto: 'Ich weiß, dass ich früher hätte gehen sollen.' }
      ],
      pasos: [
        { titulo: '🟦 1. Qué modal para qué matiz', texto: '', tabla: { headers: ['Estructura', 'Matiz', 'Ejemplo'], rows: [['hätte … sollen', 'reproche, consejo tardío', 'Du hättest früher Bescheid sagen sollen.'], ['hätte … können', 'posibilidad desaprovechada', 'Wir hätten den Fehler vermeiden können.'], ['hätte … müssen', 'era necesario y no se hizo', 'Man hätte die Zahlen prüfen müssen.'], ['hätte … dürfen (negativo)', 'no debió ocurrir', 'Das hätte nicht passieren dürfen.']] } },
        { titulo: '🟩 2. Siempre hätte, nunca wäre', texto: 'El auxiliar lo pone el modal, no el verbo principal. Aunque gehen y kommen formen el Perfekt con sein, se dice "Er hätte kommen können". Sin modal sí vuelve wäre: "Er wäre gekommen".' },
        { titulo: '🟧 3. En la subordinada, hätte va delante de los dos infinitivos', texto: '"…, dass du mich hättest anrufen sollen". Es la excepción al verbo conjugado en último lugar; conviene aprenderla con una frase modelo.' },
        { titulo: '🟨 4. Evitar el reproche directo', texto: 'En la Stellungnahme y en la Diskussion funciona mejor impersonal: "Man hätte die Betroffenen früher informieren müssen" critica la medida sin señalar a nadie.' },
        { titulo: '🟪 5. Para la clase', texto: 'Autopsia de un desastre: el profesor cuenta uno en tres frases (una boda sin comida, un vuelo perdido) y cada alumno aporta un reproche y una posibilidad perdida: "Sie hätten … sollen", "Man hätte … können". Gana la solución más original.' }
      ],
      resumen: 'hätte + … + Infinitivo + Modal en infinitivo (al final): sollen = reproche, können = oportunidad perdida, müssen = obligación incumplida. Siempre hätte, nunca wäre. En subordinada: "…, dass ich hätte gehen sollen".'
    },
    'c1-06': {
      intro: 'Cuando un modal, lassen, sehen o hören lleva otro verbo en infinitivo, su Perfekt no usa participio, sino un segundo infinitivo: "Ich habe arbeiten müssen", no "gemusst". Al hispanohablante le choca porque en español el participio aparece siempre ("he tenido que trabajar"). En la conversación casi todo el mundo esquiva la estructura con el Präteritum ("Ich musste arbeiten"); en C1 hay que entenderla al leer y colocarla bien cuando el texto pide Perfekt o Plusquamperfekt.',
      practica: [
        { incorrecto: 'Ich habe gestern nicht kommen gekonnt.', correcto: 'Ich habe gestern nicht kommen können.' },
        { incorrecto: 'Er ist nicht früher kommen können.', correcto: 'Er hat nicht früher kommen können.' },
        { incorrecto: 'Ich habe mein Auto reparieren gelassen.', correcto: 'Ich habe mein Auto reparieren lassen.' },
        { incorrecto: 'Ich weiß, dass er es tun müssen hat.', correcto: 'Ich weiß, dass er es hat tun müssen.' }
      ],
      pasos: [
        { titulo: '🟦 1. ¿Infinitivo o participio?', texto: '', tabla: { headers: ['Situación', 'Forma', 'Ejemplo'], rows: [['modal + otro verbo', 'Ersatzinfinitiv', 'Sie hat nicht warten wollen.'], ['modal solo', 'Partizip II', 'Das habe ich nicht gewollt.'], ['lassen + otro verbo', 'Ersatzinfinitiv', 'Wir haben das Dach reparieren lassen.'], ['sehen / hören + otro verbo', 'Ersatzinfinitiv', 'Ich habe ihn kommen sehen.']] } },
        { titulo: '🟩 2. El auxiliar es siempre haben', texto: 'Con los modales manda el modal: "Er hat nach Hause gehen müssen", aunque gehen, sin modal, forme el Perfekt con sein.' },
        { titulo: '🟧 3. Orden en la subordinada', texto: 'El auxiliar conjugado se adelanta a los dos infinitivos: "…, weil er es hat tun müssen". Es el mismo orden que en "…, dass ich hätte gehen sollen".' },
        { titulo: '🟨 4. La salida elegante', texto: 'Si la frase se complica, el Präteritum del modal es correcto en cualquier registro: "…, weil er es tun musste". Conviene decírselo al alumno: en el examen vale más una frase sencilla y bien colocada.' },
        { titulo: '🟪 5. Para la clase', texto: 'Excusas encadenadas: "Warum warst du gestern nicht da?". La primera respuesta va en Präteritum ("Ich musste arbeiten"); el compañero la transmite en Perfekt ("Sie hat arbeiten müssen") y el siguiente con weil ("…, weil sie hat arbeiten müssen").' }
      ],
      resumen: 'Modal/lassen/sehen/hören + otro verbo en Perfekt: haben + dos infinitivos al final ("hat kommen können"). Modal sin otro verbo: participio normal ("hat es gewollt"). En subordinada el auxiliar va delante de los infinitivos: "weil er es hat tun müssen".'
    },
    'c1-07': {
      intro: 'soll, will, dürfte y müsste pueden decir de dónde sale una información o cuánto se fía de ella el hablante. "Er soll reich sein" no es una obligación: es "dicen que es rico". El español lo hace con el condicional de rumor de la prensa ("habría dimitido"), con "al parecer" y, en la lengua coloquial de varios países de América, con "dizque". La trampa es traducir soll por "debe" y will por "quiere": en "Sie will nichts gewusst haben" nadie quiere nada, ella afirma no haber sabido nada.',
      practica: [
        { incorrecto: 'Der Minister sollte zurückgetreten sein, das steht heute in der Zeitung.', correcto: 'Der Minister soll zurückgetreten sein, das steht heute in der Zeitung.' },
        { incorrecto: 'Die Kosten sollen stark gestiegen haben.', correcto: 'Die Kosten sollen stark gestiegen sein.' },
        { incorrecto: 'Die Zeugin möchte nichts gesehen haben. (afirma que no vio nada)', correcto: 'Die Zeugin will nichts gesehen haben.' },
        { incorrecto: 'Das darf ziemlich schwierig sein. (como suposición)', correcto: 'Das dürfte ziemlich schwierig sein.' }
      ],
      pasos: [
        { titulo: '🟦 1. ¿Quién habla detrás del modal?', texto: '', tabla: { headers: ['Modal', 'Fuente', 'Ejemplo', 'En español'], rows: [['soll', 'otros lo dicen', 'Die Firma soll pleite sein.', 'dicen que está en quiebra'], ['will', 'lo afirma el propio sujeto', 'Er will davon nichts gewusst haben.', 'asegura que no sabía nada'], ['dürfte', 'yo lo estimo', 'Das dürfte teuer werden.', 'seguramente saldrá caro'], ['müsste', 'yo lo deduzco', 'Der Zug müsste schon da sein.', 'ya debería haber llegado']] } },
        { titulo: '🟩 2. Rumor sobre el pasado', texto: 'El modal sigue en presente y el pasado se marca al final: soll + Partizip II + haben/sein. "Er soll gekündigt haben", "Sie soll nach Kanada gezogen sein". El auxiliar es el mismo que en el Perfekt.' },
        { titulo: '🟧 3. soll no es sollte', texto: '"Er soll mehr Sport machen" transmite lo que otro quiere o dice; "Er sollte mehr Sport machen" es un consejo de quien habla. Para el rumor solo sirve soll.' },
        { titulo: '🟨 4. will deja una duda', texto: 'Con "Er will es nicht bemerkt haben" quien escribe toma distancia: lo dice él, no consta. Si no se quiere insinuar esa duda, mejor "Er sagt, er habe es nicht bemerkt".' },
        { titulo: '🟪 5. Para la clase', texto: '"Wer sagt das?": cada alumno recibe un titular inventado sobre un compañero o un famoso ficticio y lo cuenta con soll. El aludido se defiende y el grupo lo resume con will: "Er will die ganze Zeit zu Hause gewesen sein".' }
      ],
      resumen: 'soll = otros lo dicen; will = lo afirma el propio sujeto (con duda); dürfte = lo estimo probable; müsste = debería ser así por lógica. Pasado: modal + Partizip II + haben/sein. No confundir soll (rumor) con sollte (consejo).'
    },
    'c1-08': {
      intro: 'Una orden no se puede citar en Konjunktiv I, porque el imperativo no lo tiene: se reconstruye con sollen. „Geh nach Hause!“ → "Er sagte, ich solle nach Hause gehen". El español usa aquí el subjuntivo ("me dijo que me fuera") y el alumno intenta "dass ich ginge", que existe pero no transmite una orden. La regla añade dos formas de tomar distancia: el rumor ("Man sagt, er sei im Ausland") y la afirmación dudosa sobre uno mismo ("Er will das nie gesagt haben").',
      practica: [
        { incorrecto: 'Er sagte, ich solle nach Hause zu gehen.', correcto: 'Er sagte, ich solle nach Hause gehen.' },
        { incorrecto: 'Der Arzt sagte mir, dass ich nehme die Tabletten nach dem Essen.', correcto: 'Der Arzt sagte mir, ich solle die Tabletten nach dem Essen nehmen.' },
        { incorrecto: 'Man sagt, dass er sei im Ausland.', correcto: 'Man sagt, dass er im Ausland sei.' },
        { incorrecto: 'Sie will von dem Fehler nichts gewusst habe.', correcto: 'Sie will von dem Fehler nichts gewusst haben.' }
      ],
      pasos: [
        { titulo: '🟦 1. Qué se cita y con qué estructura', texto: '', tabla: { headers: ['Qué se cita', 'Estructura', 'Ejemplo'], rows: [['orden o petición', 'sollen (Konj. I o II) + Inf.', 'Die Chefin sagte, wir sollten pünktlich sein.'], ['ruego cortés', 'mögen (Konj. I) + Inf.', 'Er bat sie, sie möge kurz warten.'], ['rumor', 'man sagt / es heißt + Konj. I', 'Es heißt, die Firma sei verkauft worden.'], ['afirmación dudosa sobre sí mismo', 'will + Partizip II + haben/sein', 'Er will das nie gesagt haben.']] } },
        { titulo: '🟩 2. solle o sollten', texto: 'En singular: "ich solle, er solle". En plural "wir sollen" coincide con el indicativo y se pasa a "wir sollten, sie sollten".' },
        { titulo: '🟧 3. "gesagt haben" es un infinitivo', texto: 'En "Er will das nie gesagt haben" el único verbo conjugado es will; "gesagt haben" es un infinitivo de pasado y no cambia con la persona: "Sie wollen das nie gesagt haben".' },
        { titulo: '🟨 4. Alternativa sin Konjunktiv', texto: 'Con verbos de petición, el infinitivo con zu es correcto y más ligero: "Er forderte uns auf, leise zu sein", "Sie bat mich, das Fenster zu schließen".' },
        { titulo: '🟪 5. Para la clase', texto: 'El intermediario: A susurra una orden a B („Mach das Fenster zu!“), B se la transmite a C ("Ana hat gesagt, du sollst das Fenster zumachen") y C la cumple. Un cuarto alumno lo cuenta como en un texto escrito: "Ana sagte, Luis solle das Fenster zumachen". Así se oye la diferencia entre oral y escrito.' }
      ],
      resumen: 'Orden citada → sollen + Infinitivo ("er sagte, ich solle gehen"). Rumor → man sagt / es heißt + Konjunktiv I. Afirmación dudosa del propio sujeto → will + Partizip II + haben/sein. El subjuntivo español "que me fuera" no se traduce literalmente.'
    },
    'c1-09': {
      intro: 'El alemán junta en una palabra lo que el español separa con "de": "contrato de trabajo" → "der Arbeitsvertrag". El orden es el inverso: lo principal va al final y decide el género, el plural y el significado básico. Los errores típicos son respetar el orden español, escribir las partes separadas y tomar el artículo de la primera palabra.',
      practica: [
        { incorrecto: 'der Vertragsarbeit (contrato de trabajo)', correcto: 'der Arbeitsvertrag' },
        { incorrecto: 'das Haustür', correcto: 'die Haustür' },
        { incorrecto: 'die Bundes Regierung', correcto: 'die Bundesregierung' },
        { incorrecto: 'der Versicherungbeitrag', correcto: 'der Versicherungsbeitrag' }
      ],
      pasos: [
        { titulo: '🟦 1. La última pieza manda', texto: '', tabla: { headers: ['Compuesto', 'Piezas', 'Significado'], rows: [['die Haustür', 'das Haus + die Tür', 'puerta de la casa'], ['das Türschloss', 'die Tür + das Schloss', 'cerradura de la puerta'], ['der Mietvertrag', 'die Miete + der Vertrag', 'contrato de alquiler'], ['die Vertragsstrafe', 'der Vertrag + die Strafe', 'penalización por incumplir el contrato']] } },
        { titulo: '🟩 2. La unión entre piezas', texto: 'Puede aparecer una -s- (Arbeitsmarkt), -n-/-en- (Studentenheim), -er- (Kinderwagen), -e- (Hundeleine) o nada (Haustür). La pista más útil: tras -ung, -heit, -keit, -schaft, -ion y -tät va siempre -s- (Versicherungsbeitrag, Universitätsbibliothek).' },
        { titulo: '🟧 3. Leer desde el final', texto: '"Krankenversicherungsbeitrag": Beitrag (cuota) → de qué: Versicherung (seguro) → de qué: Kranken (enfermedad). Traducir en ese orden da directamente la frase española.' },
        { titulo: '🟨 4. Sirve para ahorrar texto', texto: '"die Kosten für die Energie" → "die Energiekosten". En la Stellungnahme da precisión sin alargar la frase; más de tres piezas ya cuesta leerlas.' },
        { titulo: '🟪 5. Para la clase', texto: 'Definiciones al revés: un alumno dice la definición con una relativa ("ein Ausweis, mit dem man die Bibliothek benutzen kann") y el grupo construye el compuesto con su artículo ("der Bibliotheksausweis").' }
      ],
      resumen: 'Compuesto = determinante + núcleo, en una sola palabra y en orden inverso al español. El último elemento da género y plural. Tras -ung, -heit, -keit, -schaft, -ion, -tät se añade -s-.'
    },
    'c1-10': {
      intro: 'Repaso rápido de algo conocido con una exigencia nueva: que el alumno use bien los tres puntos donde se nota si el verbo se separa (presente, participio e infinitivo con zu) y que domine los verbos que existen en las dos versiones. El español no separa prefijos, pero sí cambia el significado con ellos ("poner, componer, disponer"), y esa comparación ayuda a aceptar que "kommen, bekommen, ankommen, entkommen" son cuatro verbos distintos.',
      practica: [
        { incorrecto: 'Der Zug ankommt um acht Uhr.', correcto: 'Der Zug kommt um acht Uhr an.' },
        { incorrecto: 'Ich habe deinen Brief gebekommen.', correcto: 'Ich habe deinen Brief bekommen.' },
        { incorrecto: 'Er hat den Text aus dem Spanischen übergesetzt.', correcto: 'Er hat den Text aus dem Spanischen übersetzt.' },
        { incorrecto: 'Ich habe vergessen, die Tür zu abschließen.', correcto: 'Ich habe vergessen, die Tür abzuschließen.' }
      ],
      pasos: [
        { titulo: '🟦 1. Las tres pruebas', texto: '', tabla: { headers: ['', 'Separable: ankommen', 'Inseparable: bekommen'], rows: [['Präsens', 'Sie kommt an.', 'Sie bekommt Post.'], ['Partizip II', 'angekommen', 'bekommen'], ['Infinitivo con zu', 'anzukommen', 'zu bekommen']] } },
        { titulo: '🟩 2. El acento decide', texto: 'Prefijo acentuado = separable (ANkommen). Raíz acentuada = inseparable (beKOMmen). miss- es un caso aparte: no se separa nunca, pero en verbos como missverstehen lleva el acento.' },
        { titulo: '🟧 3. Un verbo escrito, dos verbos hablados', texto: '', tabla: { headers: ['Separable', 'Inseparable'], rows: [['umfahren: Er fährt das Schild um. (lo derriba)', 'umfahren: Er umfährt das Schild. (lo rodea)'], ['übersetzen: Die Fähre setzt uns über. (nos cruza)', 'übersetzen: Sie übersetzt den Roman. (traduce)'], ['umgehen mit: Er geht gut mit Kritik um. (la maneja)', 'umgehen: Er umgeht das Problem. (lo evita)']] } },
        { titulo: '🟨 4. Significados que ayudan a adivinar', texto: 'zer- = destrozar (zerbrechen, zerreißen), ent- = quitar o alejar (entfernen, entkommen), miss- = mal (misslingen, missverstehen), ver- = a menudo error o cambio (sich verlaufen, verschlafen).' },
        { titulo: '🟪 5. Para la clase', texto: 'Oído y gesto: el profesor dice "umfahren" cambiando el acento y los alumnos hacen el gesto de derribar o de rodear. Después cada uno inventa una frase y los demás deciden qué verbo ha usado.' }
      ],
      resumen: 'Separable: prefijo acentuado, al final en presente, -ge- y -zu- en medio (angekommen, anzukommen). Inseparable: prefijo pegado, sin ge- (bekommen, zu bekommen). Verbos dobles: umfahren, übersetzen, umgehen cambian de significado según el acento.'
    },
    'c1-11': {
      intro: '"irgend-" añade a un indefinido la idea de "no sé cuál o no importa": irgendjemand, irgendetwas, irgendwo, irgendwann. El español lo expresa con "lo que sea", "donde sea" o "un libro cualquiera". La trampa está en "cualquiera": "cualquiera lo sabe" significa todos, y eso es "jeder", no "irgendjemand". Además, irgendein no tiene plural propio: se usa irgendwelche.',
      practica: [
        { incorrecto: 'Haben Sie noch irgendeine Fragen?', correcto: 'Haben Sie noch irgendwelche Fragen?' },
        { incorrecto: 'Wir brauchen irgendein Lösung.', correcto: 'Wir brauchen irgendeine Lösung.' },
        { incorrecto: 'Frag doch irgendjemandem!', correcto: 'Frag doch irgendjemanden!' },
        { incorrecto: 'Irgend jemand hat angerufen.', correcto: 'Irgendjemand hat angerufen.' }
      ],
      pasos: [
        { titulo: '🟦 1. El juego completo', texto: '', tabla: { headers: ['Pregunta', 'Indefinido', 'Negación'], rows: [['wer?', 'irgendjemand / irgendwer', 'niemand'], ['was?', 'irgendetwas / irgendwas', 'nichts'], ['wo?', 'irgendwo', 'nirgendwo / nirgends'], ['wann?', 'irgendwann', 'nie'], ['wie?', 'irgendwie', 'auf keinen Fall / gar nicht'], ['welcher?', 'irgendein / irgendwelche (plural)', 'kein']] } },
        { titulo: '🟩 2. Se declina la segunda parte', texto: 'irgendein sigue a ein ("mit irgendeinem Kollegen", "irgendeine Idee"); irgendjemand sigue a jemand ("Frag irgendjemanden", "mit irgendjemandem"). Todo se escribe junto.' },
        { titulo: '🟧 3. "No" + irgend- no es la negación', texto: 'En español se dice "no he visto a nadie"; en alemán la negación cambia la palabra: "Ich habe niemanden gesehen". En cambio, "nicht irgendein Buch" significa "no un libro cualquiera", sino uno especial.' },
        { titulo: '🟨 4. Registro', texto: 'irgendwas e irgendwer son de conversación; irgendetwas e irgendjemand valen también por escrito. "irgendwie" como muletilla ("Das ist irgendwie gut") resta precisión en el Vortrag.' },
        { titulo: '🟪 5. Para la clase', texto: 'El testigo impreciso: un alumno cuenta un incidente usando solo formas con irgend- ("Irgendjemand hat irgendwo irgendetwas verloren") y los demás preguntan hasta obtener datos concretos: "Wer genau? Wo denn?".' }
      ],
      resumen: 'irgend- + indefinido = no se sabe o no importa cuál. Junto y con la segunda parte declinada; plural irgendwelche. "Cualquiera" con sentido de todos = jeder. Negación: niemand, nichts, nirgendwo, nie, kein.'
    },
    'c1-12': {
      intro: '"da" y "weil" son causales, pero no intercambiables: da presenta una causa que el oyente ya conoce, suele abrir la frase y equivale al "como" o "puesto que" del español ("Da es regnete, blieben wir zu Hause" = como llovía…). "wobei" no da la causa: añade una reserva o un detalle, parecido a "si bien" o "aunque hay que decir que". La trampa clásica es traducir ese "como" por "wie" o "als".',
      practica: [
        { incorrecto: 'Wie es regnete, blieben wir zu Hause. (como llovía)', correcto: 'Da es regnete, blieben wir zu Hause.' },
        { incorrecto: 'Da es regnete, wir blieben zu Hause.', correcto: 'Da es regnete, blieben wir zu Hause.' },
        { incorrecto: '„Warum kommst du nicht mit?“ — „Da ich krank bin.“', correcto: '„Warum kommst du nicht mit?“ — „Weil ich krank bin.“' },
        { incorrecto: 'Er hat die Prüfung bestanden, wobei er hatte sich kaum vorbereitet.', correcto: 'Er hat die Prüfung bestanden, wobei er sich kaum vorbereitet hatte.' }
      ],
      pasos: [
        { titulo: '🟦 1. weil, da y wobei', texto: '', tabla: { headers: ['Conector', 'Qué aporta', 'Lugar habitual', 'En español'], rows: [['weil', 'causa nueva, responde a Warum?', 'detrás de la principal', 'porque'], ['da', 'causa ya conocida', 'delante de la principal', 'como, puesto que'], ['wobei', 'reserva o detalle añadido', 'siempre detrás', 'si bien, aunque']] } },
        { titulo: '🟩 2. da al principio arrastra la inversión', texto: 'La subordinada ocupa la posición 1, así que la principal empieza por el verbo: "Da die Zeit knapp ist, beginnen wir sofort". Verbo, coma, verbo.' },
        { titulo: '🟧 3. wobei matiza, no justifica', texto: '"Das Projekt war erfolgreich, wobei es auch Probleme gab" mantiene la afirmación y la rebaja un poco. Si lo que sigue es un motivo, wobei no sirve.' },
        { titulo: '🟨 4. El wobei hablado', texto: 'En la conversación se oye con pausa y orden de frase principal, para corregirse sobre la marcha: "Ich komme mit – wobei, ich muss morgen früh raus". Hay que entenderlo, pero no escribirlo en el examen.' },
        { titulo: '🟪 5. Para la clase', texto: 'Afirmación con reserva: cada alumno defiende una opinión que empieza por da ("Da viele zu Hause arbeiten, …") y el siguiente la matiza con wobei ("…, wobei das nicht für alle Berufe gilt"). Sirve tal cual para el Vortrag.' }
      ],
      resumen: 'da = como, puesto que: causa conocida, delante, nunca responde a Warum?. weil = porque. wobei = si bien: reserva o detalle, siempre detrás. Las tres llevan el verbo al final.'
    },
    'c1-13': {
      intro: '"indem" explica cómo se consigue algo y es la traducción natural de muchos gerundios españoles: "aprendió alemán escuchando música" → "Er lernte Deutsch, indem er Musik hörte". El alumno busca un gerundio que en alemán no existe con ese uso y escribe "hörend" o un infinitivo con zu. "dadurch, dass" pone el foco en el medio o la causa, y "wodurch" recoge toda la frase anterior para añadir el efecto.',
      practica: [
        { incorrecto: 'Er lernte Deutsch hörend Musik.', correcto: 'Er lernte Deutsch, indem er Musik hörte.' },
        { incorrecto: 'Man spart Energie, indem das Licht auszuschalten.', correcto: 'Man spart Energie, indem man das Licht ausschaltet.' },
        { incorrecto: 'Dadurch er jeden Tag übte, wurde er immer besser.', correcto: 'Dadurch, dass er jeden Tag übte, wurde er immer besser.' },
        { incorrecto: 'Er las jeden Tag, wodurch verbesserte sich seine Aussprache.', correcto: 'Er las jeden Tag, wodurch sich seine Aussprache verbesserte.' }
      ],
      pasos: [
        { titulo: '🟦 1. Medio, causa o efecto', texto: '', tabla: { headers: ['Estructura', 'Responde a', 'Ejemplo'], rows: [['indem + Nebensatz', '¿cómo lo hace?', 'Sie spart Geld, indem sie selbst kocht.'], ['dadurch, dass + Nebensatz', '¿gracias a qué? (con énfasis)', 'Dadurch, dass die Preise stiegen, sank die Nachfrage.'], ['wodurch + Nebensatz', '¿qué provocó eso?', 'Die Preise stiegen, wodurch die Nachfrage sank.']] } },
        { titulo: '🟩 2. indem pide alguien que actúe', texto: 'Normalmente el sujeto es el mismo en las dos frases y hace algo a propósito. Si solo hay un proceso ("los precios subieron y la demanda bajó"), encaja mejor dadurch, dass o wodurch.' },
        { titulo: '🟧 3. No todo gerundio es indem', texto: '"Llegó corriendo" describe la manera ("Er kam angelaufen") y "comía viendo la tele" es simultaneidad ("Er aß und sah dabei fern"). La pregunta de control es: ¿es el método para lograr algo?' },
        { titulo: '🟨 4. La coma de dadurch, dass', texto: 'Son dos piezas separadas por coma. También pueden alejarse: "Er wurde dadurch besser, dass er jeden Tag übte".' },
        { titulo: '🟪 5. Para la clase', texto: 'Recetas de éxito: "Wie lernt man am besten Vokabeln? Wie spart eine Stadt Energie?". Cada alumno da un consejo con indem; el siguiente cuenta el efecto con wodurch.' }
      ],
      resumen: 'indem = el método (gerundio español "haciendo algo"), normalmente con el mismo sujeto. dadurch, dass = el medio o la causa con énfasis. wodurch = retoma lo dicho y añade el efecto. Siempre verbo al final.'
    },
    'c1-14': {
      intro: 'Un Funktionsverbgefüge es un verbo casi vacío más un sustantivo que lleva el significado: "eine Entscheidung treffen", "in Frage stellen". El español hace lo mismo ("tomar una decisión", "poner en duda"), así que la idea no es nueva; el problema es que el verbo muchas veces no coincide. Se aprenden enteros, con artículo y preposición incluidos, y se usan para subir el registro en la carta formal y la Stellungnahme.',
      practica: [
        { incorrecto: 'Wir müssen heute eine Entscheidung nehmen.', correcto: 'Wir müssen heute eine Entscheidung treffen.' },
        { incorrecto: 'Darf ich Ihnen eine Frage machen?', correcto: 'Darf ich Ihnen eine Frage stellen?' },
        { incorrecto: 'Die Unterlagen stehen Ihnen zu Verfügung.', correcto: 'Die Unterlagen stehen Ihnen zur Verfügung.' },
        { incorrecto: 'Viele haben Kritik über dem Plan geübt.', correcto: 'Viele haben Kritik an dem Plan geübt.' }
      ],
      pasos: [
        { titulo: '🟦 1. El verbo que el español no predice', texto: '', tabla: { headers: ['Español', 'Alemán', 'Verbo simple'], rows: [['tomar una decisión', 'eine Entscheidung treffen', 'entscheiden'], ['hacer una pregunta', 'eine Frage stellen', 'fragen'], ['poner en duda', 'in Frage stellen', 'bezweifeln'], ['tener en cuenta', 'in Betracht ziehen', 'berücksichtigen'], ['tomar medidas', 'Maßnahmen ergreifen', 'handeln'], ['expresar', 'zum Ausdruck bringen', 'ausdrücken']] } },
        { titulo: '🟩 2. Parejas: provocar y estar', texto: 'El verbo marca si alguien provoca la situación o si ya existe: "zur Verfügung stellen" (poner a disposición) / "zur Verfügung stehen" (estar disponible); "zum Ausdruck bringen" / "zum Ausdruck kommen".' },
        { titulo: '🟧 3. El bloque no se toca', texto: 'Artículo y preposición son fijos: "zur Verfügung", "in Frage", "in Betracht", sin añadir ni quitar artículo. El sustantivo conserva la mayúscula; "infrage stellen" junto también es correcto.' },
        { titulo: '🟨 4. Cuándo compensa', texto: 'En una carta formal, sí: "Ich möchte mein Bedauern zum Ausdruck bringen". En la conversación, el verbo simple suena más natural. Dos o tres por texto bastan.' },
        { titulo: '🟪 5. Para la clase', texto: 'Subasta de registro: el profesor dice una frase sencilla ("Wir müssen das entscheiden", "Sie können den Raum benutzen") y los equipos compiten por la versión formal ("Wir müssen eine Entscheidung treffen", "Der Raum steht Ihnen zur Verfügung").' }
      ],
      resumen: 'Sustantivo con el significado + verbo casi vacío, aprendido como bloque: eine Entscheidung treffen, eine Frage stellen, in Frage stellen, zur Verfügung stehen/stellen. El verbo español (tomar, hacer, poner) no sirve de guía.'
    },
    'c1-15': {
      intro: 'Un texto C1 se sostiene por cómo se engancha cada frase con la anterior: pronombres, demostrativos y adverbios como darüber, dabei o dafür. El español ayuda poco aquí, porque deja caer el sujeto ("El informe está listo. Muestra que…") y usa "con él" o "de ella" tanto para cosas como para personas. En alemán el sujeto es obligatorio y da(r)- + preposición vale solo para cosas, hechos e ideas.',
      practica: [
        { incorrecto: 'Der Bericht liegt vor. Zeigt, dass die Kosten steigen.', correcto: 'Der Bericht liegt vor. Er zeigt, dass die Kosten steigen.' },
        { incorrecto: 'Frau Keller leitet das Projekt. Ich habe gestern damit gesprochen.', correcto: 'Frau Keller leitet das Projekt. Ich habe gestern mit ihr gesprochen.' },
        { incorrecto: 'Die Regierung plant ein neues Gesetz. Wir haben lange über es diskutiert.', correcto: 'Die Regierung plant ein neues Gesetz. Wir haben lange darüber diskutiert.' },
        { incorrecto: 'Er besteht auf, dass wir den Text kürzen.', correcto: 'Er besteht darauf, dass wir den Text kürzen.' }
      ],
      pasos: [
        { titulo: '🟦 1. ¿Cosa o persona?', texto: '', tabla: { headers: ['Verbo', 'Cosa, hecho, idea', 'Persona'], rows: [['sprechen über', 'Wir sprechen darüber.', 'Wir sprechen über sie.'], ['denken an', 'Ich denke oft daran.', 'Ich denke oft an ihn.'], ['zufrieden mit', 'Sie ist damit zufrieden.', 'Sie ist mit ihm zufrieden.']] } },
        { titulo: '🟩 2. da(r)- anuncia una subordinada', texto: 'El verbo con preposición suele necesitar un apoyo antes de dass o de un infinitivo: "Ich freue mich darauf, dass …", "Es geht darum, … zu …". En español la preposición se pega a "que" ("insiste en que"); en alemán, no.' },
        { titulo: '🟧 3. Demostrativos para no repetir', texto: 'dieser/diese/dieses retoma lo último que se ha mencionado y concuerda con ello: "Die Studie ist neu. Diese zeigt …". Para dos elementos: ersterer y letzterer. Si recoge una frase entera, se usa dies o das.' },
        { titulo: '🟨 4. Omitir sin perder el hilo', texto: 'Se puede omitir lo que se repite en la misma posición: "Die einen arbeiten zu Hause, die anderen im Büro". Lo que no se omite es el sujeto de una frase nueva.' },
        { titulo: '🟪 5. Para la clase', texto: 'Respuesta relámpago: el profesor dice un complemento ("an meine Schwester", "an den Urlaub", "über den Chef", "über die Prüfung") y los alumnos contestan con el pronombre adecuado: "an sie", "daran", "über ihn", "darüber".' }
      ],
      resumen: 'da(r)- + preposición para cosas e ideas; preposición + pronombre para personas. Ante dass o un infinitivo, el verbo con preposición suele llevar darauf, darum, damit… Cada frase lleva su sujeto: er, sie, es, dies.'
    },
    'c1-16': {
      intro: 'Mover un elemento a la primera posición le da énfasis, y el verbo se queda en segundo lugar, así que el sujeto pasa detrás: "Nie hätte ich das gedacht". En español también se dice "nunca lo habría pensado", pero como el sujeto no aparece, el alumno no nota que en alemán hay que recolocarlo y escribe "Nie ich hätte…". Un arranque así abre muy bien un Vortrag; tres seguidos suenan teatrales.',
      practica: [
        { incorrecto: 'Nie ich hätte das gedacht.', correcto: 'Nie hätte ich das gedacht.' },
        { incorrecto: 'Erst wenn du fertig bist, wir können gehen.', correcto: 'Erst wenn du fertig bist, können wir gehen.' },
        { incorrecto: 'Kaum er hatte das Zimmer betreten, als das Licht ausging.', correcto: 'Kaum hatte er das Zimmer betreten, als das Licht ausging.' },
        { incorrecto: 'So groß die Überraschung war, dass er sprachlos war.', correcto: 'So groß war die Überraschung, dass er sprachlos war.' }
      ],
      pasos: [
        { titulo: '🟦 1. Cuatro arranques con efecto', texto: '', tabla: { headers: ['Posición 1', 'Ejemplo', 'Efecto'], rows: [['Nie (zuvor), selten', 'Nie zuvor wurde so viel gearbeitet.', 'contraste fuerte'], ['Erst wenn / erst als', 'Erst als der Strom ausfiel, bemerkte man das Problem.', 'retrasa la información clave'], ['Kaum … als', 'Kaum war sie eingeschlafen, als das Telefon klingelte.', 'dos hechos casi seguidos'], ['So + adjetivo', 'So stark war der Druck, dass sie kündigte.', 'intensifica la causa']] } },
        { titulo: '🟩 2. Kaum … als: los tiempos', texto: 'Lo primero que ocurre va en Plusquamperfekt y lo que interrumpe, en Präteritum: "Kaum hatte er das Haus verlassen, als es zu regnen begann". Coincide con el español "apenas había salido, cuando…".' },
        { titulo: '🟧 3. Solo cabe una cosa en la posición 1', texto: 'Una subordinada entera cuenta como un elemento: "Erst wenn alle da sind, beginnen wir". En su interior el verbo va al final y la inversión se hace en la principal.' },
        { titulo: '🟨 4. erst wenn no es nur wenn', texto: '"Erst wenn du anrufst, komme ich" = no antes de que llames (tiempo). "Nur wenn du anrufst, komme ich" = únicamente si llamas (condición). "Solo cuando" puede querer decir las dos cosas.' },
        { titulo: '🟪 5. Para la clase', texto: 'Primera frase del Vortrag: cada alumno recibe un tema y prepara en un minuto dos comienzos enfáticos ("Nie zuvor …", "Erst wenn …"). El grupo vota cuál invita más a seguir escuchando.' }
      ],
      resumen: 'Elemento enfático en posición 1 + verbo + sujeto: "Nie hätte ich …", "Erst wenn …, können wir …". Kaum + Plusquamperfekt, als + Präteritum. La subordinada inicial cuenta como posición 1. Con moderación.'
    },
    'c1-17': {
      intro: 'El español no tiene un equivalente de este "es": dice "es importante que…", "llueve" o "tengo prisa" sin ninguna palabra que ocupe el lugar del sujeto. Por eso el alumno lo olvida ("Ist wichtig, dass…") o lo deja donde ya sobra. La clave es distinguir qué hace "es" en cada frase: a veces solo rellena la posición 1, a veces anuncia una subordinada y a veces forma parte de una expresión fija.',
      practica: [
        { incorrecto: 'Ist wichtig, dass wir darüber sprechen.', correcto: 'Es ist wichtig, dass wir darüber sprechen.' },
        { incorrecto: 'Dass du kommst, es freut mich.', correcto: 'Dass du kommst, freut mich.' },
        { incorrecto: 'Hier wird es viel gelacht.', correcto: 'Hier wird viel gelacht.' },
        { incorrecto: 'Ich habe eilig.', correcto: 'Ich habe es eilig.' }
      ],
      pasos: [
        { titulo: '🟦 1. ¿Cuándo desaparece "es"?', texto: '', tabla: { headers: ['Función', 'Ejemplo', 'Si cambia la posición 1'], rows: [['relleno de la posición 1', 'Es kommen viele Gäste.', 'desaparece: Viele Gäste kommen.'], ['anuncia una subordinada', 'Es ist klar, dass das teuer wird.', 'desaparece si la subordinada va delante: Dass das teuer wird, ist klar.'], ['verbo impersonal', 'Es regnet seit Stunden.', 'se queda: Seit Stunden regnet es.'], ['expresión fija', 'Er hat es eilig.', 'se queda: Heute hat er es eilig.']] } },
        { titulo: '🟩 2. El caso intermedio', texto: 'Si delante va un adverbio y la subordinada sigue detrás, "es" normalmente se mantiene: "Natürlich freut es mich, dass du kommst". Desaparece siempre cuando la propia subordinada pasa a la posición 1, y suele faltar si delante va el adjetivo: "Klar ist, dass das teuer wird".' },
        { titulo: '🟧 3. El verbo mira al sujeto real', texto: 'Con el "es" de relleno, el verbo concuerda con lo que viene después: "Es fehlen noch drei Unterschriften". En cambio, "es gibt" va siempre en singular: "Es gibt viele Gründe".' },
        { titulo: '🟨 4. Fórmulas para escribir', texto: '"Es ist unbestritten, dass …", "Es stellt sich die Frage, ob …", "Es wäre sinnvoll, … zu …". Dan un tono objetivo a la Stellungnahme. No conviene empezar así dos frases seguidas.' },
        { titulo: '🟪 5. Para la clase', texto: 'Cambio de sitio: el profesor dice una frase con "es" y una palabra para empezar de nuevo ("Es wurde viel diskutiert" + "gestern"). El alumno la rehace al instante y justifica en una palabra si "es" se queda o se va: "Gestern wurde viel diskutiert".' }
      ],
      resumen: '"es" de relleno desaparece si otro elemento ocupa la posición 1; el que anuncia una subordinada, siempre que esta vaya delante; con verbos del tiempo y expresiones fijas (es eilig haben, es gut meinen) se queda siempre.'
    },
    'c1-18': {
      intro: 'El Nominalstil convierte una frase con verbo en un grupo nominal: "Die Preise steigen" → "der Anstieg der Preise". El español formal también lo hace ("el aumento de los precios"), así que la idea se entiende enseguida. Lo que falla es la construcción: el español resuelve casi todo con "de", mientras que el alemán distingue genitivo, preposición propia del verbo y "durch" para el agente. Es la regla más rentable de C1, porque sirve igual para escribir una Stellungnahme que para descifrar un texto de prensa.',
      practica: [
        { incorrecto: 'die Prüfung von die Anträge durch die Behörde', correcto: 'die Prüfung der Anträge durch die Behörde' },
        { incorrecto: 'die schnell Reaktion der Firma', correcto: 'die schnelle Reaktion der Firma' },
        { incorrecto: 'das wachsende Interesse von dem Thema', correcto: 'das wachsende Interesse an dem Thema' },
        { incorrecto: 'Die Alterung die Bevölkerung ist ein Problem.', correcto: 'Die Alterung der Bevölkerung ist ein Problem.' }
      ],
      pasos: [
        { titulo: '🟦 1. Qué pasa con cada pieza', texto: '', tabla: { headers: ['En la frase verbal', 'En el grupo nominal', 'Ejemplo'], rows: [['sujeto (verbo sin objeto)', 'genitivo', 'Die Nachfrage sinkt → der Rückgang der Nachfrage'], ['objeto acusativo', 'genitivo', 'Man senkt die Steuern → die Senkung der Steuern'], ['agente, si ya hay objeto', 'durch + Akk.', 'die Senkung der Steuern durch die Regierung'], ['pronombre', 'posesivo', 'Er kündigt → seine Kündigung'], ['adverbio', 'adjetivo declinado', 'deutlich steigen → der deutliche Anstieg'], ['preposición del verbo', 'suele conservarse', 'teilnehmen an → die Teilnahme an']] } },
        { titulo: '🟩 2. La trampa de los dos "de"', texto: '"La revisión de las solicitudes de la autoridad" es ambiguo en español. En alemán solo el objeto va en genitivo y quien actúa lleva durch: "die Prüfung der Anträge durch die Behörde". "die Prüfung der Anträge der Behörde" es gramatical, pero significa que las solicitudes son de la autoridad.' },
        { titulo: '🟧 3. Encontrar el sustantivo', texto: 'Tres fuentes: -ung (femenino: die Senkung), raíz del verbo (muchas veces masculino: der Anstieg, der Beginn) e infinitivo con mayúscula (siempre neutro: das Rauchen). Ante la duda, mejor comprobarlo: no todos los verbos admiten -ung.' },
        { titulo: '🟨 4. La dosis', texto: 'Dos o tres bloques por párrafo dan registro; una cadena de genitivos lo estropea: "die Notwendigkeit der Verbesserung der Qualität der Ausbildung". Si hay tres seguidos, uno vuelve a ser verbo.' },
        { titulo: '🟪 5. Para la clase', texto: 'Titulares: el profesor lee una noticia en una frase ("Die Stadt baut die Radwege aus") y los alumnos dictan el titular nominal ("Ausbau der Radwege"). Después al revés, con titulares reales: hay que reconstruir quién hace qué.' }
      ],
      resumen: 'Verbo → sustantivo; sujeto u objeto → genitivo; agente → durch; pronombre → posesivo; adverbio → adjetivo; la preposición suele conservarse. Escribir con moderación y practicar también el camino inverso para la lectura.'
    },
    'c1-19': {
      intro: 'La misma relación lógica se puede decir con una subordinada o con una preposición y un sustantivo: "Obwohl es stark regnete, …" = "Trotz des starken Regens …". En español la pareja casi siempre comparte palabra ("a pesar de que llovía" / "a pesar de la lluvia"), mientras que en alemán suele cambiar por completo: obwohl/trotz, weil/wegen, wenn/bei. De ahí salen mezclas como "Trotz es regnete". Se aprende por parejas y siempre con el caso.',
      practica: [
        { incorrecto: 'Trotz es stark regnete, fand das Konzert statt.', correcto: 'Trotz des starken Regens fand das Konzert statt.' },
        { incorrecto: 'Wegen die Nachfrage gestiegen ist, wurden die Preise erhöht.', correcto: 'Wegen der gestiegenen Nachfrage wurden die Preise erhöht.' },
        { incorrecto: 'Nach er das Studium abgeschlossen hatte, zog er nach Berlin.', correcto: 'Nach dem Abschluss des Studiums zog er nach Berlin.' },
        { incorrecto: 'Bei seine Ankunft, war niemand da.', correcto: 'Bei seiner Ankunft war niemand da.' }
      ],
      pasos: [
        { titulo: '🟦 1. Parejas que se aprenden juntas', texto: '', tabla: { headers: ['Relación', 'Subordinada', 'Grupo preposicional'], rows: [['causa', 'weil / da', 'wegen, aufgrund + Gen.'], ['concesión', 'obwohl', 'trotz + Gen.'], ['condición', 'wenn / falls', 'bei + Dat.'], ['antes / después', 'bevor / nachdem', 'vor / nach + Dat.'], ['finalidad', 'um … zu / damit', 'zu + Dat.'], ['medio', 'indem', 'durch + Akk.']] } },
        { titulo: '🟩 2. Tres cambios a la vez', texto: 'Conector → preposición; verbo → sustantivo; sujeto → genitivo o posesivo. "Bevor das Studium beginnt" → "Vor Beginn des Studiums". "Als er ankam" → "Bei seiner Ankunft".' },
        { titulo: '🟧 3. Sin coma', texto: 'El grupo preposicional no es una oración: no lleva coma detrás y el verbo sigue en segundo lugar: "Trotz des Regens fand das Konzert statt". En español esa coma es habitual y el alumno la arrastra.' },
        { titulo: '🟨 4. Cuándo no merece la pena', texto: 'Si la subordinada lleva un modal, una negación o muchos datos, mejor dejarla: "Weil er nicht kommen konnte" gana en claridad a cualquier versión nominal.' },
        { titulo: '🟪 5. Para la clase', texto: 'Ping-pong: un lado dice la subordinada ("Wenn es Probleme gibt, …") y el otro responde con el grupo nominal y termina la frase ("Bei Problemen rufen Sie uns bitte an"). Cada cinco frases se cambian los papeles.' }
      ],
      resumen: 'weil–wegen/aufgrund, obwohl–trotz (+ Gen.); wenn–bei, bevor–vor, nachdem–nach, um…zu–zu (+ Dat.); indem–durch (+ Akk.). Verbo → sustantivo, sin coma, verbo principal en segunda posición.'
    },
    'c1-20': {
      intro: 'En B2 el alumno aprendió sei y habe; ahora necesita el sistema completo para resumir lo que dicen otros sin hacerlo suyo. La trampa principal viene del español: "dijo que estaba cansado" retrasa el tiempo, y el alumno escribe "er war müde". En alemán no cuenta cuándo se dijo, sino si el hecho es anterior, simultáneo o posterior: „Ich bin müde“ → "er sei müde", aunque el verbo introductor esté en pasado.',
      practica: [
        { incorrecto: 'Er sagte, dass er sei müde.', correcto: 'Er sagte, dass er müde sei.' },
        { incorrecto: 'Der Minister erklärte, er sei die Reform beschlossen.', correcto: 'Der Minister erklärte, er habe die Reform beschlossen.' },
        { incorrecto: 'Sie versprach uns, ich werde am nächsten Tag anrufen.', correcto: 'Sie versprach uns, sie werde am nächsten Tag anrufen.' },
        { incorrecto: 'Die Journalistin fragte, ob lägen die Ergebnisse schon vor.', correcto: 'Die Journalistin fragte, ob die Ergebnisse schon vorlägen.' }
      ],
      pasos: [
        { titulo: '🟦 1. Tres tiempos y nada más', texto: '', tabla: { headers: ['Cita directa', 'Cita indirecta', 'Relación'], rows: [['„Ich bin zufrieden.“', 'Sie sagte, sie sei zufrieden.', 'simultáneo'], ['„Ich war dort.“ / „Ich bin dort gewesen.“', 'Sie sagte, sie sei dort gewesen.', 'anterior'], ['„Ich werde kommen.“', 'Sie sagte, sie werde kommen.', 'posterior']] } },
        { titulo: '🟩 2. La escalera de sustitución', texto: 'Konjunktiv I si se distingue del indicativo (er habe). Si coincide, Konjunktiv II: "sie haben" → "Sie sagen, sie hätten keine Zeit". Si este también se confunde con el Präteritum, würde + Infinitivo: "sie würden arbeiten".' },
        { titulo: '🟧 3. Con dass o sin dass', texto: 'Con dass, el verbo va al final: "…, dass er müde sei". Sin dass, en segunda posición: "…, er sei müde". Lo segundo es lo normal en la prensa. Las preguntas llevan ob o la palabra interrogativa, con el verbo al final.' },
        { titulo: '🟨 4. Escrito y hablado', texto: 'Al hablar, "Er sagt, er ist müde" es normal. En la Stellungnahme se espera Konjunktiv I, y el verbo introductor ya opina: betonen (subrayar), einräumen (admitir), bestreiten (negar), behaupten (afirmar sin pruebas).' },
        { titulo: '🟪 5. Para la clase', texto: 'Rueda de prensa: un alumno hace dos declaraciones y contesta una pregunta; otro, como corresponsal, lo resume en tres frases con tres verbos introductores distintos. El grupo comprueba si el resumen es fiel.' }
      ],
      resumen: 'Konjunktiv I; si coincide con el indicativo, Konjunktiv II; si no, würde. Solo tres tiempos: er sei / er sei gewesen / er werde sein. El tiempo del verbo introductor no cambia nada. Ajustar pronombres y adverbios.'
    },
    'c1-21': {
      intro: 'angesichts, infolge, hinsichtlich o ungeachtet son la versión alemana de "en vista de", "a raíz de", "en lo referente a" y "pese a": fórmulas que el alumno ya usa en español formal. La diferencia es que en alemán no hay un "de" que las una al sustantivo, sino el genitivo. Los errores típicos son poner dativo por costumbre oral (wegen dem…) o añadir una preposición de más, calcada de "en cuanto a".',
      practica: [
        { incorrecto: 'Angesichts den steigenden Kosten muss gespart werden.', correcto: 'Angesichts der steigenden Kosten muss gespart werden.' },
        { incorrecto: 'Infolge dem Unwetter fielen zahlreiche Züge aus.', correcto: 'Infolge des Unwetters fielen zahlreiche Züge aus.' },
        { incorrecto: 'Hinsichtlich an Ihre Anfrage teilen wir Ihnen Folgendes mit:', correcto: 'Hinsichtlich Ihrer Anfrage teilen wir Ihnen Folgendes mit:' },
        { incorrecto: 'Zufolge dem Bericht steigen die Mieten weiter.', correcto: 'Dem Bericht zufolge steigen die Mieten weiter.' }
      ],
      pasos: [
        { titulo: '🟦 1. Del español formal al alemán formal', texto: '', tabla: { headers: ['Español', 'Alemán + Genitiv', 'Ejemplo'], rows: [['debido a', 'aufgrund', 'aufgrund des Personalmangels'], ['a raíz de', 'infolge', 'infolge des Streiks'], ['en vista de', 'angesichts', 'angesichts der aktuellen Lage'], ['en cuanto a', 'hinsichtlich / bezüglich', 'hinsichtlich der Finanzierung'], ['pese a', 'ungeachtet', 'ungeachtet aller Warnungen'], ['con motivo de', 'anlässlich', 'anlässlich des Jubiläums']] } },
        { titulo: '🟩 2. Las marcas del genitivo', texto: 'Masculino y neutro: des/eines + -(e)s en el sustantivo (des Unwetters). Femenino y plural: der, sin marca en el sustantivo (der Kosten). Con adjetivo y sin artículo: "angesichts steigender Kosten".' },
        { titulo: '🟧 3. Plural desnudo: dativo', texto: 'Sin artículo ni adjetivo el genitivo plural no se reconocería, así que se usa dativo: "mittels Sensoren", "wegen Problemen". Con aufgrund, infolge y angesichts hace falta von: "aufgrund von Problemen". Si queda raro, basta añadir un adjetivo: "wegen technischer Probleme".' },
        { titulo: '🟨 4. infolge y zufolge', texto: 'infolge (a raíz de) va delante y con genitivo. zufolge (según) va detrás y con dativo: "dem Bericht zufolge". Se parecen mucho y significan cosas distintas.' },
        { titulo: '🟪 5. Para la clase', texto: 'El portavoz: el profesor da una situación en lengua cotidiana ("Es schneit stark, der Flughafen schließt") y el alumno la anuncia como portavoz oficial: "Angesichts der starken Schneefälle bleibt der Flughafen geschlossen".' }
      ],
      resumen: 'aufgrund, infolge, angesichts, hinsichtlich, bezüglich, ungeachtet, anlässlich + Genitiv, sin otra preposición. Plural sin artículo ni adjetivo → dativo (aufgrund, infolge, angesichts: con von). infolge (a raíz de, delante) no es zufolge (según, detrás + dativo).'
    },
    'c1-22': {
      intro: 'El alumno de C1 ya conoce el significado de casi todos estos conectores; lo que le baja la nota es la posición del verbo. En español "por lo tanto, los precios bajan" no cambia el orden, así que escribe "folglich die Preise sinken". Conviene trabajarlos en tres cajones según lo que hacen con el verbo, y no como una lista de traducciones. Hay una ayuda desde el español: la diferencia entre "pero" y "sino" es exactamente la de aber y sondern.',
      practica: [
        { incorrecto: 'Die Nachfrage sinkt; folglich die Preise sinken auch.', correcto: 'Die Nachfrage sinkt; folglich sinken auch die Preise.' },
        { incorrecto: 'Einerseits spart man Zeit, andererseits man verliert den Kontakt zum Team.', correcto: 'Einerseits spart man Zeit, andererseits verliert man den Kontakt zum Team.' },
        { incorrecto: 'Das betrifft nicht nur Studierende, aber auch Lehrkräfte.', correcto: 'Das betrifft nicht nur Studierende, sondern auch Lehrkräfte.' },
        { incorrecto: 'Ich stimme Ihnen insofern zu, als sind die Kosten gestiegen.', correcto: 'Ich stimme Ihnen insofern zu, als die Kosten gestiegen sind.' }
      ],
      pasos: [
        { titulo: '🟦 1. Tres cajones según el verbo', texto: '', tabla: { headers: ['Cajón', 'Conectores', 'Ejemplo'], rows: [['posición 0: no cambia nada', 'aber, sondern, denn, oder', '…, aber das kostet Geld.'], ['posición 1: el verbo va justo después', 'folglich, somit, allerdings, andererseits, darüber hinaus', 'Allerdings kostet das Geld.'], ['subordinante: verbo al final', 'wohingegen, insofern …, als, je nachdem, ob/wie', '…, wohingegen das nichts kostet.']] } },
        { titulo: '🟩 2. zwar promete un aber', texto: '"Die Maßnahme ist zwar teuer, aber notwendig". zwar suele ir en el interior de la frase; si abre, hay inversión: "Zwar ist die Maßnahme teuer, aber …". Sin la segunda parte, el oyente se queda esperando.' },
        { titulo: '🟧 3. insofern …, als: dar la razón a medias', texto: 'insofern va en la principal y als abre la subordinada: "Das stimmt insofern, als die Kosten gestiegen sind" (es cierto en la medida en que…). Muy útil para responder en la Diskussion.' },
        { titulo: '🟨 4. Variedad visible', texto: 'En la evaluación cuentan la variedad y la corrección. Una cadena basta para todo el texto: einerseits … andererseits para presentar, zwar … aber para conceder, folglich para concluir.' },
        { titulo: '🟪 5. Para la clase', texto: 'Cadena de argumentos: se fija una tesis ("Homeoffice sollte ein Recht sein") y cada alumno saca una tarjeta con un conector y continúa lo dicho por el anterior. Si el verbo queda mal colocado, el grupo golpea la mesa y se repite la frase.' }
      ],
      resumen: 'Posición 0 (aber, sondern) = orden normal. Posición 1 (folglich, allerdings, andererseits) = verbo justo después. Subordinantes (wohingegen, insofern …, als, je nachdem) = verbo al final. "No solo… sino también" = nicht nur … sondern auch.'
    },
    'c1-23': {
      intro: 'En la Diskussion se valora reaccionar a lo que dice el otro, y estas palabras pequeñas lo hacen casi todo: conceden (durchaus, schon), rebajan (immerhin, wohl) o presentan algo como evidente (ja, eben, doch). El español lo consigue con la entonación y con giros como "si ya lo sabemos", "al menos" o "pues así es". No se traducen palabra por palabra: se aprenden dentro de una fórmula completa. Ojo con "al menos": como valoración es immerhin (o zumindest), no mindestens.',
      practica: [
        { incorrecto: 'Halt ist das so.', correcto: 'Das ist halt so.' },
        { incorrecto: 'Das schon stimmt, aber man muss auch die Kosten bedenken.', correcto: 'Das stimmt schon, aber man muss auch die Kosten bedenken.' },
        { incorrecto: 'Das Ergebnis ist nicht perfekt, aber mindestens ein Fortschritt. (al menos, como valoración)', correcto: 'Das Ergebnis ist nicht perfekt, aber immerhin ein Fortschritt.' },
        { incorrecto: 'Die Kosten ohnehin steigen.', correcto: 'Die Kosten steigen ohnehin.' }
      ],
      pasos: [
        { titulo: '🟦 1. Qué hace cada una en la discusión', texto: '', tabla: { headers: ['Intención', 'Palabra', 'Fórmula'], rows: [['conceder', 'durchaus / schon', 'Da haben Sie durchaus recht, allerdings …'], ['ver lo positivo', 'immerhin', 'Immerhin ist das ein Anfang.'], ['quitar importancia', 'ohnehin / sowieso', 'Das hätten wir ohnehin gemacht.'], ['suponer con cautela', 'wohl', 'Das wird wohl nicht reichen.'], ['apelar a lo conocido', 'ja', 'Das wissen wir ja alle.'], ['objetar', 'doch', 'Das ist doch genau das Problem!'], ['resignarse', 'eben / nun mal', 'So ist das nun mal.']] } },
        { titulo: '🟩 2. El sitio', texto: 'Las partículas átonas (ja, doch, halt, eben, schon, wohl) van en el interior de la frase, detrás del verbo y de los pronombres: "Das habe ich Ihnen ja schon erklärt". immerhin y ohnehin son adverbios y también pueden abrir la frase.' },
        { titulo: '🟧 3. schon no siempre es "ya"', texto: '"Das stimmt schon, aber …" no dice que algo sea ya cierto, sino "sí, es verdad, pero…". La pista es el aber que viene después.' },
        { titulo: '🟨 4. Registro y dosis', texto: 'En el oral, una o dos por intervención. En la Stellungnahme, solo durchaus, immerhin, ohnehin y wohl; halt, nunca por escrito en un texto formal.' },
        { titulo: '🟪 5. Para la clase', texto: 'Debate con peaje: nadie puede contradecir sin conceder antes ("Das ist durchaus richtig, aber …", "Da haben Sie schon recht, allerdings …"). Quien se lo salte cede el turno.' }
      ],
      resumen: 'Conceder: durchaus, schon …, aber. Valorar: immerhin (al menos). Suponer: wohl. Lo evidente: ja, doch, eben. Las átonas van siempre en el interior de la frase. Se aprenden como fórmulas completas.'
    },
    'c1-24': {
      intro: 'Con los modales en uso subjetivo el alumno gradúa lo seguro que está: muss, dürfte, könnte sustituyen a "sicher", "wahrscheinlich" y "vielleicht". El español tiene algo muy parecido en "debe de estar cansado" y "puede haberse equivocado". La trampa está en el pasado: el modal se queda en presente, porque la suposición se hace ahora, y lo pasado se marca al final con participio + haben/sein: "Er muss den Zug verpasst haben" (debe de haber perdido el tren).',
      practica: [
        { incorrecto: 'Er muss den Zug verpassen haben.', correcto: 'Er muss den Zug verpasst haben.' },
        { incorrecto: 'Sie muss schon nach Hause gegangen haben.', correcto: 'Sie muss schon nach Hause gegangen sein.' },
        { incorrecto: 'Das muss nicht stimmen, es ist völlig unmöglich.', correcto: 'Das kann nicht stimmen, es ist völlig unmöglich.' },
        { incorrecto: 'Er hat die Mail übersehen können, ich bin aber nicht sicher.', correcto: 'Er könnte die Mail übersehen haben, ich bin aber nicht sicher.' }
      ],
      pasos: [
        { titulo: '🟦 1. La escala de seguridad', texto: '', tabla: { headers: ['Seguridad', 'Ahora', 'En el pasado'], rows: [['casi total', 'Sie muss krank sein.', 'Sie muss krank gewesen sein.'], ['alta', 'Das dürfte teuer sein.', 'Das dürfte teuer gewesen sein.'], ['media', 'Er wird wohl im Büro sein.', 'Er wird es wohl vergessen haben.'], ['baja', 'Er könnte recht haben.', 'Er könnte sich geirrt haben.'], ['descartado', 'Das kann nicht sein.', 'Er kann das nicht gesagt haben.']] } },
        { titulo: '🟩 2. La negación cambia de verbo', texto: 'Lo contrario de "Das muss stimmen" es "Das kann nicht stimmen". "Das muss nicht stimmen" significa "no tiene por qué ser verdad", que es otra idea.' },
        { titulo: '🟧 3. Dos frases que se confunden', texto: '"Er könnte den Fehler vermieden haben": quizá lo evitó, no lo sé. "Er hätte den Fehler vermeiden können": pudo evitarlo y no lo hizo. La posición de haben y la forma del verbo principal lo cambian todo.' },
        { titulo: '🟨 4. En el examen', texto: 'dürfte y könnte sirven para prever consecuencias sin exagerar: "Die Mieten dürften weiter steigen", "Das könnte zu Konflikten führen". Mucho mejor que repetir vielleicht.' },
        { titulo: '🟪 5. Para la clase', texto: 'Detectives: el profesor describe una escena ("Das Licht brennt, die Tür steht offen, niemand ist da") y cada alumno propone una explicación con su grado de seguridad. El profesor añade una pista y hay que corregir el modal: de könnte a muss o a kann nicht.' }
      ],
      resumen: 'muss > dürfte > wird wohl > kann/könnte; para descartar, kann nicht. Pasado: modal en presente + Partizip II + haben/sein. No confundir "könnte vermieden haben" (quizá) con "hätte vermeiden können" (pudo y no lo hizo).'
    }
  };

  function base(id) {
    var r = RULES[id];
    return { ruleId: id, intro: r.intro, practica: r.practica, pasos: r.pasos, resumen: r.resumen };
  }

  function repaso(id, nota) {
    var b = base(id);
    b.intro = b.intro + ' ' + nota;
    return b;
  }

  function consolida(id, desdeDia, actividad) {
    return repaso(id, 'Nota para el profesor: el alumno ya estudió esta regla en el plan el día ' + desdeDia + ', así que no la presentes desde cero. ' + actividad);
  }

  function day(n, semana, focus, live, reglas) {
    return { day: n, semana: semana, focus: focus, ruleIds: reglas.map(function (r) { return r.ruleId; }), esClaseEnVivo: live, contenido: { reglas: reglas } };
  }

  var NOTA_REPASO = 'Nota para el profesor: en el plan del alumno hoy toca repaso espaciado de esta regla (reformulación). Si surge, práctica breve con ejemplos nuevos, sin reexplicar desde cero.';
  var NOTA_LIBRE = 'Nota para el profesor: día de recuperación del plan. Retómala con ejemplos nuevos, sin añadir contenido a la regla.';
  var NOTA_INTEGRA = 'Nota para el profesor: semana de integración. El alumno reformula hoy esta regla en su plan; pídele además que la use dentro de un texto o una intervención suya, no en frases sueltas.';
  var NOTA_REFUERZO = 'Nota para el profesor: refuerzo de puntos débiles antes del simulacro final. Parte de los errores que el alumno traiga marcados y corrige solo eso.';
  var NOTA_SIMULACRO = 'Nota para el profesor: simulacro final. No es momento de explicar nada nuevo: un recordatorio de dos minutos y a producir.';

  // Mirrors PLANS.c1 (plan.js): each day carries the rules its tasks link; change both together.
  // Live classes add already studied rules up to 5 in total (none if the plan already links 5 or more).
  window.TEACHER_CLASES.c1 = [
    day(1, 1, 'Diagnóstico inicial: examen de gramática B2 (sin reglas C1 todavía)', false, []),
    day(2, 1, 'Clase: Konnektoren der Argumentation + Cohesión textual', true, [ base('c1-22'), base('c1-15') ]),
    day(3, 1, 'Nominalstil ↔ Verbalstil + Nebensatz ↔ Präpositionalgruppe', false, [ base('c1-18'), base('c1-19') ]),
    day(4, 1, 'Clase: lassen + sich y sein + zu + Infinitivo + consolidación del Nominalstil', true, [
      consolida('c1-18', 3, 'Empieza por su Stellungnahme de diagnóstico: que cada uno lea una frase propia en voz alta y el grupo la pase a Nominalstil, o al revés si está recargada.'),
      consolida('c1-19', 3, 'Haz el ping-pong de parejas con frases del tema del Vortrag de hoy y corrige solo el caso y la coma.'),
      base('c1-01'),
      base('c1-02')
    ]),
    day(5, 1, 'Gerundivum + Atributo participial extendido + repaso: Konnektoren, cohesión', false, [ base('c1-03'), base('c1-04'), repaso('c1-22', NOTA_REPASO), repaso('c1-15', NOTA_REPASO) ]),
    day(6, 1, 'Indirekte Rede completa + Wiedergabe von Aufforderungen und Gerüchten + repaso: Nominalstil, Präpositionalgruppe', false, [ base('c1-20'), base('c1-08'), repaso('c1-18', NOTA_REPASO), repaso('c1-19', NOTA_REPASO) ]),
    day(7, 1, 'Recuperación semana 1: lassen + sich, sein + zu', false, [ repaso('c1-01', NOTA_LIBRE), repaso('c1-02', NOTA_LIBRE) ]),

    day(8, 2, 'Irrealis del pasado con modales + Strukturen mit Ersatzinfinitiv + repaso: Gerundivum, atributo participial', false, [ base('c1-05'), base('c1-06'), repaso('c1-03', NOTA_REPASO), repaso('c1-04', NOTA_REPASO) ]),
    day(9, 2, 'Clase: Präpositionen mit Genitiv + Colocaciones verbonominales + consolidación: Indirekte Rede, Aufforderungen, Konnektoren, cohesión', true, [
      consolida('c1-20', 6, 'Es la regla prioritaria de hoy: haz la rueda de prensa y fíjate en el paso a Konjunktiv II en plural (sie hätten, sie kämen).'),
      base('c1-21'),
      base('c1-14'),
      consolida('c1-08', 6, 'Encadénala con la rueda de prensa: el corresponsal transmite también una orden con sollen.'),
      consolida('c1-22', 2, 'Ya se trabajó en la clase del día 2: basta con una cadena de argumentos de tres minutos, atenta a la posición del verbo.'),
      consolida('c1-15', 2, 'Ya se trabajó en la clase del día 2: pide que corrijan en una carta formal propia los enganches entre frases (darüber, dies, er/sie).')
    ]),
    day(10, 2, 'Matizar: evidencialidad, modales subjetivos y Modalpartikeln + repaso: Nominalstil, Präpositionalgruppe', false, [ base('c1-07'), base('c1-24'), base('c1-23'), repaso('c1-18', NOTA_REPASO), repaso('c1-19', NOTA_REPASO) ]),
    day(11, 2, 'Clase: da, wobei e indem + consolidación: Irrealis, Ersatzinfinitiv, lassen + sich, sein + zu', true, [
      consolida('c1-05', 8, 'Haz la autopsia de un desastre y exige el orden de la subordinada al menos una vez por alumno.'),
      consolida('c1-06', 8, 'Relaciónala con la anterior, porque comparte el doble infinitivo: pasa tres frases de Präteritum a Perfekt y comprueba el auxiliar.'),
      base('c1-13'),
      base('c1-12'),
      consolida('c1-02', 4, 'Repaso corto: tres normas con sein + zu y su versión hablada con man muss.'),
      consolida('c1-01', 4, 'Repaso corto: que decidan en cada caso si cabe lässt sich (posibilidad) o hace falta ist zu (obligación).')
    ]),
    day(12, 2, 'Inversión estilística + Es como placeholder + repaso: Gerundivum, atributo participial, Genitiv-Präp., FVG', false, [ base('c1-16'), base('c1-17'), repaso('c1-03', NOTA_REPASO), repaso('c1-04', NOTA_REPASO), repaso('c1-21', NOTA_REPASO), repaso('c1-14', NOTA_REPASO) ]),
    day(13, 2, 'Repaso rápido: compuestos, trennbare/untrennbare Verben e irgend- + repaso: Indirekte Rede, Aufforderungen, matización', false, [ base('c1-09'), base('c1-10'), base('c1-11'), repaso('c1-20', NOTA_REPASO), repaso('c1-08', NOTA_REPASO), repaso('c1-07', NOTA_REPASO), repaso('c1-24', NOTA_REPASO), repaso('c1-23', NOTA_REPASO) ]),
    day(14, 2, 'Control + recuperación semana 2: da/wobei, indem', false, [ repaso('c1-12', NOTA_LIBRE), repaso('c1-13', NOTA_LIBRE) ]),

    day(15, 3, 'Integración: Irrealis, Ersatzinfinitiv, inversión, es + Stellungnahme sin repetir errores', false, [ repaso('c1-05', NOTA_INTEGRA), repaso('c1-06', NOTA_INTEGRA), repaso('c1-16', NOTA_INTEGRA), repaso('c1-17', NOTA_INTEGRA) ]),
    day(16, 3, 'Clase de integración: Genitiv-Präp., FVG y formación de palabras en Vortrag y Diskussion encadenados', true, [
      consolida('c1-21', 9, 'Actividad del día: cada alumno da un mini-Vortrag de dos minutos con al menos dos de estas preposiciones (angesichts para abrir, hinsichtlich para cambiar de punto); el público levanta la mano al oírlas.'),
      consolida('c1-14', 9, 'En la Diskussion posterior, cada réplica debe incluir un bloque: "in Frage stellen", "in Betracht ziehen", "Maßnahmen ergreifen".'),
      consolida('c1-10', 13, 'Recoge de los Vorträge los verbos separables mal colocados y corrígelos juntos con las tres pruebas.'),
      consolida('c1-09', 13, 'Pide que condensen en un compuesto dos conceptos de su Vortrag, con artículo ("die Kosten für die Energie" → "die Energiekosten").'),
      consolida('c1-11', 13, 'Es la más ligera: dedícale solo un par de minutos, sustituyendo los "irgendwie" de relleno del Vortrag por algo concreto.')
    ]),
    day(17, 3, 'Integración: matización (evidencialidad, modales, partículas) + carta formal', false, [ repaso('c1-07', NOTA_INTEGRA), repaso('c1-24', NOTA_INTEGRA), repaso('c1-23', NOTA_INTEGRA) ]),
    day(18, 3, 'Clase de integración: da/wobei + indem y matización para la Stellungnahme completa', true, [
      consolida('c1-24', 10, 'Primera vez en clase. Actividad: en la Stellungnahme de hoy, el párrafo de consecuencias lleva dos previsiones graduadas ("Das dürfte …", "Das könnte …"); antes se ensayan en voz alta con los detectives.'),
      consolida('c1-07', 10, 'Primera vez en clase. Contrástala con la indirekte Rede (día 6): que citen el mismo dato de dos formas, con soll y con Konjunktiv I, y elijan una para su texto.'),
      consolida('c1-13', 11, 'Actividad: cada alumno escribe la propuesta de su Stellungnahme con indem y el efecto con wodurch; el compañero subraya el verbo final.'),
      consolida('c1-12', 11, 'Actividad: abrir el párrafo de argumentos con da y añadir una reserva con wobei; se leen dos en voz alta y se comprueba la inversión.'),
      consolida('c1-16', 12, 'Primera vez en clase. Actividad de cierre: reescribir los comienzos de tres frases seguidas que empiecen por el sujeto, una de ellas con "Erst wenn …".')
    ]),
    day(19, 3, 'Integración: inversión + es + Vortrag y Diskussion encadenados', false, [ repaso('c1-16', NOTA_INTEGRA), repaso('c1-17', NOTA_INTEGRA) ]),
    day(20, 3, 'Integración: formación de palabras, Nominalstil, Indirekte Rede + Stellungnahme en dos versiones', false, [ repaso('c1-09', NOTA_INTEGRA), repaso('c1-10', NOTA_INTEGRA), repaso('c1-11', NOTA_INTEGRA), repaso('c1-18', NOTA_INTEGRA), repaso('c1-20', NOTA_INTEGRA) ]),
    day(21, 3, 'Recuperación semana 3: Genitiv-Präp., Konnektoren, modales subjetivos', false, [ repaso('c1-21', NOTA_LIBRE), repaso('c1-22', NOTA_LIBRE), repaso('c1-24', NOTA_LIBRE) ]),

    day(22, 4, 'Formato de examen: Lesen y Sprechen + Nominalstil, Präpositionalgruppe, Genitiv-Präp.', false, [ repaso('c1-18', NOTA_REFUERZO), repaso('c1-19', NOTA_REFUERZO), repaso('c1-21', NOTA_REFUERZO) ]),
    day(23, 4, 'Clase: simulacro Schreiben (Stellungnahme + carta formal, 80 min) con las reglas clave de escritura', true, [
      consolida('c1-18', 3, 'Antes del simulacro, calentamiento de cinco minutos: cada alumno prepara tres bloques nominales del tema que salga. Al corregir, revisa que no haya cadenas de genitivos.'),
      consolida('c1-22', 2, 'Que anoten en el borrador su cadena de conectores antes de escribir. Al terminar, el compañero rodea cada conector y comprueba solo la posición del verbo.'),
      consolida('c1-20', 6, 'En la Stellungnahme debe haber una cita indirecta con fuente. En la corrección, busca plurales sin pasar a Konjunktiv II (sie haben → sie hätten).'),
      consolida('c1-17', 12, 'Primera vez en clase: úsala como banco de fórmulas impersonales ("Es stellt sich die Frage, ob …", "Es wäre sinnvoll, …") y que cada alumno elija una para cada texto.')
    ]),
    day(24, 4, 'Puntos débiles: reglas de la argumentación', false, [ repaso('c1-20', NOTA_REFUERZO), repaso('c1-22', NOTA_REFUERZO), repaso('c1-23', NOTA_REFUERZO), repaso('c1-24', NOTA_REFUERZO) ]),
    day(25, 4, 'Clase: simulacro Sprechen completo + alternativas a la pasiva y atributo participial', true, [
      consolida('c1-23', 10, 'Primera vez en clase y la más útil para hoy: en la Diskussion del simulacro, una concesión con durchaus o schon antes de cada objeción. Quien observa lleva la cuenta.'),
      consolida('c1-04', 5, 'Primera vez en clase: después del simulacro, deshaz en relativas dos atributos de un texto de prensa. En el oral no hace falta producirlos; una relativa suena más natural.'),
      consolida('c1-03', 5, 'Primera vez en clase: trabájala justo después de la anterior con la escalera relativa → sein + zu → Gerundivum. Basta con reconocerla; en el oral no la pidas.'),
      consolida('c1-01', 4, 'En el Vortrag del simulacro, al menos dos usos de lässt sich en lugar de man kann ("Das lässt sich an einem Beispiel zeigen").'),
      consolida('c1-02', 4, 'Para el cierre del Vortrag, una fórmula preparada: "Abschließend ist festzuhalten, dass …" o "Es ist zu erwarten, dass …".')
    ]),
    day(26, 4, 'Escritura dirigida a los errores del simulacro: conectores y Nebensatz ↔ Präpositionalgruppe', false, [ repaso('c1-22', NOTA_REFUERZO), repaso('c1-19', NOTA_REFUERZO) ]),
    day(27, 4, 'Control 3: examen de gramática + oral · Irrealis, Ersatzinfinitiv, evidencialidad, Aufforderungen', false, [ repaso('c1-05', NOTA_REFUERZO), repaso('c1-06', NOTA_REFUERZO), repaso('c1-07', NOTA_REFUERZO), repaso('c1-08', NOTA_REFUERZO) ]),
    day(28, 4, 'Refuerzo final: registro de la carta formal (Genitiv-Präp., FVG)', false, [ repaso('c1-21', NOTA_REFUERZO), repaso('c1-14', NOTA_REFUERZO) ]),
    day(29, 4, 'Simulacro final (1/2): Lesen + Schreiben Teil 1 · Nominalstil', false, [ repaso('c1-18', NOTA_SIMULACRO) ]),
    day(30, 4, 'Simulacro final (2/2): Sprechen + Schreiben Teil 2 + gramática · modales subjetivos', false, [ repaso('c1-24', NOTA_SIMULACRO) ])
  ];
})();
