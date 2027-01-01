window.TEACHER_CLASES = window.TEACHER_CLASES || {};

(function () {
  var RULES = {
    'c2-01': {
      intro: 'En C2 el alumno ya no se equivoca tanto de gramática como de tono: una frase correcta puede sonar a ventanilla en un WhatsApp o a bar en una carta. El español sube de registro sobre todo con vocabulario culto y frases largas; el alemán lo hace además cambiando la construcción: del verbo al sustantivo, de la activa a la pasiva, de la relativa al participio. La trampa típica es la mezcla: un "Sehr geehrte Frau Krüger" seguido de "sorry", o un "Sie" que tres líneas después es un "du".',
      practica: [
        { incorrecto: 'Sehr geehrte Frau Krüger, Ihr Antrag ist uns leider durchgerutscht, sorry.', correcto: 'Sehr geehrte Frau Krüger, Ihr Antrag wurde leider übersehen. Wir bitten um Entschuldigung.' },
        { incorrecto: 'Kommst du heute Abend, oder ist deine Teilnahme nicht gewährleistet? (mensaje a una amiga)', correcto: 'Kommst du heute Abend, oder klappt es bei dir nicht?' },
        { incorrecto: 'Die Ergebnisse sind total krass. (en un artículo científico)', correcto: 'Die Ergebnisse sind bemerkenswert.' },
        { incorrecto: 'Könnten Sie mir bitte sagen, wann du Zeit hast?', correcto: 'Könnten Sie mir bitte sagen, wann Sie Zeit haben?' }
      ],
      pasos: [
        { titulo: '🟦 1. La misma idea en tres registros', texto: '', tabla: { headers: ['Coloquial', 'Neutro', 'Formal o administrativo'], rows: [['Das haut nicht hin.', 'Das funktioniert nicht.', 'Die Funktionsfähigkeit ist nicht gegeben.'], ['Hast du meine Mail gekriegt?', 'Haben Sie meine E-Mail bekommen?', 'Ich bitte um eine kurze Bestätigung des Eingangs.'], ['Die haben ihn rausgeschmissen.', 'Man hat ihm gekündigt.', 'Das Arbeitsverhältnis wurde beendet.']] } },
        { titulo: '🟩 2. Qué palancas se mueven', texto: 'Léxico (kriegen → bekommen → erhalten), construcción (Verbalstil → Nominalstil, activa → pasiva) y cercanía (partículas como halt o mal y elipsis, propias de lo hablado). Si se sube una palanca y las otras se quedan abajo, la mezcla se nota.' },
        { titulo: '🟧 3. Neutro no es coloquial', texto: '"Wir haben uns entschieden" es neutro y vale casi en cualquier sitio. Coloquial sería "Die Sache ist durch". El alumno tiende a llamar "coloquial" a todo lo que lleva un verbo activo y a inflar sin necesidad sus textos.' },
        { titulo: '🟨 4. Más formal no es mejor', texto: 'El estilo administrativo ("unter Berücksichtigung der Tatsache, dass …") cansa también al lector alemán. En un Vortrag o un Leserbrief funciona un registro culto pero claro: pocas nominalizaciones y verbos precisos.' },
        { titulo: '🟪 5. Para la clase', texto: 'Cambio de destinatario: el profesor da una noticia ("Der Aufzug ist kaputt", "Das Konzert fällt aus") y una tarjeta con el oyente (mejor amigo, vecina mayor, administración del edificio). El alumno la comunica sin decir a quién le habla y el grupo lo adivina señalando dos palabras que lo delatan.' }
      ],
      resumen: 'Elegir el registro antes de hablar y mantenerlo hasta el final: léxico, construcción y cercanía se mueven juntos. Coloquial: Das haut nicht hin; neutro: Das funktioniert nicht; administrativo: Die Funktionsfähigkeit ist nicht gegeben. Nunca mezclar du y Sie.'
    },
    'c2-02': {
      intro: 'Una Redewendung funciona como una sola palabra: se aprende entera, con su artículo, su caso y su registro. El español ayuda a medias: a veces coincide casi palabra por palabra ("das Handtuch werfen" = tirar la toalla), a veces cambia la imagen ("zwei Fliegen mit einer Klappe schlagen" = matar dos pájaros de un tiro) y a veces la parecida significa otra cosa. El hispanohablante falla por traducir la suya o por colocar una muy coloquial en un texto formal.',
      practica: [
        { incorrecto: 'Er nimmt mir die Haare. (me toma el pelo)', correcto: 'Er nimmt mich auf den Arm.' },
        { incorrecto: 'Wir dürfen die Entscheidung nicht auf der langen Bank schieben.', correcto: 'Wir dürfen die Entscheidung nicht auf die lange Bank schieben.' },
        { incorrecto: 'Das schlägt dem Fass die Krone aus!', correcto: 'Das schlägt dem Fass den Boden aus!' },
        { incorrecto: 'Der Vorstand hat bei diesem Problem Tomaten auf den Augen. (en un dictamen)', correcto: 'Der Vorstand verkennt dieses Problem.' }
      ],
      pasos: [
        { titulo: '🟦 1. Del español al alemán', texto: '', tabla: { headers: ['Español', 'Alemán', 'Relación'], rows: [['tirar la toalla', 'das Handtuch werfen', 'misma imagen'], ['poner las cartas sobre la mesa', 'die Karten auf den Tisch legen', 'misma imagen'], ['dar en el clavo', 'den Nagel auf den Kopf treffen', 'imagen parecida'], ['matar dos pájaros de un tiro', 'zwei Fliegen mit einer Klappe schlagen', 'otra imagen'], ['tomar el pelo a alguien', 'jemanden auf den Arm nehmen', 'otra imagen'], ['dar largas a un asunto', 'etwas auf die lange Bank schieben', 'otra imagen']] } },
        { titulo: '🟩 2. El bloque es fijo, el verbo no', texto: 'Se conjuga y se adapta la persona ("Du hast den Nagel auf den Kopf getroffen"), pero no se cambian el artículo, el número ni el caso. Con movimiento figurado va acusativo: "auf die lange Bank", "auf den Arm", "auf den Tisch".' },
        { titulo: '🟧 3. Parecidas que engañan', texto: '"ins Gras beißen" recuerda a "morder el polvo", pero no es ser derrotado: es morirse, y en tono muy coloquial. "jemandem auf den Zahn fühlen" tampoco es "tantear el terreno", sino examinar a alguien a fondo para ver qué sabe o qué pretende.' },
        { titulo: '🟨 4. Cada una tiene su registro', texto: 'Válidas también en un Vortrag o en la prensa: "den Nagel auf den Kopf treffen", "etwas auf die lange Bank schieben". Solo coloquiales: "Das ist nicht mein Bier", "Tomaten auf den Augen haben". Cultas: "Das ist nicht der Weisheit letzter Schluss". Una por intervención basta.' },
        { titulo: '🟪 5. Para la clase', texto: 'La historia sin nombre: cada alumno recibe una Redewendung y cuenta en un minuto una situación real a la que le vaya como anillo al dedo, sin decirla. El grupo la adivina y el narrador cierra la historia con ella dentro de una frase completa.' }
      ],
      resumen: 'Se aprende el bloque entero: imagen, artículo, caso y registro. Se busca el equivalente por función, no por palabras: tomar el pelo = auf den Arm nehmen. Una por intervención, donde encaje, y nunca una coloquial en un texto formal.'
    },
    'c2-03': {
      intro: 'Ironie, Euphemismus, Litotes y Hyperbel existen igual en español ("¡menudo éxito!", "nos ha dejado", "no está nada mal", "te lo he dicho mil veces"), así que el concepto no hay que explicarlo. Lo que se entrena es la medida y la forma alemana. La más rentable es la lítotes con "nicht un-": el hispanohablante la lee como negación o se queda a medias, y "nicht unerheblich" (considerable) acaba en "nicht erheblich" (sin importancia), que es justo lo contrario.',
      practica: [
        { incorrecto: 'Der Schaden ist nicht erheblich. (queriendo decir: es considerable)', correcto: 'Der Schaden ist nicht unerheblich.' },
        { incorrecto: 'Ihr Großvater ist letztes Jahr vergangen.', correcto: 'Ihr Großvater ist letztes Jahr von uns gegangen.' },
        { incorrecto: 'Ich sterbe von Hunger!', correcto: 'Ich sterbe vor Hunger!' },
        { incorrecto: 'Die Premiere war ein toller Erfolg. (ironía en una reseña, sin ninguna pista)', correcto: 'Die Premiere war ein toller Erfolg: Nach der Pause war der Saal halb leer.' }
      ],
      pasos: [
        { titulo: '🟦 1. Las cuatro figuras y su riesgo', texto: '', tabla: { headers: ['Figura', 'Ejemplo', 'Para qué', 'Riesgo'], rows: [['Ironie', 'Na, das hat ja hervorragend geklappt! (tras un fracaso)', 'criticar con distancia', 'que se entienda al pie de la letra'], ['Euphemismus', 'Die Firma baut Stellen ab. (= despide)', 'suavizar u ocultar', 'sonar a propaganda'], ['Litotes', 'Das ist nicht ganz unproblematisch.', 'valorar con elegancia', 'perder el "un-"'], ['Hyperbel', 'Das habe ich dir schon tausendmal gesagt!', 'dar énfasis', 'restar credibilidad en un texto formal']] } },
        { titulo: '🟩 2. Cuánto afirma una lítotes', texto: '"nicht uninteressant" afirma, pero el grado depende del contexto: puede ir de "tiene su interés" a "es muy interesante". Por eso sirve para criticar sin herir ("nicht ganz unproblematisch") y para elogiar sin entusiasmarse ("nicht unbegründet"). Negando un adjetivo sin "un-" también funciona: "nicht schlecht".' },
        { titulo: '🟧 3. Señales de la ironía', texto: 'En lo oral, el acento y partículas como ja ("Das ist ja ganz toll!"). Por escrito no hay tono: hace falta un dato que contradiga el elogio, unas comillas o una fórmula como "eine Ausstellung der besonderen Art".' },
        { titulo: '🟨 4. Eufemismos que conviene reconocer', texto: '"Preisanpassung" (casi siempre subida de precios), "freigesetzte Mitarbeiter" (despedidos), "von uns gegangen" (fallecido). En la Diskussion, llamar a las cosas por su nombre ("Gemeint sind Entlassungen") es un buen argumento.' },
        { titulo: '🟪 5. Para la clase', texto: 'Crítica con guante blanco: el profesor nombra algo desastroso (una película, un hotel, un discurso) y cada alumno lo valora dos veces, con una lítotes ("nicht gerade ein Meisterwerk") y con una ironía apoyada en un dato. El grupo decide cuál de las dos hace más daño.' }
      ],
      resumen: 'Litotes: nicht + un- = afirmar con reserva (nicht unerheblich = considerable). Ironie: siempre con una pista. Euphemismus: von uns gegangen, Stellen abbauen. Hyperbel: tausendmal, vor Hunger sterben; mejor no en textos formales.'
    },
    'c2-04': {
      intro: 'Entre lo que se dice y lo que se quiere decir hay un hueco, y cada lengua lo llena a su manera. "Es gibt noch Kuchen" es una invitación y "Ganz schön kalt hier, oder?" pide que cierren la ventana. El español hace lo mismo, pero pide con más soltura en imperativo ("pásame el informe"), mientras que en alemán un imperativo sin bitte ni mal suena fácilmente a orden. El alumno falla por contestar a la pregunta literal, por sonar brusco o por no ver lo que el otro da por supuesto.',
      practica: [
        { incorrecto: '„Kannst du mir mal das Salz geben?“ — „Ja, das kann ich.“ (y no se lo pasa)', correcto: '„Kannst du mir mal das Salz geben?“ — „Klar, hier, bitte.“' },
        { incorrecto: 'Gib mir den Bericht! (a una compañera, como petición amable)', correcto: 'Könntest du mir bitte den Bericht geben?' },
        { incorrecto: 'Wann hast du mit dem Rauchen aufgehört? (sin saber si fumaba)', correcto: 'Hast du früher geraucht?' },
        { incorrecto: '„Der Vortrag war … interessant.“ (con pausa) = Der Vortrag hat ihr sehr gut gefallen.', correcto: '„Der Vortrag war … interessant.“ (con pausa) = Der Vortrag hat ihr wohl nicht besonders gefallen.' }
      ],
      pasos: [
        { titulo: '🟦 1. Tres maneras de decir sin decir', texto: '', tabla: { headers: ['Fenómeno', 'Ejemplo', 'Qué comunica'], rows: [['petición indirecta', 'Könntest du das Fenster zumachen?', 'ciérralo, por favor'], ['implicatura', 'Hast du heute schon auf die Uhr geschaut?', 'llegas tarde o ya es tarde'], ['presuposición', 'Warum ist das Projekt gescheitert?', 'da por hecho que fracasó']] } },
        { titulo: '🟩 2. Cómo distinguirlas', texto: 'La implicatura se puede retirar: "Es gibt noch Kuchen, aber der ist für morgen". La presuposición aguanta incluso la negación: "Er hat nicht aufgehört zu rauchen" sigue dando por hecho que fumaba. Por eso es más difícil de atacar en una discusión.' },
        { titulo: '🟧 3. Sacar a la luz un supuesto', texto: 'Fórmulas listas: "Sie setzen dabei stillschweigend voraus, dass …", "Die Frage unterstellt, dass …", "Das klingt so, als ob …". Atención al verbo separable en voraussetzen: "Sie setzen … voraus", no "Sie voraussetzen".' },
        { titulo: '🟨 4. Frases de trabajo con segunda lectura', texto: '"Das müssten wir uns noch einmal genauer anschauen" suele ser un no de momento y "Ein interessanter Ansatz" puede esconder una reserva. Conviene no exagerar en el otro sentido: muchas veces el hablante alemán quiere decir exactamente lo que dice, y "Da bin ich anderer Meinung" es desacuerdo normal, no un ataque.' },
        { titulo: '🟪 5. Para la clase', texto: '¿Qué quiere en realidad?: un alumno dice una frase inocente con una intención secreta ("Musst du morgen früh raus?" = vete ya). El compañero reacciona a la intención, no a la frase, y el grupo explica qué pista la ha delatado: la situación, la pausa o el tono.' }
      ],
      resumen: 'Petición indirecta: se responde con la acción. Implicatura: se insinúa y se puede retirar. Presuposición: se da por hecha y resiste la negación. Para destaparla: "Sie setzen stillschweigend voraus, dass …". Pedir con Könntest du …?, no con el imperativo a secas.'
    },
    'c2-05': {
      intro: 'El texto científico alemán quita del centro al autor y mide cada afirmación. El español académico se apoya en "se" ("se ha demostrado que…", "cabe suponer que…"); en alemán esa función se reparte entre la pasiva, "man" y "lassen + sich". Las dos trampas son los calcos ("el estudio trata de…" no es "die Studie handelt sich um…", y para "realizar un estudio" lo habitual es "durchführen") y afirmar de más: una encuesta rara vez "beweist" algo.',
      practica: [
        { incorrecto: 'Die Studie handelt sich um Schlafstörungen.', correcto: 'Die Studie handelt von Schlafstörungen.' },
        { incorrecto: 'Die Umfrage unter 80 Personen beweist, dass Lärm krank macht.', correcto: 'Die Umfrage unter 80 Personen deutet darauf hin, dass Lärm krank macht.' },
        { incorrecto: 'Man geht davon, dass die Nachfrage weiter steigt.', correcto: 'Man geht davon aus, dass die Nachfrage weiter steigt.' },
        { incorrecto: 'Ich habe gesehen, dass der Effekt ziemlich klein ist. (en un Abstract)', correcto: 'Es zeigte sich, dass der Effekt gering ist.' }
      ],
      pasos: [
        { titulo: '🟦 1. De la certeza a la cautela', texto: '', tabla: { headers: ['Fuerza', 'Fórmula', 'Cuándo'], rows: [['alta', 'Die Daten belegen, dass …', 'resultado sólido y repetido'], ['media', 'Die Ergebnisse legen nahe, dass …', 'interpretación bien apoyada'], ['baja', 'Die Ergebnisse deuten darauf hin, dass …', 'indicios'], ['mínima', 'Denkbar wäre auch, dass …', 'hipótesis alternativa']] } },
        { titulo: '🟩 2. Quitar el "yo"', texto: 'Pasiva ("Es konnte gezeigt werden, dass …", "Befragt wurden 80 Personen"), man ("Man geht davon aus, dass …"), lassen + sich ("Daraus lässt sich ableiten, dass …") o el propio trabajo como sujeto ("Die vorliegende Studie untersucht …"). El "ich" no está prohibido, y en muchas disciplinas es aceptable, pero no para opinar.' },
        { titulo: '🟧 3. Impersonal no es cauteloso', texto: '"Es wurde nachgewiesen, dass …" es impersonal y, a la vez, muy tajante. La cautela la ponen el verbo (nahelegen, hindeuten auf), un adverbio (möglicherweise, vermutlich) o el modal (könnte, dürfte). Una marca por frase es suficiente.' },
        { titulo: '🟨 4. Condensar y citar', texto: 'Un grupo nominal resume toda una frase: "Die Methoden werden weiterentwickelt" → "die Weiterentwicklung der Methoden". Las fuentes se integran con "laut + Name (Jahr)" o con Konjunktiv I: "Die Autorin betont, der Effekt sei gering".' },
        { titulo: '🟪 5. Para la clase', texto: 'El comité científico: cada alumno suelta un titular tajante ("Kaffee macht intelligent!") y otro lo corrige como investigador en una frase: "Die Ergebnisse deuten darauf hin, dass Kaffee die Konzentration kurzfristig verbessern kann". El comité pregunta: "Wie viele Personen wurden befragt?".' }
      ],
      resumen: 'Sin yo: pasiva, man, lässt sich, die vorliegende Studie. Con cautela: nahelegen, hindeuten auf, könnte, möglicherweise. Impersonal y cauteloso son dos cosas distintas. Lo habitual es eine Studie durchführen, mejor que realisieren; una encuesta casi nunca beweist nada.'
    },
    'c2-06': {
      intro: 'Esta regla es solo para leer: el alumno tiene que reconocer formas antiguas y entenderlas, no usarlas. El español tiene su propio cajón ("hágase la luz", "vuestra merced", "fuese y no hubo nada"), y esa comparación tranquiliza: también un hispanohablante las entiende sin decirlas. El peligro es confundirlas con formas actuales: "ward" con war, "Er" como tratamiento con una tercera persona, o "gedachte ihrer" con un plan.',
      practica: [
        { incorrecto: '„Und es ward Licht.“ = Und es war Licht da.', correcto: '„Und es ward Licht.“ = Und es wurde Licht.' },
        { incorrecto: '„Was will Er hier?“ (un señor a su criado, en un texto antiguo) = Was will dieser andere Mann hier?', correcto: '„Was will Er hier?“ (un señor a su criado, en un texto antiguo) = Was wollen Sie hier?' },
        { incorrecto: '„Er gedachte ihrer.“ = Er hatte etwas mit ihr vor.', correcto: '„Er gedachte ihrer.“ = Er dachte an sie.' },
        { incorrecto: 'Die Firma ward 1998 gegründet. (en un informe actual)', correcto: 'Die Firma wurde 1998 gegründet.' }
      ],
      pasos: [
        { titulo: '🟦 1. Qué se ve y cómo se diría hoy', texto: '', tabla: { headers: ['Forma antigua', 'Ejemplo', 'Hoy'], rows: [['ward (Präteritum de werden, singular)', 'Und es ward Licht. (Génesis, trad. de Lutero)', 'Und es wurde Licht.'], ['Konjunktiv I de deseo', 'Dein Wille geschehe. (Padrenuestro)', 'Dein Wille soll geschehen.'], ['auf dass', '…, auf dass wir klug werden. (Salmo 90, trad. de Lutero)', '…, damit wir klug werden.'], ['-en en el dativo femenino', 'Fest gemauert in der Erden (Schiller, „Das Lied von der Glocke“)', 'in der Erde'], ['Er / Sie (singular) como tratamiento', 'Hat Er mich verstanden?', 'Haben Sie mich verstanden?']] } },
        { titulo: '🟩 2. ward no es war', texto: '"ward" viene de werden y expresa cambio; "war" viene de sein y describe un estado. Solo existe en singular; el plural fue siempre "wurden". En un texto: si cabe "wurde", es ward.' },
        { titulo: '🟧 3. möge y sei: deseo, no posibilidad', texto: '"Möge er in Frieden ruhen" equivale a "que descanse en paz". Aquí no significa ni "gustar" ni "quizá". Es solemne más que muerto: aún se encuentra en discursos, brindis y esquelas.' },
        { titulo: '🟨 4. Fósiles que siguen vivos', texto: 'Algunas formas antiguas han quedado dentro de expresiones normales de hoy: "Gott sei Dank", "es sei denn", "zu Hause", "mehr denn je". No son arcaísmos para el hablante actual. Ayudan a reconocer la misma pieza cuando aparece suelta en un clásico.' },
        { titulo: '🟪 5. Para la clase', texto: 'Traductores del tiempo: el profesor lee en voz alta una línea antigua de la tabla. Los alumnos levantan la mano al oír la forma que hoy no se diría, explican qué es y dan la versión en alemán estándar actual. Nadie tiene que inventar frases con formas antiguas.' }
      ],
      resumen: 'Solo reconocer. ward = wurde (no war). Konjunktiv I suelto (sin estilo indirecto) = casi siempre deseo: dein Wille geschehe, möge er ruhen. auf dass = damit. Er como tratamiento = Sie. Al hablar y escribir, siempre la forma actual.'
    },
    'c2-07': {
      intro: 'El objetivo es entender y situar al hablante, nunca imitarlo. Al hispanohablante conviene avisarle de que la distancia es mayor que entre un andaluz y un argentino: el Schweizerdeutsch o el Plattdeutsch hablados pueden resultar incomprensibles incluso para otros alemanes. Hay que separar tres cosas que se confunden: el dialecto ("I hob koa Zeit"), la variedad estándar de cada país ("Jänner" es alemán estándar de Austria) y la lengua coloquial de una región ("Moin").',
      practica: [
        { incorrecto: '„Heuer fahren wir ans Meer.“ (Austria, Baviera) = Heute fahren wir ans Meer.', correcto: '„Heuer fahren wir ans Meer.“ (Austria, Baviera) = Dieses Jahr fahren wir ans Meer.' },
        { incorrecto: '„Wir treffen uns um viertel zehn.“ (Leipzig, Stuttgart) = um 10.15 Uhr', correcto: '„Wir treffen uns um viertel zehn.“ (Leipzig, Stuttgart) = um 9.15 Uhr' },
        { incorrecto: '„Moin!“ (Hamburgo, a las ocho de la tarde) = Guten Morgen!', correcto: '„Moin!“ (Hamburgo, a las ocho de la tarde) = Hallo!' },
        { incorrecto: 'Moin, mit großem Interesse habe ich Ihre Stellenanzeige gelesen. (carta de solicitud)', correcto: 'Sehr geehrte Damen und Herren, mit großem Interesse habe ich Ihre Stellenanzeige gelesen.' }
      ],
      pasos: [
        { titulo: '🟦 1. Una frase, cuatro mapas', texto: '', tabla: { headers: ['Variedad', 'Ich habe keine Zeit', 'Dónde', 'Pistas'], rows: [['estándar', 'Ich habe keine Zeit.', 'escuela, noticias, textos', '—'], ['bávaro', 'I hob koa Zeit.', 'sur y este de Baviera y casi toda Austria', 'i, koa, mia san; diminutivo -erl'], ['alemánico (suizo)', 'Ich ha kei Ziit.', 'Suiza de habla alemana; dialectos emparentados en Vorarlberg, Alsacia y sur de Baden', 'Ziit, Huus; diminutivo -li'], ['bajo alemán (Platt)', 'Ik heff keen Tied.', 'norte de Alemania', 'ik, dat, wat, maken, Water']] } },
        { titulo: '🟩 2. La pista del norte: p, t, k', texto: 'El Platt conserva consonantes que en el sur cambiaron: maken / machen, Water / Wasser, Tied / Zeit, ik / ich. Quien sabe inglés reconoce water y make. "dat" y "wat" también se oyen en Colonia y el Ruhr, así que por sí solas no prueban que alguien hable Platt.' },
        { titulo: '🟧 3. Estándar de Austria y de Suiza', texto: 'No son errores ni dialecto: en Austria, Jänner (Januar), Erdäpfel (Kartoffeln), Sackerl (Tüte); en Suiza, Velo (Fahrrad), parkieren (parken), Trottoir (Gehweg) y ss en lugar de ß. El mapa no acaba ahí: en el centro están, entre otros, el Hessisch, el Sächsisch y el Kölsch.' },
        { titulo: '🟨 4. Saludos que sitúan', texto: '"Grüß Gott" y "Servus" apuntan al sur de Alemania y a Austria, "Grüezi" a Suiza y "Moin" al norte, a cualquier hora del día. "Servus" sirve para saludar y para despedirse, y es de confianza.' },
        { titulo: '🟪 5. Para la clase', texto: '¿De dónde es?: el profesor pone un audio corto o lee una frase de la tabla. Los alumnos señalan la zona en un mapa, nombran la pista que han oído y dicen la frase en alemán estándar. Solo se puntúa reconocer y comprender; nadie imita el acento.' }
      ],
      resumen: 'Solo comprender. Sur: i, koa, -erl (bávaro); ha, Ziit, -li (suizo). Norte: ik, dat, maken (Platt). Jänner y Velo son estándar de Austria y Suiza. heuer = dieses Jahr; viertel zehn = 9.15; Moin vale todo el día. Se responde en estándar.'
    },
    'c2-08': {
      intro: 'Son las señales de tráfico del discurso: avisan de lo que viene, reformulan, conceden, cierran. El español tiene las mismas ("hasta donde sé", "dicho de otro modo", "cabría objetar que…"), y de ahí nacen los dos fallos: calcar la preposición ("in anderen Worten") y olvidar que en alemán la fórmula suele ocupar la primera posición y arrastra el verbo detrás. Aprendidas como bloque dan al alumno tiempo para pensar sin quedarse callado.',
      practica: [
        { incorrecto: 'Soweit ich weiß, es gibt dazu keine Studie.', correcto: 'Soweit ich weiß, gibt es dazu keine Studie.' },
        { incorrecto: 'In anderen Worten: Das Projekt ist gescheitert.', correcto: 'Mit anderen Worten: Das Projekt ist gescheitert.' },
        { incorrecto: 'Abschließend lässt sagen, dass der Nutzen überwiegt.', correcto: 'Abschließend lässt sich sagen, dass der Nutzen überwiegt.' },
        { incorrecto: 'Man könnte einwenden, dass das ist zu teuer.', correcto: 'Man könnte einwenden, dass das zu teuer ist.' }
      ],
      pasos: [
        { titulo: '🟦 1. Qué quiero hacer y con qué fórmula', texto: '', tabla: { headers: ['Función', 'Fórmula', 'En español'], rows: [['anunciar', 'Ich möchte zunächst auf … eingehen.', 'primero me referiré a…'], ['cambiar de punto', 'Damit komme ich zu …', 'con esto paso a…'], ['relativizar', 'Soweit ich weiß, … / Soweit ich das beurteilen kann, …', 'hasta donde sé / puedo juzgar'], ['reformular', 'Mit anderen Worten: … / Das heißt, …', 'en otras palabras / es decir'], ['poner un ejemplo', 'Nehmen wir etwa …', 'tomemos por ejemplo…'], ['anticipar una objeción', 'Man könnte einwenden, dass …', 'cabría objetar que…'], ['concluir', 'Abschließend lässt sich sagen, dass …', 'para concluir, cabe decir que…']] } },
        { titulo: '🟩 2. ¿Cuenta como posición 1?', texto: 'Con "Soweit ich weiß, …", "Abschließend …" o "Meines Erachtens …", sí: después va el verbo ("Meines Erachtens greift das zu kurz"). Con dos puntos, no: "Mit anderen Worten: Das greift zu kurz". Los dos puntos reinician la frase.' },
        { titulo: '🟧 3. Objetar y responder', texto: 'La fórmula de objeción abre una puerta que hay que cerrar: "Man könnte einwenden, dass das teuer ist. Dem ist entgegenzuhalten, dass …". Quien presenta la objeción y no contesta debilita su propia tesis.' },
        { titulo: '🟨 4. Señales, no relleno', texto: 'Tres o cuatro por Vortrag: una al abrir, una en cada cambio de punto y una al cerrar. Si cada frase empieza con una fórmula, suena aprendido de memoria y desaparece el contenido.' },
        { titulo: '🟪 5. Para la clase', texto: 'Discurso vacío: cada alumno habla un minuto sobre un tema absurdo ("Warum Socken immer verschwinden") y tiene que anunciar, poner un ejemplo, anticipar una objeción y concluir, cada vez con su fórmula. Los demás levantan un dedo cada vez que reconocen una función.' }
      ],
      resumen: 'Anunciar, cambiar de punto, reformular, objetar, concluir: cada función con su bloque. Soweit ich weiß, + verbo; Mit anderen Worten: + frase normal; lässt sich sagen, dass … + verbo al final. Tras einwenden hay que responder.'
    },
    'c2-09': {
      intro: 'En C1 el alumno eligió entre muss, dürfte y könnte; aquí combina el modal con eigentlich, wohl, kaum o doch para decir exactamente cuánto se fía. El español dispone de "en principio debería", "difícilmente será" o "bien podría haberse evitado", pero coloca la doble negación con alegría y el alumno la arrastra: "kaum" ya niega, no admite otro "nicht". El segundo escollo es el final de la frase, cuando se juntan pasiva, modal y pasado.',
      practica: [
        { incorrecto: 'Das dürfte wohl kaum nicht stimmen. (es poco probable que sea cierto)', correcto: 'Das dürfte wohl kaum stimmen.' },
        { incorrecto: 'Eigentlich das müsste reichen.', correcto: 'Eigentlich müsste das reichen.' },
        { incorrecto: 'Der Schaden hätte vermieden können werden.', correcto: 'Der Schaden hätte vermieden werden können.' },
        { incorrecto: 'Das hätte sich vermieden lassen, wenn man früher reagiert hätte.', correcto: 'Das hätte sich vermeiden lassen, wenn man früher reagiert hätte.' }
      ],
      pasos: [
        { titulo: '🟦 1. Cada combinación, un matiz', texto: '', tabla: { headers: ['Combinación', 'Ejemplo', 'Matiz'], rows: [['müsste eigentlich', 'Der Brief müsste eigentlich schon da sein.', 'por lógica sí, pero no me consta'], ['dürfte wohl', 'Das dürfte wohl am Wetter liegen.', 'estimación prudente'], ['dürfte wohl kaum', 'Das dürfte wohl kaum stimmen.', 'muy poco probable'], ['sollte doch eigentlich', 'Das sollte doch eigentlich möglich sein.', 'expectativa razonable, con un punto de reproche'], ['hätte durchaus … können', 'Man hätte durchaus früher reagieren können.', 'posibilidad real que se dejó pasar']] } },
        { titulo: '🟩 2. Dónde va el adverbio', texto: 'eigentlich puede abrir la frase, y entonces el verbo va detrás: "Eigentlich müsste das reichen". wohl, con este sentido de suposición, se queda en el interior: "Das dürfte wohl reichen".' },
        { titulo: '🟧 3. El final de la frase, pieza a pieza', texto: 'Activa: "Man hätte den Schaden vermeiden können". Pasiva: "Der Schaden hätte vermieden werden können". Con lassen: "Der Schaden hätte sich vermeiden lassen". En las tres, el verbo que modaliza (können, lassen) cierra en infinitivo.' },
        { titulo: '🟨 4. Suposición sobre el pasado', texto: 'No confundir el reproche con la conjetura: "Er hätte das wissen müssen" (tenía que haberlo sabido) y "Er dürfte das wohl gewusst haben" (seguramente lo sabía). Más de dos marcas de duda en una frase ya no matizan: confunden.' },
        { titulo: '🟪 5. Para la clase', texto: 'El compañero que no llega: "Marek ist immer noch nicht da". Por turnos, cada alumno añade una suposición o una valoración sin repetir combinación: "Er müsste eigentlich längst hier sein", "Er dürfte wohl im Stau stehen", "Er hätte wenigstens anrufen können". Pierde quien repite.' }
      ],
      resumen: 'müsste eigentlich = por lógica sí, con reserva; dürfte wohl (kaum) = estimación prudente; hätte … können/müssen = lo que no se hizo. kaum ya niega. Pasiva en pasado: hätte vermieden werden können; con lassen: hätte sich vermeiden lassen.'
    },
    'c2-10': {
      intro: 'El alumno suele escribir todo con la misma plantilla de ensayo. En C2 cada género tiene su apertura, su voz y su cierre: el Leserbrief opina y se refiere a un artículo, el Gutachten valora sin "ich", el Protokoll no opina en absoluto. Ojo con los nombres: "Protokoll" es aquí el acta de una reunión, no el protocolo, y "Gutachten" es un dictamen. Del español se arrastran la coma tras "Con respecto a su artículo, …" y el comentario personal donde no cabe.',
      practica: [
        { incorrecto: 'Zu Ihrem Artikel vom 12. März, ich möchte anmerken, dass wichtige Zahlen fehlen.', correcto: 'Zu Ihrem Artikel vom 12. März möchte ich anmerken, dass wichtige Zahlen fehlen.' },
        { incorrecto: 'Ich finde den Umbau super und würde sofort anfangen. (en un Gutachten)', correcto: 'Der Umbau ist uneingeschränkt zu empfehlen.' },
        { incorrecto: 'Frau Krüger sagte, der Zeitplan sei unrealistisch, und da hat sie völlig recht. (en un Protokoll)', correcto: 'Frau Krüger wies darauf hin, dass der Zeitplan unrealistisch sei.' },
        { incorrecto: 'Im Folgenden wird beurteilt, ob ist der Umbau sinnvoll.', correcto: 'Im Folgenden wird beurteilt, ob der Umbau sinnvoll ist.' }
      ],
      pasos: [
        { titulo: '🟦 1. Cuatro textos, cuatro voces', texto: '', tabla: { headers: ['Texto', 'Apertura', 'Voz', 'Cierre'], rows: [['Essay', 'un Aufhänger: escena, pregunta, contraste', 'personal y argumentada', 'una idea que se recuerde'], ['Leserbrief', 'Zu Ihrem Artikel „…“ vom … möchte ich anmerken, dass …', 'ich, opinión clara', 'petición concreta, nombre y lugar'], ['Gutachten', 'Im Folgenden wird beurteilt, ob …', 'impersonal, razonada', 'Die Umsetzung ist daher (nur bedingt) zu empfehlen.'], ['Protokoll', 'Datum, Ort, Anwesende, Tagesordnung', 'neutral, sin ich', 'Beschlüsse, nächster Termin, Unterschrift']] } },
        { titulo: '🟩 2. El tiempo y el modo del Protokoll', texto: 'Hechos y acuerdos, normalmente en presente ("Die Gruppe beschließt, …"); en pasado también es posible, pero sin alternar. Lo que dice cada persona, en indirekte Rede: "Herr Yilmaz betont, die Kosten seien gestiegen".' },
        { titulo: '🟧 3. El Leserbrief contesta, no resume', texto: 'Una frase para situar el artículo, otra para la tesis que se discute y el resto para la propia posición. Citar con Konjunktiv I ("Der Autor behauptet, …") evita que parezca opinión de quien escribe.' },
        { titulo: '🟨 4. El ensayo no es un formulario', texto: 'Introducción, argumentos y conclusión dan el esqueleto, pero el Essay alemán admite una voz más libre que la Erörterung escolar. Lo que no perdona es empezar con "In diesem Essay werde ich über … schreiben".' },
        { titulo: '🟪 5. Para la clase', texto: 'Un hecho, cuatro plumas: el ayuntamiento quiere cerrar la biblioteca del barrio. Cada alumno saca un tipo de texto y dice en voz alta solo su primera y su última frase. El grupo adivina el género y corrige lo que no encaja en la voz.' }
      ],
      resumen: 'Essay: voz propia y tesis. Leserbrief: Zu Ihrem Artikel vom … möchte ich …, opinión y petición. Gutachten: Im Folgenden wird beurteilt, ob …, impersonal y con dictamen. Protokoll (= acta): neutral, sin opinión, indirekte Rede.'
    }
  };

  function base(id) {
    var r = RULES[id];
    return { ruleId: id, intro: r.intro, practica: r.practica, pasos: r.pasos, resumen: r.resumen };
  }

  function repaso(id, nota) {
    var b = base(id);
    b.intro = b.intro + ' Nota para el profesor: ' + nota;
    return b;
  }

  function consolida(id, desdeDia, actividad) {
    return repaso(id, 'el alumno ya estudió esta regla en el plan el día ' + desdeDia + ', así que no la presentes desde cero. ' + actividad);
  }

  function day(n, semana, focus, live, reglas) {
    return { day: n, semana: semana, focus: focus, ruleIds: reglas.map(function (r) { return r.ruleId; }), esClaseEnVivo: live, contenido: { reglas: reglas } };
  }

  var NOTA_REPASO = 'en el plan del alumno hoy toca repaso espaciado de esta regla (🎯 Practicar). Si surge, práctica breve con ejemplos nuevos, sin reexplicar desde cero.';

  // Mirrors PLANS.c2 (plan.js): each day carries the C2 rules its tasks link (C1 links stay out of ruleIds); change both together.
  // Live classes add already studied rules, up to 5 in total, only when they serve that day's production.
  window.TEACHER_CLASES.c2 = [
    day(1, 1, 'Metaidioma y fórmulas discursivas + grabación y ensayo de partida', false, [ base('c2-08') ]),
    day(2, 1, 'Clase: Registro y variación estilística + consolidación: fórmulas discursivas para el Vortrag', true, [
      repaso('c2-01', 'es la regla nueva de hoy. Llévala al Vortrag del día: cada alumno dice la primera frase de su tema como se la contaría a un amigo y después en registro formal ("Ich möchte Ihnen heute einen Überblick über … geben"). El grupo nombra qué ha cambiado.'),
      consolida('c2-08', 1, 'Monta con el grupo el esqueleto del Vortrag de hoy: anunciar, cambiar de punto, ejemplo y cierre con "Abschließend lässt sich sagen, dass …". Cada uno lo recorre en un minuto con su tema, solo con las fórmulas y una palabra clave por punto.')
    ]),
    day(3, 1, 'Características de tipos de texto + Leserbrief + repaso: registro', false, [ base('c2-10'), repaso('c2-01', NOTA_REPASO) ]),
    day(4, 1, 'Clase: Modalidad compleja + consolidación: fórmulas discursivas y tipos de texto para la Diskussion', true, [
      repaso('c2-09', 'es la regla nueva de hoy. Úsala en la Diskussion del día: nadie puede rebatir sin matizar antes ("Das dürfte in den meisten Fällen zutreffen, allerdings …"), y cada alumno debe colocar además un "müsste eigentlich" propio.'),
      consolida('c2-08', 1, 'Ya se trabajó en la clase del día 2; hoy, solo reformular y objetar. En la Diskussion, cada uno resume primero al otro ("Das heißt, Sie sind der Ansicht, dass …") y luego contesta con "Man könnte einwenden, dass …".'),
      consolida('c2-10', 3, 'Primera vez en clase. Une escritura y debate: cada alumno convierte la tesis de su Leserbrief del día 3 en la intervención que abre la Diskussion. El grupo señala qué fórmulas solo valen por escrito ("Zu Ihrem Artikel vom …") y propone la versión oral ("Ich habe kürzlich einen Artikel gelesen, in dem …").')
    ]),
    day(5, 1, 'Convenciones del texto científico + Abstract breve + repaso: registro, modalidad compleja', false, [
      base('c2-05'),
      repaso('c2-01', 'el alumno reformula hoy frases con esta regla en su plan. Si trae dudas, pregúntale por el destinatario de cada frase; puede haber más de una respuesta válida.'),
      repaso('c2-09', NOTA_REPASO)
    ]),
    day(6, 1, 'Fraseología e idiomatismos + Vortrag + repaso: tipos de texto, texto científico', false, [
      base('c2-02'),
      repaso('c2-10', 'hoy el alumno escribe en su plan la primera frase de un Leserbrief, de un Gutachten y de un Protokoll. Revisa solo que cada apertura tenga la voz de su género.'),
      repaso('c2-05', NOTA_REPASO)
    ]),
    day(7, 1, 'Recuperación semana 1: modalidad compleja, fraseología', false, [
      repaso('c2-09', 'día de recuperación del plan. El alumno escribe tres frases sobre alguien que llega tarde: con müsste eigentlich, con dürfte wohl y con hätte … können. Corrige sobre ellas (la tercera no supone nada: valora lo que no se hizo), sin añadir contenido a la regla.'),
      repaso('c2-02', 'día de recuperación del plan. Repaso con 🎯 Practicar; pide como mucho una Redewendung dentro de una frase suya y comprueba caso y registro.')
    ]),

    day(8, 2, 'Arcaísmos y registro literario (solo reconocer) + reseña de una novela + repaso: texto científico, fórmulas discursivas', false, [
      base('c2-06'),
      repaso('c2-05', 'hoy el alumno suaviza en su plan una afirmación tajante ("Das beweist, dass …" → "Die Ergebnisse deuten darauf hin, dass …"). Comprueba que cambie la fuerza de la afirmación, no solo las palabras.'),
      repaso('c2-08', NOTA_REPASO)
    ]),
    day(9, 2, 'Clase: Figuras retóricas + consolidación: fraseología, registro y arcaísmos (solo reconocer) en torno a la Diskussion', true, [
      repaso('c2-03', 'es la regla nueva de hoy. En la Diskussion del día, la primera crítica de cada alumno va con una lítotes ("Das ist nicht ganz unproblematisch, denn …"). Si alguien usa ironía, el interlocutor dice qué ha entendido.'),
      consolida('c2-02', 6, 'Primera vez en clase. En la Diskussion, una sola Redewendung por persona y solo para rematar un argumento ("Das dürfen wir nicht auf die lange Bank schieben"). El grupo juzga si encaja y si el registro es el adecuado.'),
      consolida('c2-01', 2, 'El plan la repasa también hoy. Un observador anota durante la Diskussion las expresiones demasiado coloquiales y, al final, el grupo las pasa a registro formal.'),
      consolida('c2-06', 8, 'Primera vez en clase, y solo para reconocer. Sirve de arranque para la Diskussion: lee dos líneas de la tabla, que localicen la forma antigua y la digan en alemán actual, y después que discutan si conviene modernizar los clásicos para el colegio. Nadie tiene que usar formas antiguas.')
    ]),
    day(10, 2, 'Variantes dialectales (solo comprensión) + Protokoll breve + repaso: figuras retóricas', false, [ base('c2-07'), repaso('c2-03', NOTA_REPASO) ]),
    day(11, 2, 'Clase: Ambigüedad pragmática + consolidación: modalidad compleja para el Vortrag, dialectos y arcaísmos (solo reconocer)', true, [
      repaso('c2-04', 'es la regla nueva de hoy. En el Vortrag del día, cada alumno deja una duda en el aire sin resolverla, como pide el plan ("Ob das der Weisheit letzter Schluss ist, sei dahingestellt"). El público dice qué ha entendido y en qué se ha basado.'),
      consolida('c2-09', 4, 'El plan la repasa también hoy. En la parte final del Vortrag, una previsión prudente ("Das dürfte wohl …") y una oportunidad perdida ("Man hätte durchaus … können").'),
      consolida('c2-07', 10, 'Primera vez en clase, y solo comprensión. Calentamiento para el Vortrag: pon un minuto de radio de Austria o de Suiza, que sitúen al hablante por una pista y que uno exponga en treinta segundos, en alemán estándar, lo que ha entendido.'),
      consolida('c2-06', 8, 'Ya se trabajó en la clase del día 9; hoy, dos minutos de reconocimiento. Parte del "sei dahingestellt" del Vortrag: que identifiquen la forma (Konjunktiv I) y separen las fórmulas que siguen vivas ("Gott sei Dank", "es sei denn") de lo que solo se encuentra leyendo ("ward"). No pidas producir formas antiguas.')
    ]),
    day(12, 2, 'Consolidación: figuras retóricas y ambigüedad pragmática + ensayo completo', false, [
      repaso('c2-03', 'hoy el alumno escribe en su plan una lítotes y un eufemismo sobre una película mala, y debe incluir una lítotes en su ensayo. Comprueba que no se haya perdido el "un-" y que no haya más de una.'),
      repaso('c2-04', NOTA_REPASO)
    ]),
    day(13, 2, 'Consolidación: dialectos (solo comprensión) y fraseología + Diskussion', false, [
      repaso('c2-07', 'hoy el alumno escucha unos minutos de Bayern 1, ORF o SRF y anota dos rasgos que reconozca. Pídele solo que los nombre y los sitúe; no tiene que imitarlos.'),
      repaso('c2-02', NOTA_REPASO)
    ]),
    day(14, 2, 'Control + recuperación semana 2: ambigüedad pragmática', false, [
      repaso('c2-04', 'día de recuperación y control. El alumno explica en su plan qué insinúan "Ganz schön kalt hier, oder?" y "Hast du heute schon auf die Uhr geschaut?". Retoma esas dos frases, sin añadir contenido a la regla.')
    ]),

    day(15, 3, 'Integración: arcaísmos (solo reconocer) + Leserbrief que cuestiona supuestos', false, [
      repaso('c2-06', 'repaso de reconocimiento (🎯 Practicar). En el Leserbrief de hoy no debe aparecer ninguna forma antigua; el Konjunktiv I que sí necesita es el de la cita. La Umformung del día es de reglas C1: Nominalstil (c1-18) y Präpositionalgruppe (c1-19).')
    ]),
    day(16, 3, 'Clase de integración: figuras retóricas, fórmulas discursivas, registro y modalidad compleja en el Vortrag', true, [
      consolida('c2-03', 9, 'Actividad del día: cada alumno coloca a propósito dos figuras en su Vortrag. El público anota cuáles ha oído y para qué servían; si una no se ha entendido, se reformula.'),
      consolida('c2-08', 1, 'Trabaja el armazón del Vortrag: gancho con "Man stelle sich einmal vor, …", una transición por punto ("Damit komme ich zu …") y un cierre que retome el gancho.'),
      consolida('c2-01', 2, 'El alumno la reformula hoy en su plan. Cada uno repite los primeros treinta segundos de su Vortrag para otro público (especialistas o una clase de instituto) y el grupo comprueba que el cambio llegue también a la construcción.'),
      consolida('c2-09', 4, 'El plan la repasa también hoy. Hace de contrapeso a la retórica: después de una exageración en el Vortrag, la afirmación seria va graduada ("Das dürfte wohl …", "Eigentlich müsste man …").')
    ]),
    day(17, 3, 'Integración: dialectos (solo comprensión) + Gutachten breve', false, [
      repaso('c2-07', 'repaso de comprensión (🎯 Practicar): situar al hablante y pasar la frase a alemán estándar. El Gutachten de hoy va íntegramente en estándar formal; la Umformung del día es de reglas C1 (c1-21 y c1-12).')
    ]),
    day(18, 3, 'Clase de integración: ambigüedad pragmática, modalidad compleja y fraseología en la Diskussion', true, [
      consolida('c2-04', 11, 'Actividad del día: Diskussion sobre el dilema del tranvía, que el alumno escucha hoy en su plan. Cada réplica empieza destapando un supuesto del otro: "Sie setzen dabei stillschweigend voraus, dass …".'),
      consolida('c2-09', 4, 'El plan practica hoy su base C1 (c1-24 y c1-05). En la misma Diskussion, que cada uno juzgue lo ocurrido ("Man hätte … müssen") y prevea una consecuencia ("Das dürfte wohl dazu führen, dass …").'),
      consolida('c2-02', 6, 'El plan la repasa también hoy. Una Redewendung por persona para cerrar un argumento. El tema es grave: que el grupo descarte las que suenen frívolas.')
    ]),
    day(19, 3, 'Integración: fórmulas discursivas + reseña de una exposición con una sola ironía', false, [
      repaso('c2-08', 'repaso con 🎯 Practicar. En la reseña de hoy basta con una fórmula para introducir la valoración y otra para concluir. La Umformung del día es de reglas C1 (c1-13 y c1-19).')
    ]),
    day(20, 3, 'Integración: registro culto sostenido durante todo el Vortrag', false, [
      repaso('c2-01', 'repaso con 🎯 Practicar. El reto de hoy en el plan es mantener el registro culto durante todo el Vortrag, sin leer. Si el alumno trae la grabación, busca con él dónde baja el tono; suele ser en las transiciones y al final.')
    ]),
    day(21, 3, 'Recuperación semana 3 (sin reglas): escucha larga + resumir y comentar un texto', false, []),

    day(22, 4, 'Formato de examen: ensayo con tesis matizada + tipos de texto', false, [
      repaso('c2-10', 'repaso con 🎯 Practicar. Hoy escribe un ensayo: comprueba la apertura, que la tesis se entienda y que el final no sea un simple resumen. La Umformung del día es de reglas C1 (c1-22 y c1-18).')
    ]),
    day(23, 4, 'Clase: rebatir con cautela y precisión en la Diskussion: texto científico, modalidad compleja, fórmulas discursivas y lítotes', true, [
      consolida('c2-05', 5, 'Primera vez en clase. Actividad del día: Diskussion sobre la inflación, el tema que escucha hoy en su plan. Cada afirmación tajante se devuelve rebajada: "Belegt ist das nicht; die Zahlen deuten allenfalls darauf hin, dass …".'),
      consolida('c2-09', 4, 'En la misma Diskussion, cada alumno evalúa algo que no se hizo: "Das hätte sich durchaus vermeiden lassen, wenn …". Vigila los dos infinitivos del final.'),
      consolida('c2-08', 1, 'Para rebatir en dos pasos: "Man könnte einwenden, dass …" y "Dem ist entgegenzuhalten, dass …". El plan practica hoy los conectores y las partículas de C1 (c1-22 y c1-23), que encajan en la respuesta.'),
      consolida('c2-03', 9, 'El plan la repasa también hoy. Antes de discrepar, una concesión en forma de lítotes: "Der Einwand ist nicht unbegründet, aber …".')
    ]),
    day(24, 4, 'Cambiar de registro un mismo párrafo + fraseología', false, [
      repaso('c2-02', 'repaso con 🎯 Practicar. Hoy reescribe un párrafo de su ensayo del día 22 para un amigo y como texto científico: una Redewendung coloquial solo cabe en la primera versión. La Umformung del día es de reglas C1 (c1-21 y c1-13).')
    ]),
    day(25, 4, 'Clase: simulacro de Diskussion: retomar lo dicho, leer entre líneas y mantener el registro', true, [
      consolida('c2-08', 1, 'Es la clave de hoy: en la Diskussion con formato de examen nadie contesta sin retomar antes al otro ("Wenn ich Sie richtig verstehe, geht es Ihnen um …"). El plan practica hoy la indirekte Rede de C1 (c1-20 y c1-08): que citen al compañero en Konjunktiv I.'),
      consolida('c2-04', 11, 'Después de retomar lo dicho, lo insinuado: "Sie sagen es nicht ausdrücklich, aber …". El otro confirma o corrige la lectura. Sirve como tema el caso penal ficticio que escucha hoy, con acusación y defensa.'),
      consolida('c2-01', 2, 'El plan la repasa también hoy. Un observador apunta durante el simulacro las bajadas de registro y los cambios de Sie a du; al terminar se corrigen las tres más llamativas.')
    ]),
    day(26, 4, 'Leserbrief cronometrado (60 min): características de tipos de texto', false, [
      repaso('c2-10', 'repaso con 🎯 Practicar antes del Leserbrief cronometrado. Un recordatorio de dos minutos (referencia al artículo, dos argumentos, petición final) y a escribir; no es momento de explicar nada nuevo.')
    ]),
    day(27, 4, 'Vortrag y Diskussion seguidos: modalidad compleja', false, [
      repaso('c2-09', 'repaso con 🎯 Practicar. En el Vortrag y la Diskussion de hoy, pide una previsión con dürfte wohl y una respuesta a una objeción con hätte … können. Corrige solo el final de la frase.')
    ]),
    day(28, 4, 'Simulacro final (1/3): Lesen completo · fraseología', false, [
      repaso('c2-02', 'primer día del simulacro. Repaso ligero con 🎯 Practicar; en la lectura, que deduzca las Redewendungen por el contexto en lugar de buscarlas.')
    ]),
    day(29, 4, 'Simulacro final (2/3): Hören + Schreiben con las dos partes (sin reglas nuevas)', false, []),
    day(30, 4, 'Simulacro final (3/3): Sprechen + examen de gramática + comparación con el día 1 (sin reglas nuevas)', false, [])
  ];
})();
