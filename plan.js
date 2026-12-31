window.PLANS = {
  // Pre-A1 ramp (10 days, about 15 min each): sounds, alphabet, numbers and set phrases. Reuses the A1 lists,
  // whose first blocks of 10 already follow this order, so it needs no word lists of its own.
  a0: [
    {
      day: 1, week: 1,
      focus: "🎯 Etapa 1: sonidos y saludos. Hoy puedo saludar y despedirme",
      tasks: [
        { app: "aussprache.html?cat=vocales", label: "Sonidos: mira solo ei, ie, eu y au. Escucha cada ejemplo con 🔊 y repítelo en voz alta", minutes: 6 },
        { app: "A1.html?set=expresiones", label: "Palabras nuevas: «expresiones», primer bloque de 10 (Hallo, Guten Tag, Tschüss…). Pulsa Leer para oírlas", minutes: 8 },
        { app: "timer.html", label: "Habla: pon 1 minuto y saluda y despídete en voz alta como si fuera la mañana, la tarde y la noche", minutes: 2 }
      ]
    },
    {
      day: 2, week: 1,
      focus: "Puedo dar las gracias, pedir disculpas y decir que no entiendo",
      tasks: [
        { app: "A1.html?set=expresiones", label: "Repaso: abre «expresiones», pulsa el botón SRS y repasa las palabras pendientes", minutes: 4 },
        { app: "aussprache.html?cat=alfabeto", label: "Alfabeto: escucha y repite las vocales, las letras de la B a la M y la ficha «frases de auxilio» (Ich verstehe nicht…)", minutes: 7 },
        { app: "A1.html?set=expresiones", label: "Palabras nuevas: «expresiones», siguiente bloque de 10 (Bitte, Danke, Entschuldigung…). Pulsa Leer para oírlas", minutes: 7 }
      ]
    },
    {
      day: 3, week: 1,
      focus: "Puedo deletrear mi nombre y contar del 0 al 9",
      tasks: [
        { app: "A1.html?set=expresiones", label: "Repaso de oído: abre «expresiones», pulsa SRS y activa 🎧 Escuchar: oyes la palabra y eliges qué significa. Al terminar, desactívalo", minutes: 4 },
        { app: "aussprache.html?cat=alfabeto", label: "Alfabeto: escucha y repite las letras de la N a la Z y la ficha «deletrear»", minutes: 6 },
        { app: "A1.html?set=esenciales", label: "Palabras nuevas: «esenciales», primer bloque de 10 (null, eins, zwei… neun). Pulsa Leer para oírlas", minutes: 6 },
        { app: "timer.html", label: "Habla: pon 2 minutos y deletrea tu nombre y tu apellido en voz alta, primero despacio y luego sin mirar", minutes: 2 }
      ]
    },
    {
      day: 4, week: 1,
      focus: "Puedo preguntar «¿cómo estás?» y responder, y distingo ä, ö y ü",
      tasks: [
        { app: "aussprache.html?cat=umlaute", label: "Sonidos: ä, ö y ü. Escucha cada ejemplo con 🔊 y repítelo exagerando los labios", minutes: 6 },
        { app: "A1.html?set=expresiones", label: "Palabras nuevas: «expresiones», siguiente bloque de 10 (Wie geht's?, Mir geht's gut, Und dir?…). Pulsa Leer para oírlas", minutes: 8 },
        { app: "timer.html", label: "Habla: pon 1 minuto y haz los dos papeles: «Hallo, wie geht's?», «Mir geht's gut, danke. Und dir?»", minutes: 2 }
      ]
    },
    {
      day: 5, week: 1,
      focus: "🎯 Etapa 2: números y datos personales. Hoy puedo decir mi teléfono y pronunciar «ich»",
      tasks: [
        { app: "A1.html?set=expresiones", label: "Repaso: abre «expresiones», pulsa el botón SRS y repasa las palabras pendientes", minutes: 4 },
        { app: "aussprache.html?cat=consonantes", label: "Sonidos: mira solo las dos fichas de ch (ich, acht) y las de sp- / st-. Repite los ejemplos: la ch de «ich» es suave, no es una j", minutes: 5 },
        { app: "A1.html?set=esenciales", label: "Palabras nuevas: «esenciales», siguiente bloque de 10 (zehn, zwanzig, hundert… y los pronombres ich, du, er…)", minutes: 7 },
        { app: "timer.html", label: "Habla: pon 1 minuto y di tu número de teléfono cifra por cifra, tres veces", minutes: 2 }
      ]
    },
    {
      day: 6, week: 1,
      focus: "Puedo contar hasta 20",
      tasks: [
        { app: "A1.html?set=esenciales", label: "Repaso de oído: abre «esenciales», pulsa SRS y activa 🎧 Escuchar: oyes la palabra y eliges qué significa. Al terminar, desactívalo", minutes: 4 },
        { app: "aussprache.html?cat=consonantes", label: "Sonidos: mira solo z, w, v y sch, y repite los ejemplos. Los necesitas hoy para zwölf y vierzehn", minutes: 5 },
        { app: "A1.html?set=tema%3A%20n%C3%BAmeros%20y%20hora", label: "Palabras nuevas: «tema: números y hora», primer bloque de 10 (elf, zwölf, dreizehn…). Pulsa Leer para oírlas", minutes: 7 }
      ]
    },
    {
      day: 7, week: 1,
      focus: "Puedo contar hasta 100",
      tasks: [
        { app: "aussprache.html?cat=finales", label: "Sonidos: mira solo -ig y -er al final de palabra, y repite los ejemplos (zwanzig…)", minutes: 4 },
        { app: "A1.html?set=tema%3A%20n%C3%BAmeros%20y%20hora", label: "Palabras nuevas: «tema: números y hora», siguiente bloque de 10 (dreißig, vierzig, fünfzig…). Ojo: 21 es einundzwanzig, «uno y veinte»", minutes: 8 },
        { app: "timer.html", label: "Habla: pon 2 minutos y di en alemán diez números que veas a tu alrededor (precios, la hora, páginas), todos menores de 100", minutes: 3 }
      ]
    },
    {
      day: 8, week: 2,
      focus: "Puedo decir mi nombre, mi país, mi ciudad y mi edad, y preguntarlo de tú. Apréndelo como frases hechas, sin gramática",
      tasks: [
        { app: "A1.html?set=tema%3A%20n%C3%BAmeros%20y%20hora", label: "Repaso de oído: abre «tema: números y hora», pulsa SRS y activa 🎧 Escuchar: oyes la palabra y eliges qué significa. Al terminar, desactívalo", minutes: 4 },
        { app: "A1.html?set=expresiones", label: "Palabras nuevas: «expresiones», siguiente bloque de 10 (Ich heiße…, Ich komme aus…, Ich bin … Jahre alt). Aquí las preguntas son de usted", minutes: 8 },
        { app: "aussprache.html?cat=alfabeto", label: "Escucha y repite la ficha «preguntar de tú»: Wie heißt du?, Woher kommst du?… Es lo que usarás con tus compañeros", minutes: 3 },
        { app: "timer.html", label: "Habla: pon 2 minutos y di cuatro frases con tus datos: Ich heiße… Ich komme aus… Ich wohne in… Ich bin … Jahre alt", minutes: 3 }
      ]
    },
    {
      day: 9, week: 2,
      focus: "Puedo pedir que me repitan o que hablen más despacio. Primera mirada a «ich bin» y «ich habe»",
      tasks: [
        { app: "A1.html?set=expresiones", label: "Repaso: abre «expresiones», pulsa el botón SRS y repasa las palabras pendientes", minutes: 4 },
        { app: "A1.html?set=expresiones", label: "Palabras nuevas: «expresiones», siguiente bloque de 10 (Bitte sprechen Sie langsamer, Ich habe Hunger…). Pulsa Leer para oírlas", minutes: 8 },
        { app: "gramatica.html#a1-03", label: "Gramática: verbos sein y haben. Mira solo la fila de «ich» (ich bin, ich habe); el resto de la tabla llega en el A1", minutes: 5 }
      ]
    },
    {
      day: 10, week: 2,
      focus: "🏁 Cierre: puedo presentarme en 30 segundos. ¡Listo para empezar el plan A1!",
      tasks: [
        { app: "A1.html?set=expresiones", label: "Repaso: abre «expresiones», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "A1.html?set=esenciales", label: "Repaso: abre «esenciales», pulsa el botón SRS y repasa las palabras pendientes", minutes: 4 },
        { app: "aussprache.html?cat=alfabeto", label: "Repaso: deletrea tu nombre sin mirar y comprueba las letras que dudes", minutes: 3 },
        { app: "timer.html", label: "Habla: pon 1 minuto y graba con tu celular tu presentación: saludo, nombre (deletreado), país, ciudad, edad y teléfono. Guárdala", minutes: 5 }
      ]
    }
  ],
  a1: [
    // Semana 1 (días 1-7): sonidos, presentarse (tema: datos personales). 1 regla nueva/día + repaso D+1/D+3/D+7
    {
      day: 1, week: 1,
      focus: "🎯 Semana 1 — Puedo saludar, decir cómo me llamo, de dónde soy y dónde vivo, deletrear mi nombre y dar mi teléfono. Hoy: los sonidos del alemán + pre-test (sin nota)",
      tasks: [
        { app: "A1.html?set=esenciales", label: "🧪 Pre-test (sin nota): abre «esenciales» y responde 10 palabras sin estudiar antes; anota cuántas aciertas", minutes: 5 },
        { app: "timer.html", label: "🎙️ Pre-test oral (sin nota): pon 1 minuto y graba con tu celular cómo te presentas en alemán, aunque sea «Hallo, ich bin…». Guárdala: la compararás el día 30", minutes: 3 },
        { app: "aussprache.html", label: "Sonidos: vocales largas y cortas, Umlaute (ä, ö, ü) y ei/ie — escucha cada ejemplo con 🔊 y repítelo", minutes: 10 },
        { app: "A1.html?set=expresiones", label: "Palabras nuevas: «expresiones» — siguiente bloque de 10, pulsa Leer para oírlas (saludos y despedidas)", minutes: 7 },
        { app: "gramatica.html#a1-02", label: "Gramática nueva: Pronombres personales — lee la ficha y pulsa 🎯 Practicar", minutes: 6 }
      ]
    },
    {
      day: 2, week: 1,
      focus: "Puedo decir «ich bin…» y «ich habe…» y deletrear mi nombre con el alfabeto alemán. Día de clase: carga ligera",
      tasks: [
        { app: "A1.html?set=expresiones", label: "Calentamiento SRS: abre «expresiones», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "aussprache.html", label: "Sonidos: consonantes (ch, sch, z, s, w, v, j) — repite los ejemplos y luego deletrea tu nombre en voz alta", minutes: 8 },
        { app: "A1.html?set=expresiones", label: "Palabras nuevas: «expresiones» — siguiente bloque de 10, pulsa Leer para oírlas", minutes: 7 },
        { app: "gramatica.html#a1-03", label: "Gramática nueva: Verbos sein y haben — lee la ficha y pulsa 🎯 Practicar", minutes: 6 },
        { app: "gramatica.html#a1-02", label: "Repaso espaciado — 🎯 Practicar en cada una: Pronombres personales (ayer)", minutes: 4 }
      ]
    },
    {
      day: 3, week: 1,
      focus: "Puedo decir cómo me llamo, de dónde soy y dónde vivo (heißen, kommen, wohnen)",
      tasks: [
        { app: "A1.html?set=expresiones", label: "Calentamiento SRS: abre «expresiones», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "chat-voz.html", label: "Escucha: chat de voz en A1, escenario 💬 Libre — dile «Stell dich bitte vor» y escucha cómo se presenta (las palabras nuevas te las explica en español)", minutes: 7 },
        { app: "A1.html?set=tema%3A%20datos%20personales", label: "Palabras nuevas: «tema: datos personales» — siguiente bloque de 10, pulsa Leer para oírlas", minutes: 7 },
        { app: "oraciones.html?nivel=A1&lista=tema%3A%20datos%20personales&tema=presentarme&n=8&reglas=a1-02,a1-03", label: "Repite en voz alta: 8 oraciones con «tema: datos personales», solo con reglas que ya viste. Pulsa Generar oraciones, luego Guardar set y en 🔁 Repetición repite cada una (velocidad 0.8)", minutes: 5 },
        { app: "gramatica.html#a1-04", label: "Gramática nueva: Presente verbos regulares — lee la ficha y pulsa 🎯 Practicar", minutes: 6 },
        { app: "gramatica.html#a1-03", label: "Repaso espaciado — 🎯 Practicar en cada una: Verbos sein y haben (ayer)", minutes: 4 },
        { app: "escritura.html?level=A1&tipo=formular", label: "Escritura: 📋 Formular (Schreiben Teil 1) — lee el texto corto y rellena los 5 datos: Name, Wohnort, Telefonnummer… (práctica: la nota no cuenta todavía, fíjate en los ✅)", minutes: 8 }
      ]
    },
    {
      day: 4, week: 1,
      focus: "Puedo hacer y responder preguntas personales: Wie heißt du? Woher kommst du? Wo wohnst du? Día de clase",
      tasks: [
        { app: "A1.html?set=tema%3A%20datos%20personales", label: "Calentamiento SRS: abre «tema: datos personales», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "lectura veloz.html?modo=mitexto&level=A1&lista=tema%3A%20datos%20personales", label: "Lectura con audio: ✨ genera un texto A1 con la lista «tema: datos personales» y léelo mientras lo escuchas con 🔊", minutes: 7 },
        { app: "A1.html?set=tema%3A%20datos%20personales", label: "Palabras nuevas: «tema: datos personales» — siguiente bloque de 10, pulsa Leer para oírlas", minutes: 7 },
        { app: "gramatica.html#a1-07", label: "Gramática nueva: W-Fragen — lee la ficha y pulsa 🎯 Practicar", minutes: 6 },
        { app: "gramatica.html#a1-04", label: "Repaso espaciado — 🎯 Practicar en cada una: Presente verbos regulares (ayer) · Pronombres personales (hace 3 días)", minutes: 4 },
        { app: "mundliche.html?level=A1&teil=vorstellung", label: "Mündliche Teil 1: abre 🗒️ Redemittel y 📖 Ver respuesta modelo, escúchala y luego graba tu presentación (práctica: la nota no cuenta todavía, fíjate en los ✅)", minutes: 8 }
      ]
    },
    {
      day: 5, week: 1,
      focus: "Puedo preguntar y responder con sí/no (Kommst du aus Venezuela? — Nein, …) y decir números y mi teléfono",
      tasks: [
        { app: "A1.html?set=tema%3A%20datos%20personales", label: "Calentamiento SRS: abre «tema: datos personales», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "chat-voz.html", label: "Escucha números: en el chat de voz A1 pídele «Sag mir bitte fünf Telefonnummern, langsam» y anótalas", minutes: 7 },
        { app: "A1.html?set=esenciales", label: "Palabras nuevas: «esenciales» — siguiente bloque de 10, pulsa Leer para oírlas (números y pronombres)", minutes: 7 },
        { app: "aussprache.html", label: "Pronunciación: categoría «Final de palabra» y «Acento y pausas» — repite los ejemplos con 🔊", minutes: 5 },
        { app: "gramatica.html#a1-27", label: "Gramática nueva: Ja/Nein-Fragen y doch — lee la ficha y pulsa 🎯 Practicar", minutes: 6 },
        { app: "gramatica.html#a1-07", label: "Repaso espaciado — 🎯 Practicar en cada una: W-Fragen (ayer) · Verbos sein y haben (hace 3 días)", minutes: 4 },
        { app: "mundliche.html?level=A1&teil=vorstellung", label: "Mündliche Teil 1: preséntate, deletrea tu apellido y di tu número; mira el 📖 modelo antes (práctica: la nota no cuenta todavía, fíjate en los ✅)", minutes: 8 }
      ]
    },
    {
      day: 6, week: 1,
      focus: "Puedo decir a qué me dedico y poner el verbo en 2.ª posición (Heute arbeite ich…)",
      tasks: [
        { app: "A1.html?set=esenciales", label: "Calentamiento SRS: abre «esenciales», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "lectura veloz.html?modo=mitexto&level=A1&lista=tema%3A%20trabajo%20y%20servicios", label: "Lectura con audio: ✨ genera un texto A1 con la lista «tema: trabajo y servicios» y léelo mientras lo escuchas con 🔊", minutes: 7 },
        { app: "A1.html?set=tema%3A%20trabajo%20y%20servicios", label: "Palabras nuevas: «tema: trabajo y servicios» — siguiente bloque de 10, pulsa Leer para oírlas", minutes: 7 },
        { app: "oraciones.html?nivel=A1&lista=tema%3A%20trabajo%20y%20servicios&tema=mi%20trabajo&n=8&reglas=a1-02,a1-03,a1-04,a1-07,a1-27", label: "Repite en voz alta: 8 oraciones con «tema: trabajo y servicios», solo con reglas que ya viste. Pulsa Generar oraciones, luego Guardar set y en 🔁 Repetición repite cada una (velocidad 0.8)", minutes: 5 },
        { app: "gramatica.html#a1-08", label: "Gramática nueva: Orden de palabras — lee la ficha y pulsa 🎯 Practicar", minutes: 6 },
        { app: "gramatica.html#a1-27", label: "Repaso espaciado — 🎯 Practicar en cada una: Ja/Nein-Fragen y doch (ayer) · Presente verbos regulares (hace 3 días)", minutes: 4 },
        { app: "escritura.html?level=A1&tipo=email&tema=contarle%20a%20un%20amigo%20nuevo%20qui%C3%A9n%20eres%20y%20a%20qu%C3%A9%20te%20dedicas", label: "Escritura: e-mail breve sobre ti y tu trabajo o estudios (práctica: la nota no cuenta todavía, fíjate en los ✅)", minutes: 8 }
      ]
    },
    {
      day: 7, week: 1,
      focus: "🔄 Día de recuperación (sin regla nueva). Kann-Check semana 1: ¿puedo presentarme, deletrear mi nombre y dar mi número? Si no, repite la tarea de ese día",
      tasks: [
        { app: "plan.html", label: "Ponte al día: vuelve a los días 1–6 y haz las tareas cuyo punto sigue gris (no abiertas)", minutes: 8 },
        { app: "A1.html?set=tema%3A%20datos%20personales", label: "Repaso SRS grande: abre «tema: datos personales», añade «expresiones» y «esenciales», pulsa SRS y repasa todo lo pendiente", minutes: 8 },
        { app: "gramatica.html#a1-08", label: "Repaso espaciado — 🎯 Practicar en cada una: Orden de palabras (ayer) · W-Fragen (hace 3 días)", minutes: 4 },
        { app: "chat-voz.html", label: "Conversación libre (sin presión): chat de voz A1, 💬 Libre — preséntate y deja que te haga preguntas", minutes: 8 }
      ]
    },
    // Semana 2 (días 8-14): comer, beber y comprar (tema: comida y bebida, ropa y compras)
    {
      day: 8, week: 2,
      focus: "🎯 Semana 2 — Puedo pedir en una cafetería, decir qué como y bebo, preguntar precios y comprar. Hoy: der/die/das con la comida",
      tasks: [
        { app: "A1.html?set=tema%3A%20trabajo%20y%20servicios", label: "Calentamiento SRS: abre «tema: trabajo y servicios», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "lectura veloz.html?modo=mitexto&level=A1&lista=tema%3A%20comida%20y%20bebida", label: "Lectura con audio: ✨ genera un texto A1 con la lista «tema: comida y bebida» y léelo mientras lo escuchas con 🔊", minutes: 7 },
        { app: "A1.html?set=tema%3A%20comida%20y%20bebida", label: "Palabras nuevas: «tema: comida y bebida» — siguiente bloque de 10, pulsa Leer para oírlas (fíjate en el artículo de cada palabra)", minutes: 7 },
        { app: "oraciones.html?nivel=A1&lista=tema%3A%20comida%20y%20bebida&tema=la%20comida%20que%20me%20gusta&n=8&reglas=a1-02,a1-03,a1-04,a1-07,a1-27,a1-08", label: "Repite en voz alta: 8 oraciones con «tema: comida y bebida», solo con reglas que ya viste. Pulsa Generar oraciones, luego Guardar set y en 🔁 Repetición repite cada una (velocidad 0.8)", minutes: 5 },
        { app: "gramatica.html#a1-01", label: "Gramática nueva: Artículos definidos — lee la ficha y pulsa 🎯 Practicar", minutes: 6 },
        { app: "gramatica.html#a1-27", label: "Repaso espaciado — 🎯 Practicar en cada una: Ja/Nein-Fragen y doch (hace 3 días) · Pronombres personales (hace 1 semana)", minutes: 4 },
        { app: "escritura.html?level=A1&tipo=sms&tema=decirle%20a%20un%20amigo%20qu%C3%A9%20comes%20y%20bebes%20normalmente", label: "Escritura: mensaje corto sobre lo que comes y bebes (práctica: la nota no cuenta todavía, fíjate en los ✅)", minutes: 8 }
      ]
    },
    {
      day: 9, week: 2,
      focus: "Puedo decir qué hay y qué no hay en mi nevera: ein / kein. Día de clase",
      tasks: [
        { app: "A1.html?set=tema%3A%20comida%20y%20bebida", label: "Calentamiento SRS: abre «tema: comida y bebida», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "chat-voz.html", label: "Escucha: chat de voz A1, escenario ☕ Cafetería — deja que el mesero te ofrezca cosas y escucha sin leer el texto", minutes: 7 },
        { app: "A1.html?set=tema%3A%20comida%20y%20bebida", label: "Palabras nuevas: «tema: comida y bebida» — siguiente bloque de 10, pulsa Leer para oírlas", minutes: 7 },
        { app: "gramatica.html#a1-10", label: "Gramática nueva: Artículo indefinido y su negación — lee la ficha y pulsa 🎯 Practicar", minutes: 6 },
        { app: "gramatica.html#a1-01", label: "Repaso espaciado — 🎯 Practicar en cada una: Artículos definidos (ayer) · Orden de palabras (hace 3 días) · Verbos sein y haben (hace 1 semana)", minutes: 4 },
        { app: "mundliche.html?level=A1&teil=frage-antwort", label: "Mündliche Teil 2: mira 🗒️ Redemittel, escucha el 📖 modelo y luego pregunta y responde con las tarjetas (práctica: la nota no cuenta todavía, fíjate en los ✅)", minutes: 8 }
      ]
    },
    {
      day: 10, week: 2,
      focus: "Puedo decir qué tomo o compro: Ich nehme einen Kaffee, ich kaufe einen Apfel (Akkusativ)",
      tasks: [
        { app: "A1.html?set=tema%3A%20comida%20y%20bebida", label: "Calentamiento SRS: abre «tema: comida y bebida», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "lectura veloz.html?level=A1", label: "Lectura A1 (Leseverstehen): obtén un texto y resuélvelo — desactiva ⏱️ Modo examen y lee sin prisa", minutes: 8 },
        { app: "A1.html?set=tema%3A%20n%C3%BAmeros%20y%20hora", label: "Palabras nuevas: «tema: números y hora» — siguiente bloque de 10, pulsa Leer para oírlas (del 11 al 21, para entender los precios). Si ya los aprendiste en el plan A0, sigue con «tema: comida y bebida»", minutes: 7 },
        { app: "oraciones.html?nivel=A1&lista=tema%3A%20comida%20y%20bebida&tema=en%20la%20cafeter%C3%ADa&n=8&reglas=a1-02,a1-03,a1-04,a1-07,a1-27,a1-08,a1-01,a1-10", label: "Repite en voz alta: 8 oraciones con «tema: comida y bebida», solo con reglas que ya viste. Pulsa Generar oraciones, luego Guardar set y en 🔁 Repetición repite cada una (velocidad 0.8)", minutes: 5 },
        { app: "gramatica.html#a1-06", label: "Gramática nueva: Acusativo básico — lee la ficha y pulsa 🎯 Practicar", minutes: 6 },
        { app: "gramatica.html#a1-10", label: "Repaso espaciado — 🎯 Practicar en cada una: Artículo indefinido y su negación (ayer) · Presente verbos regulares (hace 1 semana)", minutes: 4 },
        { app: "kasus.html?nivel=a1&caso=Akkusativ&relleno=articulo", label: "Práctica aplicada: kasus A1, Akkusativ, artículos (der → den, ein → einen)", minutes: 4 }
      ]
    },
    {
      day: 11, week: 2,
      focus: "Puedo pedir con cortesía: Ich möchte…, Kann ich…?, Ich muss… Día de clase",
      tasks: [
        { app: "A1.html?set=tema%3A%20n%C3%BAmeros%20y%20hora", label: "Calentamiento SRS: abre «tema: números y hora», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "chat-voz.html", label: "Escucha y pide: chat de voz A1, ☕ Cafetería — pide algo con «Ich möchte…, bitte»", minutes: 7 },
        { app: "A1.html?set=tema%3A%20ropa%20y%20compras", label: "Palabras nuevas: «tema: ropa y compras» — siguiente bloque de 10, pulsa Leer para oírlas", minutes: 7 },
        { app: "gramatica.html#a1-22", label: "Gramática nueva: Modalverben y möchte — lee la ficha y pulsa 🎯 Practicar", minutes: 6 },
        { app: "gramatica.html#a1-06", label: "Repaso espaciado — 🎯 Practicar en cada una: Acusativo básico (ayer) · Artículos definidos (hace 3 días) · W-Fragen (hace 1 semana)", minutes: 4 },
        { app: "mundliche.html?level=A1&teil=bitte-formulieren", label: "Mündliche Teil 3: pide cosas con Ich möchte… / Können Sie bitte…? — mira 🗒️ Redemittel y el 📖 modelo antes de grabar (práctica: la nota no cuenta todavía, fíjate en los ✅)", minutes: 8 }
      ]
    },
    {
      day: 12, week: 2,
      focus: "Puedo decir lo que no quiero o no tengo: nicht / kein",
      tasks: [
        { app: "A1.html?set=tema%3A%20ropa%20y%20compras", label: "Calentamiento SRS: abre «tema: ropa y compras», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "lectura veloz.html?modo=mitexto&level=A1&lista=tema%3A%20ropa%20y%20compras", label: "Lectura con audio: ✨ genera un texto A1 con la lista «tema: ropa y compras» y léelo mientras lo escuchas con 🔊", minutes: 7 },
        { app: "A1.html?set=tema%3A%20n%C3%BAmeros%20y%20hora", label: "Palabras nuevas: «tema: números y hora» — siguiente bloque de 10, pulsa Leer para oírlas (las decenas hasta 90: hoy preguntas precios). Si ya los aprendiste en el plan A0, sigue con «tema: comida y bebida»", minutes: 7 },
        { app: "oraciones.html?nivel=A1&lista=tema%3A%20ropa%20y%20compras&tema=comprar%20ropa&n=8&reglas=a1-02,a1-03,a1-04,a1-07,a1-27,a1-08,a1-01,a1-10,a1-06,a1-22", label: "Repite en voz alta: 8 oraciones con «tema: ropa y compras», solo con reglas que ya viste. Pulsa Generar oraciones, luego Guardar set y en 🔁 Repetición repite cada una (velocidad 0.8)", minutes: 5 },
        { app: "gramatica.html#a1-05", label: "Gramática nueva: Negación: nicht y kein — lee la ficha y pulsa 🎯 Practicar", minutes: 6 },
        { app: "gramatica.html#a1-22", label: "Repaso espaciado — 🎯 Practicar en cada una: Modalverben y möchte (ayer) · Artículo indefinido y su negación (hace 3 días) · Ja/Nein-Fragen y doch (hace 1 semana)", minutes: 4 },
        { app: "chat-voz.html", label: "Roleplay: chat de voz A1, escenario 🛒 Supermercado — pregunta «Was kostet…?» y di qué no necesitas", minutes: 8 }
      ]
    },
    {
      day: 13, week: 2,
      focus: "Puedo hablar de varias cosas (plurales) y preguntar precios: Was kosten die Äpfel?",
      tasks: [
        { app: "A1.html?set=tema%3A%20n%C3%BAmeros%20y%20hora", label: "Calentamiento SRS: abre «tema: números y hora», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "lectura veloz.html?level=A1", label: "Lectura A1 (Leseverstehen): obtén un texto y resuélvelo — desactiva ⏱️ Modo examen y lee sin prisa", minutes: 8 },
        { app: "A1.html?set=tema%3A%20ropa%20y%20compras", label: "Palabras nuevas: «tema: ropa y compras» — siguiente bloque de 10, pulsa Leer para oírlas", minutes: 7 },
        { app: "gramatica.html#a1-09", label: "Gramática nueva: Plurales — lee la ficha y pulsa 🎯 Practicar", minutes: 6 },
        { app: "gramatica.html#a1-05", label: "Repaso espaciado — 🎯 Practicar en cada una: Negación: nicht y kein (ayer) · Acusativo básico (hace 3 días) · Orden de palabras (hace 1 semana)", minutes: 4 },
        { app: "escritura.html?level=A1&tipo=email&tema=invitar%20a%20un%20amigo%20a%20comer%20en%20tu%20casa%20y%20decirle%20qu%C3%A9%20hay%20de%20comer", label: "Escritura: e-mail de invitación a comer (práctica: la nota no cuenta todavía, fíjate en los ✅)", minutes: 8 }
      ]
    },
    {
      day: 14, week: 2,
      focus: "🔄 Día de recuperación (sin regla nueva). Kann-Check semana 2: ¿puedo pedir en una cafetería, preguntar un precio y decir qué no quiero?",
      tasks: [
        { app: "plan.html", label: "Ponte al día: vuelve a los días 8–13 y haz las tareas cuyo punto sigue gris (no abiertas)", minutes: 8 },
        { app: "A1.html?set=tema%3A%20comida%20y%20bebida", label: "Repaso SRS grande: abre «tema: comida y bebida», añade «tema: ropa y compras» y «tema: números y hora», pulsa SRS y repasa todo lo pendiente", minutes: 8 },
        { app: "gramatica.html#a1-09", label: "Repaso espaciado — 🎯 Practicar en cada una: Plurales (ayer) · Modalverben y möchte (hace 3 días)", minutes: 4 },
        { app: "gramatica.html#a1-19", label: "💡 Consejo opcional: Genusregeln — trucos para adivinar der/die/das (no hace falta memorizarlo)", minutes: 3 },
        { app: "lectura veloz.html?level=A1", label: "Lectura A1 (Leseverstehen): obtén un texto y resuélvelo — 🧪 mini-simulacro Lesen: ahora sí con ⏱️ Modo examen activado", minutes: 8 }
      ]
    },
    // Semana 3 (días 15-21): hora, rutina, citas, familia y tiempo libre
    {
      day: 15, week: 3,
      focus: "🎯 Semana 3 — Puedo decir la hora, contar mi rutina, quedar con alguien y hablar de mi familia y mi tiempo libre. Hoy: Wie spät ist es?",
      tasks: [
        { app: "A1.html?set=tema%3A%20ropa%20y%20compras", label: "Calentamiento SRS: abre «tema: ropa y compras», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "chat-voz.html", label: "Escucha horas: en el chat de voz A1 pídele «Sag mir bitte fünf Uhrzeiten» y anótalas", minutes: 7 },
        { app: "A1.html?set=tema%3A%20hora%20y%20calendario", label: "Palabras nuevas: «tema: hora y calendario» — siguiente bloque de 10, pulsa Leer para oírlas (los días de la semana y los primeros meses)", minutes: 7 },
        { app: "oraciones.html?nivel=A1&lista=tema%3A%20hora%20y%20calendario&tema=mi%20semana&n=8&reglas=a1-02,a1-03,a1-04,a1-07,a1-27,a1-08,a1-01,a1-10,a1-06,a1-22,a1-05,a1-09", label: "Repite en voz alta: 8 oraciones con «tema: hora y calendario», solo con reglas que ya viste. Pulsa Generar oraciones, luego Guardar set y en 🔁 Repetición repite cada una (velocidad 0.8)", minutes: 5 },
        { app: "gramatica.html#a1-23", label: "Gramática nueva: Die Uhrzeit — lee la ficha y pulsa 🎯 Practicar", minutes: 6 },
        { app: "gramatica.html#a1-05", label: "Repaso espaciado — 🎯 Practicar en cada una: Negación: nicht y kein (hace 3 días) · Artículos definidos (hace 1 semana)", minutes: 4 },
        { app: "mundliche.html?level=A1&teil=frage-antwort", label: "Mündliche Teil 2: pregunta y responde con las tarjetas; usa Wann…? / Um wie viel Uhr…? (desde esta semana ya puedes mirar la nota)", minutes: 8 }
      ]
    },
    {
      day: 16, week: 3,
      focus: "Puedo decir cuándo hago algo: am Montag, um 8 Uhr, im Juli. Día de clase",
      tasks: [
        { app: "A1.html?set=tema%3A%20hora%20y%20calendario", label: "Calentamiento SRS: abre «tema: hora y calendario», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "lectura veloz.html?modo=mitexto&level=A1&lista=tema%3A%20hora%20y%20calendario", label: "Lectura con audio: ✨ genera un texto A1 con la lista «tema: hora y calendario» y léelo mientras lo escuchas con 🔊", minutes: 7 },
        { app: "A1.html?set=tema%3A%20hora%20y%20calendario", label: "Palabras nuevas: «tema: hora y calendario» — siguiente bloque de 10, pulsa Leer para oírlas (el resto de los meses)", minutes: 7 },
        { app: "gramatica.html#a1-15", label: "Gramática nueva: Temporale Präpositionen — lee la ficha y pulsa 🎯 Practicar", minutes: 6 },
        { app: "gramatica.html#a1-23", label: "Repaso espaciado — 🎯 Practicar en cada una: Die Uhrzeit (ayer) · Plurales (hace 3 días) · Artículo indefinido y su negación (hace 1 semana)", minutes: 4 },
        { app: "escritura.html?level=A1&tipo=sms&tema=proponerle%20a%20un%20amigo%20una%20cita%3A%20qu%C3%A9%20d%C3%ADa%20y%20a%20qu%C3%A9%20hora", label: "Escritura: mensaje corto para quedar con un amigo (día y hora)", minutes: 8 }
      ]
    },
    {
      day: 17, week: 3,
      focus: "Puedo contar mi rutina: Ich stehe um 7 Uhr auf (verbos separables)",
      tasks: [
        { app: "A1.html?set=tema%3A%20hora%20y%20calendario", label: "Calentamiento SRS: abre «tema: hora y calendario», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "chat-voz.html", label: "Escucha: chat de voz A1, 💬 Libre — pídele «Erzähl mir bitte deinen Tag» y escucha su rutina", minutes: 7 },
        { app: "A1.html?set=verbos%20separables", label: "Palabras nuevas: «verbos separables» — siguiente bloque de 10, pulsa Leer para oírlas", minutes: 7 },
        { app: "oraciones.html?nivel=A1&lista=verbos%20separables&tema=mi%20rutina&n=8&reglas=a1-02,a1-03,a1-04,a1-07,a1-27,a1-08,a1-01,a1-10,a1-06,a1-22,a1-05,a1-09,a1-23,a1-15", label: "Repite en voz alta: 8 oraciones con «verbos separables», solo con reglas que ya viste. Pulsa Generar oraciones, luego Guardar set y en 🔁 Repetición repite cada una (velocidad 0.8)", minutes: 5 },
        { app: "gramatica.html#a1-20", label: "Gramática nueva: Verbos separables — lee la ficha y pulsa 🎯 Practicar", minutes: 6 },
        { app: "gramatica.html#a1-15", label: "Repaso espaciado — 🎯 Practicar en cada una: Temporale Präpositionen (ayer) · Acusativo básico (hace 1 semana)", minutes: 4 },
        { app: "escritura.html?level=A1&tipo=email&tema=contarle%20a%20un%20amigo%20tu%20rutina%20de%20un%20d%C3%ADa%20normal", label: "Escritura: e-mail sobre tu rutina diaria (solo presente)", minutes: 8 }
      ]
    },
    {
      day: 18, week: 3,
      focus: "Puedo hablar de lo que hago en mi tiempo libre: Ich lese, du liest, er fährt… Día de clase",
      tasks: [
        { app: "A1.html?set=verbos%20separables", label: "Calentamiento SRS: abre «verbos separables», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "lectura veloz.html?modo=mitexto&level=A1&lista=tema%3A%20tiempo%20libre", label: "Lectura con audio: ✨ genera un texto A1 con la lista «tema: tiempo libre» y léelo mientras lo escuchas con 🔊", minutes: 7 },
        { app: "A1.html?set=tema%3A%20tiempo%20libre", label: "Palabras nuevas: «tema: tiempo libre» — siguiente bloque de 10, pulsa Leer para oírlas", minutes: 7 },
        { app: "gramatica.html#a1-11", label: "Gramática nueva: Verben mit Vokalwechsel — lee la ficha y pulsa 🎯 Practicar", minutes: 6 },
        { app: "gramatica.html#a1-20", label: "Repaso espaciado — 🎯 Practicar en cada una: Verbos separables (ayer) · Die Uhrzeit (hace 3 días) · Modalverben y möchte (hace 1 semana)", minutes: 4 },
        { app: "mundliche.html?level=A1&teil=frage-antwort", label: "Mündliche Teil 2: pregunta y responde con las tarjetas sobre tiempo libre y hobbies", minutes: 8 }
      ]
    },
    {
      day: 19, week: 3,
      focus: "Puedo presentar a mi familia: mein Bruder, meine Mutter, unsere Kinder",
      tasks: [
        { app: "A1.html?set=tema%3A%20tiempo%20libre", label: "Calentamiento SRS: abre «tema: tiempo libre», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "chat-voz.html", label: "Escucha: chat de voz A1, 💬 Libre — pídele que te hable de su familia", minutes: 7 },
        { app: "A1.html?set=sustantivos", label: "Palabras nuevas: «sustantivos» — siguiente bloque de 10, pulsa Leer para oírlas (la familia: Mutter, Bruder, Schwester…)", minutes: 7 },
        { app: "oraciones.html?nivel=A1&lista=tema%3A%20tiempo%20libre&tema=mi%20tiempo%20libre&n=8&reglas=a1-02,a1-03,a1-04,a1-07,a1-27,a1-08,a1-01,a1-10,a1-06,a1-22,a1-05,a1-09,a1-23,a1-15,a1-20,a1-11", label: "Repite en voz alta: 8 oraciones con «tema: tiempo libre», solo con reglas que ya viste. Pulsa Generar oraciones, luego Guardar set y en 🔁 Repetición repite cada una (velocidad 0.8)", minutes: 5 },
        { app: "gramatica.html#a1-12", label: "Gramática nueva: Possessivartikel — lee la ficha y pulsa 🎯 Practicar", minutes: 6 },
        { app: "gramatica.html#a1-11", label: "Repaso espaciado — 🎯 Practicar en cada una: Verben mit Vokalwechsel (ayer) · Temporale Präpositionen (hace 3 días) · Negación: nicht y kein (hace 1 semana)", minutes: 4 },
        { app: "mundliche.html?level=A1&teil=vorstellung", label: "Mündliche Teil 1: preséntate y presenta también a tu familia (mein Mann, meine Schwester…)", minutes: 8 }
      ]
    },
    {
      day: 20, week: 3,
      focus: "Puedo unir frases con und, aber, oder, denn (Ich komme nicht, denn ich bin krank)",
      tasks: [
        { app: "A1.html?set=sustantivos", label: "Calentamiento SRS: abre «sustantivos», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "lectura veloz.html?level=A1", label: "Lectura A1 (Leseverstehen): obtén un texto y resuélvelo — desactiva ⏱️ Modo examen y lee sin prisa", minutes: 8 },
        { app: "A1.html?set=tema%3A%20tiempo%20libre", label: "Palabras nuevas: «tema: tiempo libre» — siguiente bloque de 10, pulsa Leer para oírlas", minutes: 7 },
        { app: "oraciones.html?nivel=A1&lista=tema%3A%20tiempo%20libre&tema=planes%20con%20amigos&n=8&reglas=a1-02,a1-03,a1-04,a1-07,a1-27,a1-08,a1-01,a1-10,a1-06,a1-22,a1-05,a1-09,a1-23,a1-15,a1-20,a1-11,a1-12", label: "Repite en voz alta: 8 oraciones con «tema: tiempo libre», solo con reglas que ya viste. Pulsa Generar oraciones, luego Guardar set y en 🔁 Repetición repite cada una (velocidad 0.8)", minutes: 5 },
        { app: "gramatica.html#a1-16", label: "Gramática nueva: Hauptsätze verbinden: Position 0 — lee la ficha y pulsa 🎯 Practicar", minutes: 6 },
        { app: "gramatica.html#a1-12", label: "Repaso espaciado — 🎯 Practicar en cada una: Possessivartikel (ayer) · Verbos separables (hace 3 días) · Plurales (hace 1 semana)", minutes: 4 },
        { app: "escritura.html?level=A1&tipo=sms&tema=cancelar%20una%20cita%20con%20un%20amigo%20y%20explicar%20por%20qu%C3%A9", label: "Escritura: mensaje corto cancelando una cita (usa denn / aber)", minutes: 8 }
      ]
    },
    {
      day: 21, week: 3,
      focus: "🔄 Día de recuperación (sin regla nueva). Kann-Check semana 3: ¿puedo decir la hora, quedar con alguien y contar mi rutina?",
      tasks: [
        { app: "plan.html", label: "Ponte al día: vuelve a los días 15–20 y haz las tareas cuyo punto sigue gris (no abiertas)", minutes: 8 },
        { app: "A1.html?set=tema%3A%20hora%20y%20calendario", label: "Repaso SRS grande: abre «tema: hora y calendario», añade «tema: tiempo libre» y «verbos separables», pulsa SRS y repasa todo", minutes: 8 },
        { app: "gramatica.html#a1-16", label: "Repaso espaciado — 🎯 Practicar en cada una: Hauptsätze verbinden: Position 0 (ayer) · Verben mit Vokalwechsel (hace 3 días)", minutes: 4 },
        { app: "gramatica.html#a1-17", label: "💡 Consejo opcional: Komposita — cómo se leen las palabras compuestas (no hace falta memorizarlo)", minutes: 3 },
        { app: "chat-voz.html", label: "🎧 Mini-simulacro Hören (sustituto, aún no hay herramienta Hören): chat de voz A1, 🚉 Estación — escucha horarios y andenes sin leer el texto y anótalos", minutes: 10 }
      ]
    },
    // Semana 4 (días 22-28): vivienda, ciudad, transporte y pasado (Perfekt, war/hatte); 29-30 simulacro Goethe A1
    {
      day: 22, week: 4,
      focus: "🎯 Semana 4 — Puedo describir mi casa y mi barrio, preguntar dónde está algo, moverme en transporte, dar instrucciones y contar qué hice. Hoy: Es gibt…",
      tasks: [
        { app: "A1.html?set=tema%3A%20tiempo%20libre", label: "Calentamiento SRS: abre «tema: tiempo libre», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "lectura veloz.html?modo=mitexto&level=A1&lista=tema%3A%20vivienda", label: "Lectura con audio: ✨ genera un texto A1 con la lista «tema: vivienda» y léelo mientras lo escuchas con 🔊", minutes: 7 },
        { app: "A1.html?set=tema%3A%20vivienda", label: "Palabras nuevas: «tema: vivienda» — siguiente bloque de 10, pulsa Leer para oírlas", minutes: 7 },
        { app: "oraciones.html?nivel=A1&lista=tema%3A%20vivienda&tema=mi%20casa&n=8&reglas=a1-02,a1-03,a1-04,a1-07,a1-27,a1-08,a1-01,a1-10,a1-06,a1-22,a1-05,a1-09,a1-23,a1-15,a1-20,a1-11,a1-12,a1-16", label: "Repite en voz alta: 8 oraciones con «tema: vivienda», solo con reglas que ya viste. Pulsa Generar oraciones, luego Guardar set y en 🔁 Repetición repite cada una (velocidad 0.8)", minutes: 5 },
        { app: "gramatica.html#a1-28", label: "Gramática nueva: es gibt + Akkusativ — lee la ficha y pulsa 🎯 Practicar", minutes: 6 },
        { app: "gramatica.html#a1-12", label: "Repaso espaciado — 🎯 Practicar en cada una: Possessivartikel (hace 3 días) · Die Uhrzeit (hace 1 semana)", minutes: 4 },
        { app: "mundliche.html?level=A1&teil=frage-antwort", label: "Mündliche Teil 2: pregunta y responde con las tarjetas; usa Gibt es…? / Es gibt…", minutes: 8 }
      ]
    },
    {
      day: 23, week: 4,
      focus: "Puedo decir dónde está algo y cómo voy: in der Küche, auf dem Tisch, mit dem Bus. Día de clase",
      tasks: [
        { app: "A1.html?set=tema%3A%20vivienda", label: "Calentamiento SRS: abre «tema: vivienda», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "chat-voz.html", label: "Escucha: chat de voz A1, escenario 🏠 de vivienda — pregunta cómo es la vivienda y escucha la descripción", minutes: 7 },
        { app: "A1.html?set=tema%3A%20transporte%20y%20viajes", label: "Palabras nuevas: «tema: transporte y viajes» — siguiente bloque de 10, pulsa Leer para oírlas", minutes: 7 },
        { app: "gramatica.html#a1-24", label: "Gramática nueva: Präpositionen mit Dativ — lee la ficha y pulsa 🎯 Practicar", minutes: 6 },
        { app: "gramatica.html#a1-28", label: "Repaso espaciado — 🎯 Practicar en cada una: es gibt + Akkusativ (ayer) · Hauptsätze verbinden: Position 0 (hace 3 días) · Temporale Präpositionen (hace 1 semana)", minutes: 4 },
        { app: "escritura.html?level=A1&tipo=nachricht-formell&tema=escribirle%20al%20due%C3%B1o%20del%20apartamento%3A%20algo%20no%20funciona%20en%20la%20vivienda%20y%20pides%20una%20cita", label: "Escritura: ✉️ mensaje semiformal (Sie) al dueño del apartamento — Sehr geehrte… / Mit freundlichen Grüßen", minutes: 8 }
      ]
    },
    {
      day: 24, week: 4,
      focus: "Puedo dar y entender instrucciones: Nehmen Sie den Bus! Komm bitte!",
      tasks: [
        { app: "A1.html?set=tema%3A%20transporte%20y%20viajes", label: "Calentamiento SRS: abre «tema: transporte y viajes», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "lectura veloz.html?level=A1", label: "Lectura A1 (Leseverstehen): obtén un texto y resuélvelo — busca los avisos y carteles; sin ⏱️ Modo examen", minutes: 8 },
        { app: "A1.html?set=tema%3A%20transporte%20y%20viajes", label: "Palabras nuevas: «tema: transporte y viajes» — siguiente bloque de 10, pulsa Leer para oírlas", minutes: 7 },
        { app: "gramatica.html#a1-21", label: "Gramática nueva: Imperativo — lee la ficha y pulsa 🎯 Practicar", minutes: 6 },
        { app: "gramatica.html#a1-24", label: "Repaso espaciado — 🎯 Practicar en cada una: Präpositionen mit Dativ (ayer) · Verbos separables (hace 1 semana)", minutes: 4 },
        { app: "kasus.html?nivel=a1&caso=Dativ&relleno=articulo", label: "Práctica aplicada: kasus A1, Dativ, artículos (mit dem, in der, bei den…)", minutes: 4 },
        { app: "chat-voz.html", label: "Roleplay: chat de voz A1, 🚉 Estación — pregunta qué tren o bus tomar y entiende las instrucciones", minutes: 8 }
      ]
    },
    {
      day: 25, week: 4,
      focus: "Puedo decir qué hice: Ich habe gearbeitet, ich bin gefahren (Perfekt básico). Día de clase",
      tasks: [
        { app: "A1.html?set=tema%3A%20transporte%20y%20viajes", label: "Calentamiento SRS: abre «tema: transporte y viajes», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "lectura veloz.html?level=A1", label: "Lectura A1 (Leseverstehen): obtén un texto y resuélvelo — desactiva ⏱️ Modo examen y lee sin prisa", minutes: 8 },
        { app: "A1.html?set=verbos", label: "Palabras nuevas: «verbos» — siguiente bloque de 10, pulsa Leer para oírlas (los más frecuentes en Perfekt: machen, gehen, kommen, fahren…)", minutes: 7 },
        { app: "gramatica.html#a1-25", label: "Gramática nueva: Perfekt (básico) — lee la ficha y pulsa 🎯 Practicar", minutes: 6 },
        { app: "gramatica.html#a1-21", label: "Repaso espaciado — 🎯 Practicar en cada una: Imperativo (ayer) · es gibt + Akkusativ (hace 3 días) · Verben mit Vokalwechsel (hace 1 semana)", minutes: 4 },
        { app: "mundliche.html?level=A1&teil=bitte-formulieren", label: "Mündliche Teil 3: pide cosas y reacciona (Können Sie bitte…? / Ja, gern. / Tut mir leid…)", minutes: 8 }
      ]
    },
    {
      day: 26, week: 4,
      focus: "Puedo contar mi fin de semana con 5–6 verbos en Perfekt y uso mich / dich / ihm / ihr",
      tasks: [
        { app: "A1.html?set=verbos", label: "Calentamiento SRS: abre «verbos», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "lectura veloz.html?modo=mitexto&level=A1&lista=verbos", label: "Lectura con audio: ✨ genera un texto A1 con la lista «verbos» y léelo mientras lo escuchas con 🔊", minutes: 7 },
        { app: "A1.html?set=verbos", label: "Palabras nuevas: «verbos» — siguiente bloque de 10, pulsa Leer para oírlas", minutes: 7 },
        { app: "oraciones.html?nivel=A1&lista=verbos&tema=mi%20fin%20de%20semana&n=8&reglas=a1-02,a1-03,a1-04,a1-07,a1-27,a1-08,a1-01,a1-10,a1-06,a1-22,a1-05,a1-09,a1-23,a1-15,a1-20,a1-11,a1-12,a1-16,a1-28,a1-24,a1-21,a1-25", label: "Repite en voz alta: 8 oraciones con «verbos», solo con reglas que ya viste. Pulsa Generar oraciones, luego Guardar set y en 🔁 Repetición repite cada una (velocidad 0.8)", minutes: 5 },
        { app: "gramatica.html#a1-14", label: "Gramática nueva: Personalpronomen: Akkusativ und Dativ — lee la ficha y pulsa 🎯 Practicar", minutes: 6 },
        { app: "gramatica.html#a1-25", label: "Repaso espaciado — 🎯 Practicar en cada una: Perfekt (básico) (ayer) · Präpositionen mit Dativ (hace 3 días) · Possessivartikel (hace 1 semana)", minutes: 4 },
        { app: "escritura.html?level=A1&tipo=postal&tema=contar%20un%20fin%20de%20semana%20o%20un%20viaje%20corto", label: "Escritura: postal breve contando tu fin de semana (Ich habe… / Ich bin…)", minutes: 8 }
      ]
    },
    {
      day: 27, week: 4,
      focus: "Puedo decir dónde estuve y cómo estaba: Ich war in Caracas, ich hatte keine Zeit",
      tasks: [
        { app: "A1.html?set=verbos", label: "Calentamiento SRS: abre «verbos», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "lectura veloz.html?modo=mitexto&level=A1&lista=tema%3A%20transporte%20y%20viajes", label: "Lectura con audio: ✨ genera un texto A1 con la lista «tema: transporte y viajes» y léelo mientras lo escuchas con 🔊", minutes: 7 },
        { app: "A1.html?set=palabras%20funcionales", label: "Palabras nuevas: «palabras funcionales» — siguiente bloque de 10, pulsa Leer para oírlas", minutes: 7 },
        { app: "gramatica.html#a1-26", label: "Gramática nueva: Präteritum: war y hatte — lee la ficha y pulsa 🎯 Practicar", minutes: 6 },
        { app: "gramatica.html#a1-14", label: "Repaso espaciado — 🎯 Practicar en cada una: Personalpronomen: Akkusativ und Dativ (ayer) · Imperativo (hace 3 días) · Hauptsätze verbinden: Position 0 (hace 1 semana)", minutes: 4 },
        { app: "kasus.html?nivel=a1&caso=Todos&relleno=pronombre", label: "Práctica aplicada: kasus A1, pronombres (mich, dir, ihn, ihm…)", minutes: 4 },
        { app: "mundliche.html?level=A1&teil=frage-antwort", label: "Mündliche Teil 2: pregunta y responde con las tarjetas; si sale, cuenta algo con war / hatte o Perfekt", minutes: 8 }
      ]
    },
    {
      day: 28, week: 4,
      focus: "Puedo preguntar y señalar: Welcher Bus? — Dieser! Ensayo de escritura con tiempo antes del simulacro",
      tasks: [
        { app: "A1.html?set=palabras%20funcionales", label: "Repaso SRS grande: abre «palabras funcionales», añade los temas de las 4 semanas, pulsa SRS y repasa todo lo pendiente", minutes: 8 },
        { app: "chat-voz.html", label: "Escucha y pregunta: chat de voz A1, 🛒 Supermercado — pregunta «Welcher…? / Welche…?» por los productos", minutes: 7 },
        { app: "gramatica.html#a1-13", label: "Gramática nueva: Artikel interrogativ und demonstrativ — lee la ficha y pulsa 🎯 Practicar", minutes: 6 },
        { app: "gramatica.html#a1-26", label: "Repaso espaciado — 🎯 Practicar en cada una: Präteritum: war y hatte (ayer) · Perfekt (básico) (hace 3 días)", minutes: 4 },
        { app: "escritura.html?level=A1&tipo=aleatorio", label: "✍️ Ensayo con tiempo: tarea de escritura A1 aleatoria en 20 min (ponte un cronómetro en timer.html)", minutes: 15 }
      ]
    },
    {
      day: 29, week: 4,
      focus: "🎓 Simulacro Goethe A1 (1/2): Hören + Lesen + Schreiben, como en el examen escrito (≈65 min)",
      tasks: [
        { app: "gramatica.html#a1-13", label: "Repaso espaciado — 🎯 Practicar en cada una: Artikel interrogativ und demonstrativ (ayer) · Personalpronomen: Akkusativ und Dativ (hace 3 días) · es gibt + Akkusativ (hace 1 semana)", minutes: 4 },
        { app: "chat-voz.html", label: "🎧 Hören (≈20 min, sustituto: aún no hay herramienta Hören A1): chat de voz A1, 🚉 Estación y 🛒 Supermercado — escucha sin leer el texto y anota horas, precios y lugares", minutes: 20 },
        { app: "lectura veloz.html?level=A1", label: "📖 Lesen (25 min): Comprensión A1 con ⏱️ Modo examen activado — haz los 3 Teile", minutes: 25 },
        { app: "escritura.html?level=A1&tipo=formular", label: "✍️ Schreiben Teil 1 (≈8 min): 📋 Formular con nota", minutes: 8 },
        { app: "escritura.html?level=A1&tipo=nachricht-formell", label: "✍️ Schreiben Teil 2 (≈12 min): ✉️ mensaje semiformal con nota (cubre los 3 puntos guía)", minutes: 12 }
      ]
    },
    {
      day: 30, week: 4,
      focus: "🎓 Simulacro Goethe A1 (2/2): Sprechen (3 Teile) + examen mixto de gramática + comparación con el día 1. Kann-Check final: ¿qué puedo hacer hoy que el día 1 no podía?",
      tasks: [
        { app: "gramatica.html#a1", label: "📝 Examen mixto A1: pulsa 📝 Examen (incluye war/hatte, Dativ y todo lo visto)", minutes: 10 },
        { app: "mundliche.html?level=A1", label: "🎤 Sprechen: pulsa 🎓 Simulacro completo (Teil 1 + 2 + 3, con nota)", minutes: 15 },
        { app: "A1.html?set=esenciales", label: "🧪 Post-test de vocabulario: las mismas 10 palabras de «esenciales» que el día 1 — compara aciertos", minutes: 3 },
        { app: "timer.html", label: "🎙️ Post-test oral: pon 1 minuto, graba otra vez tu presentación y escúchala junto a la del día 1", minutes: 5 }
      ]
    }
  ],

  a2: [
    // Semana 1 (días 1-7): contar el pasado y hacer planes. Máx. 1 regla nueva/día + repaso D+1/D+3/D+7
    {
      day: 1, week: 1,
      focus: "🎯 Semana 1 — Puedo contar qué hice, qué tuve que hacer y qué planes tengo. Hoy: qué puedo, quiero y debo hacer (sin nota: grabación de partida)",
      tasks: [
        { app: "timer.html", label: "🎙️ Grabación de partida (sin nota): pon 1 minuto y graba con tu celular qué hiciste el fin de semana y qué planes tienes. Guárdala: la compararás el día 30", minutes: 4 },
        { app: "lectura veloz.html?modo=mitexto&level=A2&lista=tema%3A%20ocio%20y%20cultura", label: "Lectura con audio: ✨ genera un texto A2 con la lista «tema: ocio y cultura» y léelo mientras lo escuchas con 🔊", minutes: 7 },
        { app: "A2.html?set=tema%3A%20ocio%20y%20cultura", label: "Palabras nuevas: «tema: ocio y cultura» — siguiente bloque de 10, pulsa Leer para oírlas (tiempo libre: Spiel, Mannschaft, Training…)", minutes: 7 },
        { app: "gramatica.html#a2-01", label: "Gramática nueva: Verbos modales — lee la ficha y pulsa 🎯 Practicar", minutes: 8 },
        { app: "chat-reformulaciones.html?rule=a2-01", label: "Práctica aplicada: reformula frases con Verbos modales", minutes: 5 },
        { app: "mundliche.html?level=A2&teil=vorstellung", label: "Mündliche Teil 1: preséntate con las tarjetas (nombre, trabajo, familia, tiempo libre). Al terminar, compara con 📖 Ver respuesta modelo", minutes: 8 }
      ]
    },
    {
      day: 2, week: 1,
      focus: "Puedo contar en Perfekt qué hice el fin de semana. Día de clase: carga ligera",
      tasks: [
        { app: "A2.html?set=tema%3A%20ocio%20y%20cultura", label: "Calentamiento SRS: abre «tema: ocio y cultura», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "chat-voz.html", label: "Escucha: chat de voz en A2, 💬 Libre — pídele «Erzähl mir bitte, was du am Wochenende gemacht hast» y anota tres actividades", minutes: 7 },
        { app: "A2.html?set=tema%3A%20ocio%20y%20cultura", label: "Palabras nuevas: «tema: ocio y cultura» — siguiente bloque de 10, pulsa Leer para oírlas", minutes: 7 },
        { app: "gramatica.html#a2-02", label: "Gramática nueva: Pretérito perfecto (Perfekt) — lee la ficha y pulsa 🎯 Practicar", minutes: 8 },
        { app: "gramatica.html#a2-01", label: "Repaso espaciado — 🎯 Practicar en cada una: Verbos modales (ayer)", minutes: 4 },
        { app: "mundliche.html?level=A2&teil=vorstellung", label: "Mündliche Teil 1: responde las tarjetas y formula tú también 4 preguntas en voz alta (Wo…?, Was…?, Wann…?), como en el examen", minutes: 8 }
      ]
    },
    {
      day: 3, week: 1,
      focus: "Puedo construir frases con el verbo al final: Ich habe gestern Fußball gespielt",
      tasks: [
        { app: "A2.html?set=tema%3A%20ocio%20y%20cultura", label: "Calentamiento SRS: abre «tema: ocio y cultura», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "lectura veloz.html?modo=mitexto&level=A2&lista=tema%3A%20ocio%20y%20cultura", label: "Lectura con audio: ✨ genera un texto A2 con la lista «tema: ocio y cultura» y léelo mientras lo escuchas con 🔊", minutes: 7 },
        { app: "A2.html?set=verbos%20separables", label: "Palabras nuevas: «verbos separables» — siguiente bloque de 10, pulsa Leer para oírlas", minutes: 7 },
        { app: "gramatica.html#a2-11", label: "Gramática nueva: Zwei feste Positionen im Satz — lee la ficha y pulsa 🎯 Practicar", minutes: 8 },
        { app: "gramatica.html#a2-02", label: "Repaso espaciado — 🎯 Practicar en cada una: Pretérito perfecto (Perfekt) (ayer)", minutes: 4 },
        { app: "escritura.html?level=A2&tipo=email&tema=contarle%20a%20un%20amigo%20qu%C3%A9%20hiciste%20el%20fin%20de%20semana", label: "Escritura: e-mail a un amigo sobre tu fin de semana (usa 4–5 verbos en Perfekt)", minutes: 10 }
      ]
    },
    {
      day: 4, week: 1,
      focus: "Puedo decir dónde estuve y cómo fue: Ich war müde, wir hatten Spaß. Día de clase",
      tasks: [
        { app: "A2.html?set=verbos%20separables", label: "Calentamiento SRS: abre «verbos separables», añade «tema: ocio y cultura», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "chat-voz.html", label: "Escucha: chat de voz en A2, 💬 Libre — pídele que te cuente una fiesta de su país y escucha quién estaba y qué comieron", minutes: 7 },
        { app: "A2.html?set=tema%3A%20fiestas%20y%20familia", label: "Palabras nuevas: «tema: fiestas y familia» — siguiente bloque de 10, pulsa Leer para oírlas (fiestas: Feier, Weihnachten, Silvester…)", minutes: 7 },
        { app: "gramatica.html#a2-15", label: "Gramática nueva: Präteritum: sein und haben — lee la ficha y pulsa 🎯 Practicar", minutes: 8 },
        { app: "gramatica.html#a2-11", label: "Repaso espaciado — 🎯 Practicar en cada una: Zwei feste Positionen im Satz (ayer) · Verbos modales (hace 3 días)", minutes: 6 },
        { app: "mundliche.html?level=A2&teil=thema-erzaehlen", label: "Mündliche Teil 2: habla 1 minuto sobre una fiesta o tu familia, con war / hatte y Perfekt", minutes: 8 }
      ]
    },
    {
      day: 5, week: 1,
      focus: "Puedo contar qué tenía que hacer y qué podía hacer de niño: Ich musste…, ich durfte nicht…",
      tasks: [
        { app: "A2.html?set=tema%3A%20fiestas%20y%20familia", label: "Calentamiento SRS: abre «tema: fiestas y familia», añade «tema: ocio y cultura», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "lectura veloz.html?level=A2", label: "Lectura A2 (Leseverstehen): obtén un texto y resuelve solo el Teil 1 (artículo) — desactiva ⏱️ Modo examen y lee sin prisa", minutes: 8 },
        { app: "A2.html?set=tema%3A%20escuela%20y%20estudios", label: "Palabras nuevas: «tema: escuela y estudios» — siguiente bloque de 10, pulsa Leer para oírlas", minutes: 7 },
        { app: "oraciones.html?nivel=A2&lista=tema%3A%20fiestas%20y%20familia&tema=una%20fiesta%20en%20familia&n=8&reglas=a2-01,a2-02,a2-11,a2-15", label: "Repite en voz alta: 8 oraciones con «tema: fiestas y familia», solo con reglas que ya viste. Pulsa Generar oraciones, luego Guardar set y en 🔁 Repetición repite cada una (velocidad 0.9)", minutes: 5 },
        { app: "gramatica.html#a2-16", label: "Gramática nueva: Präteritum: Modalverben — lee la ficha y pulsa 🎯 Practicar", minutes: 8 },
        { app: "gramatica.html#a2-15", label: "Repaso espaciado — 🎯 Practicar en cada una: Präteritum: sein und haben (ayer) · Pretérito perfecto (Perfekt) (hace 3 días)", minutes: 6 },
        { app: "escritura.html?level=A2&tipo=sms&tema=avisar%20a%20un%20amigo%20que%20ayer%20no%20pudiste%20ir%20y%20por%20qu%C3%A9", label: "Escritura: 💬 SMS (Schreiben Teil 1, 20–30 palabras) — discúlpate: ich konnte nicht…, ich musste…", minutes: 10 }
      ]
    },
    {
      day: 6, week: 1,
      focus: "Puedo elegir bien entre Präteritum y Perfekt y ponerme de acuerdo para un plan",
      tasks: [
        { app: "A2.html?set=tema%3A%20escuela%20y%20estudios", label: "Calentamiento SRS: abre «tema: escuela y estudios», añade «verbos separables», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "lectura veloz.html?modo=mitexto&level=A2&lista=tema%3A%20escuela%20y%20estudios", label: "Lectura con audio: ✨ genera un texto A2 con la lista «tema: escuela y estudios» y léelo mientras lo escuchas con 🔊", minutes: 7 },
        { app: "A2.html?set=expresiones", label: "Palabras nuevas: «expresiones» — siguiente bloque de 10, pulsa Leer para oírlas (Lust haben, Bescheid sagen, Spaß machen…)", minutes: 7 },
        { app: "chat-reformulaciones.html?rule=a2-02", label: "Práctica aplicada: reformula frases con Pretérito perfecto (Perfekt)", minutes: 5 },
        { app: "gramatica.html#a2-17", label: "Gramática nueva: Zeitgebrauch — lee la ficha y pulsa 🎯 Practicar", minutes: 8 },
        { app: "gramatica.html#a2-16", label: "Repaso espaciado — 🎯 Practicar en cada una: Präteritum: Modalverben (ayer) · Zwei feste Positionen im Satz (hace 3 días)", minutes: 6 },
        { app: "mundliche.html?level=A2&teil=gemeinsam-planen", label: "Mündliche Teil 3: planea una salida con tu compañero: Hast du Lust…? / Wann kannst du? / Das passt mir gut", minutes: 8 }
      ]
    },
    {
      day: 7, week: 1,
      focus: "🔄 Día de recuperación (sin regla nueva). Kann-Check semana 1: ¿puedo contar mi fin de semana y explicar por qué no pude hacer algo? Si no, repite la tarea de ese día",
      tasks: [
        { app: "plan.html", label: "Ponte al día: vuelve a los días 1–6 y haz las tareas cuyo punto sigue gris (no abiertas)", minutes: 8 },
        { app: "A2.html?set=tema%3A%20ocio%20y%20cultura", label: "Repaso SRS grande: abre «tema: ocio y cultura», añade «verbos separables», «tema: fiestas y familia» y «tema: escuela y estudios», pulsa SRS y repasa todo lo pendiente", minutes: 8 },
        { app: "gramatica.html#a2-17", label: "Repaso espaciado — 🎯 Practicar en cada una: Zeitgebrauch (ayer) · Präteritum: sein und haben (hace 3 días)", minutes: 6 },
        { app: "chat-voz.html", label: "Conversación libre (sin presión): chat de voz A2, 💬 Libre — cuenta tu semana y deja que te haga preguntas", minutes: 8 }
      ]
    },
    // Semana 2 (días 8-14): regalos, comida y ropa (Dativ, comparar, dar razones)
    {
      day: 8, week: 2,
      focus: "🎯 Semana 2 — Puedo hablar de regalos, comida y ropa, comparar y dar razones. Hoy: ¿a quién? mir, dir, meiner Schwester (Dativo)",
      tasks: [
        { app: "A2.html?set=expresiones", label: "Calentamiento SRS: abre «expresiones», añade «tema: escuela y estudios», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "lectura veloz.html?modo=mitexto&level=A2&lista=tema%3A%20fiestas%20y%20familia", label: "Lectura con audio: ✨ genera un texto A2 con la lista «tema: fiestas y familia» y léelo mientras lo escuchas con 🔊", minutes: 7 },
        { app: "A2.html?set=tema%3A%20fiestas%20y%20familia", label: "Palabras nuevas: «tema: fiestas y familia» — siguiente bloque de 10, pulsa Leer para oírlas (familia: Enkel, Nichte, Schwiegermutter…)", minutes: 7 },
        { app: "gramatica.html#a2-03", label: "Gramática nueva: Dativo — lee la ficha y pulsa 🎯 Practicar", minutes: 8 },
        { app: "kasus.html?nivel=a2&caso=Dativ&relleno=articulo", label: "Práctica aplicada: kasus A2, Dativ, artículos (dem, der, den + -n)", minutes: 5 },
        { app: "gramatica.html#a2-16", label: "Repaso espaciado — 🎯 Practicar en cada una: Präteritum: Modalverben (hace 3 días) · Verbos modales (hace 1 semana)", minutes: 6 },
        { app: "escritura.html?level=A2&tipo=sms&tema=preguntarle%20a%20tu%20hermana%20qu%C3%A9%20regalarle%20a%20la%20abuela", label: "Escritura: 💬 SMS (Teil 1) — pregunta y propón un regalo", minutes: 10 }
      ]
    },
    {
      day: 9, week: 2,
      focus: "Puedo ayudar, agradecer y decir qué me gusta: Das gefällt mir. Día de clase",
      tasks: [
        { app: "A2.html?set=tema%3A%20fiestas%20y%20familia", label: "Calentamiento SRS: abre «tema: fiestas y familia», añade «expresiones», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "chat-voz.html", label: "Escucha: chat de voz en A2, ☕ Cafetería — pregunta qué te recomienda y escucha los platos y los precios sin leer el texto", minutes: 7 },
        { app: "A2.html?set=tema%3A%20comida%20y%20cocina", label: "Palabras nuevas: «tema: comida y cocina» — siguiente bloque de 10, pulsa Leer para oírlas", minutes: 7 },
        { app: "gramatica.html#a2-13", label: "Gramática nueva: Verben mit Dativ — lee la ficha y pulsa 🎯 Practicar", minutes: 8 },
        { app: "gramatica.html#a2-03", label: "Repaso espaciado — 🎯 Practicar en cada una: Dativo (ayer) · Zeitgebrauch (hace 3 días) · Pretérito perfecto (Perfekt) (hace 1 semana)", minutes: 8 },
        { app: "mundliche.html?level=A2&teil=thema-erzaehlen", label: "Mündliche Teil 2: habla 1 minuto sobre comer y cocinar: was schmeckt dir?", minutes: 8 }
      ]
    },
    {
      day: 10, week: 2,
      focus: "Puedo decir qué regalo y a quién: Ich schenke meinem Vater ein Buch. Hoy escribo mi primer mensaje con Sie",
      tasks: [
        { app: "A2.html?set=tema%3A%20comida%20y%20cocina", label: "Calentamiento SRS: abre «tema: comida y cocina», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "lectura veloz.html?level=A2", label: "Lectura A2 (Leseverstehen): obtén un texto y resuelve solo el Teil 3 (correo electrónico) — desactiva ⏱️ Modo examen y lee sin prisa", minutes: 8 },
        { app: "A2.html?set=expresiones", label: "Palabras nuevas: «expresiones» — siguiente bloque de 10, pulsa Leer para oírlas (Gute Reise!, Sehr geehrte Damen und Herren, Liebe Grüße…)", minutes: 7 },
        { app: "gramatica.html#a2-12", label: "Gramática nueva: Verben mit Akkusativ und Dativ — lee la ficha y pulsa 🎯 Practicar", minutes: 8 },
        { app: "kasus.html?nivel=a2&caso=Dativ&relleno=pronombre", label: "Práctica aplicada: kasus A2, Dativ, pronombres (mir, dir, ihm, ihr…)", minutes: 5 },
        { app: "gramatica.html#a2-13", label: "Repaso espaciado — 🎯 Practicar en cada una: Verben mit Dativ (ayer) · Zwei feste Positionen im Satz (hace 1 semana)", minutes: 6 },
        { app: "escritura.html?level=A2&tipo=email-semiformal&tema=responder%20a%20tu%20jefe%2C%20que%20te%20invita%20a%20una%20fiesta%20de%20la%20empresa", label: "Escritura: ✉️ E-Mail semiformal (Schreiben Teil 2, 30–40 palabras) — da las gracias, confirma y pregunta algo. Usa Sie, Sehr geehrte/r… y Mit freundlichen Grüßen", minutes: 10 }
      ]
    },
    {
      day: 11, week: 2,
      focus: "Puedo preguntar por personas y cosas: Wer? Wen? Wem? Was? Día de clase",
      tasks: [
        { app: "A2.html?set=expresiones", label: "Calentamiento SRS: abre «expresiones», añade «tema: fiestas y familia», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "chat-voz.html", label: "Escucha: chat de voz en A2, 🛒 Supermercado — pregunta dónde están tres productos y anota lo que te responde", minutes: 7 },
        { app: "A2.html?set=tema%3A%20ropa%20y%20accesorios", label: "Palabras nuevas: «tema: ropa y accesorios» — siguiente bloque de 10, pulsa Leer para oírlas", minutes: 7 },
        { app: "gramatica.html#a2-14", label: "Gramática nueva: Frage nach Personen und Sachen — lee la ficha y pulsa 🎯 Practicar", minutes: 8 },
        { app: "gramatica.html#a2-12", label: "Repaso espaciado — 🎯 Practicar en cada una: Verben mit Akkusativ und Dativ (ayer) · Dativo (hace 3 días) · Präteritum: sein und haben (hace 1 semana)", minutes: 8 },
        { app: "mundliche.html?level=A2&teil=vorstellung", label: "Mündliche Teil 1: haz y responde 4 preguntas con las tarjetas: Wem hilfst du? Wen triffst du oft?", minutes: 8 }
      ]
    },
    {
      day: 12, week: 2,
      focus: "Puedo comparar ropa, precios y personas: billiger als, am schönsten",
      tasks: [
        { app: "A2.html?set=tema%3A%20ropa%20y%20accesorios", label: "Calentamiento SRS: abre «tema: ropa y accesorios», añade «tema: comida y cocina», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "lectura veloz.html?modo=mitexto&level=A2&lista=tema%3A%20ropa%20y%20accesorios", label: "Lectura con audio: ✨ genera un texto A2 con la lista «tema: ropa y accesorios» y léelo mientras lo escuchas con 🔊", minutes: 7 },
        { app: "A2.html?set=adjetivos", label: "Palabras nuevas: «adjetivos» — siguiente bloque de 10, pulsa Leer para oírlas (beliebt, bequem, berühmt…)", minutes: 7 },
        { app: "gramatica.html#a2-09", label: "Gramática nueva: Comparativo y superlativo — lee la ficha y pulsa 🎯 Practicar", minutes: 8 },
        { app: "chat-reformulaciones.html?rule=a2-09", label: "Práctica aplicada: reformula frases con Comparativo y superlativo", minutes: 5 },
        { app: "gramatica.html#a2-14", label: "Repaso espaciado — 🎯 Practicar en cada una: Frage nach Personen und Sachen (ayer) · Verben mit Dativ (hace 3 días) · Präteritum: Modalverben (hace 1 semana)", minutes: 8 },
        { app: "escritura.html?level=A2&tipo=email&tema=contarle%20a%20una%20amiga%20qu%C3%A9%20ropa%20compraste%20y%20comparar%20dos%20tiendas", label: "Escritura: e-mail sobre una compra (usa 3 comparativos)", minutes: 10 }
      ]
    },
    {
      day: 13, week: 2,
      focus: "Puedo dar razones y opinar: …, weil ich keine Zeit habe / Ich finde, dass…",
      tasks: [
        { app: "A2.html?set=adjetivos", label: "Calentamiento SRS: abre «adjetivos», añade «expresiones», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "lectura veloz.html?level=A2", label: "Lectura A2 (Leseverstehen): obtén un texto y resuelve solo el Teil 4 (anuncios) — desactiva ⏱️ Modo examen y lee sin prisa", minutes: 8 },
        { app: "A2.html?set=esenciales", label: "Palabras nuevas: «esenciales» — siguiente bloque de 10, pulsa Leer para oírlas (weil, wenn, dass, deshalb…)", minutes: 7 },
        { app: "oraciones.html?nivel=A2&lista=adjetivos&tema=ir%20de%20compras&n=8&reglas=a2-01,a2-02,a2-11,a2-15,a2-16,a2-17,a2-03,a2-13,a2-12,a2-14,a2-09", label: "Repite en voz alta: 8 oraciones con «adjetivos», solo con reglas que ya viste. Pulsa Generar oraciones, luego Guardar set y en 🔁 Repetición repite cada una (velocidad 0.9)", minutes: 5 },
        { app: "gramatica.html#a2-22", label: "Gramática nueva: Nebensätze mit weil, wenn und dass — lee la ficha y pulsa 🎯 Practicar", minutes: 8 },
        { app: "gramatica.html#a2-09", label: "Repaso espaciado — 🎯 Practicar en cada una: Comparativo y superlativo (ayer) · Verben mit Akkusativ und Dativ (hace 3 días) · Zeitgebrauch (hace 1 semana)", minutes: 8 },
        { app: "mundliche.html?level=A2&teil=thema-erzaehlen", label: "Mündliche Teil 2: habla 1 minuto sobre ir de compras y da dos razones con weil", minutes: 8 }
      ]
    },
    {
      day: 14, week: 2,
      focus: "🔄 Día de recuperación (sin regla nueva). Kann-Check semana 2: ¿puedo decir qué regalo y a quién, comparar dos cosas y dar una razón con weil?",
      tasks: [
        { app: "plan.html", label: "Ponte al día: vuelve a los días 8–13 y haz las tareas cuyo punto sigue gris (no abiertas)", minutes: 8 },
        { app: "A2.html?set=tema%3A%20comida%20y%20cocina", label: "Repaso SRS grande: abre «tema: comida y cocina», añade «tema: ropa y accesorios», «adjetivos», «esenciales» y «expresiones», pulsa SRS y repasa todo lo pendiente", minutes: 8 },
        { app: "gramatica.html#a2-22", label: "Repaso espaciado — 🎯 Practicar en cada una: Nebensätze mit weil, wenn und dass (ayer) · Frage nach Personen und Sachen (hace 3 días)", minutes: 6 },
        { app: "lectura veloz.html?level=A2", label: "🧪 Mini-simulacro Lesen (30 min): Comprensión A2 con ⏱️ Modo examen activado — haz los 4 Teile", minutes: 30 }
      ]
    },
    // Semana 3 (días 15-21): ciudad, viajes y vivienda (preposiciones)
    {
      day: 15, week: 3,
      focus: "🎯 Semana 3 — Puedo moverme por la ciudad, viajar y describir dónde vivo. Hoy: durch die Stadt, ohne mein Handy (preposiciones + Acusativo)",
      tasks: [
        { app: "A2.html?set=esenciales", label: "Calentamiento SRS: abre «esenciales», añade «adjetivos», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "chat-voz.html", label: "Escucha: chat de voz en A2, 🚉 Estación — pregunta por un tren y anota hora, andén y precio sin leer el texto", minutes: 7 },
        { app: "A2.html?set=tema%3A%20tr%C3%A1fico%20y%20viajes", label: "Palabras nuevas: «tema: tráfico y viajes» — siguiente bloque de 10, pulsa Leer para oírlas", minutes: 7 },
        { app: "gramatica.html#a2-04", label: "Gramática nueva: Preposiciones + Acusativo — lee la ficha y pulsa 🎯 Practicar", minutes: 8 },
        { app: "gramatica.html#a2-09", label: "Repaso espaciado — 🎯 Practicar en cada una: Comparativo y superlativo (hace 3 días) · Dativo (hace 1 semana)", minutes: 6 },
        { app: "mundliche.html?level=A2&teil=gemeinsam-planen", label: "Mündliche Teil 3: planea un viaje de fin de semana: Wohin?, Wie?, Wann?", minutes: 8 }
      ]
    },
    {
      day: 16, week: 3,
      focus: "Puedo decir con quién, desde cuándo y de dónde: mit dem Bus, seit einem Jahr. Día de clase",
      tasks: [
        { app: "A2.html?set=tema%3A%20tr%C3%A1fico%20y%20viajes", label: "Calentamiento SRS: abre «tema: tráfico y viajes», añade «esenciales», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "lectura veloz.html?modo=mitexto&level=A2&lista=tema%3A%20tr%C3%A1fico%20y%20viajes", label: "Lectura con audio: ✨ genera un texto A2 con la lista «tema: tráfico y viajes» y léelo mientras lo escuchas con 🔊", minutes: 7 },
        { app: "A2.html?set=tema%3A%20tr%C3%A1fico%20y%20viajes", label: "Palabras nuevas: «tema: tráfico y viajes» — siguiente bloque de 10, pulsa Leer para oírlas", minutes: 7 },
        { app: "gramatica.html#a2-05", label: "Gramática nueva: Preposiciones + Dativo — lee la ficha y pulsa 🎯 Practicar", minutes: 8 },
        { app: "gramatica.html#a2-04", label: "Repaso espaciado — 🎯 Practicar en cada una: Preposiciones + Acusativo (ayer) · Nebensätze mit weil, wenn und dass (hace 3 días) · Verben mit Dativ (hace 1 semana)", minutes: 8 },
        { app: "escritura.html?level=A2&tipo=sms&tema=avisar%20a%20una%20amiga%20de%20que%20llegas%20tarde%20por%20un%20atasco", label: "Escritura: 💬 SMS (Teil 1) — llegas tarde: explica por qué y propón una hora", minutes: 10 }
      ]
    },
    {
      day: 17, week: 3,
      focus: "Puedo decir dónde está algo y dónde lo pongo: auf dem Tisch / auf den Tisch",
      tasks: [
        { app: "A2.html?set=tema%3A%20tr%C3%A1fico%20y%20viajes", label: "Calentamiento SRS: abre «tema: tráfico y viajes», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "chat-voz.html", label: "Escucha: chat de voz en A2, 🏠 Piso — pregunta cómo es la vivienda y dibuja un plano con lo que escuchas", minutes: 7 },
        { app: "A2.html?set=tema%3A%20vivienda%20y%20hogar", label: "Palabras nuevas: «tema: vivienda y hogar» — siguiente bloque de 10, pulsa Leer para oírlas", minutes: 7 },
        { app: "gramatica.html#a2-06", label: "Gramática nueva: Wechselpräpositionen — lee la ficha y pulsa 🎯 Practicar", minutes: 8 },
        { app: "kasus.html?nivel=a2&caso=Wechsel&relleno=articulo", label: "Práctica aplicada: kasus A2, Wechselpräpositionen, artículos (¿adónde? / ¿dónde?)", minutes: 5 },
        { app: "gramatica.html#a2-05", label: "Repaso espaciado — 🎯 Practicar en cada una: Preposiciones + Dativo (ayer) · Verben mit Akkusativ und Dativ (hace 1 semana)", minutes: 6 },
        { app: "chat-voz.html", label: "Roleplay: chat de voz A2, 🏠 Piso — di qué muebles tienes y dónde los vas a poner", minutes: 8 }
      ]
    },
    {
      day: 18, week: 3,
      focus: "Puedo decir adónde voy: ins Kino, nach Berlin, zum Arzt. Día de clase",
      tasks: [
        { app: "A2.html?set=tema%3A%20vivienda%20y%20hogar", label: "Calentamiento SRS: abre «tema: vivienda y hogar», añade «tema: tráfico y viajes», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "lectura veloz.html?level=A2", label: "Lectura A2 (Leseverstehen): obtén un texto y resuelve solo el Teil 2 (guía o directorio) — desactiva ⏱️ Modo examen y lee sin prisa", minutes: 8 },
        { app: "A2.html?set=tema%3A%20vivienda%20y%20hogar", label: "Palabras nuevas: «tema: vivienda y hogar» — siguiente bloque de 10, pulsa Leer para oírlas", minutes: 7 },
        { app: "gramatica.html#a2-18", label: "Gramática nueva: Lokale Präpositionen: Wohin? — lee la ficha y pulsa 🎯 Practicar", minutes: 8 },
        { app: "gramatica.html#a2-06", label: "Repaso espaciado — 🎯 Practicar en cada una: Wechselpräpositionen (ayer) · Preposiciones + Acusativo (hace 3 días) · Frage nach Personen und Sachen (hace 1 semana)", minutes: 8 },
        { app: "mundliche.html?level=A2&teil=thema-erzaehlen", label: "Mündliche Teil 2: habla 1 minuto sobre tus viajes: Wohin fährst du gern? Mit wem?", minutes: 8 }
      ]
    },
    {
      day: 19, week: 3,
      focus: "Puedo decir dónde estoy: im Kino, am See, beim Arzt",
      tasks: [
        { app: "A2.html?set=tema%3A%20vivienda%20y%20hogar", label: "Calentamiento SRS: abre «tema: vivienda y hogar», añade «tema: tráfico y viajes», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "lectura veloz.html?modo=mitexto&level=A2&lista=tema%3A%20vivienda%20y%20hogar", label: "Lectura con audio: ✨ genera un texto A2 con la lista «tema: vivienda y hogar» y léelo mientras lo escuchas con 🔊", minutes: 7 },
        { app: "A2.html?set=tema%3A%20tiempo%20y%20naturaleza", label: "Palabras nuevas: «tema: tiempo y naturaleza» — siguiente bloque de 10, pulsa Leer para oírlas", minutes: 7 },
        { app: "oraciones.html?nivel=A2&lista=tema%3A%20vivienda%20y%20hogar&tema=mi%20casa%20y%20mi%20barrio&n=8&reglas=a2-01,a2-02,a2-11,a2-15,a2-16,a2-17,a2-03,a2-13,a2-12,a2-14,a2-09,a2-22,a2-04,a2-05,a2-06,a2-18", label: "Repite en voz alta: 8 oraciones con «tema: vivienda y hogar», solo con reglas que ya viste. Pulsa Generar oraciones, luego Guardar set y en 🔁 Repetición repite cada una (velocidad 0.9)", minutes: 5 },
        { app: "gramatica.html#a2-19", label: "Gramática nueva: Lokale Präpositionen: Wo? — lee la ficha y pulsa 🎯 Practicar", minutes: 8 },
        { app: "gramatica.html#a2-18", label: "Repaso espaciado — 🎯 Practicar en cada una: Lokale Präpositionen: Wohin? (ayer) · Preposiciones + Dativo (hace 3 días) · Comparativo y superlativo (hace 1 semana)", minutes: 8 },
        { app: "escritura.html?level=A2&tipo=invitacion&tema=un%20amigo%20te%20invita%20a%20una%20excursi%C3%B3n%20al%20lago", label: "Escritura: responde a la invitación — acepta o rechaza, explica con weil y pregunta dónde es", minutes: 10 }
      ]
    },
    {
      day: 20, week: 3,
      focus: "Puedo decir de dónde vengo: aus der Schule, vom Arzt. También puedo decir si estoy de acuerdo",
      tasks: [
        { app: "A2.html?set=tema%3A%20tiempo%20y%20naturaleza", label: "Calentamiento SRS: abre «tema: tiempo y naturaleza», añade «tema: vivienda y hogar», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "chat-voz.html", label: "Escucha: chat de voz en A2, 💬 Libre — pídele «Beschreib mir bitte das Wetter und die Natur in deiner Stadt» y anota cinco palabras", minutes: 7 },
        { app: "A2.html?set=expresiones", label: "Palabras nuevas: «expresiones» — siguiente bloque de 10, pulsa Leer para oírlas (para opinar: Meiner Meinung nach, Ich finde, dass…)", minutes: 7 },
        { app: "gramatica.html#a2-20", label: "Gramática nueva: Lokale Präpositionen: Woher? — lee la ficha y pulsa 🎯 Practicar", minutes: 8 },
        { app: "gramatica.html#a2-19", label: "Repaso espaciado — 🎯 Practicar en cada una: Lokale Präpositionen: Wo? (ayer) · Wechselpräpositionen (hace 3 días) · Nebensätze mit weil, wenn und dass (hace 1 semana)", minutes: 8 },
        { app: "mundliche.html?level=A2&teil=gemeinsam-planen", label: "Mündliche Teil 3: planea una excursión: opina con Ich finde, dass… y reacciona con Ich bin dafür / dagegen", minutes: 8 }
      ]
    },
    {
      day: 21, week: 3,
      focus: "🔄 Día de recuperación (sin regla nueva). Kann-Check semana 3: ¿puedo decir adónde voy, dónde estoy y de dónde vengo?",
      tasks: [
        { app: "plan.html", label: "Ponte al día: vuelve a los días 15–20 y haz las tareas cuyo punto sigue gris (no abiertas)", minutes: 8 },
        { app: "A2.html?set=tema%3A%20tr%C3%A1fico%20y%20viajes", label: "Repaso SRS grande: abre «tema: tráfico y viajes», añade «tema: vivienda y hogar», «tema: tiempo y naturaleza» y «expresiones», pulsa SRS y repasa todo lo pendiente", minutes: 8 },
        { app: "gramatica.html#a2-20", label: "Repaso espaciado — 🎯 Practicar en cada una: Lokale Präpositionen: Woher? (ayer) · Lokale Präpositionen: Wohin? (hace 3 días)", minutes: 6 },
        { app: "A2.html?set=tema%3A%20tr%C3%A1fico%20y%20viajes", label: "🎧 Oído: en «tema: tráfico y viajes» activa 🎧 Escuchar y responde 20 palabras solo de oído. Al terminar, desactívalo", minutes: 5 },
        { app: "chat-voz.html", label: "🎧 Mini-simulacro Hören (sustituto, aún no hay herramienta Hören): chat de voz A2, 🚉 Estación — escucha horarios y andenes sin leer el texto y anótalos", minutes: 10 }
      ]
    },
    // Semana 4 (días 22-28): salud, trabajo y propuestas; 25-28 sin reglas nuevas; 29-30 simulacro Goethe A2
    {
      day: 22, week: 4,
      focus: "🎯 Semana 4 — Puedo hablar de mi salud y mi trabajo, dar consecuencias y hacer propuestas. Hoy: Ich fühle mich nicht gut (verbos reflexivos)",
      tasks: [
        { app: "A2.html?set=expresiones", label: "Calentamiento SRS: abre «expresiones», añade «tema: tiempo y naturaleza», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "lectura veloz.html?modo=mitexto&level=A2&lista=tema%3A%20salud%20y%20cuerpo", label: "Lectura con audio: ✨ genera un texto A2 con la lista «tema: salud y cuerpo» y léelo mientras lo escuchas con 🔊", minutes: 7 },
        { app: "A2.html?set=verbos%20reflexivos", label: "Palabras nuevas: «verbos reflexivos» — siguiente bloque de 10, pulsa Leer para oírlas (sich ausruhen, sich beeilen, sich fühlen…)", minutes: 7 },
        { app: "gramatica.html#a2-10", label: "Gramática nueva: Verbos reflexivos — lee la ficha y pulsa 🎯 Practicar", minutes: 8 },
        { app: "gramatica.html#a2-19", label: "Repaso espaciado — 🎯 Practicar en cada una: Lokale Präpositionen: Wo? (hace 3 días) · Preposiciones + Acusativo (hace 1 semana)", minutes: 6 },
        { app: "chat-voz.html", label: "Roleplay: chat de voz A2, 🏥 Médico — explica qué te duele y desde cuándo", minutes: 8 }
      ]
    },
    {
      day: 23, week: 4,
      focus: "Puedo expresar consecuencias: Ich bin krank, deshalb bleibe ich zu Hause. Día de clase",
      tasks: [
        { app: "A2.html?set=verbos%20reflexivos", label: "Calentamiento SRS: abre «verbos reflexivos», añade «expresiones», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "chat-voz.html", label: "Escucha: chat de voz en A2, 🏥 Médico — cuéntale un síntoma y anota los consejos que te da", minutes: 7 },
        { app: "A2.html?set=tema%3A%20salud%20y%20cuerpo", label: "Palabras nuevas: «tema: salud y cuerpo» — siguiente bloque de 10, pulsa Leer para oírlas", minutes: 7 },
        { app: "gramatica.html#a2-21", label: "Gramática nueva: Hauptsätze verbinden: Position 1 — lee la ficha y pulsa 🎯 Practicar", minutes: 8 },
        { app: "gramatica.html#a2-10", label: "Repaso espaciado — 🎯 Practicar en cada una: Verbos reflexivos (ayer) · Lokale Präpositionen: Woher? (hace 3 días) · Preposiciones + Dativo (hace 1 semana)", minutes: 8 },
        { app: "escritura.html?level=A2&tipo=email-semiformal&tema=avisar%20a%20tu%20profesora%20del%20curso%20de%20que%20est%C3%A1s%20enfermo%20y%20no%20puedes%20ir", label: "Escritura: ✉️ E-Mail semiformal (Teil 2) — discúlpate, da la razón y pide los deberes (Sie)", minutes: 10 }
      ]
    },
    {
      day: 24, week: 4,
      focus: "Puedo sonar más natural: Komm doch mal vorbei! Última regla nueva del nivel",
      tasks: [
        { app: "A2.html?set=tema%3A%20salud%20y%20cuerpo", label: "Calentamiento SRS: abre «tema: salud y cuerpo», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "lectura veloz.html?level=A2", label: "Lectura A2 (Leseverstehen): obtén un texto y resuelve solo el Teil 3 (correo electrónico) — desactiva ⏱️ Modo examen y lee sin prisa", minutes: 8 },
        { app: "A2.html?set=expresiones", label: "Palabras nuevas: «expresiones» — siguiente bloque de 10, pulsa Leer para oírlas (para proponer: Wie wäre es mit…?, Lass uns…)", minutes: 7 },
        { app: "gramatica.html#a2-23", label: "Gramática nueva: Partikeln und Wortbildung — lee la ficha y pulsa 🎯 Practicar", minutes: 8 },
        { app: "gramatica.html#a2-21", label: "Repaso espaciado — 🎯 Practicar en cada una: Hauptsätze verbinden: Position 1 (ayer) · Wechselpräpositionen (hace 1 semana)", minutes: 6 },
        { app: "mundliche.html?level=A2&teil=gemeinsam-planen", label: "Mündliche Teil 3: planea una fiesta de despedida: Wie wäre es mit…? / Lass uns… / Gute Idee!", minutes: 8 }
      ]
    },
    {
      day: 25, week: 4,
      focus: "Puedo hablar de mi trabajo y de mis planes. Sin regla nueva: consolidamos. Día de clase",
      tasks: [
        { app: "A2.html?set=expresiones", label: "Calentamiento SRS: abre «expresiones», añade «verbos reflexivos», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "chat-voz.html", label: "Escucha: chat de voz en A2, 💼 Entrevista — responde a dos preguntas y anota lo que te cuenta sobre el puesto", minutes: 7 },
        { app: "A2.html?set=tema%3A%20trabajo%20y%20dinero", label: "Palabras nuevas: «tema: trabajo y dinero» — siguiente bloque de 10, pulsa Leer para oírlas", minutes: 7 },
        { app: "chat-reformulaciones.html?rule=a2-10", label: "Práctica aplicada: reformula frases con Verbos reflexivos", minutes: 5 },
        { app: "gramatica.html#a2-23", label: "Repaso espaciado — 🎯 Practicar en cada una: Partikeln und Wortbildung (ayer) · Verbos reflexivos (hace 3 días) · Lokale Präpositionen: Wohin? (hace 1 semana) · Dativo (repaso clave)", minutes: 10 },
        { app: "mundliche.html?level=A2&teil=vorstellung", label: "Mündliche Teil 1: haz 4 preguntas y responde otras 4 sobre trabajo y tiempo libre, como en el examen", minutes: 8 }
      ]
    },
    {
      day: 26, week: 4,
      focus: "Puedo escribir con Sie y con du sin mezclarlos. Sin regla nueva: consolidamos",
      tasks: [
        { app: "A2.html?set=tema%3A%20trabajo%20y%20dinero", label: "Calentamiento SRS: abre «tema: trabajo y dinero», añade «tema: salud y cuerpo», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "lectura veloz.html?modo=mitexto&level=A2&lista=tema%3A%20trabajo%20y%20dinero", label: "Lectura con audio: ✨ genera un texto A2 con la lista «tema: trabajo y dinero» y léelo mientras lo escuchas con 🔊", minutes: 7 },
        { app: "A2.html?set=tema%3A%20medios%20e%20internet", label: "Palabras nuevas: «tema: medios e internet» — siguiente bloque de 10, pulsa Leer para oírlas", minutes: 7 },
        { app: "oraciones.html?nivel=A2&lista=tema%3A%20trabajo%20y%20dinero&tema=mi%20trabajo&n=8&reglas=a2-01,a2-02,a2-11,a2-15,a2-16,a2-17,a2-03,a2-13,a2-12,a2-14,a2-09,a2-22,a2-04,a2-05,a2-06,a2-18,a2-19,a2-20,a2-10,a2-21,a2-23", label: "Repite en voz alta: 8 oraciones con «tema: trabajo y dinero», solo con reglas que ya viste. Pulsa Generar oraciones, luego Guardar set y en 🔁 Repetición repite cada una (velocidad 0.9)", minutes: 5 },
        { app: "gramatica.html#a2-21", label: "Repaso espaciado — 🎯 Practicar en cada una: Hauptsätze verbinden: Position 1 (hace 3 días) · Lokale Präpositionen: Wo? (hace 1 semana) · Wechselpräpositionen (repaso clave)", minutes: 8 },
        { app: "escritura.html?level=A2&tipo=email-semiformal&tema=pedir%20a%20tu%20jefa%20cambiar%20un%20d%C3%ADa%20de%20trabajo", label: "Escritura: ✉️ E-Mail semiformal (Teil 2) — pide un cambio, da la razón y propón otro día (Sie)", minutes: 10 }
      ]
    },
    {
      day: 27, week: 4,
      focus: "Puedo hablar 1 minuto sobre un tema cotidiano uniendo ideas con weil, deshalb y dann",
      tasks: [
        { app: "A2.html?set=tema%3A%20medios%20e%20internet", label: "Calentamiento SRS: abre «tema: medios e internet», añade «expresiones», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "lectura veloz.html?level=A2", label: "Lectura A2 (Leseverstehen): obtén un texto y resuelve solo el Teil 4 (anuncios) — desactiva ⏱️ Modo examen y lee sin prisa", minutes: 8 },
        { app: "A2.html?set=verbos", label: "Palabras nuevas: «verbos» — siguiente bloque de 10, pulsa Leer para oírlas (begründen, berichten, beschreiben…)", minutes: 7 },
        { app: "kasus.html?nivel=a2&caso=Todos&relleno=pronombre", label: "Práctica aplicada: kasus A2, todos los casos, pronombres (mich, dir, ihm, uns…)", minutes: 5 },
        { app: "gramatica.html#a2-23", label: "Repaso espaciado — 🎯 Practicar en cada una: Partikeln und Wortbildung (hace 3 días) · Lokale Präpositionen: Woher? (hace 1 semana) · Nebensätze mit weil, wenn und dass (repaso clave)", minutes: 8 },
        { app: "mundliche.html?level=A2&teil=thema-erzaehlen", label: "Mündliche Teil 2: habla 1 minuto sobre internet y el celular; usa weil, deshalb y dann. Al terminar, compara con 📖 Ver respuesta modelo", minutes: 8 }
      ]
    },
    {
      day: 28, week: 4,
      focus: "Ensayo con tiempo antes del simulacro. Kann-Check semana 4: ¿puedo hablar de mi salud, dar una consecuencia y hacer una propuesta?",
      tasks: [
        { app: "A2.html?set=tema%3A%20salud%20y%20cuerpo", label: "Repaso SRS grande: abre «tema: salud y cuerpo», añade «verbos reflexivos», «tema: trabajo y dinero», «tema: medios e internet» y «verbos», pulsa SRS y repasa todo lo pendiente", minutes: 8 },
        { app: "gramatica.html#a2-02", label: "Repaso de reglas clave — 🎯 Practicar en cada una: Pretérito perfecto (Perfekt) · Nebensätze mit weil, wenn und dass · Wechselpräpositionen", minutes: 8 },
        { app: "chat-voz.html", label: "Escucha: chat de voz en A2, 🚉 Estación — escucha una vez, anota y pide que lo repita, como en el examen (cada audio se oye una o dos veces)", minutes: 7 },
        { app: "escritura.html?level=A2&tipo=sms", label: "✍️ Ensayo con tiempo: 💬 SMS (Teil 1) con Modo examen", minutes: 15 }
      ]
    },
    {
      day: 29, week: 4,
      focus: "🎓 Simulacro Goethe A2 (1/2): Lesen + Hören + Schreiben, como en el examen escrito (≈90 min)",
      tasks: [
        { app: "lectura veloz.html?level=A2", label: "📖 Lesen (30 min): Comprensión A2 con ⏱️ Modo examen activado — haz los 4 Teile", minutes: 30 },
        { app: "chat-voz.html", label: "🎧 Hören (≈20 min, sustituto: aún no hay herramienta Hören): chat de voz A2, 🚉 Estación y 🏥 Médico — escucha sin leer el texto y anota. Mejor aún: haz el Hören del modelo oficial Goethe-Zertifikat A2, gratis en goethe.de", minutes: 20 },
        { app: "escritura.html?level=A2&tipo=sms", label: "✍️ Schreiben Teil 1 (15 min): 💬 SMS con Modo examen y nota", minutes: 15 },
        { app: "escritura.html?level=A2&tipo=email-semiformal", label: "✍️ Schreiben Teil 2 (15 min): ✉️ E-Mail semiformal con Modo examen y nota", minutes: 15 }
      ]
    },
    {
      day: 30, week: 4,
      focus: "🎓 Simulacro Goethe A2 (2/2): Sprechen (3 Teile) + examen de gramática + comparación con el día 1. Kann-Check final: ¿qué puedo hacer hoy que el día 1 no podía?",
      tasks: [
        { app: "mundliche.html?level=A2", label: "🎤 Sprechen: pulsa 🎓 Simulacro completo (Teil 1 + 2 + 3, con nota)", minutes: 15 },
        { app: "gramatica.html#a2", label: "📝 Examen A2: pulsa 📝 Examen (5 reglas al azar del nivel)", minutes: 10 },
        { app: "timer.html", label: "🎙️ Grabación final: pon 1 minuto, cuenta otra vez tu fin de semana y tus planes, y escúchala junto a la del día 1", minutes: 5 }
      ]
    }
  ],

  b1: [
    // Semana 1 (días 1-7): historias, razones y cortesía. Máx. 2 reglas nuevas/día (1 si es pesada); repaso D+1/D+7 en la ficha y D+3 aplicado
    {
      day: 1, week: 1,
      focus: "🎯 Semana 1 — Puedo contar una historia, dar razones y pedir algo con cortesía. Hoy: entender y contar historias en Präteritum (sin nota: grabación de partida)",
      tasks: [
        { app: "B1.html?set=tema%3A%20cultura%20y%20ocio", label: "Palabras nuevas: «tema: cultura y ocio» — siguiente bloque de 10, pulsa Leer para oírlas", minutes: 7 },
        { app: "lectura veloz.html?level=B1", label: "Lectura B1 (Leseverstehen): obtén un texto y resuelve solo el Teil 1 (Texto y preguntas) — desactiva ⏱️ Modo examen", minutes: 10 },
        { app: "gramatica.html#b1-01", label: "Gramática nueva: Präteritum — lee la ficha y pulsa 🎯 Practicar", minutes: 10 },
        { app: "timer.html", label: "🎙️ Grabación de partida (sin nota): pon 2 minutos y graba con tu celular una experiencia de un viaje y tu opinión sobre viajar solo. Guárdala: la compararás el día 30", minutes: 4 },
        { app: "escritura.html?level=B1&tipo=email-informal&tema=contarle%20a%20una%20amiga%20algo%20divertido%20que%20te%20pas%C3%B3%20en%20un%20viaje", label: "Escritura Aufgabe 1: 📧 e-mail informal (≈80 palabras) sobre una experiencia de viaje", minutes: 15 },
        { app: "lectura veloz.html?modo=mitexto&level=B1&lista=tema%3A%20cultura%20y%20ocio", label: "Lectura extensiva: ✨ genera un texto B1 con la lista «tema: cultura y ocio» — léelo entero sin diccionario y responde las preguntas", minutes: 10 }
      ]
    },
    {
      day: 2, week: 1,
      focus: "Puedo unir ideas: obwohl, sobald, seitdem… y contrastar con trotzdem / deswegen. Día de clase",
      tasks: [
        { app: "B1.html?set=tema%3A%20cultura%20y%20ocio", label: "Calentamiento SRS: abre «tema: cultura y ocio», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "B1.html?set=conectores", label: "Palabras nuevas: «conectores» — siguiente bloque de 10, pulsa Leer para oírlas (obwohl, sobald, seitdem, falls…)", minutes: 7 },
        { app: "chat-voz.html", label: "Escucha: chat de voz en B1, 💬 Libre — pídele que te cuente cómo aprendió un idioma y anota tres razones", minutes: 8 },
        { app: "gramatica.html#b1-06", label: "Gramática nueva: Conectores subordinantes — lee la ficha y pulsa 🎯 Practicar", minutes: 10 },
        { app: "gramatica.html#b1-01", label: "Repaso espaciado — 🎯 Practicar en cada una: Präteritum (ayer)", minutes: 4 },
        { app: "mundliche.html?level=B1&teil=gemeinsam-planen", label: "Mündliche Teil 1 (planear): planea una salida al teatro o a un concierto; abre 🗒️ Redemittel antes de empezar", minutes: 10 },
        { app: "lectura veloz.html?modo=mitexto&level=B1&lista=conectores", label: "Lectura extensiva: ✨ genera un texto B1 con la lista «conectores» — léelo entero sin diccionario y responde las preguntas", minutes: 10 }
      ]
    },
    {
      day: 3, week: 1,
      focus: "Puedo elegir entre wenn y als, y decir noch nicht / nicht mehr: Als ich Kind war…",
      tasks: [
        { app: "B1.html?set=conectores", label: "Calentamiento SRS: abre «conectores», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "B1.html?set=tema%3A%20cultura%20y%20ocio", label: "Palabras nuevas: «tema: cultura y ocio» — siguiente bloque de 10, pulsa Leer para oírlas (Roman, Märchen, Schriftsteller…)", minutes: 7 },
        { app: "lectura veloz.html?level=B1", label: "Lectura B1 (Leseverstehen): obtén un texto y resuelve solo el Teil 2 (Personas y anuncios) — desactiva ⏱️ Modo examen", minutes: 10 },
        { app: "gramatica.html#b1-12", label: "Gramática nueva: Wenn vs. als — lee la ficha y pulsa 🎯 Practicar", minutes: 7 },
        { app: "gramatica.html#b1-25", label: "Gramática nueva: Negationswörter — lee la ficha y pulsa 🎯 Practicar", minutes: 7 },
        { app: "gramatica.html#b1-06", label: "Repaso espaciado — 🎯 Practicar en cada una: Conectores subordinantes (ayer)", minutes: 4 },
        { app: "escritura.html?level=B1&tipo=foro&tema=aprender%20idiomas%3A%20%C2%BFen%20un%20curso%20o%20por%20tu%20cuenta%3F", label: "Escritura Aufgabe 2: 💬 opinión en foro — da tu opinión, dos razones y un ejemplo con «Als ich…»", minutes: 15 },
        { app: "lectura veloz.html?modo=mitexto&level=B1&lista=tema%3A%20cultura%20y%20ocio", label: "Lectura extensiva: ✨ genera un texto B1 con la lista «tema: cultura y ocio» — léelo entero sin diccionario y responde las preguntas", minutes: 10 }
      ]
    },
    {
      day: 4, week: 1,
      focus: "Puedo contar qué había pasado antes: Nachdem ich angekommen war… Día de clase",
      tasks: [
        { app: "B1.html?set=tema%3A%20cultura%20y%20ocio", label: "Calentamiento SRS: abre «tema: cultura y ocio», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "B1.html?set=tema%3A%20tr%C3%A1fico%20y%20transporte", label: "Palabras nuevas: «tema: tráfico y transporte» — siguiente bloque de 10, pulsa Leer para oírlas", minutes: 7 },
        { app: "chat-voz.html", label: "Escucha: chat de voz en B1, 🚉 Estación — tu tren se canceló: escucha las alternativas y anota horas y andenes sin leer el texto", minutes: 8 },
        { app: "gramatica.html#b1-11", label: "Gramática nueva: Plusquamperfekt — lee la ficha y pulsa 🎯 Practicar", minutes: 10 },
        { app: "chat-reformulaciones.html?rule=b1-01", label: "Práctica aplicada (hace 3 días): reformula frases con Präteritum", minutes: 5 },
        { app: "gramatica.html#b1-12", label: "Repaso espaciado — 🎯 Practicar en cada una: Wenn vs. als (ayer) · Negationswörter (ayer)", minutes: 6 },
        { app: "mundliche.html?level=B1&teil=feedback-geben", label: "Mündliche Teil 3 (feedback): escucha la mini-presentación, da un feedback positivo y haz una pregunta; mira 🗒️ Redemittel", minutes: 10 },
        { app: "lectura veloz.html?modo=mitexto&level=B1&lista=tema%3A%20tr%C3%A1fico%20y%20transporte", label: "Lectura extensiva: ✨ genera un texto B1 con la lista «tema: tráfico y transporte» — léelo entero sin diccionario y responde las preguntas", minutes: 10 }
      ]
    },
    {
      day: 5, week: 1,
      focus: "Puedo preguntar con cortesía: Könnten Sie mir sagen, ob…? y decir seit / vor / ab wann",
      tasks: [
        { app: "B1.html?set=tema%3A%20tr%C3%A1fico%20y%20transporte", label: "Calentamiento SRS: abre «tema: tráfico y transporte», añade «conectores», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "B1.html?set=tema%3A%20tr%C3%A1fico%20y%20transporte", label: "Palabras nuevas: «tema: tráfico y transporte» — siguiente bloque de 10, pulsa Leer para oírlas", minutes: 7 },
        { app: "lectura veloz.html?level=B1", label: "Lectura B1 (Leseverstehen): obtén un texto y resuelve solo el Teil 3 (Foro de opiniones) — desactiva ⏱️ Modo examen", minutes: 10 },
        { app: "gramatica.html#b1-13", label: "Gramática nueva: Preguntas indirectas — lee la ficha y pulsa 🎯 Practicar", minutes: 7 },
        { app: "gramatica.html#b1-21", label: "Gramática nueva: Temporale Präpositionen — lee la ficha y pulsa 🎯 Practicar", minutes: 7 },
        { app: "chat-reformulaciones.html?rule=b1-06", label: "Práctica aplicada (hace 3 días): reformula frases con Conectores subordinantes", minutes: 5 },
        { app: "gramatica.html#b1-11", label: "Repaso espaciado — 🎯 Practicar en cada una: Plusquamperfekt (ayer)", minutes: 4 },
        { app: "escritura.html?level=B1&tipo=email-formal&tema=pedir%20informaci%C3%B3n%20sobre%20un%20curso%20de%20alem%C3%A1n%3A%20horarios%2C%20precio%20e%20inscripci%C3%B3n", label: "Escritura Aufgabe 3: 🏢 e-mail semiformal (≈40 palabras) — pide información con 2 preguntas indirectas", minutes: 12 },
        { app: "lectura veloz.html?modo=mitexto&level=B1&lista=tema%3A%20tr%C3%A1fico%20y%20transporte", label: "Lectura extensiva: ✨ genera un texto B1 con la lista «tema: tráfico y transporte» — léelo entero sin diccionario y responde las preguntas", minutes: 10 }
      ]
    },
    {
      day: 6, week: 1,
      focus: "Puedo expresar deseos, consejos e hipótesis: Ich würde gern…, Du solltest…, Wenn ich Zeit hätte…",
      tasks: [
        { app: "B1.html?set=tema%3A%20tr%C3%A1fico%20y%20transporte", label: "Calentamiento SRS: abre «tema: tráfico y transporte», añade «tema: cultura y ocio», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "B1.html?set=expresiones", label: "Palabras nuevas: «expresiones» — siguiente bloque de 10, pulsa Leer para oírlas (para opinar: Da hast du völlig recht, Das sehe ich anders…)", minutes: 7 },
        { app: "chat-voz.html", label: "Escucha: chat de voz en B1, 💬 Libre — pregúntale «Was würdest du mit viel Geld machen?» y anota sus ideas", minutes: 8 },
        { app: "gramatica.html#b1-02", label: "Gramática nueva: Konjunktiv II — lee la ficha y pulsa 🎯 Practicar", minutes: 10 },
        { app: "gramatica.html#b1-13", label: "Repaso espaciado — 🎯 Practicar en cada una: Preguntas indirectas (ayer) · Temporale Präpositionen (ayer) · Wenn vs. als (hace 3 días) · Negationswörter (hace 3 días)", minutes: 10 },
        { app: "mundliche.html?level=B1&teil=praesentation", label: "Mündliche Teil 2 (presentar): presenta un tema con las 5 Folien (tema, experiencia, tu país, ventajas y desventajas, cierre)", minutes: 10 },
        { app: "lectura veloz.html?modo=mitexto&level=B1&lista=expresiones", label: "Lectura extensiva: ✨ genera un texto B1 con la lista «expresiones» — léelo entero sin diccionario y responde las preguntas", minutes: 10 }
      ]
    },
    {
      day: 7, week: 1,
      focus: "🔄 Día de recuperación (sin regla nueva). Kann-Check semana 1: ¿puedo contar una experiencia, dar razones y pedir información con cortesía? Si no, repite la tarea de ese día",
      tasks: [
        { app: "plan.html", label: "Ponte al día: vuelve a los días 1–6 y haz las tareas cuyo punto sigue gris (no abiertas)", minutes: 10 },
        { app: "B1.html?set=tema%3A%20cultura%20y%20ocio", label: "Repaso SRS grande: abre «tema: cultura y ocio», añade «conectores», «tema: tráfico y transporte», «expresiones», pulsa SRS y repasa todo lo pendiente", minutes: 8 },
        { app: "chat-reformulaciones.html?rule=b1-11", label: "Práctica aplicada (hace 3 días): reformula frases con Plusquamperfekt", minutes: 5 },
        { app: "gramatica.html#b1-02", label: "Repaso espaciado — 🎯 Practicar en cada una: Konjunktiv II (ayer)", minutes: 4 },
        { app: "chat-voz.html", label: "Conversación libre (sin presión): chat de voz B1, 💬 Libre — cuenta una anécdota y deja que te haga preguntas", minutes: 10 },
        { app: "lectura veloz.html?modo=mitexto&level=B1", label: "Lectura extensiva: ✨ genera un texto B1 (tema automático) — léelo entero sin diccionario y responde las preguntas", minutes: 10 }
      ]
    },
    // Semana 2 (días 8-14): personas, casa y salud (relativas, Genitiv, adjetivos)
    {
      day: 8, week: 2,
      focus: "🎯 Semana 2 — Puedo describir personas, casas y objetos con detalle y hablar de mi salud. Hoy: die Wohnung, die mir gefällt",
      tasks: [
        { app: "B1.html?set=expresiones", label: "Calentamiento SRS: abre «expresiones», añade «tema: tráfico y transporte», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "B1.html?set=tema%3A%20vivienda%20y%20hogar", label: "Palabras nuevas: «tema: vivienda y hogar» — siguiente bloque de 10, pulsa Leer para oírlas", minutes: 7 },
        { app: "lectura veloz.html?level=B1", label: "Lectura B1 (Leseverstehen): obtén un texto y resuelve solo el Teil 4 (Richtig oder falsch) — desactiva ⏱️ Modo examen", minutes: 10 },
        { app: "gramatica.html#b1-03", label: "Gramática nueva: Oraciones de relativo — lee la ficha y pulsa 🎯 Practicar", minutes: 10 },
        { app: "chat-reformulaciones.html?rule=b1-13,b1-21", label: "Práctica aplicada (hace 3 días): reformula frases con Preguntas indirectas y Temporale Präpositionen", minutes: 5 },
        { app: "gramatica.html#b1-01", label: "Repaso espaciado — 🎯 Practicar en cada una: Präteritum (hace 1 semana)", minutes: 4 },
        { app: "escritura.html?level=B1&tipo=email-informal&tema=contarle%20a%20un%20amigo%20c%C3%B3mo%20es%20tu%20nuevo%20apartamento%20y%20qui%C3%A9nes%20son%20tus%20vecinos", label: "Escritura Aufgabe 1: 📧 e-mail informal — describe el apartamento y a los vecinos con 3 oraciones de relativo", minutes: 15 },
        { app: "lectura veloz.html?modo=mitexto&level=B1&lista=tema%3A%20vivienda%20y%20hogar", label: "Lectura extensiva: ✨ genera un texto B1 con la lista «tema: vivienda y hogar» — léelo entero sin diccionario y responde las preguntas", minutes: 10 }
      ]
    },
    {
      day: 9, week: 2,
      focus: "Puedo decir de quién es algo: das Auto meines Bruders. Día de clase",
      tasks: [
        { app: "B1.html?set=tema%3A%20vivienda%20y%20hogar", label: "Calentamiento SRS: abre «tema: vivienda y hogar», añade «expresiones», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "B1.html?set=tema%3A%20comida%20y%20compras", label: "Palabras nuevas: «tema: comida y compras» — siguiente bloque de 10, pulsa Leer para oírlas", minutes: 7 },
        { app: "chat-voz.html", label: "Escucha: chat de voz en B1, ☕ Cafetería — pregunta por los platos del día y anota ingredientes y precios sin leer el texto", minutes: 8 },
        { app: "gramatica.html#b1-04", label: "Gramática nueva: Genitivo — lee la ficha y pulsa 🎯 Practicar", minutes: 10 },
        { app: "chat-reformulaciones.html?rule=b1-02", label: "Práctica aplicada (hace 3 días): reformula frases con Konjunktiv II", minutes: 5 },
        { app: "gramatica.html#b1-03", label: "Repaso espaciado — 🎯 Practicar en cada una: Oraciones de relativo (ayer) · Conectores subordinantes (hace 1 semana)", minutes: 6 },
        { app: "mundliche.html?level=B1&teil=gemeinsam-planen", label: "Mündliche Teil 1 (planear): planea una cena para el grupo: menú, compras, precio; haz al menos 2 contrapropuestas", minutes: 10 },
        { app: "lectura veloz.html?modo=mitexto&level=B1&lista=tema%3A%20comida%20y%20compras", label: "Lectura extensiva: ✨ genera un texto B1 con la lista «tema: comida y compras» — léelo entero sin diccionario y responde las preguntas", minutes: 10 }
      ]
    },
    {
      day: 10, week: 2,
      focus: "Puedo decir por qué, durante qué y dónde pongo las cosas: wegen des Regens, ich stelle… / es steht…",
      tasks: [
        { app: "B1.html?set=tema%3A%20comida%20y%20compras", label: "Calentamiento SRS: abre «tema: comida y compras», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "B1.html?set=tema%3A%20vivienda%20y%20hogar", label: "Palabras nuevas: «tema: vivienda y hogar» — siguiente bloque de 10, pulsa Leer para oírlas", minutes: 7 },
        { app: "lectura veloz.html?level=B1", label: "Lectura B1 (Leseverstehen): obtén un texto y resuelve solo el Teil 5 (Situaciones y reglas) — desactiva ⏱️ Modo examen", minutes: 10 },
        { app: "gramatica.html#b1-20", label: "Gramática nueva: Präpositionen mit Genitiv — lee la ficha y pulsa 🎯 Practicar", minutes: 7 },
        { app: "gramatica.html#b1-27", label: "Gramática nueva: Positions- und Direktionsverben — lee la ficha y pulsa 🎯 Practicar", minutes: 7 },
        { app: "gramatica.html#b1-04", label: "Repaso espaciado — 🎯 Practicar en cada una: Genitivo (ayer) · Wenn vs. als (hace 1 semana) · Negationswörter (hace 1 semana)", minutes: 8 },
        { app: "escritura.html?level=B1&tipo=foro&tema=vivir%20en%20la%20ciudad%20o%20en%20el%20campo", label: "Escritura Aufgabe 2: 💬 opinión en foro — compara las dos opciones y usa wegen y trotzdem", minutes: 15 },
        { app: "lectura veloz.html?modo=mitexto&level=B1&lista=tema%3A%20vivienda%20y%20hogar", label: "Lectura extensiva: ✨ genera un texto B1 con la lista «tema: vivienda y hogar» — léelo entero sin diccionario y responde las preguntas", minutes: 10 }
      ]
    },
    {
      day: 11, week: 2,
      focus: "Puedo describir con adjetivos: ein ruhiges Zimmer, mit netten Nachbarn. Día de clase",
      tasks: [
        { app: "B1.html?set=tema%3A%20vivienda%20y%20hogar", label: "Calentamiento SRS: abre «tema: vivienda y hogar», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "B1.html?set=adjetivos", label: "Palabras nuevas: «adjetivos» — siguiente bloque de 10, pulsa Leer para oírlas (angenehm, anstrengend, abwesend…)", minutes: 7 },
        { app: "chat-voz.html", label: "Escucha: chat de voz en B1, 🏠 Piso — pide la descripción de una vivienda y anota cinco adjetivos con su sustantivo", minutes: 8 },
        { app: "gramatica.html#b1-05", label: "Gramática nueva: Declinación de adjetivos — lee la ficha y pulsa 🎯 Practicar", minutes: 10 },
        { app: "chat-reformulaciones.html?rule=b1-03", label: "Práctica aplicada (hace 3 días): reformula frases con Oraciones de relativo", minutes: 5 },
        { app: "gramatica.html#b1-20", label: "Repaso espaciado — 🎯 Practicar en cada una: Präpositionen mit Genitiv (ayer) · Positions- und Direktionsverben (ayer) · Plusquamperfekt (hace 1 semana)", minutes: 8 },
        { app: "mundliche.html?level=B1&teil=feedback-geben", label: "Mündliche Teil 3 (feedback): da feedback sobre la presentación: algo que te gustó y por qué, más una pregunta", minutes: 10 },
        { app: "lectura veloz.html?modo=mitexto&level=B1&lista=adjetivos", label: "Lectura extensiva: ✨ genera un texto B1 con la lista «adjetivos» — léelo entero sin diccionario y responde las preguntas", minutes: 10 }
      ]
    },
    {
      day: 12, week: 2,
      focus: "Puedo hablar de personas: der Patient, den Patienten, die Jugendlichen, etwas Neues",
      tasks: [
        { app: "B1.html?set=adjetivos", label: "Calentamiento SRS: abre «adjetivos», añade «tema: comida y compras», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "B1.html?set=tema%3A%20salud%20y%20medicina", label: "Palabras nuevas: «tema: salud y medicina» — siguiente bloque de 10, pulsa Leer para oírlas", minutes: 7 },
        { app: "lectura veloz.html?level=B1", label: "Lectura B1 (Leseverstehen): obtén un texto y resuelve solo el Teil 1 (Texto y preguntas) — desactiva ⏱️ Modo examen", minutes: 10 },
        { app: "gramatica.html#b1-17", label: "Gramática nueva: n-Deklination — lee la ficha y pulsa 🎯 Practicar", minutes: 7 },
        { app: "gramatica.html#b1-18", label: "Gramática nueva: Adjektive als Nomen — lee la ficha y pulsa 🎯 Practicar", minutes: 7 },
        { app: "kasus.html?nivel=b1&caso=Genitiv&relleno=articulo", label: "Práctica aplicada (hace 3 días): entrenador de casos, Genitivo", minutes: 5 },
        { app: "gramatica.html#b1-05", label: "Repaso espaciado — 🎯 Practicar en cada una: Declinación de adjetivos (ayer) · Preguntas indirectas (hace 1 semana) · Temporale Präpositionen (hace 1 semana)", minutes: 8 },
        { app: "escritura.html?level=B1&tipo=email-formal&tema=cancelar%20una%20cita%20con%20el%20m%C3%A9dico%2C%20explicar%20por%20qu%C3%A9%20y%20pedir%20otra", label: "Escritura Aufgabe 3: 🏢 e-mail semiformal (≈40 palabras) — cancela, da la razón y pide otra cita", minutes: 12 },
        { app: "lectura veloz.html?modo=mitexto&level=B1&lista=tema%3A%20salud%20y%20medicina", label: "Lectura extensiva: ✨ genera un texto B1 con la lista «tema: salud y medicina» — léelo entero sin diccionario y responde las preguntas", minutes: 10 }
      ]
    },
    {
      day: 13, week: 2,
      focus: "Puedo decir de qué me ocupo y en qué pienso: Ich kümmere mich um…, ich denke an…",
      tasks: [
        { app: "B1.html?set=tema%3A%20salud%20y%20medicina", label: "Calentamiento SRS: abre «tema: salud y medicina», añade «tema: vivienda y hogar», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "B1.html?set=verbos-prep", label: "Palabras nuevas: «verbos-prep» — siguiente bloque de 10, pulsa Leer para oírlas (apréndelos con su preposición: denken an, achten auf…)", minutes: 7 },
        { app: "chat-voz.html", label: "Escucha: chat de voz en B1, 🏥 Médico — explica un problema y anota los consejos que te da", minutes: 8 },
        { app: "gramatica.html#b1-07", label: "Gramática nueva: Verbos con preposición fija — lee la ficha y pulsa 🎯 Practicar", minutes: 10 },
        { app: "chat-reformulaciones.html?rule=b1-20", label: "Práctica aplicada (hace 3 días): reformula frases con Präpositionen mit Genitiv", minutes: 5 },
        { app: "kasus.html?nivel=b1&caso=Wechsel&relleno=articulo", label: "Práctica aplicada (hace 3 días): entrenador de casos, Positions- und Direktionsverben", minutes: 5 },
        { app: "gramatica.html#b1-17", label: "Repaso espaciado — 🎯 Practicar en cada una: n-Deklination (ayer) · Adjektive als Nomen (ayer) · Konjunktiv II (hace 1 semana)", minutes: 8 },
        { app: "mundliche.html?level=B1&teil=praesentation", label: "Mündliche Teil 2 (presentar): presenta un tema de salud o alimentación con las 5 Folien; usa 4 verbos con preposición", minutes: 10 },
        { app: "lectura veloz.html?modo=mitexto&level=B1&lista=verbos-prep", label: "Lectura extensiva: ✨ genera un texto B1 con la lista «verbos-prep» — léelo entero sin diccionario y responde las preguntas", minutes: 10 }
      ]
    },
    {
      day: 14, week: 2,
      focus: "🔄 Día de recuperación (sin regla nueva) + control a mitad de camino. Kann-Check semana 2: ¿puedo describir a una persona y una casa y explicar un problema de salud?",
      tasks: [
        { app: "plan.html", label: "Ponte al día: vuelve a los días 8–13 y haz las tareas cuyo punto sigue gris (no abiertas)", minutes: 10 },
        { app: "B1.html?set=tema%3A%20vivienda%20y%20hogar", label: "Repaso SRS grande: abre «tema: vivienda y hogar», añade «tema: comida y compras», «adjetivos», «tema: salud y medicina», «verbos-prep», pulsa SRS y repasa todo lo pendiente", minutes: 8 },
        { app: "kasus.html?nivel=b1&caso=Todos&relleno=adjetivo", label: "Práctica aplicada (hace 3 días): entrenador de casos, Declinación de adjetivos", minutes: 5 },
        { app: "gramatica.html#b1-07", label: "Repaso espaciado — 🎯 Practicar en cada una: Verbos con preposición fija (ayer)", minutes: 4 },
        { app: "gramatica.html#b1", label: "📝 Control: pulsa 📝 Examen (5 reglas al azar del nivel; pueden salir algunas que aún no viste) y apunta tu resultado", minutes: 10 },
        { app: "escritura.html?level=B1&tipo=foro", label: "🧪 Mini-simulacro Schreiben Aufgabe 2 (25 min): 💬 opinión en foro con Modo examen", minutes: 25 }
      ]
    },
    // Semana 3 (días 15-21): trabajo, trámites y tecnología (infinitivos, pasiva, werden)
    {
      day: 15, week: 3,
      focus: "🎯 Semana 3 — Puedo moverme en el trabajo, los trámites y la tecnología. Hoy: Worauf freust du dich? — Darauf!",
      tasks: [
        { app: "B1.html?set=verbos-prep", label: "Calentamiento SRS: abre «verbos-prep», añade «tema: salud y medicina», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "B1.html?set=verbos%20reflexivos", label: "Palabras nuevas: «verbos reflexivos» — siguiente bloque de 10, pulsa Leer para oírlas (sich aufregen, sich bemühen, sich irren…)", minutes: 7 },
        { app: "lectura veloz.html?level=B1", label: "Lectura B1 (Leseverstehen): obtén un texto y resuelve solo el Teil 2 (Personas y anuncios) — desactiva ⏱️ Modo examen", minutes: 10 },
        { app: "gramatica.html#b1-19", label: "Gramática nueva: Präpositionaladverbien: da- und wo- — lee la ficha y pulsa 🎯 Practicar", minutes: 7 },
        { app: "gramatica.html#b1-24", label: "Gramática nueva: Reflexivpronomen: Erweiterung — lee la ficha y pulsa 🎯 Practicar", minutes: 7 },
        { app: "kasus.html?nivel=b1&caso=Todos&relleno=ndekl", label: "Práctica aplicada (hace 3 días): entrenador de casos, n-Deklination", minutes: 5 },
        { app: "gramatica.html#b1-18", label: "Repaso espaciado — 🎯 Practicar en cada una: Adjektive als Nomen (hace 3 días) · Oraciones de relativo (hace 1 semana)", minutes: 6 },
        { app: "escritura.html?level=B1&tipo=email-informal&tema=contarle%20a%20un%20amigo%20c%C3%B3mo%20te%20va%20en%20tu%20nuevo%20trabajo", label: "Escritura Aufgabe 1: 📧 e-mail informal — cuenta de qué te ocupas, qué te alegra y qué te molesta", minutes: 15 },
        { app: "lectura veloz.html?modo=mitexto&level=B1&lista=verbos%20reflexivos", label: "Lectura extensiva: ✨ genera un texto B1 con la lista «verbos reflexivos» — léelo entero sin diccionario y responde las preguntas", minutes: 10 }
      ]
    },
    {
      day: 16, week: 3,
      focus: "Puedo hablar de planes y esfuerzos: Ich habe vor, … zu machen. Día de clase",
      tasks: [
        { app: "B1.html?set=verbos%20reflexivos", label: "Calentamiento SRS: abre «verbos reflexivos», añade «verbos-prep», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "B1.html?set=tema%3A%20trabajo%20y%20empresa", label: "Palabras nuevas: «tema: trabajo y empresa» — siguiente bloque de 10, pulsa Leer para oírlas", minutes: 7 },
        { app: "chat-voz.html", label: "Escucha: chat de voz en B1, 💼 Entrevista — responde a tres preguntas y anota las condiciones del puesto", minutes: 8 },
        { app: "gramatica.html#b1-08", label: "Gramática nueva: Infinitivo con \"zu\" — lee la ficha y pulsa 🎯 Practicar", minutes: 10 },
        { app: "chat-reformulaciones.html?rule=b1-07", label: "Práctica aplicada (hace 3 días): reformula frases con Verbos con preposición fija", minutes: 5 },
        { app: "gramatica.html#b1-19", label: "Repaso espaciado — 🎯 Practicar en cada una: Präpositionaladverbien: da- und wo- (ayer) · Reflexivpronomen: Erweiterung (ayer) · Genitivo (hace 1 semana)", minutes: 8 },
        { app: "mundliche.html?level=B1&teil=gemeinsam-planen", label: "Mündliche Teil 1 (planear): planea la despedida de un colega: regalo, lugar, quién hace qué", minutes: 10 },
        { app: "lectura veloz.html?modo=mitexto&level=B1&lista=tema%3A%20trabajo%20y%20empresa", label: "Lectura extensiva: ✨ genera un texto B1 con la lista «tema: trabajo y empresa» — léelo entero sin diccionario y responde las preguntas", minutes: 10 }
      ]
    },
    {
      day: 17, week: 3,
      focus: "Puedo decir qué hago yo y qué mando a hacer: Ich lasse mein Visum verlängern",
      tasks: [
        { app: "B1.html?set=tema%3A%20trabajo%20y%20empresa", label: "Calentamiento SRS: abre «tema: trabajo y empresa», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "B1.html?set=tema%3A%20tr%C3%A1mites%20y%20oficinas", label: "Palabras nuevas: «tema: trámites y oficinas» — siguiente bloque de 10, pulsa Leer para oírlas", minutes: 7 },
        { app: "lectura veloz.html?level=B1", label: "Lectura B1 (Leseverstehen): obtén un texto y resuelve solo el Teil 3 (Foro de opiniones) — desactiva ⏱️ Modo examen", minutes: 10 },
        { app: "gramatica.html#b1-14", label: "Gramática nueva: Infinitivo sin \"zu\" — lee la ficha y pulsa 🎯 Practicar", minutes: 7 },
        { app: "gramatica.html#b1-28", label: "Gramática nueva: Das Verb lassen — lee la ficha y pulsa 🎯 Practicar", minutes: 7 },
        { app: "gramatica.html#b1-08", label: "Repaso espaciado — 🎯 Practicar en cada una: Infinitivo con \"zu\" (ayer) · Präpositionen mit Genitiv (hace 1 semana) · Positions- und Direktionsverben (hace 1 semana)", minutes: 8 },
        { app: "escritura.html?level=B1&tipo=email-formal&tema=preguntar%20en%20una%20oficina%20qu%C3%A9%20documentos%20necesitas%20para%20la%20permanencia", label: "Escritura Aufgabe 3: 🏢 e-mail semiformal (≈40 palabras) — preséntate, explica y pregunta por los documentos", minutes: 12 },
        { app: "lectura veloz.html?modo=mitexto&level=B1&lista=tema%3A%20tr%C3%A1mites%20y%20oficinas", label: "Lectura extensiva: ✨ genera un texto B1 con la lista «tema: trámites y oficinas» — léelo entero sin diccionario y responde las preguntas", minutes: 10 }
      ]
    },
    {
      day: 18, week: 3,
      focus: "Puedo explicar cómo se hace algo: Das Gerät wird repariert. Día de clase",
      tasks: [
        { app: "B1.html?set=tema%3A%20tr%C3%A1mites%20y%20oficinas", label: "Calentamiento SRS: abre «tema: trámites y oficinas», añade «verbos reflexivos», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "B1.html?set=tema%3A%20medios%20y%20tecnolog%C3%ADa", label: "Palabras nuevas: «tema: medios y tecnología» — siguiente bloque de 10, pulsa Leer para oírlas", minutes: 7 },
        { app: "chat-voz.html", label: "Escucha: chat de voz en B1, 💬 Libre — pídele que te explique paso a paso cómo se instala un programa y ordena los pasos", minutes: 8 },
        { app: "gramatica.html#b1-09", label: "Gramática nueva: Pasiva básica — lee la ficha y pulsa 🎯 Practicar", minutes: 10 },
        { app: "chat-reformulaciones.html?rule=b1-19", label: "Práctica aplicada (hace 3 días): reformula frases con Präpositionaladverbien: da- und wo-", minutes: 5 },
        { app: "gramatica.html#b1-14", label: "Repaso espaciado — 🎯 Practicar en cada una: Infinitivo sin \"zu\" (ayer) · Das Verb lassen (ayer) · Reflexivpronomen: Erweiterung (hace 3 días) · Declinación de adjetivos (hace 1 semana)", minutes: 10 },
        { app: "mundliche.html?level=B1&teil=feedback-geben", label: "Mündliche Teil 3 (feedback): da feedback y haz dos preguntas con Worüber…? / Wofür…?", minutes: 10 },
        { app: "lectura veloz.html?modo=mitexto&level=B1&lista=tema%3A%20medios%20y%20tecnolog%C3%ADa", label: "Lectura extensiva: ✨ genera un texto B1 con la lista «tema: medios y tecnología» — léelo entero sin diccionario y responde las preguntas", minutes: 10 }
      ]
    },
    {
      day: 19, week: 3,
      focus: "Puedo hablar del futuro y de cambios: Ich werde Ärztin / Es wird regnen",
      tasks: [
        { app: "B1.html?set=tema%3A%20medios%20y%20tecnolog%C3%ADa", label: "Calentamiento SRS: abre «tema: medios y tecnología», añade «tema: trabajo y empresa», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "B1.html?set=tema%3A%20estudios%20y%20formaci%C3%B3n", label: "Palabras nuevas: «tema: estudios y formación» — siguiente bloque de 10, pulsa Leer para oírlas", minutes: 7 },
        { app: "lectura veloz.html?level=B1", label: "Lectura B1 (Leseverstehen): obtén un texto y resuelve solo el Teil 4 (Richtig oder falsch) — desactiva ⏱️ Modo examen", minutes: 10 },
        { app: "gramatica.html#b1-10", label: "Gramática nueva: Futuro — lee la ficha y pulsa 🎯 Practicar", minutes: 7 },
        { app: "gramatica.html#b1-22", label: "Gramática nueva: Funktionen von werden — lee la ficha y pulsa 🎯 Practicar", minutes: 7 },
        { app: "chat-reformulaciones.html?rule=b1-08", label: "Práctica aplicada (hace 3 días): reformula frases con Infinitivo con \"zu\"", minutes: 5 },
        { app: "gramatica.html#b1-09", label: "Repaso espaciado — 🎯 Practicar en cada una: Pasiva básica (ayer) · n-Deklination (hace 1 semana) · Adjektive als Nomen (hace 1 semana)", minutes: 8 },
        { app: "escritura.html?level=B1&tipo=foro&tema=estudiar%20en%20l%C3%ADnea%20o%20en%20un%20sal%C3%B3n%20de%20clases", label: "Escritura Aufgabe 2: 💬 opinión en foro — opina y haz una predicción con werden", minutes: 15 },
        { app: "lectura veloz.html?modo=mitexto&level=B1&lista=tema%3A%20estudios%20y%20formaci%C3%B3n", label: "Lectura extensiva: ✨ genera un texto B1 con la lista «tema: estudios y formación» — léelo entero sin diccionario y responde las preguntas", minutes: 10 }
      ]
    },
    {
      day: 20, week: 3,
      focus: "Puedo precisar de quién hablo: der Kollege, mit dem ich arbeite",
      tasks: [
        { app: "B1.html?set=tema%3A%20estudios%20y%20formaci%C3%B3n", label: "Calentamiento SRS: abre «tema: estudios y formación», añade «tema: trámites y oficinas», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "B1.html?set=expresiones", label: "Palabras nuevas: «expresiones» — siguiente bloque de 10, pulsa Leer para oírlas (para planear: Ich schlage vor, dass…, Was hältst du davon, wenn…?)", minutes: 7 },
        { app: "chat-voz.html", label: "Escucha: chat de voz en B1, 💼 Entrevista — esta vez tú preguntas por los colegas y el horario; anota las respuestas", minutes: 8 },
        { app: "gramatica.html#b1-15", label: "Gramática nueva: Relativsätze mit Präposition — lee la ficha y pulsa 🎯 Practicar", minutes: 10 },
        { app: "chat-reformulaciones.html?rule=b1-14,b1-28", label: "Práctica aplicada (hace 3 días): reformula frases con Infinitivo sin \"zu\" y Das Verb lassen", minutes: 5 },
        { app: "gramatica.html#b1-10", label: "Repaso espaciado — 🎯 Practicar en cada una: Futuro (ayer) · Funktionen von werden (ayer) · Verbos con preposición fija (hace 1 semana)", minutes: 8 },
        { app: "mundliche.html?level=B1&teil=praesentation", label: "Mündliche Teil 2 (presentar): presenta un tema de trabajo o estudios con las 5 Folien; usa 2 oraciones de relativo", minutes: 10 },
        { app: "lectura veloz.html?modo=mitexto&level=B1&lista=expresiones", label: "Lectura extensiva: ✨ genera un texto B1 con la lista «expresiones» — léelo entero sin diccionario y responde las preguntas", minutes: 10 }
      ]
    },
    {
      day: 21, week: 3,
      focus: "🔄 Día de recuperación (sin regla nueva). Kann-Check semana 3: ¿puedo escribir a una oficina, explicar un proceso y hablar de mi trabajo?",
      tasks: [
        { app: "plan.html", label: "Ponte al día: vuelve a los días 15–20 y haz las tareas cuyo punto sigue gris (no abiertas)", minutes: 10 },
        { app: "B1.html?set=tema%3A%20trabajo%20y%20empresa", label: "Repaso SRS grande: abre «tema: trabajo y empresa», añade «tema: trámites y oficinas», «tema: medios y tecnología», «tema: estudios y formación», «verbos reflexivos», pulsa SRS y repasa todo lo pendiente", minutes: 8 },
        { app: "chat-reformulaciones.html?rule=b1-09", label: "Práctica aplicada (hace 3 días): reformula frases con Pasiva básica", minutes: 5 },
        { app: "gramatica.html#b1-15", label: "Repaso espaciado — 🎯 Practicar en cada una: Relativsätze mit Präposition (ayer)", minutes: 4 },
        { app: "chat-voz.html", label: "🎧 Mini-simulacro Hören (sustituto, aún no hay herramienta Hören): chat de voz B1, 💬 Libre — pídele un anuncio de radio y una visita guiada, escucha sin leer el texto y anota 5 datos de cada uno", minutes: 15 },
        { app: "lectura veloz.html?modo=mitexto&level=B1", label: "Lectura extensiva: ✨ genera un texto B1 (tema automático) — léelo entero sin diccionario y responde las preguntas", minutes: 10 }
      ]
    },
    // Semana 4 (días 22-27): sociedad y medio ambiente; 25-27 sin reglas nuevas; 28-30 simulacro Goethe B1
    {
      day: 22, week: 4,
      focus: "🎯 Semana 4 — Puedo debatir sobre sociedad y medio ambiente. Hoy: ¿para qué? um … zu / damit",
      tasks: [
        { app: "B1.html?set=expresiones", label: "Calentamiento SRS: abre «expresiones», añade «tema: estudios y formación», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "B1.html?set=verbos%20separables", label: "Palabras nuevas: «verbos separables» — siguiente bloque de 10, pulsa Leer para oírlas", minutes: 7 },
        { app: "lectura veloz.html?level=B1", label: "Lectura B1 (Leseverstehen): obtén un texto y resuelve solo el Teil 5 (Situaciones y reglas) — desactiva ⏱️ Modo examen", minutes: 10 },
        { app: "gramatica.html#b1-29", label: "Gramática nueva: Finalsätze: um...zu / damit — lee la ficha y pulsa 🎯 Practicar", minutes: 7 },
        { app: "gramatica.html#b1-23", label: "Gramática nueva: Trennbare vs. untrennbare Verben — lee la ficha y pulsa 🎯 Practicar", minutes: 7 },
        { app: "chat-reformulaciones.html?rule=b1-10,b1-22", label: "Práctica aplicada (hace 3 días): reformula frases con Futuro y Funktionen von werden", minutes: 5 },
        { app: "gramatica.html#b1-19", label: "Repaso espaciado — 🎯 Practicar en cada una: Präpositionaladverbien: da- und wo- (hace 1 semana) · Reflexivpronomen: Erweiterung (hace 1 semana)", minutes: 6 },
        { app: "escritura.html?level=B1&tipo=email-informal&tema=invitar%20a%20un%20amigo%20a%20participar%20en%20un%20proyecto%20del%20barrio", label: "Escritura Aufgabe 1: 📧 e-mail informal — invita, explica para qué sirve el proyecto y propón una fecha", minutes: 15 },
        { app: "lectura veloz.html?modo=mitexto&level=B1&lista=verbos%20separables", label: "Lectura extensiva: ✨ genera un texto B1 con la lista «verbos separables» — léelo entero sin diccionario y responde las preguntas", minutes: 10 }
      ]
    },
    {
      day: 23, week: 4,
      focus: "Puedo comparar y matizar: je mehr…, desto besser; sowohl … als auch. Día de clase",
      tasks: [
        { app: "B1.html?set=verbos%20separables", label: "Calentamiento SRS: abre «verbos separables», añade «expresiones», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "B1.html?set=tema%3A%20sociedad%20y%20pol%C3%ADtica", label: "Palabras nuevas: «tema: sociedad y política» — siguiente bloque de 10, pulsa Leer para oírlas", minutes: 7 },
        { app: "chat-voz.html", label: "Escucha: chat de voz en B1, 💬 Libre — pregúntale por ventajas y desventajas de vivir en Alemania y anota dos de cada una", minutes: 8 },
        { app: "gramatica.html#b1-16", label: "Gramática nueva: Vergleichssätze: je...desto — lee la ficha y pulsa 🎯 Practicar", minutes: 7 },
        { app: "gramatica.html#b1-30", label: "Gramática nueva: Doppelkonnektoren — lee la ficha y pulsa 🎯 Practicar", minutes: 7 },
        { app: "chat-reformulaciones.html?rule=b1-15", label: "Práctica aplicada (hace 3 días): reformula frases con Relativsätze mit Präposition", minutes: 5 },
        { app: "gramatica.html#b1-29", label: "Repaso espaciado — 🎯 Practicar en cada una: Finalsätze: um...zu / damit (ayer) · Trennbare vs. untrennbare Verben (ayer) · Infinitivo con \"zu\" (hace 1 semana)", minutes: 8 },
        { app: "mundliche.html?level=B1&teil=gemeinsam-planen", label: "Mündliche Teil 1 (planear): organiza una actividad para el barrio; usa entweder … oder y sowohl … als auch", minutes: 10 },
        { app: "lectura veloz.html?modo=mitexto&level=B1&lista=tema%3A%20sociedad%20y%20pol%C3%ADtica", label: "Lectura extensiva: ✨ genera un texto B1 con la lista «tema: sociedad y política» — léelo entero sin diccionario y responde las preguntas", minutes: 10 }
      ]
    },
    {
      day: 24, week: 4,
      focus: "Puedo describir lo que está pasando: das steigende Wasser. Últimas reglas nuevas del nivel",
      tasks: [
        { app: "B1.html?set=tema%3A%20sociedad%20y%20pol%C3%ADtica", label: "Calentamiento SRS: abre «tema: sociedad y política», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "B1.html?set=tema%3A%20naturaleza%20y%20medio%20ambiente", label: "Palabras nuevas: «tema: naturaleza y medio ambiente» — siguiente bloque de 10, pulsa Leer para oírlas", minutes: 7 },
        { app: "lectura veloz.html?level=B1", label: "Lectura B1 (Leseverstehen): obtén un texto y resuelve solo el Teil 1 (Texto y preguntas) — desactiva ⏱️ Modo examen", minutes: 10 },
        { app: "gramatica.html#b1-31", label: "Gramática nueva: Partizip I als Adjektiv — lee la ficha y pulsa 🎯 Practicar", minutes: 7 },
        { app: "gramatica.html#b1-26", label: "Gramática nueva: Lokale Adverbien: Position und Direktion — lee la ficha y pulsa 🎯 Practicar", minutes: 7 },
        { app: "gramatica.html#b1-16", label: "Repaso espaciado — 🎯 Practicar en cada una: Vergleichssätze: je...desto (ayer) · Doppelkonnektoren (ayer) · Infinitivo sin \"zu\" (hace 1 semana) · Das Verb lassen (hace 1 semana)", minutes: 10 },
        { app: "escritura.html?level=B1&tipo=foro&tema=qu%C3%A9%20puede%20hacer%20cada%20persona%20por%20el%20medio%20ambiente", label: "Escritura Aufgabe 2: 💬 opinión en foro — usa je … desto y um … zu", minutes: 15 },
        { app: "lectura veloz.html?modo=mitexto&level=B1&lista=tema%3A%20naturaleza%20y%20medio%20ambiente", label: "Lectura extensiva: ✨ genera un texto B1 con la lista «tema: naturaleza y medio ambiente» — léelo entero sin diccionario y responde las preguntas", minutes: 10 }
      ]
    },
    {
      day: 25, week: 4,
      focus: "Puedo reaccionar a una presentación y hacer buenas preguntas. Sin regla nueva: consolidamos. Día de clase",
      tasks: [
        { app: "B1.html?set=tema%3A%20naturaleza%20y%20medio%20ambiente", label: "Calentamiento SRS: abre «tema: naturaleza y medio ambiente», añade «verbos separables», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "B1.html?set=expresiones", label: "Palabras nuevas: «expresiones» — siguiente bloque de 10, pulsa Leer para oírlas (para presentar: In meiner Präsentation geht es um…, Damit komme ich zum Schluss…)", minutes: 7 },
        { app: "chat-voz.html", label: "Escucha: chat de voz en B1, 💬 Libre — pídele una mini-presentación sobre el transporte público y anota la estructura", minutes: 8 },
        { app: "chat-reformulaciones.html?rule=b1-29", label: "Práctica aplicada (hace 3 días): reformula frases con Finalsätze: um...zu / damit", minutes: 5 },
        { app: "gramatica.html#b1-31", label: "Repaso espaciado — 🎯 Practicar en cada una: Partizip I als Adjektiv (ayer) · Lokale Adverbien: Position und Direktion (ayer) · Trennbare vs. untrennbare Verben (hace 3 días) · Pasiva básica (hace 1 semana)", minutes: 10 },
        { app: "mundliche.html?level=B1&teil=feedback-geben", label: "Mündliche Teil 3 (feedback): da un feedback completo: agradece, valora, comenta tu experiencia y pregunta", minutes: 10 },
        { app: "lectura veloz.html?modo=mitexto&level=B1&lista=expresiones", label: "Lectura extensiva: ✨ genera un texto B1 con la lista «expresiones» — léelo entero sin diccionario y responde las preguntas", minutes: 10 }
      ]
    },
    {
      day: 26, week: 4,
      focus: "Puedo resolver un asunto por escrito en 15 minutos. Sin regla nueva: consolidamos",
      tasks: [
        { app: "B1.html?set=expresiones", label: "Calentamiento SRS: abre «expresiones», añade «tema: sociedad y política», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "B1.html?set=tema%3A%20banco%20y%20dinero", label: "Palabras nuevas: «tema: banco y dinero» — siguiente bloque de 10, pulsa Leer para oírlas", minutes: 7 },
        { app: "lectura veloz.html?level=B1", label: "Lectura B1 (Leseverstehen): obtén un texto y resuelve solo el Teil 2 (Personas y anuncios) — desactiva ⏱️ Modo examen", minutes: 10 },
        { app: "chat-reformulaciones.html?rule=b1-16,b1-30", label: "Práctica aplicada (hace 3 días): reformula frases con Vergleichssätze: je...desto y Doppelkonnektoren", minutes: 5 },
        { app: "gramatica.html#b1-10", label: "Repaso espaciado — 🎯 Practicar en cada una: Futuro (hace 1 semana) · Funktionen von werden (hace 1 semana) · Pasiva básica (repaso clave) · Declinación de adjetivos (repaso clave)", minutes: 10 },
        { app: "escritura.html?level=B1&tipo=email-formal&tema=reclamar%20al%20banco%20por%20un%20cobro%20que%20no%20reconoces", label: "Escritura Aufgabe 3: 🏢 e-mail semiformal con Modo examen (15 min) — explica el problema y pide una solución", minutes: 15 },
        { app: "lectura veloz.html?modo=mitexto&level=B1&lista=tema%3A%20banco%20y%20dinero", label: "Lectura extensiva: ✨ genera un texto B1 con la lista «tema: banco y dinero» — léelo entero sin diccionario y responde las preguntas", minutes: 10 }
      ]
    },
    {
      day: 27, week: 4,
      focus: "Puedo presentar un tema durante 3 minutos y responder preguntas. Kann-Check semana 4",
      tasks: [
        { app: "B1.html?set=tema%3A%20banco%20y%20dinero", label: "Calentamiento SRS: abre «tema: banco y dinero», añade «tema: naturaleza y medio ambiente», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "B1.html?set=tema%3A%20delitos%20y%20justicia", label: "Palabras nuevas: «tema: delitos y justicia» — siguiente bloque de 10, pulsa Leer para oírlas", minutes: 7 },
        { app: "chat-voz.html", label: "Escucha: chat de voz en B1, 💬 Libre — pídele una noticia sobre un robo, escucha una vez y cuenta con tus palabras quién, qué y dónde", minutes: 8 },
        { app: "chat-reformulaciones.html?rule=b1-31,b1-26", label: "Práctica aplicada (hace 3 días): reformula frases con Partizip I als Adjektiv y Lokale Adverbien: Position und Direktion", minutes: 5 },
        { app: "gramatica.html#b1-15", label: "Repaso espaciado — 🎯 Practicar en cada una: Relativsätze mit Präposition (hace 1 semana) · Konjunktiv II (repaso clave)", minutes: 6 },
        { app: "mundliche.html?level=B1&teil=praesentation", label: "Mündliche Teil 2 (presentar): ensayo con Modo examen — prepara las 5 Folien, habla 3 minutos y compara con 📖 Ver respuesta modelo", minutes: 20 },
        { app: "lectura veloz.html?modo=mitexto&level=B1&lista=tema%3A%20delitos%20y%20justicia", label: "Lectura extensiva: ✨ genera un texto B1 con la lista «tema: delitos y justicia» — léelo entero sin diccionario y responde las preguntas", minutes: 10 }
      ]
    },
    {
      day: 28, week: 4,
      focus: "🎓 Simulacro Goethe B1 (1/3): Lesen completo (65 min) + repaso ligero",
      tasks: [
        { app: "B1.html?set=tema%3A%20sociedad%20y%20pol%C3%ADtica", label: "Repaso SRS grande: abre «tema: sociedad y política», añade «tema: naturaleza y medio ambiente», «tema: banco y dinero», «tema: delitos y justicia», «verbos separables», «expresiones», pulsa SRS y repasa todo lo pendiente", minutes: 8 },
        { app: "gramatica.html#b1-29", label: "Repaso espaciado — 🎯 Practicar en cada una: Finalsätze: um...zu / damit (repaso clave) · Vergleichssätze: je...desto (repaso clave) · Partizip I als Adjektiv (repaso clave)", minutes: 8 },
        { app: "lectura veloz.html?level=B1", label: "📖 Lesen (65 min): Comprensión B1 con ⏱️ Modo examen activado — haz los 5 Teile seguidos", minutes: 65 }
      ]
    },
    {
      day: 29, week: 4,
      focus: "🎓 Simulacro Goethe B1 (2/3): Hören + Schreiben con las 3 tareas (≈80 min)",
      tasks: [
        { app: "chat-voz.html", label: "🎧 Hören (≈20 min, sustituto: aún no hay herramienta Hören): chat de voz B1, 🚉 Estación y 💬 Libre — escucha sin leer el texto y anota. Mejor aún: haz el Hören (40 min) del modelo oficial Goethe-Zertifikat B1, gratis en goethe.de", minutes: 20 },
        { app: "escritura.html?level=B1&tipo=email-informal", label: "✍️ Schreiben Aufgabe 1 (20 min, ≈80 palabras): 📧 e-mail informal con Modo examen y nota", minutes: 20 },
        { app: "escritura.html?level=B1&tipo=foro", label: "✍️ Schreiben Aufgabe 2 (25 min, ≈80 palabras): 💬 opinión en foro con Modo examen y nota", minutes: 25 },
        { app: "escritura.html?level=B1&tipo=email-formal", label: "✍️ Schreiben Aufgabe 3 (15 min, ≈40 palabras): 🏢 e-mail semiformal con Modo examen y nota", minutes: 15 }
      ]
    },
    {
      day: 30, week: 4,
      focus: "🎓 Simulacro Goethe B1 (3/3): Sprechen (3 Teile) + examen de gramática + comparación con el día 1. Kann-Check final: ¿qué puedo hacer hoy que el día 1 no podía?",
      tasks: [
        { app: "mundliche.html?level=B1", label: "🎤 Sprechen: pulsa 🎓 Simulacro completo (Teil 1 + 2 + 3, con nota)", minutes: 35 },
        { app: "gramatica.html#b1", label: "📝 Examen B1: pulsa 📝 Examen (5 reglas al azar del nivel) y compara con el control del día 14", minutes: 10 },
        { app: "timer.html", label: "🎙️ Grabación final: pon 2 minutos, cuenta otra vez tu experiencia y tu opinión, y escúchala junto a la del día 1", minutes: 6 },
        { app: "lectura veloz.html?modo=mitexto&level=B1", label: "Lectura extensiva: ✨ genera un texto B1 (tema automático) — léelo entero sin diccionario y responde las preguntas", minutes: 10 }
      ]
    }
  ],

  b2: [
    // Semana 1 (días 1-7): opinar y argumentar. Una regla nueva por día; repaso D+1/D+7 en la ficha y D+3 aplicado
    {
      day: 1, week: 1,
      focus: "🎯 Semana 1 — Puedo dar mi opinión por escrito y defenderla. Hoy: Obwohl…, trotzdem… (sin nota: grabación y texto de partida)",
      tasks: [
        { app: "lectura veloz.html?level=B2", label: "Lectura B2 (Leseverstehen): obtén un texto y resuelve solo el Teil 1 (Personas y afirmaciones) — desactiva ⏱️ Modo examen", minutes: 12 },
        { app: "B2.html?set=expresiones", label: "Palabras nuevas: «expresiones» — siguiente bloque de 10, pulsa Leer para oírlas (para opinar: Aus meiner Sicht…, Dagegen spricht, dass…)", minutes: 7 },
        { app: "gramatica.html#b2-11", label: "Gramática nueva: Concesión y adversación — lee la ficha y pulsa 🎯 Practicar", minutes: 8 },
        { app: "timer.html", label: "🎙️ Grabación de partida (sin nota): pon 2 minutos y graba con tu celular tu opinión sobre el teletrabajo, con un argumento a favor y otro en contra. Guárdala: la compararás el día 30", minutes: 4 },
        { app: "escritura.html?level=B2&tipo=foro&tema=trabajar%20desde%20casa%20o%20en%20la%20oficina", label: "Schreiben Teil 1: 💬 Forumsbeitrag (mínimo 150 palabras) — opina, da dos razones y usa obwohl y trotzdem (sin nota: es tu texto de partida)", minutes: 25 },
        { app: "lectura veloz.html?modo=mitexto&level=B2&lista=expresiones", label: "Lectura extensiva: ✨ genera un texto B2 con la lista «expresiones» — léelo entero sin diccionario y responde las preguntas", minutes: 10 }
      ]
    },
    {
      day: 2, week: 1,
      focus: "Puedo sumar y contraponer ideas: sowohl … als auch, weder … noch. Día de clase",
      tasks: [
        { app: "B2.html?set=expresiones", label: "Calentamiento SRS: abre «expresiones», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "chat-voz.html", label: "Escucha: chat de voz en B2, 💬 Libre — pídele argumentos a favor y en contra del teletrabajo y anota dos de cada lado con sus conectores", minutes: 10 },
        { app: "B2.html?set=conectores", label: "Palabras nuevas: «conectores» — siguiente bloque de 10, pulsa Leer para oírlas (jedoch, folglich, zudem, andernfalls…)", minutes: 7 },
        { app: "oraciones.html?nivel=B2&lista=conectores&tema=trabajar%20desde%20casa&n=8&reglas=b2-11", label: "Repite en voz alta: 8 oraciones con «conectores», solo con reglas B2 que ya viste. Pulsa Generar oraciones, luego Guardar set y en 🔁 Repetición repite cada una", minutes: 5 },
        { app: "gramatica.html#b2-15", label: "Gramática nueva: Conectores de dos partes — lee la ficha y pulsa 🎯 Practicar", minutes: 8 },
        { app: "gramatica.html#b2-11", label: "Repaso espaciado — 🎯 Practicar en cada una: Concesión y adversación (ayer)", minutes: 4 },
        { app: "mundliche.html?level=B2&teil=praesentation", label: "Sprechen Teil 1 (Vortrag): elige uno de los dos temas, anota 3 ideas y habla unos 2 minutos y medio; empieza con «In meinem Vortrag geht es um …» y cierra con «Abschließend möchte ich betonen, dass …»", minutes: 15 },
        { app: "lectura veloz.html?modo=mitexto&level=B2&lista=conectores", label: "Lectura extensiva: ✨ genera un texto B2 con la lista «conectores» — léelo entero sin diccionario y responde las preguntas", minutes: 10 }
      ]
    },
    {
      day: 3, week: 1,
      focus: "Puedo decir para qué, sin qué y en vez de qué: um…zu, damit, ohne…zu",
      tasks: [
        { app: "B2.html?set=conectores", label: "Calentamiento SRS: abre «conectores», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "lectura veloz.html?level=B2", label: "Lectura B2 (Leseverstehen): obtén un texto y resuelve solo el Teil 2 (Texto con huecos) — desactiva ⏱️ Modo examen", minutes: 12 },
        { app: "B2.html?set=tema%3A%20medios%20e%20internet", label: "Palabras nuevas: «tema: medios e internet» — siguiente bloque de 10, pulsa Leer para oírlas", minutes: 7 },
        { app: "gramatica.html#b2-10", label: "Gramática nueva: Finalidad y contraste con infinitivo — lee la ficha y pulsa 🎯 Practicar", minutes: 8 },
        { app: "gramatica.html#b2-15", label: "Repaso espaciado — 🎯 Practicar en cada una: Conectores de dos partes (ayer)", minutes: 4 },
        { app: "escritura.html?level=B2&tipo=email-trabajo&tema=pedir%20a%20tu%20jefa%20un%20cambio%20de%20horario%20para%20asistir%20a%20un%20curso", label: "Schreiben Teil 2: 🏢 e-mail formal (≈100 palabras) — pide algo y explica la finalidad con um … zu y damit", minutes: 20 },
        { app: "lectura veloz.html?modo=mitexto&level=B2&lista=tema%3A%20medios%20e%20internet", label: "Lectura extensiva: ✨ genera un texto B2 con la lista «tema: medios e internet» — léelo entero sin diccionario y responde las preguntas", minutes: 10 }
      ]
    },
    {
      day: 4, week: 1,
      focus: "Puedo expresar consecuencias: sodass, so …, dass, weshalb. Día de clase",
      tasks: [
        { app: "B2.html?set=tema%3A%20medios%20e%20internet", label: "Calentamiento SRS: abre «tema: medios e internet», añade «expresiones», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "chat-voz.html", label: "Escucha: chat de voz en B2, 💼 Entrevista — responde a tres preguntas y anota qué exige el puesto y qué ofrece", minutes: 10 },
        { app: "B2.html?set=expresiones", label: "Palabras nuevas: «expresiones» — siguiente bloque de 10, pulsa Leer para oírlas", minutes: 7 },
        { app: "oraciones.html?nivel=B2&lista=expresiones&tema=una%20entrevista%20de%20trabajo&n=8&reglas=b2-11,b2-15,b2-10", label: "Repite en voz alta: 8 oraciones con «expresiones», solo con reglas B2 que ya viste. Pulsa Generar oraciones, luego Guardar set y en 🔁 Repetición repite cada una", minutes: 5 },
        { app: "gramatica.html#b2-12", label: "Gramática nueva: Konsekutive Nebensätze — lee la ficha y pulsa 🎯 Practicar", minutes: 8 },
        { app: "chat-reformulaciones.html?rule=b2-11", label: "Práctica aplicada (hace 3 días): reformula frases con Concesión y adversación", minutes: 5 },
        { app: "gramatica.html#b2-10", label: "Repaso espaciado — 🎯 Practicar en cada una: Finalidad y contraste con infinitivo (ayer)", minutes: 4 },
        { app: "mundliche.html?level=B2&teil=diskussion", label: "Sprechen Teil 2 (Diskussion, en la app «Teil 3»): defiende tu postura; responde a cada objeción con «Da haben Sie zwar recht, aber …»", minutes: 15 },
        { app: "lectura veloz.html?modo=mitexto&level=B2&lista=expresiones", label: "Lectura extensiva: ✨ genera un texto B2 con la lista «expresiones» — léelo entero sin diccionario y responde las preguntas", minutes: 10 }
      ]
    },
    {
      day: 5, week: 1,
      focus: "Puedo retomar una idea completa: …, was mich ärgert / worüber…",
      tasks: [
        { app: "B2.html?set=expresiones", label: "Calentamiento SRS: abre «expresiones», añade «conectores», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "lectura veloz.html?level=B2", label: "Lectura B2 (Leseverstehen): obtén un texto y resuelve solo el Teil 3 (Preguntas de comprensión) — desactiva ⏱️ Modo examen", minutes: 12 },
        { app: "B2.html?set=tema%3A%20trabajo%20y%20carrera", label: "Palabras nuevas: «tema: trabajo y carrera» — siguiente bloque de 10, pulsa Leer para oírlas", minutes: 7 },
        { app: "gramatica.html#b2-14", label: "Gramática nueva: Relativpronomen mit was und wo(r)- — lee la ficha y pulsa 🎯 Practicar", minutes: 8 },
        { app: "chat-reformulaciones.html?rule=b2-15", label: "Práctica aplicada (hace 3 días): reformula frases con Conectores de dos partes", minutes: 5 },
        { app: "gramatica.html#b2-12", label: "Repaso espaciado — 🎯 Practicar en cada una: Konsekutive Nebensätze (ayer)", minutes: 4 },
        { app: "escritura.html?level=B2&tipo=reclamacion&tema=un%20aparato%20comprado%20en%20l%C3%ADnea%20que%20lleg%C3%B3%20da%C3%B1ado", label: "Práctica extra del Teil 2: 📩 reclamación formal — describe el problema y usa «…, was sehr ärgerlich ist»", minutes: 25 },
        { app: "lectura veloz.html?modo=mitexto&level=B2&lista=tema%3A%20trabajo%20y%20carrera", label: "Lectura extensiva: ✨ genera un texto B2 con la lista «tema: trabajo y carrera» — léelo entero sin diccionario y responde las preguntas", minutes: 10 }
      ]
    },
    {
      day: 6, week: 1,
      focus: "Puedo condensar ideas en sustantivos: die Entwicklung, das Arbeiten",
      tasks: [
        { app: "B2.html?set=tema%3A%20trabajo%20y%20carrera", label: "Calentamiento SRS: abre «tema: trabajo y carrera», añade «tema: medios e internet», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "chat-voz.html", label: "Escucha: chat de voz en B2, 💬 Libre — pregúntale para qué usa las redes sociales y qué haría en vez de mirar el celular; anota las respuestas sin leer el texto", minutes: 10 },
        { app: "B2.html?set=conectores", label: "Palabras nuevas: «conectores» — siguiente bloque de 10, pulsa Leer para oírlas", minutes: 7 },
        { app: "oraciones.html?nivel=B2&lista=tema%3A%20medios%20e%20internet&tema=redes%20sociales&n=8&reglas=b2-11,b2-15,b2-10,b2-12,b2-14", label: "Repite en voz alta: 8 oraciones con «tema: medios e internet», solo con reglas B2 que ya viste. Pulsa Generar oraciones, luego Guardar set y en 🔁 Repetición repite cada una", minutes: 5 },
        { app: "gramatica.html#b2-16", label: "Gramática nueva: Nominalizaciones — lee la ficha y pulsa 🎯 Practicar", minutes: 8 },
        { app: "chat-reformulaciones.html?rule=b2-10", label: "Práctica aplicada (hace 3 días): reformula frases con Finalidad y contraste con infinitivo", minutes: 5 },
        { app: "gramatica.html#b2-14", label: "Repaso espaciado — 🎯 Practicar en cada una: Relativpronomen mit was und wo(r)- (ayer)", minutes: 4 },
        { app: "mundliche.html?level=B2&teil=praesentation", label: "Sprechen Teil 1 (Vortrag): elige uno de los dos temas, anota 3 ideas y habla unos 2 minutos y medio; estructura: «Zunächst … Anschließend … Zum Schluss …» y 2 oraciones con um … zu / damit", minutes: 15 },
        { app: "lectura veloz.html?modo=mitexto&level=B2&lista=conectores", label: "Lectura extensiva: ✨ genera un texto B2 con la lista «conectores» — léelo entero sin diccionario y responde las preguntas", minutes: 10 }
      ]
    },
    {
      day: 7, week: 1,
      focus: "🔄 Día de recuperación (sin regla nueva). Kann-Check semana 1: ¿puedo opinar, contraponer y explicar consecuencias? Si no, repite la tarea de ese día",
      tasks: [
        { app: "plan.html", label: "Ponte al día: vuelve a los días 1–6 y haz las tareas cuyo punto sigue gris (no abiertas)", minutes: 10 },
        { app: "B2.html?set=expresiones", label: "Repaso SRS grande: abre «expresiones», añade «conectores», «tema: medios e internet», «tema: trabajo y carrera», pulsa SRS y repasa todo lo pendiente", minutes: 8 },
        { app: "chat-reformulaciones.html?rule=b2-12", label: "Práctica aplicada (hace 3 días): reformula frases con Konsekutive Nebensätze", minutes: 5 },
        { app: "gramatica.html#b2-16", label: "Repaso espaciado — 🎯 Practicar en cada una: Nominalizaciones (ayer)", minutes: 4 },
        { app: "chat-voz.html", label: "Conversación libre (sin presión): chat de voz B2, 💬 Libre — defiende una opinión y deja que te lleve la contraria", minutes: 12 },
        { app: "lectura veloz.html?modo=mitexto&level=B2", label: "Lectura extensiva: ✨ genera un texto B2 (tema automático) — léelo entero sin diccionario y responde las preguntas", minutes: 10 }
      ]
    },
    // Semana 2 (días 8-14): exponer en registro formal (pasiva, hipótesis irreales, relativas)
    {
      day: 8, week: 2,
      focus: "🎯 Semana 2 — Puedo exponer un tema en registro formal. Hoy: quién lo hace o qué lo causa (von / durch)",
      tasks: [
        { app: "B2.html?set=conectores", label: "Calentamiento SRS: abre «conectores», añade «tema: trabajo y carrera», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "lectura veloz.html?level=B2", label: "Lectura B2 (Leseverstehen): obtén un texto y resuelve solo el Teil 4 (Opiniones y titulares) — desactiva ⏱️ Modo examen", minutes: 12 },
        { app: "B2.html?set=tema%3A%20ciencia%20y%20tecnolog%C3%ADa", label: "Palabras nuevas: «tema: ciencia y tecnología» — siguiente bloque de 10, pulsa Leer para oírlas", minutes: 7 },
        { app: "gramatica.html#b2-04", label: "Gramática nueva: Pasiva con agente — lee la ficha y pulsa 🎯 Practicar", minutes: 8 },
        { app: "chat-reformulaciones.html?rule=b2-14", label: "Práctica aplicada (hace 3 días): reformula frases con Relativpronomen mit was und wo(r)-", minutes: 5 },
        { app: "gramatica.html#b2-11", label: "Repaso espaciado — 🎯 Practicar en cada una: Concesión y adversación (hace 1 semana)", minutes: 4 },
        { app: "escritura.html?level=B2&tipo=foro&tema=la%20inteligencia%20artificial%20en%20la%20vida%20diaria", label: "Schreiben Teil 1: 💬 Forumsbeitrag (mínimo 150 palabras) — compara ventajas y desventajas con 2 oraciones en pasiva", minutes: 25 },
        { app: "lectura veloz.html?modo=mitexto&level=B2&lista=tema%3A%20ciencia%20y%20tecnolog%C3%ADa", label: "Lectura extensiva: ✨ genera un texto B2 con la lista «tema: ciencia y tecnología» — léelo entero sin diccionario y responde las preguntas", minutes: 10 }
      ]
    },
    {
      day: 9, week: 2,
      focus: "Puedo decir qué debe o puede hacerse: muss geändert werden. Día de clase",
      tasks: [
        { app: "B2.html?set=tema%3A%20ciencia%20y%20tecnolog%C3%ADa", label: "Calentamiento SRS: abre «tema: ciencia y tecnología», añade «conectores», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "chat-voz.html", label: "Escucha: chat de voz en B2, 💬 Libre — pídele que explique, como en un programa de radio, cómo se produce la energía solar y ordena los pasos", minutes: 10 },
        { app: "B2.html?set=tema%3A%20medio%20ambiente", label: "Palabras nuevas: «tema: medio ambiente» — siguiente bloque de 10, pulsa Leer para oírlas", minutes: 7 },
        { app: "oraciones.html?nivel=B2&lista=tema%3A%20ciencia%20y%20tecnolog%C3%ADa&tema=inteligencia%20artificial&n=8&reglas=b2-11,b2-15,b2-10,b2-12,b2-14,b2-16,b2-04", label: "Repite en voz alta: 8 oraciones con «tema: ciencia y tecnología», solo con reglas B2 que ya viste. Pulsa Generar oraciones, luego Guardar set y en 🔁 Repetición repite cada una", minutes: 5 },
        { app: "gramatica.html#b2-05", label: "Gramática nueva: Pasiva con verbos modales — lee la ficha y pulsa 🎯 Practicar", minutes: 8 },
        { app: "chat-reformulaciones.html?rule=b2-16", label: "Práctica aplicada (hace 3 días): reformula frases con Nominalizaciones", minutes: 5 },
        { app: "gramatica.html#b2-04", label: "Repaso espaciado — 🎯 Practicar en cada una: Pasiva con agente (ayer) · Conectores de dos partes (hace 1 semana)", minutes: 6 },
        { app: "mundliche.html?level=B2&teil=diskussion", label: "Sprechen Teil 2 (Diskussion, en la app «Teil 3»): defiende tu postura; usa «Das sehe ich anders, weil …» y una oración en pasiva", minutes: 15 },
        { app: "lectura veloz.html?modo=mitexto&level=B2&lista=tema%3A%20medio%20ambiente", label: "Lectura extensiva: ✨ genera un texto B2 con la lista «tema: medio ambiente» — léelo entero sin diccionario y responde las preguntas", minutes: 10 }
      ]
    },
    {
      day: 10, week: 2,
      focus: "Puedo hablar de una actividad sin decir quién: Es wird viel diskutiert",
      tasks: [
        { app: "B2.html?set=tema%3A%20medio%20ambiente", label: "Calentamiento SRS: abre «tema: medio ambiente», añade «conectores», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "lectura veloz.html?level=B2", label: "Lectura B2 (Leseverstehen): obtén un texto y resuelve solo el Teil 5 (Reglamento y párrafos) — desactiva ⏱️ Modo examen", minutes: 12 },
        { app: "B2.html?set=nomen-verb", label: "Palabras nuevas: «nomen-verb» — siguiente bloque de 10, pulsa Leer para oírlas (apréndelos como un bloque: Kritik üben, in Betracht ziehen…)", minutes: 7 },
        { app: "gramatica.html#b2-06", label: "Gramática nueva: Passivsätze ohne Subjekt — lee la ficha y pulsa 🎯 Practicar", minutes: 8 },
        { app: "gramatica.html#b2-05", label: "Repaso espaciado — 🎯 Practicar en cada una: Pasiva con verbos modales (ayer) · Finalidad y contraste con infinitivo (hace 1 semana)", minutes: 6 },
        { app: "escritura.html?level=B2&tipo=email-trabajo&tema=disculparte%20con%20tu%20profesor%20por%20entregar%20tarde%20un%20trabajo%20y%20proponer%20otra%20fecha", label: "Schreiben Teil 2: 🏢 e-mail formal (≈100 palabras) — explica la causa con «so …, dass» y «sodass»", minutes: 20 },
        { app: "lectura veloz.html?modo=mitexto&level=B2&lista=nomen-verb", label: "Lectura extensiva: ✨ genera un texto B2 con la lista «nomen-verb» — léelo entero sin diccionario y responde las preguntas", minutes: 10 }
      ]
    },
    {
      day: 11, week: 2,
      focus: "Puedo hablar de lo que no pasó: Ich hätte früher anrufen sollen. Día de clase",
      tasks: [
        { app: "B2.html?set=nomen-verb", label: "Calentamiento SRS: abre «nomen-verb», añade «tema: ciencia y tecnología», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "chat-voz.html", label: "Escucha: chat de voz en B2, 💬 Libre — cuéntale un problema con una compra en línea y pídele que responda como atención al cliente; anota las soluciones que propone", minutes: 10 },
        { app: "B2.html?set=tema%3A%20econom%C3%ADa%20y%20consumo", label: "Palabras nuevas: «tema: economía y consumo» — siguiente bloque de 10, pulsa Leer para oírlas", minutes: 7 },
        { app: "oraciones.html?nivel=B2&lista=tema%3A%20econom%C3%ADa%20y%20consumo&tema=compras%20en%20l%C3%ADnea&n=8&reglas=b2-11,b2-15,b2-10,b2-12,b2-14,b2-16,b2-04,b2-05,b2-06", label: "Repite en voz alta: 8 oraciones con «tema: economía y consumo», solo con reglas B2 que ya viste. Pulsa Generar oraciones, luego Guardar set y en 🔁 Repetición repite cada una", minutes: 5 },
        { app: "gramatica.html#b2-02", label: "Gramática nueva: Konjunktiv II pasado — lee la ficha y pulsa 🎯 Practicar", minutes: 8 },
        { app: "chat-reformulaciones.html?rule=b2-04", label: "Práctica aplicada (hace 3 días): reformula frases con Pasiva con agente", minutes: 5 },
        { app: "gramatica.html#b2-06", label: "Repaso espaciado — 🎯 Practicar en cada una: Passivsätze ohne Subjekt (ayer) · Konsekutive Nebensätze (hace 1 semana)", minutes: 6 },
        { app: "mundliche.html?level=B2&teil=praesentation", label: "Sprechen Teil 1 (Vortrag): elige uno de los dos temas, anota 3 ideas y habla unos 2 minutos y medio; incluye ventajas y desventajas: «Dafür spricht, dass … Dagegen spricht, dass …»", minutes: 15 },
        { app: "lectura veloz.html?modo=mitexto&level=B2&lista=tema%3A%20econom%C3%ADa%20y%20consumo", label: "Lectura extensiva: ✨ genera un texto B2 con la lista «tema: economía y consumo» — léelo entero sin diccionario y responde las preguntas", minutes: 10 }
      ]
    },
    {
      day: 12, week: 2,
      focus: "Puedo comparar con algo irreal: Er tut, als wäre nichts passiert",
      tasks: [
        { app: "B2.html?set=tema%3A%20econom%C3%ADa%20y%20consumo", label: "Calentamiento SRS: abre «tema: economía y consumo», añade «tema: medio ambiente», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "lectura veloz.html?level=B2", label: "Lectura B2 (Leseverstehen): obtén un texto y resuelve solo el Teil 1 (Personas y afirmaciones) — desactiva ⏱️ Modo examen", minutes: 12 },
        { app: "B2.html?set=tema%3A%20medio%20ambiente", label: "Palabras nuevas: «tema: medio ambiente» — siguiente bloque de 10, pulsa Leer para oírlas", minutes: 7 },
        { app: "gramatica.html#b2-03", label: "Gramática nueva: Comparaciones y consecuencias irreales — lee la ficha y pulsa 🎯 Practicar", minutes: 8 },
        { app: "chat-reformulaciones.html?rule=b2-05", label: "Práctica aplicada (hace 3 días): reformula frases con Pasiva con verbos modales", minutes: 5 },
        { app: "gramatica.html#b2-02", label: "Repaso espaciado — 🎯 Practicar en cada una: Konjunktiv II pasado (ayer) · Relativpronomen mit was und wo(r)- (hace 1 semana)", minutes: 6 },
        { app: "escritura.html?level=B2&tipo=foro&tema=comprar%20en%20l%C3%ADnea%20o%20en%20las%20tiendas%20del%20barrio", label: "Schreiben Teil 1: 💬 Forumsbeitrag (mínimo 150 palabras) — usa «sonst» + Konjunktiv II y «als ob»", minutes: 25 },
        { app: "lectura veloz.html?modo=mitexto&level=B2&lista=tema%3A%20medio%20ambiente", label: "Lectura extensiva: ✨ genera un texto B2 con la lista «tema: medio ambiente» — léelo entero sin diccionario y responde las preguntas", minutes: 10 }
      ]
    },
    {
      day: 13, week: 2,
      focus: "Puedo decir de quién hablo: die Firma, deren Produkte…",
      tasks: [
        { app: "B2.html?set=tema%3A%20medio%20ambiente", label: "Calentamiento SRS: abre «tema: medio ambiente», añade «nomen-verb», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "chat-voz.html", label: "Escucha: chat de voz en B2, 🏥 Médico — explica que duermes mal y anota los consejos y sus razones", minutes: 10 },
        { app: "B2.html?set=tema%3A%20salud%20y%20mente", label: "Palabras nuevas: «tema: salud y mente» — siguiente bloque de 10, pulsa Leer para oírlas", minutes: 7 },
        { app: "oraciones.html?nivel=B2&lista=tema%3A%20medio%20ambiente&tema=proteger%20el%20clima&n=8&reglas=b2-11,b2-15,b2-10,b2-12,b2-14,b2-16,b2-04,b2-05,b2-06,b2-02,b2-03", label: "Repite en voz alta: 8 oraciones con «tema: medio ambiente», solo con reglas B2 que ya viste. Pulsa Generar oraciones, luego Guardar set y en 🔁 Repetición repite cada una", minutes: 5 },
        { app: "gramatica.html#b2-13", label: "Gramática nueva: Relativsätze im Genitiv — lee la ficha y pulsa 🎯 Practicar", minutes: 8 },
        { app: "chat-reformulaciones.html?rule=b2-06", label: "Práctica aplicada (hace 3 días): reformula frases con Passivsätze ohne Subjekt", minutes: 5 },
        { app: "gramatica.html#b2-03", label: "Repaso espaciado — 🎯 Practicar en cada una: Comparaciones y consecuencias irreales (ayer) · Nominalizaciones (hace 1 semana)", minutes: 6 },
        { app: "mundliche.html?level=B2&teil=diskussion", label: "Sprechen Teil 2 (Diskussion, en la app «Teil 3»): defiende tu postura; interrumpe con cortesía («Darf ich Sie kurz unterbrechen?») y usa «sonst» + Konjunktiv II", minutes: 15 },
        { app: "lectura veloz.html?modo=mitexto&level=B2&lista=tema%3A%20salud%20y%20mente", label: "Lectura extensiva: ✨ genera un texto B2 con la lista «tema: salud y mente» — léelo entero sin diccionario y responde las preguntas", minutes: 10 }
      ]
    },
    {
      day: 14, week: 2,
      focus: "🔄 Día de recuperación (sin regla nueva) + control a mitad de camino. Kann-Check semana 2: ¿puedo exponer un tema y escribir un e-mail formal en 25 minutos?",
      tasks: [
        { app: "plan.html", label: "Ponte al día: vuelve a los días 8–13 y haz las tareas cuyo punto sigue gris (no abiertas)", minutes: 10 },
        { app: "B2.html?set=tema%3A%20ciencia%20y%20tecnolog%C3%ADa", label: "Repaso SRS grande: abre «tema: ciencia y tecnología», añade «tema: medio ambiente», «nomen-verb», «tema: economía y consumo», «tema: salud y mente», pulsa SRS y repasa todo lo pendiente", minutes: 8 },
        { app: "chat-reformulaciones.html?rule=b2-02", label: "Práctica aplicada (hace 3 días): reformula frases con Konjunktiv II pasado", minutes: 5 },
        { app: "gramatica.html#b2-13", label: "Repaso espaciado — 🎯 Practicar en cada una: Relativsätze im Genitiv (ayer)", minutes: 4 },
        { app: "gramatica.html#b2", label: "📝 Control: pulsa 📝 Examen (5 reglas al azar del nivel; pueden salir algunas que aún no viste) y apunta tu resultado", minutes: 10 },
        { app: "escritura.html?level=B2&tipo=email-trabajo", label: "🧪 Mini-simulacro Schreiben Teil 2 (25 min): 🏢 e-mail formal con ⏱️ Modo examen", minutes: 25 }
      ]
    },
    // Semana 3 (días 15-21): reportar, describir con participios, especular y matizar
    {
      day: 15, week: 3,
      focus: "🎯 Semana 3 — Puedo informar de lo que otros dicen, describir y matizar. Hoy: Er sagt, er sei…",
      tasks: [
        { app: "B2.html?set=tema%3A%20salud%20y%20mente", label: "Calentamiento SRS: abre «tema: salud y mente», añade «tema: medio ambiente», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "lectura veloz.html?level=B2", label: "Lectura B2 (Leseverstehen): obtén un texto y resuelve solo el Teil 2 (Texto con huecos) — desactiva ⏱️ Modo examen", minutes: 12 },
        { app: "B2.html?set=tema%3A%20sociedad%20y%20familia", label: "Palabras nuevas: «tema: sociedad y familia» — siguiente bloque de 10, pulsa Leer para oírlas", minutes: 7 },
        { app: "gramatica.html#b2-01", label: "Gramática nueva: Konjunktiv I — lee la ficha y pulsa 🎯 Practicar", minutes: 8 },
        { app: "chat-reformulaciones.html?rule=b2-03", label: "Práctica aplicada (hace 3 días): reformula frases con Comparaciones y consecuencias irreales", minutes: 5 },
        { app: "gramatica.html#b2-04", label: "Repaso espaciado — 🎯 Practicar en cada una: Pasiva con agente (hace 1 semana)", minutes: 4 },
        { app: "escritura.html?level=B2&tipo=email-trabajo&tema=informar%20a%20tu%20jefe%20de%20lo%20que%20dijo%20un%20cliente%20en%20una%20reuni%C3%B3n", label: "Schreiben Teil 2: 🏢 e-mail formal (≈100 palabras) — reporta sus palabras en Konjunktiv I", minutes: 20 },
        { app: "lectura veloz.html?modo=mitexto&level=B2&lista=tema%3A%20sociedad%20y%20familia", label: "Lectura extensiva: ✨ genera un texto B2 con la lista «tema: sociedad y familia» — léelo entero sin diccionario y responde las preguntas", minutes: 10 }
      ]
    },
    {
      day: 16, week: 3,
      focus: "Puedo describir lo que está pasando: die steigenden Preise. Día de clase",
      tasks: [
        { app: "B2.html?set=tema%3A%20sociedad%20y%20familia", label: "Calentamiento SRS: abre «tema: sociedad y familia», añade «tema: salud y mente», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "chat-voz.html", label: "Escucha: chat de voz en B2, 💬 Libre — pídele que cuente cómo fue irse a vivir a otro país y anota tres dificultades", minutes: 10 },
        { app: "B2.html?set=tema%3A%20migraci%C3%B3n%20e%20identidad", label: "Palabras nuevas: «tema: migración e identidad» — siguiente bloque de 10, pulsa Leer para oírlas", minutes: 7 },
        { app: "oraciones.html?nivel=B2&lista=tema%3A%20migraci%C3%B3n%20e%20identidad&tema=vivir%20en%20otro%20pa%C3%ADs&n=8&reglas=b2-11,b2-15,b2-10,b2-12,b2-14,b2-16,b2-04,b2-05,b2-06,b2-02,b2-03,b2-13,b2-01", label: "Repite en voz alta: 8 oraciones con «tema: migración e identidad», solo con reglas B2 que ya viste. Pulsa Generar oraciones, luego Guardar set y en 🔁 Repetición repite cada una", minutes: 5 },
        { app: "gramatica.html#b2-07", label: "Gramática nueva: Partizip I como adjetivo — lee la ficha y pulsa 🎯 Practicar", minutes: 8 },
        { app: "chat-reformulaciones.html?rule=b2-13", label: "Práctica aplicada (hace 3 días): reformula frases con Relativsätze im Genitiv", minutes: 5 },
        { app: "gramatica.html#b2-01", label: "Repaso espaciado — 🎯 Practicar en cada una: Konjunktiv I (ayer) · Pasiva con verbos modales (hace 1 semana)", minutes: 6 },
        { app: "mundliche.html?level=B2&teil=praesentation", label: "Sprechen Teil 1 (Vortrag): elige uno de los dos temas, anota 3 ideas y habla unos 2 minutos y medio; describe la situación con dos participios (die steigende Zahl, die wachsende Nachfrage)", minutes: 15 },
        { app: "lectura veloz.html?modo=mitexto&level=B2&lista=tema%3A%20migraci%C3%B3n%20e%20identidad", label: "Lectura extensiva: ✨ genera un texto B2 con la lista «tema: migración e identidad» — léelo entero sin diccionario y responde las preguntas", minutes: 10 }
      ]
    },
    {
      day: 17, week: 3,
      focus: "Puedo describir resultados: die beschlossenen Maßnahmen",
      tasks: [
        { app: "B2.html?set=tema%3A%20migraci%C3%B3n%20e%20identidad", label: "Calentamiento SRS: abre «tema: migración e identidad», añade «tema: salud y mente», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "lectura veloz.html?level=B2", label: "Lectura B2 (Leseverstehen): obtén un texto y resuelve solo el Teil 3 (Preguntas de comprensión) — desactiva ⏱️ Modo examen", minutes: 12 },
        { app: "B2.html?set=verbos-prep", label: "Palabras nuevas: «verbos-prep» — siguiente bloque de 10, pulsa Leer para oírlas (apréndelos con su preposición: appellieren an, sich auswirken auf…)", minutes: 7 },
        { app: "gramatica.html#b2-08", label: "Gramática nueva: Partizip II como adjetivo — lee la ficha y pulsa 🎯 Practicar", minutes: 8 },
        { app: "gramatica.html#b2-07", label: "Repaso espaciado — 🎯 Practicar en cada una: Partizip I como adjetivo (ayer) · Passivsätze ohne Subjekt (hace 1 semana)", minutes: 6 },
        { app: "escritura.html?level=B2&tipo=foro&tema=la%20migraci%C3%B3n%20y%20la%20integraci%C3%B3n", label: "Schreiben Teil 1: 💬 Forumsbeitrag (mínimo 150 palabras) — usa 2 participios como adjetivo y un conector doble", minutes: 25 },
        { app: "lectura veloz.html?modo=mitexto&level=B2&lista=verbos-prep", label: "Lectura extensiva: ✨ genera un texto B2 con la lista «verbos-prep» — léelo entero sin diccionario y responde las preguntas", minutes: 10 }
      ]
    },
    {
      day: 18, week: 3,
      focus: "Puedo hacer suposiciones: Er wird den Zug verpasst haben. Día de clase",
      tasks: [
        { app: "B2.html?set=verbos-prep", label: "Calentamiento SRS: abre «verbos-prep», añade «tema: sociedad y familia», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "chat-voz.html", label: "Escucha: chat de voz en B2, 💬 Libre — dile que un colega no llegó a una reunión y pídele que especule qué habrá pasado; anota sus suposiciones", minutes: 10 },
        { app: "B2.html?set=tema%3A%20salud%20y%20mente", label: "Palabras nuevas: «tema: salud y mente» — siguiente bloque de 10, pulsa Leer para oírlas", minutes: 7 },
        { app: "oraciones.html?nivel=B2&lista=tema%3A%20sociedad%20y%20familia&tema=la%20vida%20en%20familia&n=8&reglas=b2-11,b2-15,b2-10,b2-12,b2-14,b2-16,b2-04,b2-05,b2-06,b2-02,b2-03,b2-13,b2-01,b2-07,b2-08", label: "Repite en voz alta: 8 oraciones con «tema: sociedad y familia», solo con reglas B2 que ya viste. Pulsa Generar oraciones, luego Guardar set y en 🔁 Repetición repite cada una", minutes: 5 },
        { app: "gramatica.html#b2-09", label: "Gramática nueva: Futur II — lee la ficha y pulsa 🎯 Practicar", minutes: 8 },
        { app: "chat-reformulaciones.html?rule=b2-01", label: "Práctica aplicada (hace 3 días): reformula frases con Konjunktiv I", minutes: 5 },
        { app: "gramatica.html#b2-08", label: "Repaso espaciado — 🎯 Practicar en cada una: Partizip II como adjetivo (ayer) · Konjunktiv II pasado (hace 1 semana)", minutes: 6 },
        { app: "mundliche.html?level=B2&teil=diskussion", label: "Sprechen Teil 2 (Diskussion, en la app «Teil 3»): defiende tu postura; haz una suposición con «wohl» y Futur II («Das wird wohl daran gelegen haben, dass …»)", minutes: 15 },
        { app: "lectura veloz.html?modo=mitexto&level=B2&lista=tema%3A%20salud%20y%20mente", label: "Lectura extensiva: ✨ genera un texto B2 con la lista «tema: salud y mente» — léelo entero sin diccionario y responde las preguntas", minutes: 10 }
      ]
    },
    {
      day: 19, week: 3,
      focus: "Puedo sonar natural al hablar: doch, ja, mal, eben, halt",
      tasks: [
        { app: "B2.html?set=tema%3A%20salud%20y%20mente", label: "Calentamiento SRS: abre «tema: salud y mente», añade «tema: migración e identidad», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "lectura veloz.html?level=B2", label: "Lectura B2 (Leseverstehen): obtén un texto y resuelve solo el Teil 4 (Opiniones y titulares) — desactiva ⏱️ Modo examen", minutes: 12 },
        { app: "B2.html?set=expresiones", label: "Palabras nuevas: «expresiones» — siguiente bloque de 10, pulsa Leer para oírlas", minutes: 7 },
        { app: "gramatica.html#b2-17", label: "Gramática nueva: Partículas modales — lee la ficha y pulsa 🎯 Practicar", minutes: 8 },
        { app: "chat-reformulaciones.html?rule=b2-07", label: "Práctica aplicada (hace 3 días): reformula frases con Partizip I como adjetivo", minutes: 5 },
        { app: "gramatica.html#b2-09", label: "Repaso espaciado — 🎯 Practicar en cada una: Futur II (ayer) · Comparaciones y consecuencias irreales (hace 1 semana)", minutes: 6 },
        { app: "escritura.html?level=B2&tipo=reclamacion&tema=un%20curso%20de%20idiomas%20que%20no%20cumpli%C3%B3%20lo%20prometido", label: "Práctica extra del Teil 2: 📩 reclamación formal — di lo que se habría tenido que hacer (hätte … müssen) y usa weder … noch", minutes: 25 },
        { app: "lectura veloz.html?modo=mitexto&level=B2&lista=expresiones", label: "Lectura extensiva: ✨ genera un texto B2 con la lista «expresiones» — léelo entero sin diccionario y responde las preguntas", minutes: 10 }
      ]
    },
    {
      day: 20, week: 3,
      focus: "Puedo usar todo junto en una presentación. Sin regla nueva: consolidamos",
      tasks: [
        { app: "B2.html?set=expresiones", label: "Calentamiento SRS: abre «expresiones», añade «verbos-prep», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "chat-voz.html", label: "Escucha: chat de voz en B2, 💬 Libre — pídele su opinión sobre las tasas universitarias, escucha sin leer y resume su postura en tres frases", minutes: 10 },
        { app: "B2.html?set=tema%3A%20estudios%20y%20formaci%C3%B3n", label: "Palabras nuevas: «tema: estudios y formación» — siguiente bloque de 10, pulsa Leer para oírlas", minutes: 7 },
        { app: "oraciones.html?nivel=B2&lista=tema%3A%20salud%20y%20mente&tema=el%20estr%C3%A9s&n=8&reglas=b2-11,b2-15,b2-10,b2-12,b2-14,b2-16,b2-04,b2-05,b2-06,b2-02,b2-03,b2-13,b2-01,b2-07,b2-08,b2-09,b2-17", label: "Repite en voz alta: 8 oraciones con «tema: salud y mente», solo con reglas B2 que ya viste. Pulsa Generar oraciones, luego Guardar set y en 🔁 Repetición repite cada una", minutes: 5 },
        { app: "kasus.html?nivel=b2&caso=Todos&relleno=adjetivo", label: "Práctica aplicada (hace 3 días): entrenador de casos, terminaciones de adjetivo (las mismas del Partizip II)", minutes: 5 },
        { app: "gramatica.html#b2-17", label: "Repaso espaciado — 🎯 Practicar en cada una: Partículas modales (ayer) · Relativsätze im Genitiv (hace 1 semana)", minutes: 6 },
        { app: "mundliche.html?level=B2&teil=praesentation", label: "Sprechen Teil 1 (Vortrag): elige uno de los dos temas, anota 3 ideas y habla unos 2 minutos y medio; resume tu argumento principal con dos nominalizaciones (die Förderung, das Lernen)", minutes: 15 },
        { app: "lectura veloz.html?modo=mitexto&level=B2&lista=tema%3A%20estudios%20y%20formaci%C3%B3n", label: "Lectura extensiva: ✨ genera un texto B2 con la lista «tema: estudios y formación» — léelo entero sin diccionario y responde las preguntas", minutes: 10 }
      ]
    },
    {
      day: 21, week: 3,
      focus: "🔄 Día de recuperación (sin regla nueva). Kann-Check semana 3: ¿puedo reportar, especular y describir con participios?",
      tasks: [
        { app: "plan.html", label: "Ponte al día: vuelve a los días 15–20 y haz las tareas cuyo punto sigue gris (no abiertas)", minutes: 10 },
        { app: "B2.html?set=tema%3A%20migraci%C3%B3n%20e%20identidad", label: "Repaso SRS grande: abre «tema: migración e identidad», añade «verbos-prep», «tema: salud y mente», «expresiones», «tema: estudios y formación», pulsa SRS y repasa todo lo pendiente", minutes: 8 },
        { app: "chat-reformulaciones.html?rule=b2-09", label: "Práctica aplicada (hace 3 días): reformula frases con Futur II", minutes: 5 },
        { app: "chat-voz.html", label: "🎧 Mini-simulacro Hören (sustituto, aún no hay herramienta Hören): chat de voz B2, 💬 Libre — pídele una entrevista de radio y una charla breve, escucha sin leer el texto y anota 5 datos de cada una", minutes: 15 },
        { app: "lectura veloz.html?modo=mitexto&level=B2", label: "Lectura extensiva: ✨ genera un texto B2 (tema automático) — léelo entero sin diccionario y responde las preguntas", minutes: 10 }
      ]
    },
    // Semana 4 (días 22-27): consolidación sin reglas nuevas; 28-30 simulacro Goethe B2
    {
      day: 22, week: 4,
      focus: "🎯 Semana 4 — Puedo rendir cada parte del Goethe B2. Hoy: escribir con estilo formal",
      tasks: [
        { app: "B2.html?set=tema%3A%20estudios%20y%20formaci%C3%B3n", label: "Calentamiento SRS: abre «tema: estudios y formación», añade «expresiones», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "lectura veloz.html?level=B2", label: "Lectura B2 (Leseverstehen): obtén un texto y resuelve solo el Teil 5 (Reglamento y párrafos) — desactiva ⏱️ Modo examen", minutes: 12 },
        { app: "B2.html?set=nomen-verb", label: "Palabras nuevas: «nomen-verb» — siguiente bloque de 10, pulsa Leer para oírlas", minutes: 7 },
        { app: "chat-reformulaciones.html?rule=b2-17", label: "Práctica aplicada (hace 3 días): reformula frases con Partículas modales", minutes: 5 },
        { app: "gramatica.html#b2-01", label: "Repaso espaciado — 🎯 Practicar en cada una: Konjunktiv I (hace 1 semana)", minutes: 4 },
        { app: "escritura.html?level=B2&tipo=foro&tema=el%20turismo%20de%20masas", label: "Schreiben Teil 1: 💬 Forumsbeitrag (mínimo 150 palabras) — convierte dos de tus frases en nominalizaciones", minutes: 25 },
        { app: "lectura veloz.html?modo=mitexto&level=B2&lista=nomen-verb", label: "Lectura extensiva: ✨ genera un texto B2 con la lista «nomen-verb» — léelo entero sin diccionario y responde las preguntas", minutes: 10 }
      ]
    },
    {
      day: 23, week: 4,
      focus: "Puedo debatir y retomar lo que dijo otra persona. Día de clase",
      tasks: [
        { app: "B2.html?set=nomen-verb", label: "Calentamiento SRS: abre «nomen-verb», añade «tema: estudios y formación», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "chat-voz.html", label: "Escucha: chat de voz en B2, 💬 Libre — pídele un relato breve sobre un momento histórico y anota fechas, causas y consecuencias", minutes: 10 },
        { app: "B2.html?set=tema%3A%20historia%20y%20pol%C3%ADtica", label: "Palabras nuevas: «tema: historia y política» — siguiente bloque de 10, pulsa Leer para oírlas", minutes: 7 },
        { app: "oraciones.html?nivel=B2&lista=tema%3A%20historia%20y%20pol%C3%ADtica&tema=la%20historia%20de%20mi%20pa%C3%ADs&n=8&reglas=b2-11,b2-15,b2-10,b2-12,b2-14,b2-16,b2-04,b2-05,b2-06,b2-02,b2-03,b2-13,b2-01,b2-07,b2-08,b2-09,b2-17", label: "Repite en voz alta: 8 oraciones con «tema: historia y política», solo con reglas B2 que ya viste. Pulsa Generar oraciones, luego Guardar set y en 🔁 Repetición repite cada una", minutes: 5 },
        { app: "chat-reformulaciones.html?rule=b2-11,b2-10", label: "Práctica aplicada (mezcla): reformula frases con Concesión y adversación y Finalidad y contraste con infinitivo", minutes: 5 },
        { app: "gramatica.html#b2-07", label: "Repaso espaciado — 🎯 Practicar en cada una: Partizip I como adjetivo (hace 1 semana) · Konsekutive Nebensätze (repaso clave)", minutes: 6 },
        { app: "mundliche.html?level=B2&teil=diskussion", label: "Sprechen Teil 2 (Diskussion, en la app «Teil 3»): defiende tu postura; retoma lo que dijo tu interlocutor en Konjunktiv I («Sie sagen, das sei …») y matiza con doch, ja y eigentlich", minutes: 15 },
        { app: "lectura veloz.html?modo=mitexto&level=B2&lista=tema%3A%20historia%20y%20pol%C3%ADtica", label: "Lectura extensiva: ✨ genera un texto B2 con la lista «tema: historia y política» — léelo entero sin diccionario y responde las preguntas", minutes: 10 }
      ]
    },
    {
      day: 24, week: 4,
      focus: "Puedo pedir algo formalmente y con precisión. Sin regla nueva: consolidamos",
      tasks: [
        { app: "B2.html?set=tema%3A%20historia%20y%20pol%C3%ADtica", label: "Calentamiento SRS: abre «tema: historia y política», añade «tema: estudios y formación», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "lectura veloz.html?level=B2", label: "Lectura B2 (Leseverstehen): obtén un texto y resuelve solo el Teil 2 (Texto con huecos) — desactiva ⏱️ Modo examen", minutes: 12 },
        { app: "B2.html?set=verbos%20separables", label: "Palabras nuevas: «verbos separables» — siguiente bloque de 10, pulsa Leer para oírlas", minutes: 7 },
        { app: "chat-reformulaciones.html?rule=b2-01,b2-02", label: "Práctica aplicada (mezcla): reformula frases con Konjunktiv I y Konjunktiv II pasado", minutes: 5 },
        { app: "gramatica.html#b2-08", label: "Repaso espaciado — 🎯 Practicar en cada una: Partizip II como adjetivo (hace 1 semana) · Pasiva con verbos modales (repaso clave)", minutes: 6 },
        { app: "escritura.html?level=B2&tipo=email-trabajo&tema=solicitar%20una%20plaza%20en%20un%20curso%20de%20formaci%C3%B3n%20que%20paga%20tu%20empresa", label: "Schreiben Teil 2: 🏢 e-mail formal (≈100 palabras) — usa una relativa con dessen o deren", minutes: 20 },
        { app: "lectura veloz.html?modo=mitexto&level=B2&lista=verbos%20separables", label: "Lectura extensiva: ✨ genera un texto B2 con la lista «verbos separables» — léelo entero sin diccionario y responde las preguntas", minutes: 10 }
      ]
    },
    {
      day: 25, week: 4,
      focus: "Puedo discutir sin preparación larga. Sin regla nueva: consolidamos. Día de clase",
      tasks: [
        { app: "B2.html?set=verbos%20separables", label: "Calentamiento SRS: abre «verbos separables», añade «nomen-verb», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "chat-voz.html", label: "Escucha: chat de voz en B2, 🏠 Piso — pide la descripción de una vivienda y las condiciones del alquiler; anota todo sin leer el texto", minutes: 10 },
        { app: "B2.html?set=expresiones", label: "Palabras nuevas: «expresiones» — siguiente bloque de 10, pulsa Leer para oírlas", minutes: 7 },
        { app: "oraciones.html?nivel=B2&lista=nomen-verb&tema=una%20reuni%C3%B3n%20de%20trabajo&n=8&reglas=b2-11,b2-15,b2-10,b2-12,b2-14,b2-16,b2-04,b2-05,b2-06,b2-02,b2-03,b2-13,b2-01,b2-07,b2-08,b2-09,b2-17", label: "Repite en voz alta: 8 oraciones con «nomen-verb», solo con reglas B2 que ya viste. Pulsa Generar oraciones, luego Guardar set y en 🔁 Repetición repite cada una", minutes: 5 },
        { app: "chat-reformulaciones.html?rule=b2-04,b2-07", label: "Práctica aplicada (mezcla): reformula frases con Pasiva con agente y Partizip I como adjetivo", minutes: 5 },
        { app: "gramatica.html#b2-09", label: "Repaso espaciado — 🎯 Practicar en cada una: Futur II (hace 1 semana) · Konjunktiv II pasado (repaso clave)", minutes: 6 },
        { app: "mundliche.html?level=B2&teil=diskussion", label: "Sprechen Teil 2 (Diskussion, en la app «Teil 3»): defiende tu postura; activa 📝 Modo examen y no aceptes el primer argumento", minutes: 15 },
        { app: "lectura veloz.html?modo=mitexto&level=B2&lista=expresiones", label: "Lectura extensiva: ✨ genera un texto B2 con la lista «expresiones» — léelo entero sin diccionario y responde las preguntas", minutes: 10 }
      ]
    },
    {
      day: 26, week: 4,
      focus: "Puedo escribir un Forumsbeitrag en 50 minutos. Sin regla nueva: consolidamos",
      tasks: [
        { app: "B2.html?set=expresiones", label: "Calentamiento SRS: abre «expresiones», añade «tema: historia y política», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "gramatica.html#b2-17", label: "Repaso espaciado — 🎯 Practicar en cada una: Partículas modales (hace 1 semana) · Pasiva con agente (repaso clave) · Conectores de dos partes (repaso clave)", minutes: 8 },
        { app: "escritura.html?level=B2&tipo=foro&tema=la%20educaci%C3%B3n%20digital%20en%20las%20escuelas", label: "🧪 Schreiben Teil 1 con ⏱️ Modo examen (50 min): 💬 Forumsbeitrag — usa al menos 4 estructuras B2 y compáralo con el del día 1", minutes: 50 },
        { app: "lectura veloz.html?modo=mitexto&level=B2", label: "Lectura extensiva: ✨ genera un texto B2 (tema automático) — léelo entero sin diccionario y responde las preguntas", minutes: 10 }
      ]
    },
    {
      day: 27, week: 4,
      focus: "Puedo presentar un tema y responder objeciones. Kann-Check semana 4",
      tasks: [
        { app: "B2.html?set=expresiones", label: "Calentamiento SRS: abre «expresiones», añade «verbos separables», pulsa el botón SRS y repasa las palabras pendientes", minutes: 5 },
        { app: "chat-voz.html", label: "Escucha: chat de voz en B2, 💬 Libre — pídele una mini-presentación sobre el turismo de masas y anota su estructura", minutes: 10 },
        { app: "B2.html?set=conectores", label: "Palabras nuevas: «conectores» — siguiente bloque de 10, pulsa Leer para oírlas", minutes: 7 },
        { app: "chat-reformulaciones.html?rule=b2-02,b2-11", label: "Práctica aplicada (mezcla): reformula frases con Konjunktiv II pasado y Concesión y adversación", minutes: 5 },
        { app: "gramatica.html#b2-14", label: "Repaso espaciado — 🎯 Practicar en cada una: Relativpronomen mit was und wo(r)- (repaso clave) · Nominalizaciones (repaso clave) · Passivsätze ohne Subjekt (repaso clave)", minutes: 8 },
        { app: "mundliche.html?level=B2&teil=praesentation", label: "Sprechen Teil 1 (Vortrag): elige uno de los dos temas, anota 3 ideas y habla unos 2 minutos y medio; activa 📝 Modo examen, habla sin leer y compara con la evaluación de tus primeros Vorträge", minutes: 15 },
        { app: "lectura veloz.html?modo=mitexto&level=B2&lista=conectores", label: "Lectura extensiva: ✨ genera un texto B2 con la lista «conectores» — léelo entero sin diccionario y responde las preguntas", minutes: 10 }
      ]
    },
    {
      day: 28, week: 4,
      focus: "🎓 Simulacro Goethe B2 (1/3): Lesen completo (65 min) + repaso ligero",
      tasks: [
        { app: "B2.html?set=verbos%20separables", label: "Repaso SRS grande: abre «verbos separables», añade «conectores», «nomen-verb», «expresiones», «tema: economía y consumo», «tema: historia y política», pulsa SRS y repasa todo lo pendiente", minutes: 8 },
        { app: "gramatica.html#b2-11", label: "Repaso espaciado — 🎯 Practicar en cada una: Concesión y adversación (repaso clave) · Comparaciones y consecuencias irreales (repaso clave) · Relativsätze im Genitiv (repaso clave) · Finalidad y contraste con infinitivo (repaso clave)", minutes: 10 },
        { app: "lectura veloz.html?level=B2", label: "📖 Lesen (65 min): Comprensión B2 con ⏱️ Modo examen activado — haz los 5 Teile seguidos", minutes: 65 }
      ]
    },
    {
      day: 29, week: 4,
      focus: "🎓 Simulacro Goethe B2 (2/3): Hören + Schreiben con las 2 partes (≈1 h 40 min)",
      tasks: [
        { app: "chat-voz.html", label: "🎧 Hören (≈25 min, sustituto: aún no hay herramienta Hören): chat de voz B2, 💼 Entrevista y 💬 Libre — escucha sin leer el texto y anota. Mejor aún: haz el Hören (≈40 min) del modelo oficial Goethe-Zertifikat B2, gratis en goethe.de", minutes: 25 },
        { app: "escritura.html?level=B2&tipo=foro", label: "✍️ Schreiben Teil 1 (50 min, mínimo 150 palabras): 💬 Forumsbeitrag con ⏱️ Modo examen y nota", minutes: 50 },
        { app: "escritura.html?level=B2&tipo=email-trabajo", label: "✍️ Schreiben Teil 2 (25 min, mínimo 100 palabras): 🏢 e-mail formal con ⏱️ Modo examen y nota", minutes: 25 }
      ]
    },
    {
      day: 30, week: 4,
      focus: "🎓 Simulacro Goethe B2 (3/3): Sprechen (2 partes) + examen de gramática + comparación con el día 1. Kann-Check final: ¿qué puedo hacer hoy que el día 1 no podía?",
      tasks: [
        { app: "mundliche.html?level=B2", label: "🎤 Sprechen: pulsa 🎓 Simulacro completo (Vortrag + Diskussion, con nota)", minutes: 30 },
        { app: "gramatica.html#b2", label: "📝 Examen B2: pulsa 📝 Examen (5 reglas al azar del nivel) y compara con el control del día 14", minutes: 10 },
        { app: "timer.html", label: "🎙️ Grabación final: pon 2 minutos, vuelve a dar tu opinión sobre el teletrabajo y escúchala junto a la del día 1", minutes: 6 },
        { app: "lectura veloz.html?modo=mitexto&level=B2", label: "Lectura extensiva: ✨ genera un texto B2 (tema automático) — léelo entero sin diccionario y responde las preguntas", minutes: 10 }
      ]
    }
  ],

  c1: [
    // B2 → C1 bridge aimed at Goethe C1. Each rule: introduced on day D (read + 🎯 Practicar),
    // reformulated on D+3 and D+7, then retested in the mixed Examen on days 14, 27 and 30.
    // Days 7, 14 and 21 are recovery days (no new rules) so a missed day doesn't break the D+3/D+7 spacing.
    // Diagnostics: day 1 = Examen B2 (light), day 2 = full oral, day 3 = 55-min Stellungnahme (all under final-simulacro conditions, compared on days 29/30).
    // Semana 1 (días 1-7): diagnóstico + lo que más pesa en la escritura (conectores, cohesión) + puente B2→C1
    {
      day: 1, week: 1,
      focus: "Diagnóstico inicial: gramática B2 (día ligero)",
      tasks: [
        { app: "gramatica.html#B2", label: "Diagnóstico: 📝 Examen de gramática B2 — anota las reglas en las que fallas", minutes: 15 },
        { app: "lectura veloz.html?modo=mitexto&level=C1", label: "Lectura extensiva: ✨ Generar texto C1 (tema automático) — léelo entero sin diccionario y responde las preguntas", minutes: 15 }
      ]
    },
    {
      day: 2, week: 1,
      focus: "Konnektoren der Argumentation + Cohesión textual · diagnóstico oral",
      tasks: [
        { app: "gramatica.html#c1-22", label: "Gramática: Konnektoren der Argumentation — lee y haz 🎯 Practicar", minutes: 10 },
        { app: "gramatica.html#c1-15", label: "Gramática: Cohesión textual — lee y haz 🎯 Practicar", minutes: 10 },
        { app: "C1.html?set=esenciales", label: "Vocabulario: esenciales", minutes: 10 },
        { app: "mundliche.html?level=C1&teil=vortrag", label: "Diagnóstico oral: 🎓 Simulacro completo con 📝 Modo examen — guarda el veredicto", minutes: 25 },
        { app: "lectura veloz.html?level=C1", label: "Lectura: Comprensión C1 (Leseverstehen)", minutes: 15 },
        { app: "lectura veloz.html?modo=mitexto&level=C1&lista=esenciales", label: "Lectura extensiva: ✨ Generar texto C1 con la lista «esenciales» — léelo entero sin diccionario y responde las preguntas", minutes: 15 }
      ]
    },
    {
      day: 3, week: 1,
      focus: "Nominalstil ↔ Verbalstil + Nebensatz ↔ Präpositionalgruppe · diagnóstico de escritura",
      tasks: [
        { app: "gramatica.html#c1-18", label: "Gramática: Nominalstil ↔ Verbalstil — lee y haz 🎯 Practicar", minutes: 10 },
        { app: "gramatica.html#c1-19", label: "Gramática: Nebensatz ↔ Präpositionalgruppe — lee y haz 🎯 Practicar", minutes: 10 },
        { app: "C1.html?set=conectores", label: "Vocabulario: conectores", minutes: 10 },
        { app: "escritura.html?level=C1&tipo=stellungnahme", label: "Diagnóstico: Stellungnahme (55 min con timer.html, sin diccionario, igual que en el simulacro) — guarda la nota; si puedes, usa einerseits/andererseits y ≥3 nominalizaciones", minutes: 55 }
      ]
    },
    {
      day: 4, week: 1,
      focus: "lassen + sich + sein + zu + Infinitivo (alternativas a la pasiva)",
      tasks: [
        { app: "gramatica.html#c1-01", label: "Gramática: lassen + sich — lee y haz 🎯 Practicar", minutes: 10 },
        { app: "gramatica.html#c1-02", label: "Gramática: sein + zu + Infinitivo — lee y haz 🎯 Practicar", minutes: 10 },
        { app: "C1.html?set=redemittel", label: "Vocabulario: Redemittel (Vortrag, Diskussion y carta formal)", minutes: 10 },
        { app: "mundliche.html?level=C1&teil=vortrag", label: "Mündliche (Teil 1): Vortrag — sigue el panel 🗒️ Redemittel para la estructura y usa al menos 2 veces «lässt sich» o «ist zu + Inf.»", minutes: 10 },
        { app: "mundliche.html?level=C1&teil=diskussion", label: "Mündliche (Teil 2): Diskussion sobre el tema del Vortrag", minutes: 10 },
        { app: "lectura veloz.html?level=C1", label: "Lectura: Comprensión C1 (Leseverstehen)", minutes: 15 },
        { app: "lectura veloz.html?modo=mitexto&level=C1&lista=redemittel", label: "Lectura extensiva: ✨ Generar texto C1 con la lista «redemittel» — léelo entero sin diccionario y responde las preguntas", minutes: 15 }
      ]
    },
    {
      day: 5, week: 1,
      focus: "Gerundivum + Atributo participial extendido",
      tasks: [
        { app: "gramatica.html#c1-03", label: "Gramática: Gerundivum — lee y haz 🎯 Practicar", minutes: 10 },
        { app: "gramatica.html#c1-04", label: "Gramática: Atributo participial extendido — lee y haz 🎯 Practicar", minutes: 10 },
        { app: "chat-reformulaciones.html?rule=c1-22,c1-15", label: "Reformulación (repaso día 2): Konnektoren + cohesión textual", minutes: 10 },
        { app: "C1.html?set=sustantivos", label: "Vocabulario: sustantivos", minutes: 10 },
        { app: "escritura.html?level=C1&tipo=carta-formal", label: "Escritura (Teil 2): Carta formal — incluye un atributo participial extendido", minutes: 20 },
        { app: "lectura veloz.html?level=C1", label: "Lectura: Comprensión C1 (Leseverstehen)", minutes: 15 },
        { app: "lectura veloz.html?modo=mitexto&level=C1&lista=sustantivos", label: "Lectura extensiva: ✨ Generar texto C1 con la lista «sustantivos» — léelo entero sin diccionario y responde las preguntas", minutes: 15 }
      ]
    },
    {
      day: 6, week: 1,
      focus: "Indirekte Rede completa + Wiedergabe von Aufforderungen und Gerüchten",
      tasks: [
        { app: "gramatica.html#c1-20", label: "Gramática: Indirekte Rede (Konjunktiv I completo) — lee y haz 🎯 Practicar", minutes: 10 },
        { app: "gramatica.html#c1-08", label: "Gramática: Wiedergabe von Aufforderungen und Gerüchten — lee y haz 🎯 Practicar", minutes: 10 },
        { app: "chat-reformulaciones.html?rule=c1-18,c1-19", label: "Reformulación (repaso día 3): Nominalstil + Nebensatz ↔ Präposition", minutes: 10 },
        { app: "C1.html?set=expresiones", label: "Vocabulario: expresiones", minutes: 10 },
        { app: "mundliche.html?level=C1&teil=diskussion", label: "Mündliche (Teil 2): Diskussion — resume en Konjunktiv I lo que dijo tu interlocutor", minutes: 10 },
        { app: "chat-voz.html", label: "Comprensión auditiva: chat de voz C1 — intenta entender sin leer el texto", minutes: 15 },
        { app: "lectura veloz.html?modo=mitexto&level=C1&lista=expresiones", label: "Lectura extensiva: ✨ Generar texto C1 con la lista «expresiones» — léelo entero sin diccionario y responde las preguntas", minutes: 15 }
      ]
    },
    {
      day: 7, week: 1,
      focus: "Recuperación: sin reglas nuevas — ponte al día con la semana 1",
      tasks: [
        { app: "chat-reformulaciones.html?rule=c1-01,c1-02", label: "Reformulación (repaso día 4): lassen + sich, sein + zu", minutes: 10 },
        { app: "gramatica.html#C1", label: "Gramática: 🔁 repasa las reglas pendientes (SRS)", minutes: 10 },
        { app: "lectura veloz.html?level=C1", label: "Recuperación: haz hoy las tareas de los días 1–6 que se quedaron sin abrir (punto gris en el calendario); si vas al día, una Comprensión C1 extra", minutes: 20 },
        { app: "lectura veloz.html?modo=mitexto&level=C1", label: "Lectura extensiva: ✨ Generar texto C1 (tema automático) — léelo entero sin diccionario y responde las preguntas", minutes: 15 }
      ]
    },
    // Semana 2 (días 8-14): reglas propias de C1 + primer control
    {
      day: 8, week: 2,
      focus: "Irrealis del pasado con modales + Strukturen mit Ersatzinfinitiv",
      tasks: [
        { app: "gramatica.html#c1-05", label: "Gramática: Irrealis del pasado con modales — lee y haz 🎯 Practicar", minutes: 10 },
        { app: "gramatica.html#c1-06", label: "Gramática: Strukturen mit Ersatzinfinitiv — lee y haz 🎯 Practicar", minutes: 10 },
        { app: "chat-reformulaciones.html?rule=c1-03,c1-04", label: "Reformulación (repaso día 5): Gerundivum + Atributo participial", minutes: 10 },
        { app: "C1.html?set=verbos", label: "Vocabulario: verbos", minutes: 10 },
        { app: "escritura.html?level=C1&tipo=stellungnahme", label: "Escritura (Teil 1): Stellungnahme — cita una fuente en Konjunktiv I y usa un «hätte … müssen»", minutes: 25 },
        { app: "lectura veloz.html?modo=mitexto&level=C1&lista=verbos", label: "Lectura extensiva: ✨ Generar texto C1 con la lista «verbos» — léelo entero sin diccionario y responde las preguntas", minutes: 15 }
      ]
    },
    {
      day: 9, week: 2,
      focus: "Präpositionen mit Genitiv + Colocaciones verbonominales (Funktionsverbgefüge)",
      tasks: [
        { app: "gramatica.html#c1-21", label: "Gramática: Präpositionen mit Genitiv (ampliación) — lee y haz 🎯 Practicar", minutes: 10 },
        { app: "gramatica.html#c1-14", label: "Gramática: Colocaciones verbonominales — lee y haz 🎯 Practicar", minutes: 10 },
        { app: "chat-reformulaciones.html?rule=c1-22,c1-15,c1-20,c1-08", label: "Reformulación (repaso días 2 y 6): Konnektoren, cohesión, Indirekte Rede, Aufforderungen", minutes: 15 },
        { app: "C1.html?set=nomen-verb", label: "Vocabulario: Nomen-Verb-Verbindungen", minutes: 10 },
        { app: "escritura.html?level=C1&tipo=carta-formal", label: "Escritura (Teil 2): Carta formal — usa hinsichtlich/bezüglich y 2 Funktionsverbgefüge", minutes: 20 },
        { app: "lectura veloz.html?modo=mitexto&level=C1&lista=nomen-verb", label: "Lectura extensiva: ✨ Generar texto C1 con la lista «nomen-verb» — léelo entero sin diccionario y responde las preguntas", minutes: 15 }
      ]
    },
    {
      day: 10, week: 2,
      focus: "Matizar: partículas de evidencialidad + uso subjetivo de los modales + Modalpartikeln",
      tasks: [
        { app: "gramatica.html#c1-07", label: "Gramática: Partículas de evidencialidad — lee y haz 🎯 Practicar", minutes: 8 },
        { app: "gramatica.html#c1-24", label: "Gramática: Uso subjetivo de los modales — lee y haz 🎯 Practicar", minutes: 8 },
        { app: "gramatica.html#c1-23", label: "Gramática: Modalpartikeln en la discusión — lee y haz 🎯 Practicar", minutes: 8 },
        { app: "chat-reformulaciones.html?rule=c1-18,c1-19", label: "Reformulación (repaso día 3): Nominalstil + Präpositionalgruppe", minutes: 10 },
        { app: "C1.html?set=adjetivos", label: "Vocabulario: adjetivos", minutes: 10 },
        { app: "mundliche.html?level=C1&teil=diskussion", label: "Mündliche (Teil 2): Diskussion — matiza con dürfte / könnte, concede con durchaus/schon antes de contradecir y usa 2 Redemittel de «Widersprechen» del panel", minutes: 10 },
        { app: "lectura veloz.html?level=C1", label: "Lectura: Comprensión C1 (Leseverstehen)", minutes: 15 },
        { app: "lectura veloz.html?modo=mitexto&level=C1&lista=adjetivos", label: "Lectura extensiva: ✨ Generar texto C1 con la lista «adjetivos» — léelo entero sin diccionario y responde las preguntas", minutes: 15 }
      ]
    },
    {
      day: 11, week: 2,
      focus: "Kausale Nebensätze: da und wobei + Modale Nebensätze mit indem",
      tasks: [
        { app: "gramatica.html#c1-12", label: "Gramática: Kausale Nebensätze: da und wobei — lee y haz 🎯 Practicar", minutes: 10 },
        { app: "gramatica.html#c1-13", label: "Gramática: Modale Nebensätze mit indem — lee y haz 🎯 Practicar", minutes: 10 },
        { app: "chat-reformulaciones.html?rule=c1-01,c1-02,c1-05,c1-06", label: "Reformulación (repaso días 4 y 8): lassen/sein + zu, Irrealis, Ersatzinfinitiv", minutes: 15 },
        { app: "C1.html?set=tema%3A%20econom%C3%ADa", label: "Vocabulario: tema economía", minutes: 10 },
        { app: "escritura.html?level=C1&tipo=stellungnahme", label: "Escritura (Teil 1): Stellungnahme — justifica con da/wobei, explica el cómo con indem y usa 3 conectores distintos", minutes: 25 },
        { app: "lectura veloz.html?modo=mitexto&level=C1&lista=tema%3A%20econom%C3%ADa", label: "Lectura extensiva: ✨ Generar texto C1 con la lista «tema: economía» — léelo entero sin diccionario y responde las preguntas", minutes: 15 }
      ]
    },
    {
      day: 12, week: 2,
      focus: "Inversión estilística + Es como placeholder",
      tasks: [
        { app: "gramatica.html#c1-16", label: "Gramática: Inversión estilística — lee y haz 🎯 Practicar", minutes: 10 },
        { app: "gramatica.html#c1-17", label: "Gramática: Es como placeholder — lee y haz 🎯 Practicar", minutes: 10 },
        { app: "chat-reformulaciones.html?rule=c1-03,c1-04,c1-21,c1-14", label: "Reformulación (repaso días 5 y 9): Gerundivum, Partizipialattribut, Genitiv-Präp., FVG", minutes: 15 },
        { app: "C1.html?set=verbos-prep", label: "Vocabulario: verbos con preposición", minutes: 10 },
        { app: "mundliche.html?level=C1&teil=vortrag", label: "Mündliche (Teil 1): Vortrag — empieza con una inversión enfática (Nie zuvor …, Erst wenn …)", minutes: 10 },
        { app: "chat-voz.html", label: "Comprensión auditiva: chat de voz C1 — intenta entender sin leer el texto", minutes: 15 },
        { app: "lectura veloz.html?modo=mitexto&level=C1&lista=verbos-prep", label: "Lectura extensiva: ✨ Generar texto C1 con la lista «verbos-prep» — léelo entero sin diccionario y responde las preguntas", minutes: 15 }
      ]
    },
    {
      day: 13, week: 2,
      focus: "Repaso rápido: compuestos, trennbare/untrennbare Verben e irgend-",
      tasks: [
        { app: "gramatica.html#c1-09", label: "Gramática: Formación de palabras: compuestos — 🎯 Practicar", minutes: 5 },
        { app: "gramatica.html#c1-10", label: "Gramática: Trennbare und untrennbare Verben (repaso rápido) — 🎯 Practicar", minutes: 5 },
        { app: "gramatica.html#c1-11", label: "Gramática: Compuestos con irgend- (repaso rápido) — 🎯 Practicar", minutes: 5 },
        { app: "chat-reformulaciones.html?rule=c1-20,c1-08,c1-07,c1-24,c1-23", label: "Reformulación (repaso días 6 y 10): Indirekte Rede, Aufforderungen, evidencialidad, modales subjetivos, partículas", minutes: 15 },
        { app: "C1.html?set=sustantivos", label: "Vocabulario: sustantivos", minutes: 10 },
        { app: "escritura.html?level=C1&tipo=carta-formal", label: "Escritura (Teil 2): Carta formal", minutes: 20 },
        { app: "kasus.html?nivel=b2&relleno=adjetivo&modo=escribir", label: "Base B2: declinación de adjetivos (modo escribir)", minutes: 10 },
        { app: "lectura veloz.html?modo=mitexto&level=C1&lista=sustantivos", label: "Lectura extensiva: ✨ Generar texto C1 con la lista «sustantivos» — léelo entero sin diccionario y responde las preguntas", minutes: 15 }
      ]
    },
    {
      day: 14, week: 2,
      focus: "Control + recuperación: sin reglas nuevas",
      tasks: [
        { app: "gramatica.html#C1", label: "Control: 📝 Examen C1 (primera medición con todas las reglas vistas) — anota las reglas con fallos", minutes: 15 },
        { app: "chat-reformulaciones.html?rule=c1-12,c1-13", label: "Reformulación (repaso día 11): da/wobei + indem", minutes: 10 },
        { app: "lectura veloz.html?level=C1", label: "Recuperación: haz hoy las tareas de los días 8–13 que se quedaron sin abrir (punto gris en el calendario); si vas al día, una Comprensión C1 extra", minutes: 20 },
        { app: "lectura veloz.html?modo=mitexto&level=C1", label: "Lectura extensiva: ✨ Generar texto C1 (tema automático) — léelo entero sin diccionario y responde las preguntas", minutes: 15 }
      ]
    },
    // Semana 3 (días 15-21): integración — reformulación espaciada, SRS y producción larga
    {
      day: 15, week: 3,
      focus: "Integración: Irrealis, inversión, es + Stellungnahme sin repetir errores",
      tasks: [
        { app: "chat-reformulaciones.html?rule=c1-05,c1-06,c1-16,c1-17", label: "Reformulación (repaso días 8 y 12): Irrealis, Ersatzinfinitiv, inversión, es", minutes: 15 },
        { app: "gramatica.html#C1", label: "Gramática: 🔁 repasa las reglas pendientes (SRS)", minutes: 10 },
        { app: "C1.html?set=nomen-verb", label: "Vocabulario: Nomen-Verb-Verbindungen", minutes: 10 },
        { app: "escritura.html?level=C1&tipo=stellungnahme", label: "Escritura (Teil 1): Stellungnahme — antes de escribir, relee las correcciones de los días 3, 8 y 11 y evita esos errores", minutes: 25 },
        { app: "lectura veloz.html?level=C1", label: "Lectura: Comprensión C1 (Leseverstehen)", minutes: 15 },
        { app: "lectura veloz.html?modo=mitexto&level=C1&lista=nomen-verb", label: "Lectura extensiva: ✨ Generar texto C1 con la lista «nomen-verb» — léelo entero sin diccionario y responde las preguntas", minutes: 15 }
      ]
    },
    {
      day: 16, week: 3,
      focus: "Integración: Genitiv-Präp., FVG, formación de palabras + Vortrag y Diskussion encadenados",
      tasks: [
        { app: "chat-reformulaciones.html?rule=c1-21,c1-14,c1-09,c1-10,c1-11", label: "Reformulación (repaso días 9 y 13): Genitiv-Präp., FVG, compuestos, trennbar, irgend-", minutes: 15 },
        { app: "C1.html?set=tema%3A%20derecho", label: "Vocabulario: tema derecho", minutes: 10 },
        { app: "mundliche.html?level=C1&teil=vortrag", label: "Mündliche (Teil 1): Vortrag", minutes: 10 },
        { app: "mundliche.html?level=C1&teil=diskussion", label: "Mündliche (Teil 2): Diskussion sobre el tema de tu Vortrag", minutes: 10 },
        { app: "chat-voz.html", label: "Comprensión auditiva: chat de voz C1 — intenta entender sin leer el texto", minutes: 15 },
        { app: "lectura veloz.html?modo=mitexto&level=C1&lista=tema%3A%20derecho", label: "Lectura extensiva: ✨ Generar texto C1 con la lista «tema: derecho» — léelo entero sin diccionario y responde las preguntas", minutes: 15 }
      ]
    },
    {
      day: 17, week: 3,
      focus: "Integración: matización (evidencialidad, modales, partículas) + carta formal",
      tasks: [
        { app: "chat-reformulaciones.html?rule=c1-07,c1-24,c1-23", label: "Reformulación (repaso día 10): evidencialidad, modales subjetivos, partículas", minutes: 10 },
        { app: "gramatica.html#C1", label: "Gramática: 🔁 repasa las reglas pendientes (SRS)", minutes: 10 },
        { app: "C1.html?set=conectores", label: "Vocabulario: conectores", minutes: 10 },
        { app: "escritura.html?level=C1&tipo=carta-formal", label: "Escritura (Teil 2): Carta formal — registro formal: FVG + preposiciones de genitivo", minutes: 25 },
        { app: "lectura veloz.html?level=C1", label: "Lectura: Comprensión C1 (Leseverstehen)", minutes: 15 },
        { app: "lectura veloz.html?modo=mitexto&level=C1&lista=conectores", label: "Lectura extensiva: ✨ Generar texto C1 con la lista «conectores» — léelo entero sin diccionario y responde las preguntas", minutes: 15 }
      ]
    },
    {
      day: 18, week: 3,
      focus: "Integración: da/wobei + indem + Stellungnahme completa",
      tasks: [
        { app: "chat-reformulaciones.html?rule=c1-12,c1-13", label: "Reformulación (repaso día 11): da/wobei + indem", minutes: 10 },
        { app: "C1.html?set=tema%3A%20trabajo", label: "Vocabulario: tema trabajo", minutes: 10 },
        { app: "escritura.html?level=C1&tipo=stellungnahme", label: "Escritura (Teil 1): Stellungnahme — incluye Nominalstil, Konjunktiv I, una preposición de genitivo y un conector de dos partes", minutes: 30 },
        { app: "kasus.html?nivel=b2&relleno=adjetivo&modo=escribir", label: "Base B2: declinación de adjetivos (modo escribir)", minutes: 10 },
        { app: "lectura veloz.html?modo=mitexto&level=C1&lista=tema%3A%20trabajo", label: "Lectura extensiva: ✨ Generar texto C1 con la lista «tema: trabajo» — léelo entero sin diccionario y responde las preguntas", minutes: 15 }
      ]
    },
    {
      day: 19, week: 3,
      focus: "Integración: inversión + es + Vortrag y Diskussion encadenados",
      tasks: [
        { app: "chat-reformulaciones.html?rule=c1-16,c1-17", label: "Reformulación (repaso día 12): inversión estilística + es", minutes: 10 },
        { app: "gramatica.html#C1", label: "Gramática: 🔁 repasa las reglas pendientes (SRS)", minutes: 10 },
        { app: "C1.html?set=redemittel", label: "Vocabulario: Redemittel", minutes: 10 },
        { app: "mundliche.html?level=C1&teil=vortrag", label: "Mündliche (Teil 1): Vortrag — abre con una inversión enfática y estructura con Konnektoren", minutes: 10 },
        { app: "mundliche.html?level=C1&teil=diskussion", label: "Mündliche (Teil 2): Diskussion sobre el tema de tu Vortrag", minutes: 10 },
        { app: "lectura veloz.html?level=C1", label: "Lectura: Comprensión C1 (Leseverstehen)", minutes: 15 },
        { app: "lectura veloz.html?modo=mitexto&level=C1&lista=redemittel", label: "Lectura extensiva: ✨ Generar texto C1 con la lista «redemittel» — léelo entero sin diccionario y responde las preguntas", minutes: 15 }
      ]
    },
    {
      day: 20, week: 3,
      focus: "Integración: formación de palabras + bloque Nominalstil / Indirekte Rede + Stellungnahme en dos versiones",
      tasks: [
        { app: "chat-reformulaciones.html?rule=c1-09,c1-10,c1-11,c1-18,c1-20", label: "Reformulación (repaso día 13 + bloque clave): compuestos, trennbar, irgend-, Nominalstil, Indirekte Rede", minutes: 15 },
        { app: "C1.html?set=tema%3A%20salud", label: "Vocabulario: tema salud", minutes: 10 },
        { app: "escritura.html?level=C1&tipo=stellungnahme", label: "Escritura (Teil 1): Stellungnahme — escribe, lee la corrección y envía una 2.ª versión mejorada del mismo texto", minutes: 35 },
        { app: "chat-voz.html", label: "Comprensión auditiva: chat de voz C1 — intenta entender sin leer el texto", minutes: 15 },
        { app: "lectura veloz.html?modo=mitexto&level=C1&lista=tema%3A%20salud", label: "Lectura extensiva: ✨ Generar texto C1 con la lista «tema: salud» — léelo entero sin diccionario y responde las preguntas", minutes: 15 }
      ]
    },
    {
      day: 21, week: 3,
      focus: "Recuperación: sin reglas nuevas",
      tasks: [
        { app: "gramatica.html#C1", label: "Gramática: 🔁 repasa las reglas con fallos del Examen del día 14 (SRS)", minutes: 10 },
        { app: "chat-reformulaciones.html?rule=c1-21,c1-22,c1-24", label: "Reformulación: Genitiv-Präp., Konnektoren, modales subjetivos", minutes: 10 },
        { app: "lectura veloz.html?level=C1", label: "Recuperación: haz hoy las tareas de los días 15–20 que se quedaron sin abrir (punto gris en el calendario); si vas al día, una Comprensión C1 extra", minutes: 20 },
        { app: "lectura veloz.html?modo=mitexto&level=C1", label: "Lectura extensiva: ✨ Generar texto C1 (tema automático) — léelo entero sin diccionario y responde las preguntas", minutes: 15 }
      ]
    },
    // Semana 4 (días 22-30): formato Goethe C1, simulacros y refuerzo de puntos débiles
    {
      day: 22, week: 4,
      focus: "Formato de examen: Lesen completo + Sprechen en Modo examen",
      tasks: [
        { app: "lectura veloz.html?level=C1", label: "Lectura en formato examen: haz los Teile 1, 2 y 3 seguidos", minutes: 30 },
        { app: "C1.html?set=redemittel", label: "Vocabulario: Redemittel — repásalos antes del oral", minutes: 10 },
        { app: "mundliche.html?level=C1&teil=vortrag", label: "Mündliche (Teil 1): Vortrag con 📝 Modo examen — al final, revisa en la evaluación qué Redemittel usaste", minutes: 10 },
        { app: "mundliche.html?level=C1&teil=diskussion", label: "Mündliche (Teil 2): Diskussion con 📝 Modo examen", minutes: 10 },
        { app: "chat-reformulaciones.html?rule=c1-18,c1-19,c1-21", label: "Reformulación: Nominalstil, Präpositionalgruppe, Genitiv-Präp.", minutes: 10 },
        { app: "lectura veloz.html?modo=mitexto&level=C1&lista=redemittel", label: "Lectura extensiva: ✨ Generar texto C1 con la lista «redemittel» — léelo entero sin diccionario y responde las preguntas", minutes: 15 }
      ]
    },
    {
      day: 23, week: 4,
      focus: "Simulacro Schreiben: Teil 1 + Teil 2 cronometrados (80 min)",
      tasks: [
        { app: "escritura.html?level=C1&tipo=stellungnahme", label: "Simulacro Schreiben Teil 1: Stellungnahme (55 min con timer.html, sin diccionario)", minutes: 55 },
        { app: "escritura.html?level=C1&tipo=carta-formal", label: "Simulacro Schreiben Teil 2: Carta formal (25 min con timer.html) — anota tus 3 errores más repetidos", minutes: 25 },
        { app: "lectura veloz.html?modo=mitexto&level=C1", label: "Lectura extensiva: ✨ Generar texto C1 (tema automático) — léelo entero sin diccionario y responde las preguntas", minutes: 15 }
      ]
    },
    {
      day: 24, week: 4,
      focus: "Puntos débiles: reglas de la argumentación + comprensión",
      tasks: [
        { app: "chat-reformulaciones.html?rule=c1-20,c1-22,c1-23,c1-24", label: "Reformulación: Indirekte Rede, Konnektoren, partículas, modales subjetivos", minutes: 15 },
        { app: "gramatica.html#C1", label: "Gramática: 🔁 repasa las reglas pendientes (SRS)", minutes: 10 },
        { app: "C1.html?set=tema%3A%20identidad", label: "Vocabulario: tema identidad", minutes: 10 },
        { app: "chat-voz.html", label: "Comprensión auditiva: chat de voz C1 — intenta entender sin leer el texto", minutes: 15 },
        { app: "lectura veloz.html?level=C1", label: "Lectura: Comprensión C1 (Leseverstehen)", minutes: 15 },
        { app: "lectura veloz.html?modo=mitexto&level=C1&lista=tema%3A%20identidad", label: "Lectura extensiva: ✨ Generar texto C1 con la lista «tema: identidad» — léelo entero sin diccionario y responde las preguntas", minutes: 15 }
      ]
    },
    {
      day: 25, week: 4,
      focus: "Simulacro Sprechen completo",
      tasks: [
        { app: "mundliche.html?level=C1&teil=vortrag", label: "Simulacro oral: 🎓 Simulacro completo con 📝 Modo examen", minutes: 25 },
        { app: "chat-reformulaciones.html?rule=c1-01,c1-02,c1-03,c1-04", label: "Reformulación: alternativas a la pasiva + Partizipialattribut", minutes: 10 },
        { app: "C1.html?set=verbos-prep", label: "Vocabulario: verbos con preposición", minutes: 10 },
        { app: "gramatica.html#C1", label: "Gramática: 🔁 repasa las reglas pendientes (SRS)", minutes: 10 },
        { app: "kasus.html?nivel=b2&relleno=adjetivo&modo=escribir", label: "Base B2: declinación de adjetivos (modo escribir)", minutes: 10 },
        { app: "lectura veloz.html?modo=mitexto&level=C1&lista=verbos-prep", label: "Lectura extensiva: ✨ Generar texto C1 con la lista «verbos-prep» — léelo entero sin diccionario y responde las preguntas", minutes: 15 }
      ]
    },
    {
      day: 26, week: 4,
      focus: "Escritura dirigida a los errores del simulacro",
      tasks: [
        { app: "escritura.html?level=C1&tipo=stellungnahme", label: "Escritura (Teil 1): Stellungnahme — revisa antes de enviar tus 3 errores del día 23", minutes: 35 },
        { app: "C1.html?set=nomen-verb", label: "Vocabulario: Nomen-Verb-Verbindungen", minutes: 10 },
        { app: "lectura veloz.html?level=C1", label: "Lectura: Comprensión C1 (Leseverstehen)", minutes: 20 },
        { app: "lectura veloz.html?modo=mitexto&level=C1&lista=nomen-verb", label: "Lectura extensiva: ✨ Generar texto C1 con la lista «nomen-verb» — léelo entero sin diccionario y responde las preguntas", minutes: 15 }
      ]
    },
    {
      day: 27, week: 4,
      focus: "Control 3: examen de gramática + oral",
      tasks: [
        { app: "gramatica.html#C1", label: "Control: 📝 Examen C1 — compara con el día 14", minutes: 15 },
        { app: "chat-reformulaciones.html?rule=c1-05,c1-06,c1-07,c1-08", label: "Reformulación: Irrealis, Ersatzinfinitiv, evidencialidad, Aufforderungen", minutes: 10 },
        { app: "C1.html?set=expresiones", label: "Vocabulario: expresiones", minutes: 10 },
        { app: "mundliche.html?level=C1&teil=vortrag", label: "Mündliche (Teil 1): Vortrag", minutes: 10 },
        { app: "mundliche.html?level=C1&teil=diskussion", label: "Mündliche (Teil 2): Diskussion sobre el tema de tu Vortrag", minutes: 10 },
        { app: "chat-voz.html", label: "Comprensión auditiva: chat de voz C1 — intenta entender sin leer el texto", minutes: 15 },
        { app: "lectura veloz.html?modo=mitexto&level=C1&lista=expresiones", label: "Lectura extensiva: ✨ Generar texto C1 con la lista «expresiones» — léelo entero sin diccionario y responde las preguntas", minutes: 15 }
      ]
    },
    {
      day: 28, week: 4,
      focus: "Refuerzo final de puntos débiles",
      tasks: [
        { app: "chat-reformulaciones.html", label: "Reformulación: elige las reglas C1 con peor resultado en el examen del día 27", minutes: 15 },
        { app: "escritura.html?level=C1&tipo=carta-formal", label: "Escritura (Teil 2): Carta formal", minutes: 25 },
        { app: "C1.html?set=conectores", label: "Vocabulario: conectores", minutes: 10 },
        { app: "lectura veloz.html?level=C1", label: "Lectura: Comprensión C1 (Leseverstehen)", minutes: 20 },
        { app: "lectura veloz.html?modo=mitexto&level=C1&lista=conectores", label: "Lectura extensiva: ✨ Generar texto C1 con la lista «conectores» — léelo entero sin diccionario y responde las preguntas", minutes: 15 }
      ]
    },
    {
      day: 29, week: 4,
      focus: "Simulacro final (1/2): Lesen + Schreiben Teil 1",
      tasks: [
        { app: "lectura veloz.html?level=C1", label: "Simulacro Lesen: Teile 1, 2 y 3 seguidos, sin pausas", minutes: 30 },
        { app: "escritura.html?level=C1&tipo=stellungnahme", label: "Simulacro Schreiben Teil 1: Stellungnahme (55 min con timer.html, sin diccionario) — compara la nota con el día 3", minutes: 55 },
        { app: "lectura veloz.html?modo=mitexto&level=C1", label: "Lectura extensiva: ✨ Generar texto C1 (tema automático) — léelo entero sin diccionario y responde las preguntas", minutes: 15 }
      ]
    },
    {
      day: 30, week: 4,
      focus: "Simulacro final (2/2): Sprechen + Schreiben Teil 2 + gramática — compara con los días 2 y 3",
      tasks: [
        { app: "mundliche.html?level=C1&teil=vortrag", label: "Simulacro final oral: 🎓 Simulacro completo con 📝 Modo examen — compara con el día 2", minutes: 25 },
        { app: "escritura.html?level=C1&tipo=carta-formal", label: "Simulacro Schreiben Teil 2: Carta formal (25 min con timer.html)", minutes: 25 },
        { app: "gramatica.html#C1", label: "Control final: 📝 Examen C1 — compara con los días 14 y 27", minutes: 15 },
        { app: "lectura veloz.html?modo=mitexto&level=C1", label: "Lectura extensiva: ✨ Generar texto C1 (tema automático) — léelo entero sin diccionario y responde las preguntas", minutes: 15 }
      ]
    }
  ],

  c2: [
    // Semana 1: Matices léxicos
    {
      day: 1, week: 1,
      focus: "Sinónimos con matices: precisión léxica",
      tasks: [
        { app: "C2.html", label: "Vocabulario: sinónimos de alta precisión", minutes: 20 },
        { app: "chat-voz.html", label: "Conversación: elegir la palabra exacta", minutes: 15 }
      ]
    },
    {
      day: 2, week: 1,
      focus: "Registro neutro, culto y coloquial",
      tasks: [
        { app: "C2.html", label: "Vocabulario: variedad de registro C2", minutes: 20 },
        { app: "chat-reformulaciones.html", label: "Reformulación: cambio de registro", minutes: 15 }
      ]
    },
    {
      day: 3, week: 1,
      focus: "Formación de palabras: composición nominal",
      tasks: [
        { app: "gramatica.html", label: "Gramática: Komposita y formación de palabras", minutes: 15 },
        { app: "C2.html", label: "Vocabulario: palabras compuestas C2", minutes: 20 }
      ]
    },
    {
      day: 4, week: 1,
      focus: "Sufijos y prefijos derivativos",
      tasks: [
        { app: "gramatica.html", label: "Gramática: derivación léxica en alemán", minutes: 15 },
        { app: "C2.html", label: "Vocabulario: derivaciones frecuentes", minutes: 15 }
      ]
    },
    {
      day: 5, week: 1,
      focus: "Eufemismos, ironía y doble sentido",
      tasks: [
        { app: "C2.html", label: "Vocabulario: lenguaje figurado C2", minutes: 20 },
        { app: "chat-voz.html", label: "Conversación: ironía en contexto", minutes: 15 }
      ]
    },
    {
      day: 6, week: 1,
      focus: "Tecnicismos: derecho y política",
      tasks: [
        { app: "C2.html", label: "Vocabulario: léxico jurídico-político", minutes: 20 },
        { app: "chat-reformulaciones.html", label: "Reformulación: texto jurídico", minutes: 15 }
      ]
    },
    {
      day: 7, week: 1,
      focus: "Repaso matices léxicos semana 1",
      tasks: [
        { app: "C2.html", label: "Repaso vocabulario semana 1", minutes: 20 },
        { app: "corrector.html", label: "Corrección: texto con precisión léxica", minutes: 15 }
      ]
    },
    // Semana 2: Textos literarios
    {
      day: 8, week: 2,
      focus: "Análisis de un poema alemán",
      tasks: [
        { app: "lectura veloz.html", label: "Lectura: poema alemán clásico", minutes: 15 },
        { app: "C2.html", label: "Vocabulario: poética y análisis literario", minutes: 15 }
      ]
    },
    {
      day: 9, week: 2,
      focus: "Narrativa breve: Kurzgeschichte",
      tasks: [
        { app: "lectura veloz.html", label: "Lectura RSVP: cuento corto alemán", minutes: 20 },
        { app: "C2.html", label: "Vocabulario: narración literaria", minutes: 15 }
      ]
    },
    {
      day: 10, week: 2,
      focus: "Recursos estilísticos: metáfora y metonimia",
      tasks: [
        { app: "gramatica.html", label: "Gramática: figuras retóricas en alemán", minutes: 10 },
        { app: "chat-reformulaciones.html", label: "Reformulación: lenguaje figurado C2", minutes: 20 },
        { app: "C2.html", label: "Vocabulario: figuras estilísticas", minutes: 10 }
      ]
    },
    {
      day: 11, week: 2,
      focus: "Escribir un comentario literario",
      tasks: [
        { app: "corrector.html", label: "Corrección: comentario literario C2", minutes: 25 },
        { app: "C2.html", label: "Vocabulario: crítica literaria", minutes: 10 }
      ]
    },
    {
      day: 12, week: 2,
      focus: "Texto dramático y diálogo literario",
      tasks: [
        { app: "lectura veloz.html", label: "Lectura: fragmento de obra teatral", minutes: 15 },
        { app: "chat-voz.html", label: "Conversación: dramatización y análisis", minutes: 20 }
      ]
    },
    {
      day: 13, week: 2,
      focus: "Literatura contemporánea alemana",
      tasks: [
        { app: "C2.html", label: "Vocabulario: autores y corrientes C2", minutes: 15 },
        { app: "chat-voz.html", label: "Conversación: análisis de obra literaria", minutes: 20 }
      ]
    },
    {
      day: 14, week: 2,
      focus: "Repaso textos literarios semana 2",
      tasks: [
        { app: "C2.html", label: "Repaso vocabulario semana 2", minutes: 20 },
        { app: "corrector.html", label: "Corrección: ensayo literario C2", minutes: 15 }
      ]
    },
    // Semana 3: Producción libre
    {
      day: 15, week: 3,
      focus: "Redacción libre: columna de opinión",
      tasks: [
        { app: "corrector.html", label: "Corrección: columna de opinión C2", minutes: 25 },
        { app: "C2.html", label: "Vocabulario: periodismo de opinión", minutes: 10 }
      ]
    },
    {
      day: 16, week: 3,
      focus: "Debate espontáneo sobre tema complejo",
      tasks: [
        { app: "chat-voz.html", label: "Debate: inteligencia artificial y sociedad", minutes: 20 },
        { app: "C2.html", label: "Vocabulario: filosofía de la tecnología", minutes: 15 }
      ]
    },
    {
      day: 17, week: 3,
      focus: "Reformulación estilística de textos",
      tasks: [
        { app: "chat-reformulaciones.html", label: "Reformulación: estilo elevado C2", minutes: 20 },
        { app: "C2.html", label: "Vocabulario: estilo culto y literario", minutes: 15 }
      ]
    },
    {
      day: 18, week: 3,
      focus: "Argumentación filosófica oral",
      tasks: [
        { app: "chat-voz.html", label: "Monólogo filosófico C2", minutes: 20 },
        { app: "C2.html", label: "Vocabulario: filosofía y pensamiento", minutes: 15 }
      ]
    },
    {
      day: 19, week: 3,
      focus: "Escritura creativa: microrrelato",
      tasks: [
        { app: "corrector.html", label: "Corrección: microrrelato en alemán", minutes: 25 },
        { app: "C2.html", label: "Vocabulario: narrativa creativa", minutes: 10 }
      ]
    },
    {
      day: 20, week: 3,
      focus: "Análisis de un discurso político",
      tasks: [
        { app: "lectura veloz.html", label: "Lectura: fragmento de discurso C2", minutes: 15 },
        { app: "chat-reformulaciones.html", label: "Reformulación: retórica política", minutes: 20 }
      ]
    },
    {
      day: 21, week: 3,
      focus: "Repaso producción libre semana 3",
      tasks: [
        { app: "C2.html", label: "Repaso vocabulario semana 3", minutes: 20 },
        { app: "chat-voz.html", label: "Conversación libre C2", minutes: 15 }
      ]
    },
    // Semana 4: Evaluación final
    {
      day: 22, week: 4,
      focus: "Evaluación: comprensión lectora avanzada",
      tasks: [
        { app: "lectura veloz.html", label: "Lectura RSVP: texto complejo C2", minutes: 20 },
        { app: "C2.html", label: "Vocabulario del texto", minutes: 15 }
      ]
    },
    {
      day: 23, week: 4,
      focus: "Evaluación: producción escrita de nivel nativo",
      tasks: [
        { app: "corrector.html", label: "Corrección: ensayo de nivel nativo C2", minutes: 25 },
        { app: "C2.html", label: "Vocabulario de repaso", minutes: 10 }
      ]
    },
    {
      day: 24, week: 4,
      focus: "Evaluación: comprensión oral de nivel nativo",
      tasks: [
        { app: "chat-voz.html", label: "Conversación: temática libre avanzada C2", minutes: 25 },
        { app: "C2.html", label: "Vocabulario para la evaluación", minutes: 10 }
      ]
    },
    {
      day: 25, week: 4,
      focus: "Reformulación y paráfrasis de nivel C2",
      tasks: [
        { app: "chat-reformulaciones.html", label: "Reformulación: maestría lingüística C2", minutes: 20 },
        { app: "C2.html", label: "Vocabulario complementario", minutes: 15 }
      ]
    },
    {
      day: 26, week: 4,
      focus: "Repaso gramática avanzada C2",
      tasks: [
        { app: "gramatica.html", label: "Repaso gramática C2 completa", minutes: 20 },
        { app: "kasus.html?nivel=c2", label: "Práctica de casos en contexto C2", minutes: 15 }
      ]
    },
    {
      day: 27, week: 4,
      focus: "Debate final: ética, sociedad y futuro",
      tasks: [
        { app: "chat-voz.html", label: "Gran debate C2: temas filosóficos", minutes: 25 },
        { app: "C2.html", label: "Vocabulario: síntesis final", minutes: 10 }
      ]
    },
    {
      day: 28, week: 4,
      focus: "Corrección de producción propia",
      tasks: [
        { app: "corrector.html", label: "Corrección: texto de producción libre C2", minutes: 25 },
        { app: "C2.html", label: "Vocabulario repaso final", minutes: 10 }
      ]
    },
    {
      day: 29, week: 4,
      focus: "Repaso integral C2",
      tasks: [
        { app: "C2.html", label: "Vocabulario completo C2", minutes: 20 },
        { app: "chat-reformulaciones.html", label: "Reformulación: repaso final C2", minutes: 15 }
      ]
    },
    {
      day: 30, week: 4,
      focus: "Evaluación final C2",
      tasks: [
        { app: "chat-voz.html", label: "Evaluación oral C2: maestría en alemán", minutes: 20 },
        { app: "corrector.html", label: "Texto de evaluación final C2", minutes: 15 }
      ]
    }
  ]
};
