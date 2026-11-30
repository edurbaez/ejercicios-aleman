window.GRAMMAR_DATA = window.GRAMMAR_DATA || {};
window.GRAMMAR_DATA.A1 = [
    {
      id: 'a1-01',
      titulo: 'Artículos definidos',
      subtitulo: 'der, die, das',
      regla_base: 'Cada sustantivo tiene un género gramatical fijo: der (masculino), die (femenino), das (neutro). En plural todos usan die, sin excepción.',
      tabla: { headers: ['', 'Masc.', 'Fem.', 'Neutro', 'Plural'], rows: [['Nominativo', 'der', 'die', 'das', 'die']] },
      excepciones: 'El género no sigue la biología: das Mädchen es neutro. Patrones fiables: -ung/-heit/-keit → die; -chen/-lein → das; infinitivos sustantivados → das.',
      explicacion: 'En alemán cada sustantivo tiene un género gramatical: masculino (der), femenino (die) o neutro (das). El género no siempre sigue una lógica natural — "das Mädchen" (la muchacha) es neutro aunque se refiere a una persona femenina — y debe aprenderse junto con cada palabra nueva. En plural todos los géneros usan "die", sin excepción. Algunos patrones ayudan: las palabras terminadas en -ung, -heit, -keit, -schaft son casi siempre femeninas; las terminadas en -chen o -lein son siempre neutras; los infinitivos nominalizados son siempre neutros (das Essen, das Lernen).',
      ejemplos: [
        { de: 'der Mann', es: 'el hombre (masc.)' },
        { de: 'die Frau', es: 'la mujer (fem.)' },
        { de: 'das Kind', es: 'el niño (neutro)' },
        { de: 'die Kinder', es: 'los niños (plural → siempre die)' }
      ],
      tip: 'Aprende siempre el artículo junto con el sustantivo: no "Tisch", sino "der Tisch". Memorizarlos por separado es mucho más difícil y te costará errores de declinación más adelante.'
    },
    {
      id: 'a1-02',
      titulo: 'Pronombres personales',
      subtitulo: 'ich, du, er/sie/es…',
      regla_base: 'El pronombre sujeto es obligatorio en alemán. Sie (mayúscula) = usted o ustedes (formal); sie (minúscula) = ella o ellos/ellas — el contexto y la conjugación lo distinguen. ihr = ustedes cuando se tutea (amigos, familia).',
      tabla: { headers: ['Singular', '', 'Plural', ''], rows: [['ich', 'yo', 'wir', 'nosotros'], ['du', 'tú', 'ihr', 'ustedes (informal)'], ['er/sie/es', 'él/ella/(neutro)', 'sie / Sie', 'ellos(as) / usted(es)']] },
      excepciones: '"sie" minúscula puede ser ella o ellos; solo el contexto aclara cuál. Con Sie formal el verbo va siempre en forma de ellos (kommen, nicht kommt). En español "ustedes" sirve para todo; en alemán se elige: ihr (a varias personas que tuteas) o Sie (a varias personas que tratas de usted).',
      explicacion: 'Los pronombres personales alemanes son: ich (yo), du (tú), er (él), sie (ella), es (él/ella/eso, para sustantivos neutros), wir (nosotros), ihr (ustedes, a personas que tuteas), sie (ellos/ellas) y Sie (usted o ustedes, formal). La forma "Sie" formal se escribe siempre con mayúscula para distinguirla de "sie" (ella/ellos). En alemán el pronombre sujeto es obligatorio, a diferencia del español donde puede omitirse. La elección entre "du" y "Sie" depende del contexto social: con desconocidos adultos se usa "Sie"; con amigos, familia y niños se usa "du".',
      ejemplos: [
        { de: 'Ich bin müde.', es: 'Yo estoy cansado.' },
        { de: 'Er kommt aus Venezuela.', es: 'Él es de Venezuela.' },
        { de: 'Wir lernen Deutsch.', es: 'Nosotros aprendemos alemán.' },
        { de: 'Sie ist Lehrerin. / Sie sind Lehrer.', es: 'Ella es profesora. / Ellos son profesores (o: usted es profesor).' }
      ],
      tip: '"sie" (minúscula) puede significar "ella" o "ellos/as"; solo el contexto y la conjugación del verbo aclaran cuál es: sie ist = ella es, sie sind = ellos son. "Sie" (mayúscula) en medio de frase es siempre el tratamiento formal de respeto.'
    },
    {
      id: 'a1-03',
      titulo: 'Verbos sein y haben',
      subtitulo: 'ser/estar y tener en presente',
      regla_base: 'Sein y haben son completamente irregulares. Además de su significado propio, son los auxiliares que forman el Perfekt (a1-25).',
      tabla: { headers: ['', 'sein', 'haben'], rows: [['ich', 'bin', 'habe'], ['du', 'bist', 'hast'], ['er/sie/es', 'ist', 'hat'], ['wir', 'sind', 'haben'], ['ihr', 'seid', 'habt'], ['sie/Sie', 'sind', 'haben']] },
      excepciones: 'Ojo con los calcos del español: la edad va con sein (Ich bin 25 Jahre alt, no *Ich habe 25 Jahre) y el frío o el calor con "mir ist" (Mir ist kalt, no *Ich habe kalt). Hunger, Durst y Angst haben sí coinciden con el "tener" del español.',
      explicacion: '"Sein" (ser/estar) y "haben" (tener) son los dos verbos más importantes del alemán y ambos son completamente irregulares. No solo se usan para expresar identidad, estado y posesión, sino también como verbos auxiliares para formar el Perfekt, el pasado de la conversación. La distinción española ser/estar no existe en alemán: "sein" cubre ambos significados según el contexto. Hay que memorizar toda la conjugación de los dos verbos antes de avanzar.',
      ejemplos: [
        { de: 'Ich bin / du bist / er ist', es: 'soy-estoy / eres-estás / es-está' },
        { de: 'wir sind / ihr seid / sie sind', es: 'somos / son (ustedes) / son (ellos)' },
        { de: 'Ich habe / du hast / er hat', es: 'tengo / tienes / tiene' },
        { de: 'Ich bin 30 Jahre alt.', es: 'Tengo 30 años. (edad → sein)' }
      ],
      tip: 'Practica estas conjugaciones hasta que salgan automáticas. Las necesitarás para construir casi cualquier frase en alemán y para el Perfekt, que aprenderás después.'
    },
    {
      id: 'a1-04',
      titulo: 'Presente verbos regulares',
      subtitulo: 'terminaciones -e, -st, -t, -en, -t, -en',
      regla_base: 'Raíz (infinitivo sin -en) + terminación según el pronombre: ich -e · du -st · er/sie/es -t · wir -en · ihr -t · sie -en.',
      tabla: { headers: ['Pronombre', 'Terminación', 'lernen'], rows: [['ich', '-e', 'lerne'], ['du', '-st', 'lernst'], ['er/sie/es', '-t', 'lernt'], ['wir', '-en', 'lernen'], ['ihr', '-t', 'lernt'], ['sie/Sie', '-en', 'lernen']] },
      excepciones: 'Si la raíz termina en -t/-d (arbeiten, finden) o en consonante + m/n (rechnen, öffnen, atmen, regnen), se inserta -e-: du arbeitest, er arbeitet, du rechnest, es regnet. Si termina en -s/-ß/-z (reisen, heißen, tanzen), du solo añade -t: du reist, du heißt.',
      explicacion: 'Los verbos regulares alemanes siguen un patrón fijo: se quita la terminación "-en" del infinitivo para obtener la raíz (lernen → lern-) y se añaden las terminaciones -e / -st / -t / -en / -t / -en para ich/du/er/wir/ihr/sie respectivamente. Este sistema es muy regular comparado con el español. Hay dos ajustes fonéticos importantes: si la raíz termina en -t/-d (arbeiten, reden) o en consonante + m/n (rechnen, öffnen), se inserta una -e- antes de -st y -t para facilitar la pronunciación (du arbeitest, er arbeitet, es regnet). Si la raíz termina en -s/-ß/-z, la forma "du" solo añade -t en vez de -st (reisen → du reist; heißen → du heißt).',
      ejemplos: [
        { de: 'ich lerne / du lernst', es: 'aprendo / aprendes' },
        { de: 'er lernt / wir lernen', es: 'aprende / aprendemos' },
        { de: 'Wie heißt du? — Ich heiße Ana.', es: '¿Cómo te llamas? — Me llamo Ana. (raíz en -ß → du heißt)' },
        { de: 'du arbeitest / er arbeitet', es: 'trabajas / trabaja (raíz en -t)' }
      ],
      tip: 'La forma "ich" siempre termina en -e (lerne, spiele, kaufe). La forma "er/sie/es" siempre termina en -t (lernt, spielt, kauft). Estas dos son las más frecuentes y son totalmente regulares.'
    },
    {
      id: 'a1-05',
      titulo: 'Negación: nicht y kein',
      subtitulo: 'cuándo usar cada uno',
      regla_base: 'nicht niega verbos, adjetivos y sustantivos con artículo definido/posesivo. kein niega sustantivos que llevarían ein o que van sin artículo.',
      excepciones: 'kein se declina exactamente igual que ein: kein (masc./neutro Nom.), keine (fem. y plural), keinen (masc. Akk.); en dativo keinem / keiner / keinen.',
      explicacion: '"Nicht" niega verbos, adjetivos, adverbios, y sustantivos que van con artículo definido (der/die/das) o con pronombre posesivo (mein, dein…). "Kein/keine/kein" niega sustantivos que llevarían artículo indefinido (ein/eine) o que van sin artículo. Posición de "nicht": si niega toda la frase, va al final (Ich komme heute nicht; Ich mag den Film nicht); en cambio va delante de adjetivos, adverbios de modo y complementos con preposición (nicht gut, nicht gern, nicht nach Berlin). "Kein" sigue exactamente la misma declinación que "ein" y debe concordar con el género y el caso del sustantivo.',
      ejemplos: [
        { de: 'Ich komme heute nicht.', es: 'Hoy no vengo. (nicht al final)' },
        { de: 'Das ist nicht gut.', es: 'Eso no está bien. (nicht + adjetivo)' },
        { de: 'Ich habe kein Auto.', es: 'No tengo carro.' },
        { de: 'Sie trinkt keinen Kaffee.', es: 'Ella no toma café. (masc. acus. → keinen)' }
      ],
      tip: 'Regla rápida: ¿podrías poner "un/una" o nada delante del sustantivo en positivo? → usa kein. ¿Niegas el verbo, un adjetivo o un sustantivo con "el/la"? → usa nicht. Y nunca pongas nicht delante del verbo conjugado como en español (*Ich nicht komme).'
    },
    {
      id: 'a1-06',
      titulo: 'Acusativo básico',
      subtitulo: 'cambio del artículo masculino (der → den)',
      regla_base: 'El acusativo marca el objeto directo (¿qué? / ¿a quién?). Solo el artículo masculino cambia: der→den, ein→einen. Femenino, neutro y plural son idénticos al nominativo.',
      tabla: { headers: ['', 'Masc.', 'Fem.', 'Neutro', 'Plural'], rows: [['Nominativo', 'der / ein', 'die / eine', 'das / ein', 'die / —'], ['Acusativo', 'den / einen', 'die / eine', 'das / ein', 'die / —']] },
      excepciones: 'El pronombre también cambia: er (nom.) → ihn (acus.). Pero sie (ella) y es permanecen igual en ambos casos.',
      explicacion: 'El acusativo es el caso del objeto directo, es decir, la persona o cosa que recibe directamente la acción del verbo (¿a quién? / ¿qué?). En alemán solo el artículo masculino cambia de forma visible en acusativo: "der" se convierte en "den" y "ein" en "einen". Los artículos femenino, neutro y plural son idénticos en nominativo y acusativo. Este cambio afecta también a los pronombres personales: er (nom.) → ihn (acus.), sie/es permanecen igual.',
      ejemplos: [
        { de: 'Ich sehe den Mann.', es: 'Veo al hombre. (der → den)' },
        { de: 'Ich kaufe einen Apfel.', es: 'Compro una manzana. (ein → einen)' },
        { de: 'Sie liest die Zeitung.', es: 'Ella lee el periódico. (fem. sin cambio)' },
        { de: 'Er hat das Buch.', es: 'Él tiene el libro. (neutro sin cambio)' }
      ],
      tip: '"den" es la señal visual del acusativo masculino. Si ves "den" en una frase, ese sustantivo es el objeto directo y es masculino. Con femenino, neutro y plural el artículo es idéntico al nominativo — el caso lo determina el contexto.'
    },
    {
      id: 'a1-07',
      titulo: 'W-Fragen',
      subtitulo: 'palabras interrogativas',
      regla_base: 'Estructura: [W-Wort] + [verbo] + [sujeto] + [resto]. Casi todas las palabras interrogativas empiezan con W.',
      tabla: { headers: ['Pregunta', 'Significado'], rows: [['wer', 'quién'], ['was', 'qué'], ['wo', 'dónde (posición)'], ['wohin', 'adónde (dirección)'], ['woher', 'de dónde'], ['wann', 'cuándo'], ['wie', 'cómo'], ['warum', 'por qué'], ['wie viel/viele', 'cuánto/cuántos']] },
      excepciones: 'No confundas wo (posición), wohin (dirección) y woher (origen). wer cambia según el caso: wen (Akk., ¿a quién?) y wem (Dat., ¿a quién? / ¿con quién?). Las preguntas de sí/no no llevan W-Wort: el verbo va en posición 1 (a1-27).',
      explicacion: 'Las W-Fragen son preguntas abiertas que comienzan con una palabra interrogativa (casi todas empiezan con W en alemán). La estructura es: [W-Wort] + [verbo conjugado] + [sujeto si no es la propia W-palabra] + [resto]. Las principales son: wer (quién), was (qué), wo (dónde), wann (cuándo), wie (cómo), warum (por qué), woher (de dónde), wohin (hacia dónde), wie viel (cuánto), wie viele (cuántos). "Wer" cambia igual que el artículo definido masculino: wen (acus.), wem (dat.). La entonación de las W-Fragen baja al final.',
      ejemplos: [
        { de: 'Wer ist das?', es: '¿Quién es ese?' },
        { de: 'Wo wohnst du?', es: '¿Dónde vives?' },
        { de: 'Warum lernst du Deutsch?', es: '¿Por qué aprendes alemán?' },
        { de: 'Wie heißt du?', es: '¿Cómo te llamas?' }
      ],
      tip: 'No confundas "wo" (¿dónde?/posición estática), "woher" (¿de dónde?/origen) y "wohin" (¿adónde?/dirección). La distinción posición/movimiento es fundamental en alemán.'
    },
    {
      id: 'a1-08',
      titulo: 'Orden de palabras',
      subtitulo: 'el verbo siempre en posición 2',
      regla_base: 'El verbo conjugado ocupa siempre la posición 2 (V2) en frases declarativas, sin importar qué elemento vaya en primera posición. Si el sujeto no abre la frase, se invierte: [Elemento 1] + [Verbo] + [Sujeto] + [Resto].',
      excepciones: 'En subordinadas (weil, dass, wenn…) el verbo va al final (lo verás en A2). Los prefijos separables, los infinitivos con modal (a1-22) y los participios del Perfekt (a1-25) van también al final de la frase principal, creando el "marco verbal" (Satzklammer).',
      explicacion: 'La regla más importante del alemán: en una frase declarativa el verbo conjugado ocupa SIEMPRE la segunda posición (V2), independientemente de qué elemento esté en la primera posición. Si el sujeto no abre la frase, el verbo y el sujeto se invierten (inversión sujeto-verbo). Esto da al alemán gran flexibilidad para enfatizar distintos elementos al colocarlos al inicio. Los verbos modales, auxiliares y los verbos con prefijo separable siguen esta misma regla: el verbo conjugado en V2, el infinitivo, el participio o el prefijo al final.',
      ejemplos: [
        { de: 'Ich lerne jeden Tag Deutsch.', es: 'Aprendo alemán todos los días.' },
        { de: 'Jeden Tag lerne ich Deutsch.', es: 'Todos los días aprendo alemán. (inversión)' },
        { de: 'Heute gehe ich ins Kino.', es: 'Hoy voy al cine. (inversión)' },
        { de: 'Morgen kann ich nicht kommen.', es: 'Mañana no puedo venir. (modal en V2)' }
      ],
      tip: 'Visualiza la frase como dos bloques: [posición 1 — cualquier elemento] + [VERBO — siempre aquí] + [resto]. El verbo es el ancla fija. Si algo distinto al sujeto va primero, el sujeto salta después del verbo.'
    },
    {
      id: 'a1-09',
      titulo: 'Plurales',
      subtitulo: 'las 5 formas más frecuentes',
      regla_base: 'No existe una sola regla de plural: debe aprenderse con cada sustantivo. Hay 5 patrones principales.',
      tabla: { headers: ['Patrón', 'Ejemplo'], rows: [['Sin cambio / umlaut', 'der Lehrer → die Lehrer · die Mutter → die Mütter'], ['+e / umlaut+e', 'der Tag → die Tage · die Hand → die Hände'], ['+er / umlaut+er', 'das Kind → die Kinder · das Haus → die Häuser'], ['+en / -n', 'die Frau → die Frauen · die Blume → die Blumen'], ['+s (extranjerismos)', 'das Auto → die Autos · das Hotel → die Hotels']] },
      excepciones: 'En dativo plural se añade -n si el plural no termina ya en -n o -s: mit den Kindern, bei den Männern (lo verás con las preposiciones de dativo, a1-24).',
      explicacion: 'El plural en alemán no tiene una regla única; cada sustantivo tiene su propio plural que debe aprenderse. Hay cinco patrones principales: (1) sin cambio o con umlaut (der Lehrer / die Lehrer); (2) +e o con umlaut +e (der Tag / die Tage, die Hand / die Hände); (3) +er o con umlaut +er (das Kind / die Kinder); (4) +en/-n (die Frau / die Frauen); (5) +s para palabras extranjeras (das Auto / die Autos). En dativo plural se añade una -n si el plural no termina ya en -n o -s.',
      ejemplos: [
        { de: 'der Tag → die Tage (+e)', es: 'el día → los días' },
        { de: 'die Hand → die Hände (umlaut +e)', es: 'la mano → las manos' },
        { de: 'das Kind → die Kinder (+er)', es: 'el niño → los niños' },
        { de: 'die Frau → die Frauen (+en)', es: 'la mujer → las mujeres' }
      ],
      tip: 'Los diccionarios siempre indican el plural junto al artículo: "der Tag, -e". Aprende ambos desde el principio: artículo + singular + plural. Intentar deducirlos después es mucho más difícil.'
    },
    {
      id: 'a1-10',
      titulo: 'Artículo indefinido y su negación',
      subtitulo: 'ein/eine/ein — kein/keine/kein',
      regla_base: 'ein/eine/ein para masc./fem./neutro. kein sigue exactamente la misma declinación. ein no tiene plural: en positivo sin artículo, en negativo keine.',
      tabla: { headers: ['', 'Masc.', 'Fem.', 'Neutro', 'Plural'], rows: [['Nom.', 'ein / kein', 'eine / keine', 'ein / kein', '— / keine'], ['Akk.', 'einen / keinen', 'eine / keine', 'ein / kein', '— / keine']] },
      explicacion: 'El artículo indefinido en alemán es "ein" para masculino y neutro, y "eine" para femenino. En acusativo el masculino cambia a "einen" (igual que der → den). "Kein" es la negación del artículo indefinido y sigue exactamente la misma declinación que "ein": kein/keine/kein en nominativo, keinen para masculino acusativo, etc. Importante: "ein" no tiene forma plural — en positivo se usa el sustantivo sin artículo (Ich habe Bücher), y en negativo "keine" (Ich habe keine Bücher).',
      ejemplos: [
        { de: 'Das ist ein Hund.', es: 'Eso es un perro.' },
        { de: 'Ich habe eine Katze.', es: 'Tengo una gata.' },
        { de: 'Ich habe kein Auto.', es: 'No tengo carro.' },
        { de: 'Ich habe keine Bücher.', es: 'No tengo libros. (plural)' }
      ],
      tip: '"kein" se declina exactamente como "ein". Si sabes declinar "ein", sabes declinar "kein". Añade simplemente "k-" al inicio.'
    },
    {
      id: 'a1-11',
      titulo: 'Verben mit Vokalwechsel',
      subtitulo: 'cambio vocálico en presente, du/er',
      regla_base: 'Algunos verbos irregulares cambian la vocal de la raíz SOLO en las formas du y er/sie/es. Patrones principales: e→i, e→ie, a→ä (y au→äu en laufen).',
      tabla: { headers: ['Patrón', 'Infinitiv', 'du', 'er/sie/es'], rows: [['e → i', 'essen', 'isst', 'isst'], ['e → i', 'sprechen', 'sprichst', 'spricht'], ['e → i', 'geben', 'gibst', 'gibt'], ['e → i', 'helfen', 'hilfst', 'hilft'], ['e → i (+ mm)', 'nehmen', 'nimmst', 'nimmt'], ['e → ie', 'lesen', 'liest', 'liest'], ['e → ie', 'sehen', 'siehst', 'sieht'], ['a → ä', 'fahren', 'fährst', 'fährt'], ['a → ä', 'schlafen', 'schläfst', 'schläft'], ['a → ä', 'tragen', 'trägst', 'trägt'], ['au → äu', 'laufen', 'läufst', 'läuft']] },
      excepciones: 'El cambio nunca afecta a ich, wir, ihr ni sie/Sie (plural). Otros verbos frecuentes de A1 con forma especial: treffen (du triffst), vergessen (du vergisst), wissen (ich/er weiß, du weißt), werden (du wirst, er wird), mögen (ich/er mag).',
      explicacion: 'En presente, un grupo de verbos irregulares alemanes cambia la vocal de la raíz, pero únicamente en las formas "du" y "er/sie/es" — nunca en ich, wir, ihr o sie/Sie. Los patrones principales son e→i (essen → du isst, er isst; sprechen → du sprichst; geben → du gibst; helfen → du hilfst; nehmen → du nimmst, que además cambia la consonante), e→ie (lesen → du liest, er liest; sehen → du siehst, er sieht) y a→ä (fahren → du fährst, er fährt; schlafen → du schläfst; tragen → du trägst), más au→äu en laufen (du läufst). Fuera de esa vocal, las terminaciones son las normales del presente regular (-st, -t). No hay una regla que prediga qué verbos cambian: hay que aprenderlos junto con su forma "er", igual que se aprende el artículo con el sustantivo.',
      ejemplos: [
        { de: 'Ich esse Brot, aber er isst Reis.', es: 'Yo como pan, pero él come arroz.' },
        { de: 'Sprichst du Deutsch?', es: '¿Hablas alemán?' },
        { de: 'Er liest ein Buch, ich lese eine Zeitung.', es: 'Él lee un libro, yo leo un periódico.' },
        { de: 'Sie nimmt den Bus, wir nehmen das Auto.', es: 'Ella agarra el autobús, nosotros vamos en carro.' }
      ],
      tip: 'El cambio vocálico solo aparece en du y er/sie/es. Si dudas, revisa la forma "ich": si es regular (ich esse, ich fahre), memoriza aparte la forma "er" del mismo verbo, que es la que más varía.'
    },
    {
      id: 'a1-12',
      titulo: 'Possessivartikel',
      subtitulo: 'mein, dein, sein, ihr, unser, euer, ihr/Ihr',
      regla_base: 'Los artículos posesivos (mein, dein, sein, ihr, unser, euer, ihr, Ihr) se declinan exactamente igual que ein/kein: mismas terminaciones según género y caso.',
      tabla: { headers: ['', 'Masc.', 'Fem.', 'Neutro', 'Plural'], rows: [['Nom.', 'mein', 'meine', 'mein', 'meine'], ['Akk.', 'meinen', 'meine', 'mein', 'meine']] },
      excepciones: 'El español tiene un solo "su"; el alemán distingue sein (de él), ihr (de ella o de ellos) e Ihr (de usted o de ustedes, formal): Das ist Peters Auto → sein Auto; Das ist Annas Auto → ihr Auto. euer pierde la -e- de la raíz cuando lleva terminación: euer Vater, pero eure Mutter (no "euere").',
      explicacion: 'Los artículos posesivos indican a quién pertenece algo: mein (mi), dein (tu), sein (su, de él), ihr (su, de ella), unser (nuestro), euer (su, de ustedes cuando se tutea), ihr (su, de ellos) e Ihr (su, de usted/ustedes formal). Se declinan exactamente con el mismo patrón de terminaciones que "ein" y "kein": sin terminación en masculino y neutro nominativo, -e en femenino y plural, -en en masculino acusativo, etc. Al igual que "ein", no llevan terminación en nominativo/acusativo neutro y masculino singular, pero sí la añaden en los demás casos y géneros. "Euer" es una excepción ortográfica: al añadir una terminación pierde la segunda -e- (euer → eure, no "euere").',
      ejemplos: [
        { de: 'Das ist mein Vater.', es: 'Este es mi papá. (masc.)' },
        { de: 'Das ist meine Mutter.', es: 'Esta es mi mamá. (fem.)' },
        { de: 'Anna und ihr Bruder.', es: 'Anna y su hermano. (de ella → ihr)' },
        { de: 'Das sind unsere Kinder.', es: 'Estos son nuestros hijos. (plural)' }
      ],
      tip: 'Si ya sabes declinar "ein" y "kein", ya sabes declinar todos los posesivos: la terminación depende del género/caso del sustantivo que sigue, no de la persona que posee. Para el "su" español, pregúntate siempre: ¿de él (sein), de ella/ellos (ihr) o de usted (Ihr)?'
    },
    {
      id: 'a1-13',
      titulo: 'Artikel interrogativ und demonstrativ',
      subtitulo: 'welcher? — dieser!',
      regla_base: 'welcher/welche/welches (¿cuál?) y dieser/diese/dieses (este/esta) se declinan igual que el artículo definido der/die/das (der-Wörter).',
      tabla: { headers: ['', 'Masc.', 'Fem.', 'Neutro', 'Plural'], rows: [['Nom.', 'welcher / dieser', 'welche / diese', 'welches / dieses', 'welche / diese'], ['Akk.', 'welchen / diesen', 'welche / diese', 'welches / dieses', 'welche / diese']] },
      explicacion: '"Welcher/welche/welches" (¿cuál?, ¿qué...?) se usa para preguntar por una opción entre varias, y "dieser/diese/dieses" (este/esta/esto) para señalar algo específico. Ambos pertenecen al grupo de los llamados "der-Wörter": se declinan con exactamente las mismas terminaciones que el artículo definido der/die/das, tanto en género como en caso. Por eso, si dominas la declinación de der/die/das, welcher y dieser no presentan dificultad adicional: solo hay que sustituir la raíz (welch-, dies-) y mantener la misma terminación.',
      ejemplos: [
        { de: 'Welcher Mantel gefällt dir?', es: '¿Qué abrigo te gusta? (masc.)' },
        { de: 'Dieser Mantel ist schön.', es: 'Este abrigo es bonito. (masc.)' },
        { de: 'Welches Buch liest du?', es: '¿Qué libro lees? (neutro)' },
        { de: 'Dieses Buch ist sehr interessant.', es: 'Este libro es muy interesante. (neutro)' }
      ],
      tip: 'welcher y dieser copian exactamente las terminaciones de der/die/das. Aprende una sola tabla de declinación (la del artículo definido) y aplícala a los tres: der, welcher, dieser.'
    },
    {
      id: 'a1-14',
      titulo: 'Personalpronomen: Akkusativ und Dativ',
      subtitulo: 'mich, dir, ihn, ihr...',
      regla_base: 'Los pronombres personales cambian de forma en acusativo y dativo; deben aprenderse como un bloque junto al pronombre de nominativo.',
      tabla: { headers: ['Nominativ', 'Akkusativ', 'Dativ'], rows: [['ich', 'mich', 'mir'], ['du', 'dich', 'dir'], ['er', 'ihn', 'ihm'], ['sie (ella)', 'sie', 'ihr'], ['es', 'es', 'ihm'], ['wir', 'uns', 'uns'], ['ihr', 'euch', 'euch'], ['sie (ellos)', 'sie', 'ihnen'], ['Sie', 'Sie', 'Ihnen']] },
      excepciones: 'uns y euch son iguales en acusativo y dativo; er y es comparten el dativo ihm. Cuidado con ihr: es "ustedes" (Nom.), "a ella" (Dat.) y "su, de ella" (posesivo).',
      explicacion: 'Al igual que los artículos, los pronombres personales cambian de forma según el caso gramatical. En acusativo (objeto directo) y dativo (objeto indirecto) las formas son distintas del nominativo: ich → mich (acus.) / mir (dat.), du → dich / dir, er → ihn / ihm, sie (ella) → sie / ihr, es → es / ihm, wir → uns / uns, ihr → euch / euch, sie (ellos) → sie / ihnen, Sie → Sie / Ihnen. Estas formas no siguen un patrón derivable de la raíz, por lo que conviene memorizar la tabla completa como un bloque, igual que se hizo con sein/haben.',
      ejemplos: [
        { de: 'Ich sehe dich.', es: 'Te veo. (acusativo)' },
        { de: 'Er hilft mir.', es: 'Él me ayuda. (dativo)' },
        { de: 'Sie gibt es ihm.', es: 'Ella se lo da a él. (acus. + dat.)' },
        { de: 'Wir danken euch.', es: 'Les damos las gracias (a ustedes). (dativo)' }
      ],
      tip: 'Muchos verbos alemanes exigen dativo aunque en español se traduzcan con objeto directo (helfen = ayudar a alguien → dativo). Aprende el verbo junto con el caso que exige, no lo traduzcas mecánicamente.'
    },
    {
      id: 'a1-15',
      titulo: 'Temporale Präpositionen',
      subtitulo: 'im, am, um, von...bis, nach, vor',
      regla_base: 'Cada preposición temporal se usa con un tipo concreto de expresión de tiempo: im (meses/estaciones), am (días/fechas/partes del día), um (hora exacta), von...bis (periodo), nach/vor (después/antes de).',
      tabla: { headers: ['Preposición', 'Uso', 'Ejemplo'], rows: [['im', 'meses y estaciones', 'im Januar, im Winter'], ['am', 'días, fechas y partes del día', 'am Montag, am 3. Mai, am Abend'], ['um', 'hora exacta', 'um 8 Uhr'], ['von...bis', 'periodo', 'von Montag bis Freitag'], ['nach', 'después de', 'nach der Arbeit'], ['vor', 'antes de', 'vor dem Essen']] },
      excepciones: 'im = in + dem y am = an + dem (dem es el dativo masculino y neutro). Los meses, las estaciones y los días son masculinos (der Januar, der Winter, der Montag) → im Januar, im Winter, am Montag. Partes del día: am Morgen, am Nachmittag, am Abend, pero in der Nacht.',
      explicacion: 'El alemán usa preposiciones distintas según el tipo de expresión temporal. "Im" (contracción de in dem) se usa con meses y estaciones del año: im Januar, im Winter. "Am" (contracción de an dem) se usa con días de la semana, fechas y partes del día: am Montag, am 3. Mai, am Abend. "Um" se usa para la hora exacta: um 8 Uhr (más sobre la hora en a1-23). "Von...bis" expresa un periodo con inicio y fin: von Montag bis Freitag. "Nach" indica que algo ocurre después de un momento o evento, y "vor" que ocurre antes. Estas preposiciones son fijas y no se pueden intercambiar libremente; hay que aprenderlas asociadas al tipo de expresión temporal que acompañan.',
      ejemplos: [
        { de: 'Im Sommer fahre ich nach Spanien.', es: 'En verano viajo a España.' },
        { de: 'Am Montag habe ich Deutschkurs.', es: 'El lunes tengo clase de alemán.' },
        { de: 'Der Kurs beginnt um 9 Uhr.', es: 'El curso empieza a las 9.' },
        { de: 'Ich arbeite von Montag bis Freitag.', es: 'Trabajo de lunes a viernes.' }
      ],
      tip: 'Asocia cada preposición con su categoría: im = mes/estación, am = día/fecha, um = hora exacta. Si memorizas esta correspondencia como bloque, evitarás el error más común de mezclar im/am.'
    },
    {
      id: 'a1-16',
      titulo: 'Hauptsätze verbinden: Position 0',
      subtitulo: 'und, aber, oder, denn',
      regla_base: 'und (y), aber (pero), oder (o) y denn (porque/pues) unen dos frases principales sin ocupar una posición en la frase: van en "posición 0" y no cuentan para la regla V2, así que el verbo de la segunda frase sigue justo después de su sujeto.',
      tabla: { headers: ['Conjunción', 'Significado'], rows: [['und', 'y'], ['aber', 'pero'], ['oder', 'o'], ['denn', 'porque / pues']] },
      excepciones: 'No confundas denn (posición 0, orden normal) con weil (subordinante, verbo al final, A2): "Ich bleibe zu Hause, denn ich bin krank" vs. "Ich bleibe zu Hause, weil ich krank bin".',
      explicacion: 'Und, aber, oder y denn son conjunciones coordinantes: unen dos frases principales de igual nivel sin alterar el orden de palabras de la segunda frase. A diferencia de conectores como "deshalb" (por eso), que sí ocupan la posición 1 y provocan la inversión sujeto-verbo, estas cuatro conjunciones van en la llamada "posición 0": no cuentan como un elemento de la frase, así que después de ellas el sujeto de la segunda frase aparece primero y el verbo sigue en su posición 2 normal. Esto las hace muy fáciles de usar: basta con escribir la conjunción y continuar la segunda frase con su orden habitual (sujeto + verbo + resto). "Denn" (porque/pues) introduce una causa, igual que "weil", pero sin mandar el verbo al final, a diferencia de "weil" que sí es subordinante.',
      ejemplos: [
        { de: 'Ich lerne Deutsch und mein Bruder lernt Englisch.', es: 'Yo aprendo alemán y mi hermano aprende inglés.' },
        { de: 'Er ist müde, aber er arbeitet weiter.', es: 'Está cansado, pero sigue trabajando.' },
        { de: 'Möchtest du Tee oder Kaffee?', es: '¿Quieres té o café?' },
        { de: 'Ich komme nicht, denn ich bin krank.', es: 'No vengo, porque estoy enfermo.' }
      ],
      tip: 'Después de und, aber, oder y denn el orden es siempre normal: sujeto + verbo. Si el verbo aparece al final, esa conjunción no era una de estas cuatro (probablemente era weil, dass o wenn, que sí son subordinantes).'
    },
    {
      id: 'a1-17',
      titulo: 'Komposita',
      subtitulo: 'Kinderarzt oder Arztkinder?',
      regla_base: 'Las palabras compuestas (Komposita) se forman uniendo dos o más palabras, normalmente sustantivos. El género y el número de toda la palabra los determina siempre la ÚLTIMA palabra (Grundwort), no la primera.',
      excepciones: 'A veces se inserta una letra de enlace (Fugenelement) entre las dos partes: -s- (Arbeitszeit) o -n- (Straßenname). No hay regla fija para saber cuándo aparece: se aprende con cada palabra.',
      explicacion: 'El alemán forma palabras nuevas uniendo dos o más sustantivos (o combinaciones de adjetivo+sustantivo, verbo+sustantivo) en una sola palabra compuesta, llamada Kompositum. La regla clave es que el género y el número de toda la palabra compuesta los determina siempre la última parte (el Grundwort o "palabra base"), no la primera (el Bestimmungswort o "palabra determinante"). Además, el orden de las partes cambia completamente el significado: "der Kinderarzt" (el pediatra, literalmente "médico de niños") es muy distinto de "die Arztkinder" (los hijos del médico). A veces, entre las dos partes se inserta una letra de enlace (Fugenelement) como -s- o -n- para facilitar la pronunciación, por ejemplo en "die Arbeitszeit" (Arbeit + s + Zeit) o "der Straßenname" (Straße + n + Name).',
      ejemplos: [
        { de: 'das Kinderzimmer', es: 'el cuarto de los niños (Kind + Zimmer, neutro por Zimmer)' },
        { de: 'die Hausaufgabe', es: 'la tarea (Haus + Aufgabe, femenino por Aufgabe)' },
        { de: 'der Fußball', es: 'el fútbol (Fuß + Ball, masculino por Ball)' },
        { de: 'der Kinderarzt / die Arztkinder', es: 'el pediatra / los hijos del médico (el orden cambia el significado)' }
      ],
      tip: 'Para saber el género de una palabra compuesta, mira solo la ÚLTIMA parte: das Zimmer → das Kinderzimmer. Ignora el género de la primera parte, aunque sea distinto.'
    },
    {
      id: 'a1-18',
      titulo: 'Zusammengesetzte Verben',
      subtitulo: 'sustantivo, adjetivo/adverbio o verbo + verbo',
      regla_base: 'Además de los prefijos separables clásicos (an-, auf-, aus-...), hay verbos formados con un sustantivo, un adjetivo/adverbio o un verbo + verbo (Rad fahren, fernsehen, spazieren gehen, kennenlernen) que se comportan igual que los separables: la primera parte salta al final de la frase.',
      excepciones: 'Estos verbos se escriben en dos palabras en el infinitivo (Rad fahren, spazieren gehen) o en una sola (fernsehen, kennenlernen), pero el comportamiento sintáctico —la primera parte al final— es idéntico en ambos casos.',
      explicacion: 'Ya conoces los verbos con prefijo separable como "aufstehen" (an-, auf-, aus-...). Existe un grupo similar formado combinando un sustantivo, un adjetivo/adverbio u otro verbo con un verbo, que se comporta exactamente igual: Rad fahren (andar en bicicleta), spazieren gehen (salir a caminar), fernsehen (ver televisión), kennenlernen (conocer a alguien). En la frase principal, el verbo conjugado ocupa la posición 2 como siempre, y la primera parte (Rad, spazieren, fern, kennen) salta al final de la frase, formando el mismo "marco verbal" (Satzklammer) que los prefijos separables clásicos. En el Perfekt (a1-25), el participio se escribe como una sola palabra: ferngesehen, kennengelernt.',
      ejemplos: [
        { de: 'Ich fahre gern Rad.', es: 'Me gusta andar en bicicleta.' },
        { de: 'Wir gehen jeden Abend spazieren.', es: 'Salimos a caminar todas las noches.' },
        { de: 'Sie sieht viel fern.', es: 'Ella ve mucha televisión.' },
        { de: 'Im Kurs lerne ich viele Leute kennen.', es: 'En el curso conozco a mucha gente.' }
      ],
      tip: 'Pregúntate: ¿el verbo va acompañado de otra palabra "pegada" a su significado (Rad, fern, spazieren, kennen)? Si es así, esa parte casi siempre salta al final de la frase, igual que un prefijo separable.'
    },
    {
      id: 'a1-19',
      titulo: 'Genusregeln',
      subtitulo: 'patrones para adivinar der/die/das',
      regla_base: 'El género gramatical debe aprenderse con cada palabra, pero hay patrones fiables por terminación o categoría semántica que ayudan a predecirlo en la mayoría de los casos.',
      tabla: { headers: ['Género', 'Patrón', 'Ejemplo'], rows: [['der', 'días, meses, estaciones', 'der Montag, der Mai, der Sommer'], ['der', 'agentes en -er', 'der Lehrer'], ['der', 'terminados en -ismus', 'der Tourismus'], ['die', 'terminados en -e', 'die Blume'], ['die', '-ung, -heit, -keit, -schaft', 'die Zeitung, die Freiheit'], ['die', '-tion, -ie', 'die Nation, die Familie'], ['das', 'diminutivos -chen/-lein', 'das Mädchen'], ['das', 'infinitivos sustantivados', 'das Essen'], ['das', 'letras, colores e idiomas', 'das Rot, das Deutsch, das Spanisch']] },
      excepciones: 'Hay excepciones frecuentes: "der Junge" (el muchacho) termina en -e pero es masculino. Los patrones son una guía útil, no una regla absoluta; ante la duda, aprende el artículo con cada palabra.',
      explicacion: 'Aunque en principio el género de cada sustantivo debe memorizarse individualmente, existen patrones de terminación bastante fiables que ayudan a adivinarlo. Son masculinos (der) los días de la semana, los meses y las estaciones del año (der Montag, der Mai, der Sommer), los agentes terminados en -er (der Lehrer) y las palabras en -ismus. Son femeninos (die) la mayoría de las palabras terminadas en -e (die Blume, con excepciones como "der Junge"), y casi todas las terminadas en -ung, -heit, -keit, -schaft, -tion o -ie. Son neutros (das) todos los diminutivos terminados en -chen o -lein, sin excepción (das Mädchen), los infinitivos usados como sustantivo (das Essen, del verbo essen) y las letras, colores e idiomas usados como sustantivo (das Rot, das Deutsch).',
      ejemplos: [
        { de: 'der Donnerstag, der Winter', es: 'el jueves, el invierno (día/estación → der)' },
        { de: 'die Wohnung, die Freundschaft', es: 'el apartamento, la amistad (-ung/-schaft → die)' },
        { de: 'das Brötchen', es: 'el pancito (-chen → das, siempre)' },
        { de: 'das Lesen ist wichtig', es: 'leer es importante (infinitivo sustantivado → das)' }
      ],
      tip: 'Los sufijos -chen y -lein son la regla más fiable de todas: SIEMPRE neutro, sin ninguna excepción (das Mädchen, das Brötchen). Apóyate en ella cuando dudes de un diminutivo.'
    },
    {
      id: 'a1-20',
      titulo: 'Verbos separables',
      subtitulo: 'prefijo al final en frase principal',
      regla_base: 'En frases principales el prefijo salta al final (marco verbal). Con un modal, en subordinadas y en el Partizip II el prefijo permanece unido al verbo.',
      tabla: { headers: ['Contexto', 'Posición del prefijo', 'Ejemplo (anrufen)'], rows: [['Frase principal', 'Al final', 'Ich rufe dich an.'], ['Con modal (a1-22)', 'Unido, infinitivo al final', 'Ich muss dich anrufen.'], ['Subordinada (A2)', 'Unido al verbo (final)', '…weil ich dich anrufe.'], ['Partizip II (a1-25)', 'ge- insertado', 'angerufen']] },
      excepciones: 'En Partizip II el ge- se inserta entre el prefijo y la raíz: an-ge-rufen, aus-ge-gangen. Los prefijos inseparables (be-, ver-, er-…) son átonos y nunca se separan.',
      explicacion: 'Muchos verbos alemanes tienen un prefijo separable (auf-, an-, ein-, aus-, mit-, zurück-, vor-, ab-…) que aporta significado adicional al verbo base. En una frase principal en presente o imperativo, el prefijo se separa y salta al final de la oración, creando el típico "marco verbal" (Satzklammer). Con un verbo modal, en subordinada y en Partizip II van unidos. Los prefijos separables son siempre tónicos (se acentúan) al pronunciarlos, lo que ayuda a distinguirlos de los inseparables (be-, ver-, er-, ge-, zer-, mis-…) que son átonos y nunca se separan.',
      ejemplos: [
        { de: 'Ich rufe dich an.', es: 'Te llamo. (an|rufen)' },
        { de: 'Der Laden macht um 9 auf.', es: 'La tienda abre a las 9. (auf|machen)' },
        { de: 'Wir steigen am Bahnhof aus.', es: 'Nos bajamos en la estación. (aus|steigen)' },
        { de: 'Er hat das Licht ausgemacht.', es: 'Apagó la luz. (Perfekt, P.II: aus+ge+macht)' }
      ],
      tip: 'En Partizip II el "ge-" se inserta entre el prefijo y la raíz: aus-ge-macht, ein-ge-kauft, an-ge-rufen. Si ves una forma larga con "ge-" en el medio, es un verbo separable en Perfekt.'
    },
    {
      id: 'a1-21',
      titulo: 'Imperativo',
      subtitulo: 'formas du / ihr / Sie',
      regla_base: 'du: raíz sola, sin pronombre (Komm!) · ihr: raíz + -t (Kommt!) · Sie: infinitivo + Sie pospuesto (Kommen Sie!). Con "bitte" suena amable: Komm bitte! / Kommen Sie bitte!',
      tabla: { headers: ['Forma', 'Estructura', 'kommen', 'lesen (e→ie)', 'warten (-t)'], rows: [['du', 'raíz (+ -e si la raíz termina en -t/-d)', 'Komm!', 'Lies!', 'Warte!'], ['ihr', 'raíz + -t', 'Kommt!', 'Lest!', 'Wartet!'], ['Sie', 'inf. + Sie', 'Kommen Sie!', 'Lesen Sie!', 'Warten Sie!']] },
      excepciones: 'El cambio e→i/ie en presente (du) se mantiene en el imperativo: lesen → Lies!, sprechen → Sprich!, nehmen → Nimm!. El cambio a→ä NO se mantiene: fahren → Fahr! (no *Fähr!). Raíz en -t/-d o en consonante + m/n: se añade -e (Warte! Arbeite! Öffne!). sein es irregular: Sei! / Seid! / Seien Sie!; haben: Hab…!',
      explicacion: 'El imperativo alemán tiene tres formas según el interlocutor. Para "du" (una persona a la que tuteas): raíz del verbo sin terminación ni pronombre — "Komm!", "Lern!" (si la raíz termina en -t/-d se añade -e: "Warte!", "Arbeite!"). Para "ihr" (varias personas a las que tuteas): raíz + -t, sin pronombre — "Kommt!", "Lernt!". Para "Sie" (usted o ustedes, formal): infinitivo + Sie después del verbo — "Kommen Sie!", "Lernen Sie!". En español "¡Vengan!" sirve para ihr y para Sie; en alemán hay que elegir. Los verbos irregulares con cambio vocálico en "du" presente (e→i/ie: lesen→liest, sprechen→spricht) mantienen ese cambio en el imperativo: "Lies!", "Sprich!". Los verbos con cambio a→ä (fahren→fährst) NO lo mantienen: "Fahr!". En la vida diaria casi siempre se añade "bitte" después del verbo: "Hilf mir bitte!", "Warten Sie bitte!".',
      ejemplos: [
        { de: 'Komm her! (du)', es: '¡Ven acá!' },
        { de: 'Kommt her! (ihr)', es: '¡Vengan acá! (ustedes, de confianza)' },
        { de: 'Kommen Sie bitte herein! (Sie)', es: '¡Pase adelante, por favor!' },
        { de: 'Lies das Buch! (du — lesen → lies)', es: '¡Lee el libro!' }
      ],
      tip: 'Forma "du" de verbos irregulares: si en presente "du" tiene e→i o e→ie, el imperativo lo mantiene. Si solo tiene a→ä, el imperativo vuelve a la "a" original. "Sei ruhig!" (¡Tranquilo! / ¡Silencio!) y "Hab Geduld!" (¡Ten paciencia!) son las formas irregulares de sein y haben.'
    },
    {
      id: 'a1-22',
      titulo: 'Modalverben y möchte',
      subtitulo: 'können, müssen, wollen, dürfen + möchte (Satzklammer)',
      regla_base: 'El verbo modal se conjuga y va en posición 2; el segundo verbo va en infinitivo al final de la frase (marco verbal). En singular cambia la vocal y ich y er/sie/es son iguales, sin terminación: ich kann, er kann.',
      tabla: { headers: ['', 'können', 'müssen', 'wollen', 'dürfen', 'möchte'], rows: [['ich', 'kann', 'muss', 'will', 'darf', 'möchte'], ['du', 'kannst', 'musst', 'willst', 'darfst', 'möchtest'], ['er/sie/es', 'kann', 'muss', 'will', 'darf', 'möchte'], ['wir', 'können', 'müssen', 'wollen', 'dürfen', 'möchten'], ['ihr', 'könnt', 'müsst', 'wollt', 'dürft', 'möchtet'], ['sie/Sie', 'können', 'müssen', 'wollen', 'dürfen', 'möchten']] },
      excepciones: 'möchte es la forma amable de pedir o desear y también funciona sin infinitivo: Ich möchte einen Kaffee (quisiera un café). "Ich will…" suena brusco para pedir; en la tienda o el restaurante usa "Ich möchte…". Ojo con la negación: nicht müssen = no tener que (Du musst nicht kommen = no tienes que venir); nicht dürfen = estar prohibido (Hier darf man nicht rauchen = aquí no se puede fumar).',
      explicacion: 'Los verbos modales matizan otra acción: können (poder, saber hacer algo), müssen (tener que), wollen (querer), dürfen (poder, tener permiso) y möchte (quisiera, la forma cortés de querer). Funcionan como un marco: el modal conjugado ocupa la posición 2 y el verbo principal va en infinitivo, sin conjugar, al final de la frase: "Ich kann gut schwimmen", "Wir müssen heute arbeiten". En la pregunta de sí/no el modal abre la frase: "Kannst du mir helfen?". Las formas ich y er/sie/es son idénticas y no llevan -e ni -t (ich kann, er kann; nunca *er kannt). Los verbos separables quedan unidos en el infinitivo final: "Ich muss früh aufstehen". "Möchte" es la forma más útil del nivel A1: sirve para pedir en un café, en una tienda o por teléfono (Ich möchte bitte ein Wasser).',
      ejemplos: [
        { de: 'Ich kann gut kochen.', es: 'Sé cocinar bien. (können = poder / saber hacer)' },
        { de: 'Wir müssen heute lange arbeiten.', es: 'Hoy tenemos que trabajar hasta tarde.' },
        { de: 'Darf ich hier parken?', es: '¿Puedo estacionar aquí? (dürfen = permiso)' },
        { de: 'Ich möchte einen Kaffee, bitte.', es: 'Quisiera un café, por favor.' }
      ],
      tip: 'Piensa en una pinza: el modal conjugado en posición 2 y el infinitivo cerrando al final (Ich MUSS morgen früh AUFSTEHEN). En español los dos verbos van juntos ("tengo que levantarme"); en alemán todo lo demás va en medio.'
    },
    {
      id: 'a1-23',
      titulo: 'Die Uhrzeit',
      subtitulo: 'Wie spät ist es? — hora oficial e informal, um, halb, Viertel',
      regla_base: 'Para preguntar la hora: Wie spät ist es? / Wie viel Uhr ist es? → Es ist… Para decir a qué hora pasa algo: um + hora (um acht Uhr). Hay dos sistemas: el oficial (24 h, con Uhr) y el informal (12 h, con nach, vor, Viertel y halb).',
      tabla: { headers: ['Hora', 'Oficial (horarios, radio)', 'Informal (conversación)'], rows: [['8:00', 'acht Uhr', 'acht'], ['8:05', 'acht Uhr fünf', 'fünf nach acht'], ['8:15', 'acht Uhr fünfzehn', 'Viertel nach acht'], ['8:30', 'acht Uhr dreißig', 'halb neun'], ['8:45', 'acht Uhr fünfundvierzig', 'Viertel vor neun'], ['8:50', 'acht Uhr fünfzig', 'zehn vor neun'], ['20:00', 'zwanzig Uhr', 'acht (abends)']] },
      excepciones: '¡Trampa clásica! halb mira a la hora SIGUIENTE: halb neun = 8:30, no 9:30. En el sistema informal no se dice "Uhr" con nach/vor/halb (Es ist Viertel nach acht). die Uhr ≠ die Stunde: Uhr es la hora del reloj (um drei Uhr), Stunde es la duración (drei Stunden = tres horas). ¿A qué hora? = Um wie viel Uhr?',
      explicacion: 'En alemán hay dos maneras de decir la hora. El sistema oficial usa las 24 horas y se oye en la radio, en las estaciones, en los horarios y en los anuncios: primero la hora, luego la palabra Uhr y después los minutos (14:20 = vierzehn Uhr zwanzig). El sistema informal, el de la conversación, usa las 12 horas y se organiza alrededor de la hora en punto: minutos + nach (después de) o vor (antes de) + hora (zehn nach drei = 3:10, zehn vor drei = 2:50), Viertel para los cuartos (Viertel nach drei = 3:15, Viertel vor drei = 2:45) y halb para la media, siempre referida a la hora siguiente (halb vier = 3:30). Para preguntar se dice "Wie spät ist es?" o "Wie viel Uhr ist es?" y se responde "Es ist…". Para indicar el momento de una acción se usa um: "Der Kurs beginnt um halb neun". Recuerda que del 21 al 99 los números se dicen con las unidades primero: fünfundzwanzig (25), literalmente "cinco y veinte".',
      ejemplos: [
        { de: 'Wie spät ist es? — Es ist halb drei.', es: '¿Qué hora es? — Son las dos y media. (halb drei = 2:30)' },
        { de: 'Der Zug fährt um vierzehn Uhr fünfundvierzig.', es: 'El tren sale a las 14:45 (a un cuarto para las tres). (oficial)' },
        { de: 'Wir treffen uns um Viertel nach sieben.', es: 'Nos vemos a las siete y cuarto.' },
        { de: 'Um wie viel Uhr beginnt der Film? — Um acht.', es: '¿A qué hora empieza la película? — A las ocho.' }
      ],
      tip: 'Igual que en Venezuela decimos "un cuarto para las nueve" (Viertel vor neun), halb también mira hacia adelante: halb neun = "media hora para las nueve" = 8:30. Siempre piensa en la hora que viene.'
    },
    {
      id: 'a1-24',
      titulo: 'Präpositionen mit Dativ',
      subtitulo: 'mit, zu, bei, aus, von, nach — y Wo? im Kino, beim Arzt',
      regla_base: 'Después de mit, zu, bei, aus, von y nach el artículo va siempre en dativo: der → dem, die → der, das → dem, die (plural) → den + -n. Para decir dónde está algo (Wo?), in/an/auf también llevan dativo. Contracciones: zum, zur, beim, vom, im, am.',
      tabla: { headers: ['Preposición', 'Significado', 'Ejemplos (chunks)'], rows: [['mit', 'con / en (transporte)', 'mit dem Bus, mit meiner Mutter'], ['zu', 'a (personas, lugares, actividades)', 'zum Arzt, zur Arbeit, zu Hause'], ['bei', 'en casa de / en (un lugar de trabajo)', 'beim Arzt, bei meinen Eltern'], ['aus', 'de (origen) / salir de', 'aus Venezuela, aus dem Haus'], ['von', 'de (procedencia) / desde', 'von der Arbeit, vom Bahnhof'], ['nach', 'a (ciudades y países) / después de', 'nach Berlin, nach Hause, nach dem Essen'], ['in + Dat. (Wo?)', 'en (dentro de)', 'im Kino, in der Stadt'], ['an / auf + Dat. (Wo?)', 'en, junto a (an) / sobre (auf)', 'am Bahnhof, auf dem Tisch']] },
      excepciones: 'Las contracciones son lo normal: zu + dem = zum, zu + der = zur, bei + dem = beim, von + dem = vom, in + dem = im, an + dem = am. nach Hause = a casa (dirección); zu Hause = en casa (lugar). Con ciudades y países sin artículo: nach Berlin, nach Deutschland, aus Caracas. Para la dirección (Wohin?) in/an/auf llevan acusativo (ins Kino, in die Stadt): en A1 apréndelo solo como bloque; la regla completa es de A2.',
      explicacion: 'Algunas preposiciones exigen siempre el dativo, sin importar el verbo: mit, zu, bei, aus, von y nach. Con ellas el artículo cambia: dem para masculino y neutro, der para femenino y den para plural (con -n añadida al sustantivo: mit den Kindern). Lo mismo pasa con ein y los posesivos: mit einem Freund, mit meiner Schwester. Para responder a la pregunta Wo? (¿dónde?), in, an y auf también llevan dativo: Ich bin im Supermarkt, Wir warten am Bahnhof, Das Buch liegt auf dem Tisch. En el nivel A1 lo más práctico es aprender estas combinaciones como bloques fijos (chunks) de la vida diaria: mit dem Bus / mit dem Auto (en autobús / en carro), zur Arbeit / zur Schule (al trabajo / a la escuela), zum Arzt / beim Arzt (al médico / en el médico), nach Hause / zu Hause (a casa / en casa), im Kino, im Büro. Cuidado con el español: decimos "en autobús", pero el alemán usa mit; y "ir a" puede ser zu, nach o in según el destino.',
      ejemplos: [
        { de: 'Ich fahre mit dem Bus zur Arbeit.', es: 'Voy al trabajo en autobús. (mit + dem, zu + der = zur)' },
        { de: 'Morgen gehe ich zum Arzt.', es: 'Mañana voy al médico. (zu + dem = zum)' },
        { de: 'Sie wohnt bei ihren Eltern.', es: 'Ella vive con sus padres (en casa de sus padres). (bei + dativo plural)' },
        { de: 'Wir sind heute Abend im Kino.', es: 'Esta noche estamos en el cine. (Wo? → in + dem = im)' }
      ],
      tip: 'Las preposiciones que siempre llevan dativo se memorizan en una sola tira: aus – bei – mit – nach – von – zu (en A2 se suma seit). Y aprende cada lugar con su chunk completo: zum Arzt, zur Arbeit, nach Hause, mit dem Bus. Al principio no hace falta "calcular" el caso: repite el bloque.'
    },
    {
      id: 'a1-25',
      titulo: 'Perfekt (básico)',
      subtitulo: 'haben/sein + Partizip II: ich habe gearbeitet, ich bin gefahren',
      regla_base: 'Para contar lo que pasó se usa el Perfekt: haben o sein conjugado en posición 2 + Partizip II al final de la frase. La mayoría de los verbos usa haben; los verbos de movimiento de un lugar a otro (gehen, fahren, kommen, fliegen), bleiben y los de cambio de estado (aufstehen) usan sein.',
      tabla: { headers: ['Infinitivo', 'Partizip II', 'Auxiliar'], rows: [['machen', 'gemacht', 'haben'], ['arbeiten', 'gearbeitet', 'haben'], ['lernen', 'gelernt', 'haben'], ['kaufen', 'gekauft', 'haben'], ['essen', 'gegessen', 'haben'], ['trinken', 'getrunken', 'haben'], ['sehen', 'gesehen', 'haben'], ['schlafen', 'geschlafen', 'haben'], ['verstehen', 'verstanden (sin ge-)', 'haben'], ['gehen', 'gegangen', 'sein'], ['fahren', 'gefahren', 'sein'], ['kommen', 'gekommen', 'sein'], ['bleiben', 'geblieben', 'sein'], ['aufstehen', 'aufgestanden', 'sein']] },
      excepciones: 'Verbos regulares: ge- + raíz + -t (gemacht, gekauft; con raíz en -t/-d: gearbeitet). Muchos irregulares: ge- + raíz (a veces con otra vocal) + -en (gegessen, getrunken, gegangen): se aprenden como vocabulario. Sin ge-: verbos en -ieren (telefoniert) y con prefijo inseparable be-/ver-/er- (bekommen, verstanden). Separables: ge- en medio (eingekauft, angerufen). Para sein y haben se usa casi siempre war/hatte (a1-26).',
      explicacion: 'En la conversación diaria el alemán cuenta el pasado casi siempre con el Perfekt. Se forma como un marco: el auxiliar haben o sein se conjuga en presente y ocupa la posición 2; el Partizip II va al final de la frase y no cambia nunca: "Ich habe gestern Pizza gegessen", "Gestern bin ich nach Hause gefahren". ¿Cuándo sein? Con los verbos que expresan movimiento de un lugar a otro (gehen, fahren, kommen, fliegen, laufen), con los de cambio de estado (aufstehen, einschlafen) y con bleiben. Todos los demás —la gran mayoría— usan haben. El español también tiene un pasado compuesto con "haber" (he comido), pero en Venezuela lo normal al hablar es el pretérito simple (comí); en alemán es al revés: el tiempo compuesto es el normal en la conversación, y "Ich habe gegessen" se traduce casi siempre como "comí". En A1 basta con reconocer y usar los participios de los verbos más frecuentes.',
      ejemplos: [
        { de: 'Ich habe gestern Deutsch gelernt.', es: 'Ayer estudié alemán. (haben + gelernt)' },
        { de: 'Was hast du am Wochenende gemacht?', es: '¿Qué hiciste el fin de semana?' },
        { de: 'Wir sind mit dem Zug nach Berlin gefahren.', es: 'Fuimos en tren a Berlín. (movimiento → sein)' },
        { de: 'Er ist zu Hause geblieben.', es: 'Él se quedó en casa. (bleiben → sein)' }
      ],
      tip: 'Pregunta de control: ¿el verbo indica que me muevo de A a B (o que algo cambia de estado)? → sein. ¿No? → haben. Y recuerda el marco: auxiliar en posición 2, participio al final (Ich HABE gestern lange GESCHLAFEN).'
    },
    {
      id: 'a1-26',
      titulo: 'Präteritum: war y hatte',
      subtitulo: 'sein y haben en pasado',
      regla_base: 'Para sein y haben el pasado normal es el Präteritum, no el Perfekt: war (era, estaba, fui, estuve) y hatte (tenía, tuve). ich y er/sie/es tienen la misma forma, sin terminación.',
      tabla: { headers: ['', 'sein', 'haben'], rows: [['ich', 'war', 'hatte'], ['du', 'warst', 'hattest'], ['er/sie/es', 'war', 'hatte'], ['wir', 'waren', 'hatten'], ['ihr', 'wart', 'hattet'], ['sie/Sie', 'waren', 'hatten']] },
      excepciones: 'El alemán no distingue entre "estaba" y "estuve" ni entre "tenía" y "tuve": war y hatte cubren ambos. "Ich war im Kino" (estuve en el cine) es la forma más natural de decir "fui al cine".',
      explicacion: 'Aunque el pasado hablado se forma casi siempre con el Perfekt (a1-25), los verbos sein y haben son la gran excepción: se usan en Präteritum incluso en la conversación. "Ich war gestern krank" suena mucho más natural que "Ich bin gestern krank gewesen". La conjugación es sencilla: la raíz war- / hatt- + las terminaciones —, -st, —, -en, -t, -en. Como en el presente de los modales, ich y er/sie/es son idénticas y no llevan terminación: ich war, er war; ich hatte, sie hatte. En español war corresponde tanto a "era/estaba" como a "fui/estuve", y hatte a "tenía" o "tuve": el alemán no hace esa distinción.',
      ejemplos: [
        { de: 'Ich war gestern im Kino.', es: 'Ayer estuve en el cine. / Ayer fui al cine.' },
        { de: 'Wo warst du am Wochenende?', es: '¿Dónde estuviste el fin de semana?' },
        { de: 'Wir hatten keine Zeit.', es: 'No teníamos tiempo. / No tuvimos tiempo.' },
        { de: 'Er war krank und hatte Fieber.', es: 'Estaba enfermo y tenía fiebre.' }
      ],
      tip: 'Regla práctica de A1: para contar el pasado usa war/hatte con sein y haben, y Perfekt con todos los demás verbos (Ich war in Berlin und habe viel gesehen).'
    },
    {
      id: 'a1-27',
      titulo: 'Ja/Nein-Fragen y doch',
      subtitulo: 'el verbo en posición 1; ja, nein, doch',
      regla_base: 'En las preguntas de sí/no el verbo conjugado va en la posición 1 y el sujeto justo después: Kommst du? Hast du Zeit? Se responde con ja o nein; a una pregunta NEGATIVA se responde doch para decir "sí".',
      tabla: { headers: ['Pregunta', 'Respuesta "sí"', 'Respuesta "no"'], rows: [['Hast du Zeit?', 'Ja, ich habe Zeit.', 'Nein, ich habe keine Zeit.'], ['Kommst du mit?', 'Ja, gern.', 'Nein, leider nicht.'], ['Hast du keine Zeit?', 'Doch, ich habe Zeit.', 'Nein, ich habe keine Zeit.'], ['Kommst du nicht mit?', 'Doch, ich komme mit.', 'Nein, ich komme nicht mit.']] },
      excepciones: 'No hagas la pregunta solo con la entonación, como en español (*Du kommst?): en alemán el verbo pasa al principio (Kommst du?). Con modales y separables el marco se mantiene: Kannst du morgen kommen? Rufst du mich an? Con Sie: Kommen Sie aus Venezuela?',
      explicacion: 'Las preguntas que se responden con sí o no (Entscheidungsfragen) tienen un orden propio: el verbo conjugado abre la frase (posición 1), luego viene el sujeto y después el resto: "Wohnst du in Berlin?", "Ist das dein Auto?". La entonación sube al final, mientras que en las W-Fragen (a1-07) baja. En español basta con cambiar la entonación ("¿Tú vienes?"), pero en alemán es obligatorio mover el verbo. Las respuestas son ja (sí) o nein (no). La palabra doch no tiene equivalente directo en español: se usa para contradecir una pregunta negativa. Si alguien pregunta "Hast du keinen Hunger?" (¿No tienes hambre?) y sí tienes hambre, no se responde "Ja", sino "Doch, ich habe Hunger". Si de verdad no tienes hambre, la respuesta es "Nein, ich habe keinen Hunger".',
      ejemplos: [
        { de: 'Sprechen Sie Spanisch? — Ja, ein bisschen.', es: '¿Habla usted español? — Sí, un poco.' },
        { de: 'Bist du müde? — Nein, ich bin nicht müde.', es: '¿Estás cansado? — No, no estoy cansado.' },
        { de: 'Kannst du mir helfen?', es: '¿Me puedes ayudar? (modal en posición 1, infinitivo al final)' },
        { de: 'Kommst du nicht mit? — Doch!', es: '¿No vienes? — ¡Claro que sí! (doch contradice la negación)' }
      ],
      tip: 'Si la pregunta lleva nicht o kein y quieres decir que sí, la respuesta es siempre doch. Piensa en doch como "¡claro que sí!".'
    },
    {
      id: 'a1-28',
      titulo: 'es gibt + Akkusativ',
      subtitulo: 'hay: Es gibt einen Park.',
      regla_base: '"Es gibt" significa "hay" y siempre lleva acusativo: Es gibt einen Supermarkt (der → einen). El verbo no cambia en plural: Es gibt viele Cafés. En negación: Es gibt keinen / keine / kein…',
      tabla: { headers: ['', 'Masc.', 'Fem.', 'Neutro', 'Plural'], rows: [['Es gibt…', 'einen Park', 'eine Bank', 'ein Café', 'Cafés / viele Cafés'], ['Es gibt kein…', 'keinen Park', 'keine Bank', 'kein Café', 'keine Cafés']] },
      excepciones: 'es es obligatorio (no *Gibt einen Park). Con otro elemento en posición 1 hay inversión: Hier gibt es einen Park. Pregunta: Gibt es hier eine Apotheke? Nunca *Es geben, ni siquiera en plural.',
      explicacion: 'Para decir que algo existe en un lugar, el español usa "hay", que no cambia nunca. El alemán usa la expresión fija "es gibt" (literalmente "ello da"), que tampoco cambia en singular ni en plural: el verbo es siempre gibt porque el sujeto gramatical es "es". Lo que viene después es el objeto directo, así que va en acusativo: el masculino cambia a einen/keinen (Es gibt einen Park, Es gibt keinen Supermarkt), mientras que femenino, neutro y plural no cambian (eine Bank, ein Kino, viele Restaurants). Como "es" no puede omitirse, si la frase empieza por otro elemento se aplica V2 con inversión: "In meiner Stadt gibt es einen Markt". Para preguntar: "Gibt es hier ein Restaurant?" (¿Hay un restaurante por aquí?). Es una estructura muy frecuente para describir la ciudad, la vivienda o un menú.',
      ejemplos: [
        { de: 'In meiner Straße gibt es einen Supermarkt.', es: 'En mi calle hay un supermercado. (der → einen)' },
        { de: 'Gibt es hier eine Apotheke?', es: '¿Hay una farmacia por aquí?' },
        { de: 'Es gibt keinen Parkplatz.', es: 'No hay estacionamiento. (kein → keinen)' },
        { de: 'Im Kühlschrank gibt es Milch und Eier.', es: 'En la nevera hay leche y huevos. (sin artículo)' }
      ],
      tip: 'Fórmula fija: es gibt + acusativo. Piensa "hay = es gibt" y revisa solo el masculino: einen / keinen. Nunca *Es gibt ein Park ni *Es geben viele Cafés.'
    }
];
