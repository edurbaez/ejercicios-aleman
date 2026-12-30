// Pronunciation rules for aussprache.html. In `palabra`, [brackets] mark the letters the rule is about
// (highlighted on screen, stripped before TTS). `aproximacion` uses Spanish spelling: doubled vowel = long vowel,
// accent mark = stressed syllable, "h" = soft aspirated h (air only, not a rasping j), "ç" = Ich-Laut (very soft "sh"),
// "j" = Spanish j (only for the Ach-Laut), "sch" = "sh".
window.AUSSPRACHE_CATEGORIAS = [
  { id: 'alfabeto', label: 'Alfabeto y primeras frases' },
  { id: 'vocales', label: 'Vocales y diptongos' },
  { id: 'umlaute', label: 'Umlaute' },
  { id: 'consonantes', label: 'Consonantes' },
  { id: 'finales', label: 'Final de palabra' },
  { id: 'ritmo', label: 'Acento y pausas' },
];

window.AUSSPRACHE = [
  // ── Alfabeto (nombres de las letras) ──
  {
    id: 'abc-vocales', categoria: 'alfabeto', grafia: 'A · E · I · O · U', suenaComo: 'aa, ee, ii, oo, uu',
    explicacion: 'Las vocales se llaman como suenan, pero largas. Cuidado al deletrear: la «E» alemana es muy cerrada y puede parecerte una «i».',
    ejemplos: [
      { palabra: '[A]', aproximacion: 'aa', traduccion: 'como en Abend (noche)' },
      { palabra: '[E]', aproximacion: 'ee', traduccion: 'como en Tee (té)' },
      { palabra: '[I]', aproximacion: 'ii', traduccion: 'como en Igel (erizo)' },
      { palabra: '[O]', aproximacion: 'oo', traduccion: 'como en Obst (fruta)' },
      { palabra: '[U]', aproximacion: 'uu', traduccion: 'como en Uhr (reloj)' },
    ],
  },
  {
    id: 'abc-b-m', categoria: 'alfabeto', grafia: 'B – M', suenaComo: 'bee, tsee, dee…',
    explicacion: 'Las que más se confunden: la «C» se llama «tsee», la «G» es «guee» (nunca «je»), la «H» es «haa» con aire y la «J» es «yot».',
    ejemplos: [
      { palabra: '[B]', aproximacion: 'bee', traduccion: 'como en Brot (pan)' },
      { palabra: '[C]', aproximacion: 'tsee', traduccion: 'como en Computer (computadora)' },
      { palabra: '[D]', aproximacion: 'dee', traduccion: 'como en Danke (gracias)' },
      { palabra: '[F]', aproximacion: 'ef', traduccion: 'como en Frau (mujer)' },
      { palabra: '[G]', aproximacion: 'guee', traduccion: 'como en Geld (dinero)' },
      { palabra: '[H]', aproximacion: 'haa', traduccion: 'como en Haus (casa)' },
      { palabra: '[J]', aproximacion: 'yot', traduccion: 'como en Jahr (año)' },
      { palabra: '[K]', aproximacion: 'kaa', traduccion: 'como en Kaffee (café)' },
      { palabra: '[L]', aproximacion: 'el', traduccion: 'como en Lampe (lámpara)' },
      { palabra: '[M]', aproximacion: 'em', traduccion: 'como en Mann (hombre)' },
    ],
  },
  {
    id: 'abc-n-z', categoria: 'alfabeto', grafia: 'N – Z', suenaComo: 'en, pee, kuu…',
    explicacion: 'Las que más se confunden: la «V» se llama «fau», la «W» es «vee», la «Y» es «ÜPsilon» y la «Z» es «tset».',
    ejemplos: [
      { palabra: '[N]', aproximacion: 'en', traduccion: 'como en Name (nombre)' },
      { palabra: '[P]', aproximacion: 'pee', traduccion: 'como en Park (parque)' },
      { palabra: '[Q]', aproximacion: 'kuu', traduccion: 'como en Quittung (recibo)' },
      { palabra: '[R]', aproximacion: 'ea', traduccion: 'como en Rot (rojo)' },
      { palabra: '[S]', aproximacion: 'es', traduccion: 'como en Sonne (sol)' },
      { palabra: '[T]', aproximacion: 'tee', traduccion: 'como en Tisch (mesa)' },
      { palabra: '[V]', aproximacion: 'fau', traduccion: 'como en Vater (padre)' },
      { palabra: '[W]', aproximacion: 'vee', traduccion: 'como en Wasser (agua)' },
      { palabra: '[X]', aproximacion: 'iks', traduccion: 'como en Taxi (taxi)' },
      { palabra: '[Y]', aproximacion: 'üpsilon', traduccion: 'como en Handy (celular)' },
      { palabra: '[Z]', aproximacion: 'tset', traduccion: 'como en Zeit (tiempo)' },
    ],
  },
  {
    id: 'abc-especiales', categoria: 'alfabeto', grafia: 'Ä · Ö · Ü · ß', suenaComo: 'letras propias del alemán',
    explicacion: 'Las tres vocales con puntos se nombran con su propio sonido (mira la categoría Umlaute). La «ß» se llama «es-tset», nunca va al principio de palabra y suena como una «s» normal.',
    ejemplos: [
      { palabra: '[Ä]', aproximacion: 'ää (e abierta)', traduccion: 'como en Käse (queso)' },
      { palabra: '[Ö]', aproximacion: 'öö', traduccion: 'como en Öl (aceite)' },
      { palabra: '[Ü]', aproximacion: 'üü', traduccion: 'como en Übung (ejercicio)' },
      { palabra: '[ß]', aproximacion: 'es-tsét', traduccion: 'como en Straße (calle)' },
    ],
  },
  {
    id: 'abc-deletrear', categoria: 'alfabeto', grafia: 'deletrear', suenaComo: 'Wie schreibt man das?',
    explicacion: 'Así te lo piden y así respondes. Cuando una letra va dos veces se dice «Doppel-»: «Anna» es «A, Doppel-N, A». En un correo, la @ se dice «at» (como en inglés) y el punto «Punkt».',
    ejemplos: [
      { palabra: 'Wie schreibt man das?', aproximacion: 'vii schraipt man das', traduccion: '¿cómo se escribe eso?' },
      { palabra: '[Doppel]-N', aproximacion: 'dópel en', traduccion: 'doble n' },
      { palabra: '[Punkt]', aproximacion: 'punkt', traduccion: 'punto' },
    ],
  },
  {
    id: 'abc-auxilio', categoria: 'alfabeto', grafia: 'frases de auxilio', suenaComo: 'cuando no entiendes',
    explicacion: 'Apréndelas de memoria, sin analizarlas: te sirven desde la primera clase.',
    ejemplos: [
      { palabra: 'Ich verstehe nicht.', aproximacion: 'iç fea-schtée-e niçt', traduccion: 'no entiendo' },
      { palabra: 'Noch einmal, bitte.', aproximacion: 'noj áinmaal, bíte', traduccion: 'otra vez, por favor' },
      { palabra: 'Wie bitte?', aproximacion: 'vii bíte', traduccion: '¿cómo dice?' },
    ],
  },
  {
    id: 'abc-du', categoria: 'alfabeto', grafia: 'preguntar de tú', suenaComo: 'du',
    explicacion: 'Con compañeros, amigos y niños se usa «du» (tú). Con adultos que no conoces se usa «Sie» (usted): «Wie heißen Sie?».',
    ejemplos: [
      { palabra: 'Wie heißt [du]?', aproximacion: 'vii haist duu', traduccion: '¿cómo te llamas?' },
      { palabra: 'Woher kommst [du]?', aproximacion: 'vohéa komst duu', traduccion: '¿de dónde vienes?' },
      { palabra: 'Wo wohnst [du]?', aproximacion: 'voo voonst duu', traduccion: '¿dónde vives?' },
      { palabra: 'Wie alt bist [du]?', aproximacion: 'vii alt bist duu', traduccion: '¿cuántos años tienes?' },
    ],
  },
  // ── Vocales y diptongos ──
  {
    id: 'ei', categoria: 'vocales', grafia: 'ei / ai', suenaComo: 'ai',
    explicacion: 'El diptongo «ei» nunca se lee «e-i»: suena «ai», como en «baile». Truco para no confundirlo con «ie»: en «ei» se pronuncian las dos letras como «ai»; en «ie» solo suena una «i» larga.',
    ejemplos: [
      { palabra: 'schr[ei]ben', aproximacion: 'schraiben', traduccion: 'escribir' },
      { palabra: 'm[ei]n', aproximacion: 'main', traduccion: 'mi' },
      { palabra: 'Z[ei]t', aproximacion: 'tsait', traduccion: 'tiempo' },
      { palabra: 'Fr[ei]tag', aproximacion: 'fráitak', traduccion: 'viernes' },
    ],
  },
  {
    id: 'ie', categoria: 'vocales', grafia: 'ie', suenaComo: 'ii (i larga)',
    explicacion: '«ie» es una sola «i» larga; la «e» no se pronuncia, solo indica que la «i» se alarga.',
    ejemplos: [
      { palabra: 'L[ie]be', aproximacion: 'líibe', traduccion: 'amor' },
      { palabra: 'sp[ie]len', aproximacion: 'schpíilen', traduccion: 'jugar' },
      { palabra: 'Br[ie]f', aproximacion: 'briif', traduccion: 'carta' },
      { palabra: 's[ie]ben', aproximacion: 'síiben', traduccion: 'siete' },
    ],
  },
  {
    id: 'eu', categoria: 'vocales', grafia: 'eu / äu', suenaComo: 'oi',
    explicacion: '«eu» y «äu» suenan igual: «oi», como en «hoy».',
    ejemplos: [
      { palabra: 'h[eu]te', aproximacion: 'hóite', traduccion: 'hoy' },
      { palabra: 'D[eu]tsch', aproximacion: 'doitsch', traduccion: 'alemán' },
      { palabra: 'Fr[eu]nd', aproximacion: 'froint', traduccion: 'amigo' },
      { palabra: 'H[äu]ser', aproximacion: 'hóiser', traduccion: 'casas' },
    ],
  },
  {
    id: 'au', categoria: 'vocales', grafia: 'au', suenaComo: 'au',
    explicacion: 'Igual que en español: «au», como en «causa».',
    ejemplos: [
      { palabra: 'H[au]s', aproximacion: 'haus', traduccion: 'casa' },
      { palabra: 'Fr[au]', aproximacion: 'frau', traduccion: 'mujer / señora' },
      { palabra: 'k[au]fen', aproximacion: 'káufen', traduccion: 'comprar' },
    ],
  },
  {
    id: 'larga', categoria: 'vocales', grafia: 'aa / ee / oo · vocal + h', suenaComo: 'vocal larga',
    explicacion: 'Una vocal doble o seguida de «h» se alarga: se mantiene el doble de tiempo. La «h» detrás de una vocal no suena. Alargar o no cambia el significado.',
    ejemplos: [
      { palabra: 'B[oo]t', aproximacion: 'boot', traduccion: 'barco' },
      { palabra: 'S[oh]n', aproximacion: 'soon', traduccion: 'hijo' },
      { palabra: 'f[ah]ren', aproximacion: 'fáaren', traduccion: 'conducir / ir' },
      { palabra: 'T[ee]', aproximacion: 'tee', traduccion: 'té' },
    ],
  },
  {
    id: 'larga-abierta', categoria: 'vocales', grafia: 'vocal al final de sílaba / ante 1 consonante', suenaComo: 'vocal larga',
    explicacion: 'Es el caso más frecuente: una vocal al final de una sílaba (sílaba abierta) o seguida de una sola consonante suele ser larga: «Na-me», «le-sen», «Tag», «gut», «Brot». Si hay dos consonantes distintas después («Kind», «Hand», «danke»), la vocal suele ser corta. Excepciones comunes: «mit», «das», «es», «in», «an».',
    ejemplos: [
      { palabra: 'N[a]me', aproximacion: 'náame', traduccion: 'nombre' },
      { palabra: 'l[e]sen', aproximacion: 'léesen', traduccion: 'leer' },
      { palabra: 'T[a]g', aproximacion: 'taak', traduccion: 'día' },
      { palabra: 'g[u]t', aproximacion: 'guut', traduccion: 'bueno' },
      { palabra: 'Br[o]t', aproximacion: 'broot', traduccion: 'pan' },
    ],
  },
  {
    id: 'corta', categoria: 'vocales', grafia: 'vocal + consonante doble', suenaComo: 'vocal corta',
    explicacion: 'Una consonante doble (tt, mm, nn, ss…) indica que la vocal anterior es corta y seca. La consonante doble se pronuncia como una sola. Compara «Miete» (míite, alquiler) con «Mitte» (míte, centro).',
    ejemplos: [
      { palabra: 'Be[tt]', aproximacion: 'bet', traduccion: 'cama' },
      { palabra: 'Mi[tt]e', aproximacion: 'míte', traduccion: 'centro' },
      { palabra: 'ko[mm]en', aproximacion: 'kómen', traduccion: 'venir' },
      { palabra: 'Ma[nn]', aproximacion: 'man', traduccion: 'hombre' },
    ],
  },

  // ── Umlaute ──
  {
    id: 'ae', categoria: 'umlaute', grafia: 'ä', suenaComo: 'e (abierta)',
    explicacion: '«ä» suena prácticamente como la «e» española, un poco más abierta. Puede ser larga o corta, igual que las demás vocales: en «Mädchen», «Käse» y «Bär» es larga; en «Äpfel» es corta (hay doble consonante cerca).',
    ejemplos: [
      { palabra: 'M[ä]dchen', aproximacion: 'méetçen', traduccion: 'chica' },
      { palabra: 'K[ä]se', aproximacion: 'kéese', traduccion: 'queso' },
      { palabra: '[Ä]pfel', aproximacion: 'épfel', traduccion: 'manzanas' },
    ],
  },
  {
    id: 'oe', categoria: 'umlaute', grafia: 'ö', suenaComo: 'e con labios de o',
    explicacion: 'No existe en español. Di «e» y, sin mover la lengua, redondea los labios como para decir «o».',
    ejemplos: [
      { palabra: 'sch[ö]n', aproximacion: 'schöön', traduccion: 'bonito' },
      { palabra: 'h[ö]ren', aproximacion: 'höören', traduccion: 'oír' },
      { palabra: 'K[ö]ln', aproximacion: 'köln', traduccion: 'Colonia' },
    ],
  },
  {
    id: 'ue', categoria: 'umlaute', grafia: 'ü / y', suenaComo: 'i con labios de u',
    explicacion: 'Tampoco existe en español. Di «i» y redondea los labios como para decir «u», sin mover la lengua. La «y» en palabras de origen griego suena igual.',
    ejemplos: [
      { palabra: 'm[ü]de', aproximacion: 'müüde', traduccion: 'cansado' },
      { palabra: 'T[ü]r', aproximacion: 'tüür', traduccion: 'puerta' },
      { palabra: 'f[ü]nf', aproximacion: 'fünf', traduccion: 'cinco' },
      { palabra: 'Ph[y]sik', aproximacion: 'füsíik', traduccion: 'física' },
    ],
  },

  // ── Consonantes ──
  {
    id: 'sch', categoria: 'consonantes', grafia: 'sch', suenaComo: 'sh',
    explicacion: 'Como cuando pides silencio: «shhh». Es un solo sonido, no «s» + «ch».',
    ejemplos: [
      { palabra: '[Sch]ule', aproximacion: 'schúule', traduccion: 'escuela' },
      { palabra: 'Ti[sch]', aproximacion: 'tisch', traduccion: 'mesa' },
      { palabra: '[sch]nell', aproximacion: 'schnel', traduccion: 'rápido' },
    ],
  },
  {
    id: 'sp-st', categoria: 'consonantes', grafia: 'sp- / st- (inicio)', suenaComo: 'schp / scht',
    explicacion: 'Al inicio de una palabra o de una parte de palabra compuesta, la «s» de «sp» y «st» suena «sch». En medio o al final de la palabra suena «s» normal (Fenster = fénster). No pongas una «e» delante, como en español («eSport», «eStraße»): se dice «schport», «schtráase».',
    ejemplos: [
      { palabra: '[Sp]ort', aproximacion: 'schport', traduccion: 'deporte' },
      { palabra: '[St]raße', aproximacion: 'schtráase', traduccion: 'calle' },
      { palabra: 'ver[st]ehen', aproximacion: 'ferschtéen', traduccion: 'entender' },
      { palabra: 'Fen[st]er', aproximacion: 'fénster', traduccion: 'ventana' },
    ],
  },
  {
    id: 'sin-e-protetica', categoria: 'consonantes', grafia: 's + p / t / k / consonante', suenaComo: 'sin «e» delante',
    explicacion: 'En español no existe «sp-», «st-» ni «sk-» al inicio, así que añadimos una «e» sin darnos cuenta («espagueti», «estrés»). En alemán no: empieza directamente con «sch» + consonante. Practica: no «eschport», sino «schport».',
    ejemplos: [
      { palabra: '[Sp]ort', aproximacion: 'schport (no «eschport»)', traduccion: 'deporte' },
      { palabra: '[St]udent', aproximacion: 'schtudént (no «eschtudént»)', traduccion: 'estudiante' },
      { palabra: '[Sp]anisch', aproximacion: 'schpáanisch', traduccion: 'español' },
      { palabra: '[St]raße', aproximacion: 'schtráase', traduccion: 'calle' },
    ],
  },
  {
    id: 'ich-laut', categoria: 'consonantes', grafia: 'ch tras e, i, ä, ö, ü, ei, eu o consonante', suenaComo: 'sh muy suave (Ich-Laut, «ç»)',
    explicacion: 'Un soplo suave y plano, sin rascar la garganta: coloca la lengua como para decir «i» y deja pasar el aire, como un «sh» muy suave y sin redondear los labios. No es «sch» (Tisch), ni «k», ni la «j» raspada. Compara «Kirche» (kírçe) con «Kirsche» (kírsche). Lo escribimos «ç».',
    ejemplos: [
      { palabra: 'Kir[ch]e', aproximacion: 'kírçe', traduccion: 'iglesia' },
      { palabra: 'i[ch]', aproximacion: 'iç', traduccion: 'yo' },
      { palabra: 'Mil[ch]', aproximacion: 'milç', traduccion: 'leche' },
      { palabra: 'spre[ch]en', aproximacion: 'schpréçen', traduccion: 'hablar' },
    ],
  },
  {
    id: 'ach-laut', categoria: 'consonantes', grafia: 'ch tras a, o, u, au', suenaComo: 'j (Ach-Laut)',
    explicacion: 'Solo aquí la «ch» se parece a la «j» española de «jamón»: se raspa suavemente atrás en la garganta, después de a, o, u y au. Para no confundirla con la «h» (que es solo aire) ni con el Ich-Laut «ç».',
    ejemplos: [
      { palabra: 'Bu[ch]', aproximacion: 'buuj', traduccion: 'libro' },
      { palabra: 'a[ch]t', aproximacion: 'ajt', traduccion: 'ocho' },
      { palabra: 'Na[ch]t', aproximacion: 'najt', traduccion: 'noche' },
      { palabra: 'au[ch]', aproximacion: 'auj', traduccion: 'también' },
    ],
  },
  {
    id: 'chs', categoria: 'consonantes', grafia: 'chs', suenaComo: 'ks',
    explicacion: '«chs» suena como la «x» de «taxi».',
    ejemplos: [
      { palabra: 'se[chs]', aproximacion: 'seks', traduccion: 'seis' },
      { palabra: 'wa[chs]en', aproximacion: 'váksen', traduccion: 'crecer' },
      { palabra: 'Fu[chs]', aproximacion: 'fuks', traduccion: 'zorro' },
    ],
  },
  {
    id: 'h', categoria: 'consonantes', grafia: 'h', suenaComo: 'h aspirada suave / muda',
    explicacion: 'Al inicio de palabra o sílaba la «h» se aspira: solo un soplo de aire, como al empañar un cristal, sin rascar la garganta (más suave que la «j» española). Detrás de una vocal no suena; solo alarga esa vocal. No la omitas: «Hund» no es «und».',
    ejemplos: [
      { palabra: '[H]und', aproximacion: 'hunt', traduccion: 'perro' },
      { palabra: '[H]err', aproximacion: 'her', traduccion: 'señor' },
      { palabra: 'ge[h]en', aproximacion: 'guéen', traduccion: 'ir' },
      { palabra: 'Schu[h]', aproximacion: 'schuu', traduccion: 'zapato' },
    ],
  },
  {
    id: 'g', categoria: 'consonantes', grafia: 'g', suenaComo: 'g de «gato»',
    explicacion: 'La «g» siempre suena como en «gato», también delante de e/i: nunca como la «j» española de «gente».',
    ejemplos: [
      { palabra: '[G]eld', aproximacion: 'guelt', traduccion: 'dinero' },
      { palabra: '[g]ern', aproximacion: 'guern', traduccion: 'con gusto' },
      { palabra: '[G]ift', aproximacion: 'guift', traduccion: 'veneno' },
    ],
  },
  {
    id: 'j', categoria: 'consonantes', grafia: 'j', suenaComo: 'y',
    explicacion: 'La «j» alemana suena como la «y» de «yo», nunca como la «j» española.',
    ejemplos: [
      { palabra: '[J]a', aproximacion: 'ya', traduccion: 'sí' },
      { palabra: '[j]ung', aproximacion: 'yung', traduccion: 'joven' },
      { palabra: '[J]ahr', aproximacion: 'yaar', traduccion: 'año' },
    ],
  },
  {
    id: 'w', categoria: 'consonantes', grafia: 'w', suenaComo: 'v (dientes sobre el labio)',
    explicacion: 'La «w» es la «v» del inglés o del francés: apoya los dientes de arriba en el labio inferior y haz vibrar. No es la «b» española.',
    ejemplos: [
      { palabra: '[W]asser', aproximacion: 'váser', traduccion: 'agua' },
      { palabra: '[w]ie', aproximacion: 'vii', traduccion: 'cómo' },
      { palabra: '[W]ohnung', aproximacion: 'vóonung', traduccion: 'piso' },
    ],
  },
  {
    id: 'v', categoria: 'consonantes', grafia: 'v', suenaComo: 'f',
    explicacion: 'En palabras alemanas la «v» suena «f». En palabras de origen extranjero suena como la «w» alemana (Vase, Klavier, Universität).',
    ejemplos: [
      { palabra: '[v]iel', aproximacion: 'fiil', traduccion: 'mucho' },
      { palabra: '[V]ogel', aproximacion: 'fóoguel', traduccion: 'pájaro' },
      { palabra: '[v]ergessen', aproximacion: 'ferguésen', traduccion: 'olvidar' },
    ],
  },
  {
    id: 'z', categoria: 'consonantes', grafia: 'z / tz', suenaComo: 'ts',
    explicacion: 'La «z» y la «tz» suenan «ts», como en «tsunami». Nunca como la «z» española.',
    ejemplos: [
      { palabra: '[z]ehn', aproximacion: 'tseen', traduccion: 'diez' },
      { palabra: 'Ka[tz]e', aproximacion: 'kátse', traduccion: 'gato' },
      { palabra: '[Z]ug', aproximacion: 'tsuuk', traduccion: 'tren' },
    ],
  },
  {
    id: 's', categoria: 'consonantes', grafia: 's + vocal', suenaComo: 's sonora (zumbido)',
    explicacion: 'Delante de vocal la «s» vibra, como el zumbido de una abeja «zzz» (la «z» del inglés «zoo»). En otras posiciones es una «s» normal.',
    ejemplos: [
      { palabra: '[S]onne', aproximacion: 'sóne', traduccion: 'sol' },
      { palabra: 'Ro[s]e', aproximacion: 'róose', traduccion: 'rosa' },
      { palabra: '[s]ieben', aproximacion: 'síiben', traduccion: 'siete' },
    ],
  },
  {
    id: 'ss', categoria: 'consonantes', grafia: 'ß / ss', suenaComo: 's (fuerte)',
    explicacion: '«ß» y «ss» suenan como una «s» española, sin vibrar. Se escribe «ß» después de vocal larga o diptongo, y «ss» después de vocal corta.',
    ejemplos: [
      { palabra: 'hei[ß]en', aproximacion: 'háisen', traduccion: 'llamarse' },
      { palabra: 'Fu[ß]', aproximacion: 'fuus', traduccion: 'pie' },
      { palabra: 'Wa[ss]er', aproximacion: 'váser', traduccion: 'agua' },
    ],
  },
  {
    id: 'qu', categoria: 'consonantes', grafia: 'qu', suenaComo: 'kv',
    explicacion: '«qu» suena «k» + «v» (la v alemana, con dientes sobre el labio). La «u» no es muda como en español.',
    ejemplos: [
      { palabra: '[Qu]ark', aproximacion: 'kvark', traduccion: 'requesón' },
      { palabra: 'be[qu]em', aproximacion: 'bekvéem', traduccion: 'cómodo' },
    ],
  },
  {
    id: 'pf', categoria: 'consonantes', grafia: 'pf', suenaComo: 'p + f juntas',
    explicacion: 'Se pronuncian las dos: cierra los labios para la «p» y suéltala directamente en una «f».',
    ejemplos: [
      { palabra: '[Pf]erd', aproximacion: 'pfeert', traduccion: 'caballo' },
      { palabra: 'A[pf]el', aproximacion: 'ápfel', traduccion: 'manzana' },
      { palabra: 'Ko[pf]', aproximacion: 'kopf', traduccion: 'cabeza' },
    ],
  },
  {
    id: 'ng', categoria: 'consonantes', grafia: 'ng', suenaComo: 'n nasal (sin «g»)',
    explicacion: 'Es un solo sonido nasal, como la «n» de «tengo» pero sin llegar a pronunciar la «g». En «singen» no se dice «sin-guen»: es «síŋen», con la «n» de «tengo». Lo escribimos «ŋ».',
    ejemplos: [
      { palabra: 'si[ng]en', aproximacion: 'síŋen', traduccion: 'cantar' },
      { palabra: 'la[ng]', aproximacion: 'lang', traduccion: 'largo' },
      { palabra: 'Zeitu[ng]', aproximacion: 'tsáitung', traduccion: 'periódico' },
    ],
  },
  {
    id: 'r', categoria: 'consonantes', grafia: 'r', suenaComo: 'r gutural',
    explicacion: 'La «r» alemana se pronuncia atrás, en la garganta, como un carraspeo suave (similar a la «r» francesa). Es lo más habitual; una «r» española simple (no la «rr» múltiple) también se entiende. Lo importante es vocalizar la «r» al final (-er).',
    ejemplos: [
      { palabra: '[R]ot', aproximacion: 'root', traduccion: 'rojo' },
      { palabra: '[R]adio', aproximacion: 'ráadio', traduccion: 'radio' },
      { palabra: 'g[r]oß', aproximacion: 'groos', traduccion: 'grande' },
    ],
  },
  {
    id: 'th-ph', categoria: 'consonantes', grafia: 'th / ph', suenaComo: 't / f',
    explicacion: 'En palabras de origen griego, «th» suena «t» y «ph» suena «f».',
    ejemplos: [
      { palabra: '[Th]ema', aproximacion: 'téema', traduccion: 'tema' },
      { palabra: '[Th]eater', aproximacion: 'teáata', traduccion: 'teatro' },
      { palabra: '[Ph]ilosophie', aproximacion: 'filosofíi', traduccion: 'filosofía' },
    ],
  },
  {
    id: 'tion', categoria: 'consonantes', grafia: '-tion', suenaComo: 'tsióon',
    explicacion: 'La terminación «-tion» suena «tsióon», con la «o» larga y acentuada.',
    ejemplos: [
      { palabra: 'Informa[tion]', aproximacion: 'informatsióon', traduccion: 'información' },
      { palabra: 'Na[tion]', aproximacion: 'natsióon', traduccion: 'nación' },
    ],
  },

  // ── Final de palabra ──
  {
    id: 'er', categoria: 'finales', grafia: '-er / -r final', suenaComo: 'a',
    explicacion: 'La terminación «-er» no se pronuncia con «r»: suena como una «a» breve. Una «r» final después de vocal larga también se convierte en una «a» suave.',
    ejemplos: [
      { palabra: 'Lehr[er]', aproximacion: 'léera', traduccion: 'profesor' },
      { palabra: 'Kind[er]', aproximacion: 'kínda', traduccion: 'niños' },
      { palabra: 'ab[er]', aproximacion: 'áaba', traduccion: 'pero' },
      { palabra: 'hie[r]', aproximacion: 'híia', traduccion: 'aquí' },
    ],
  },
  {
    id: 'endurecimiento', categoria: 'finales', grafia: 'b / d / g final', suenaComo: 'p / t / k',
    explicacion: 'Al final de una palabra o sílaba, b, d y g se endurecen: suenan p, t y k (Auslautverhärtung).',
    ejemplos: [
      { palabra: 'Hun[d]', aproximacion: 'hunt', traduccion: 'perro' },
      { palabra: 'Ta[g]', aproximacion: 'taak', traduccion: 'día' },
      { palabra: 'gel[b]', aproximacion: 'guelp', traduccion: 'amarillo' },
      { palabra: 'Aben[d]', aproximacion: 'áabent', traduccion: 'tarde / noche' },
    ],
  },
  {
    id: 'ig', categoria: 'finales', grafia: '-ig final', suenaComo: 'iç',
    explicacion: 'La terminación «-ig» suena «iç», con el Ich-Laut suave. Si le sigue una vocal (richtige), vuelve a sonar «g».',
    ejemplos: [
      { palabra: 'richt[ig]', aproximacion: 'ríçtiç', traduccion: 'correcto' },
      { palabra: 'Kön[ig]', aproximacion: 'kööniç', traduccion: 'rey' },
      { palabra: 'zwanz[ig]', aproximacion: 'tsvántsiç', traduccion: 'veinte' },
    ],
  },
  {
    id: 'schwa', categoria: 'finales', grafia: '-e final / -el / -em / -er átonas', suenaComo: 'e muy débil (schwa)',
    explicacion: 'La «e» sin acento al final o en las terminaciones «-e», «-el», «-em» no es la «e» plena española: es una vocal corta, relajada y casi neutra («bítte», no «bíteh» con «e» clara y larga). Tampoco la alargues ni la acentúes.',
    ejemplos: [
      { palabra: 'bitt[e]', aproximacion: 'bíte', traduccion: 'por favor' },
      { palabra: 'Nam[e]', aproximacion: 'náame', traduccion: 'nombre' },
      { palabra: 'Schlüss[el]', aproximacion: 'schlüsel', traduccion: 'llave' },
      { palabra: 'Tisch[e]', aproximacion: 'tísche', traduccion: 'mesas' },
    ],
  },
  {
    id: 'en', categoria: 'finales', grafia: '-en átona', suenaComo: 'n (casi sin e)',
    explicacion: 'En la terminación «-en» sin acento la «e» casi desaparece, sobre todo al hablar rápido: «haben» suena «jáabn».',
    ejemplos: [
      { palabra: 'hab[en]', aproximacion: 'háabn', traduccion: 'tener' },
      { palabra: 'mach[en]', aproximacion: 'májn', traduccion: 'hacer' },
      { palabra: 'sag[en]', aproximacion: 'sáagn', traduccion: 'decir' },
    ],
  },
  // ── Acento y pausas ──
  {
    id: 'acento-palabra', categoria: 'ritmo', grafia: 'acento de palabra', suenaComo: 'primera sílaba fuerte',
    explicacion: 'En las palabras alemanas el acento suele caer en la primera sílaba: «ARbeit», «WOhnung», «DANke». Los prefijos inseparables (be-, ge-, ver-, er-, zer-, ent-) son átonos y el acento va a la raíz: «beZAHlen», «verSTEhen». El prefijo separable es siempre tónico: «AN-rufen», «AUF-stehen». En palabras de origen extranjero el acento suele ir al final: «UniversiTÄT», «InformaTION», «StuDENT».',
    ejemplos: [
      { palabra: '[A]rbeit', aproximacion: 'Árbait', traduccion: 'trabajo' },
      { palabra: 'be[zah]len', aproximacion: 'betsáalen', traduccion: 'pagar' },
      { palabra: '[an]rufen', aproximacion: 'ánrufen', traduccion: 'llamar por teléfono' },
      { palabra: 'Universi[tät]', aproximacion: 'universitéet', traduccion: 'universidad' },
      { palabra: 'Stu[dent]', aproximacion: 'schtudént', traduccion: 'estudiante' },
    ],
  },
  {
    id: 'knacklaut', categoria: 'ritmo', grafia: 'golpe glotal (Knacklaut)', suenaComo: 'micropausa antes de vocal',
    explicacion: 'Cuando una palabra o parte de palabra empieza por vocal, se hace una pequeña pausa (cierre rápido de la garganta) antes de la vocal, para no pegarla a lo anterior. Así no se dice «einapfel» sino «ein | Apfel». En español enlazamos las vocales; en alemán no.',
    ejemplos: [
      { palabra: 'ein [A]pfel', aproximacion: 'ain | ápfel', traduccion: 'una manzana' },
      { palabra: 'Ich [a]rbeite', aproximacion: 'iç | árbaite', traduccion: 'yo trabajo' },
      { palabra: 'er [i]st', aproximacion: 'eá | ist', traduccion: 'él es' },
      { palabra: 'Wie [a]lt?', aproximacion: 'vií | alt', traduccion: '¿qué edad?' },
    ],
  },
];
