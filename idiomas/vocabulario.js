(function () {
  const $ = id => document.getElementById(id);
  const LANGS = {
    es: { label: 'Español', voice: 'es-ES' },
    de: { label: 'Alemán', voice: 'de-DE' },
    en: { label: 'Inglés', voice: 'en-US' },
    fr: { label: 'Francés', voice: 'fr-FR' },
  };
  const LEVELS = {
    a2: { label: 'A2', base: '/DataA2.json', extra: '/idiomas/vocab-a2.json' },
    b1: { label: 'B1', base: '/DataB1.json', extra: '/idiomas/vocab-b1.json' },
  };
  const QUICK = [['de', 'en'], ['es', 'fr'], ['en', 'fr'], ['es', 'en']];
  const WRONG_MS = 500;
  const SILENT_OK_MS = 500;
  const SILENT_ALMOST_MS = 1200;
  const PREFS_KEY = 'vocab4-prefs';

  let lists = {};
  let session = null;
  let current = null;
  let advanceTimer = 0;
  let onlyFailed = false;
  let lastPair = ['de', 'en'];

  // ── Text helpers ──

  // German case hints ("+ D") and bracketed notes are display-only.
  const bare = s => s.replace(/\([^)]*\)/g, ' ').replace(/\+ [AD]\b/g, ' ').replace(/\s+/g, ' ').trim();
  const norm = s => s.toLowerCase().replace(/[’`´]/g, "'").replace(/[^\p{L}\p{N}' ]/gu, ' ').replace(/\s+/g, ' ').trim();
  const fold = s => s.replace(/ß/g, 'ss').replace(/œ/g, 'oe').normalize('NFD').replace(/\p{M}/gu, '');
  const variants = s => {
    const all = bare(s).split(/\s*\/\s*/).map(norm).filter(Boolean);
    const whole = norm(bare(s));
    return all.includes(whole) ? all : all.concat(whole);
  };
  const ARTICLES = {
    de: /^(der|die|das) /,
    es: /^(el|la|los|las) /,
    fr: /^(le |la |les |l')/,
    en: /^(the|a|an|to) /,
  };
  function splitArticle(s, lang) {
    const m = s.match(ARTICLES[lang]);
    return m ? { art: m[1].trim(), rest: s.slice(m[0].length) } : { art: '', rest: s };
  }

  function oneTypoApart(a, b) {
    if (Math.abs(a.length - b.length) > 1) return false;
    let i = 0;
    while (i < a.length && a[i] === b[i]) i++;
    let x = a.length, y = b.length;
    while (x > i && y > i && a[x - 1] === b[y - 1]) { x--; y--; }
    return x - i <= 1 && y - i <= 1;
  }

  // Returns 'exact', 'almost' or null.
  function matchTyped(input, answer, lang) {
    const typed = splitArticle(norm(bare(input)), lang);
    if (!typed.rest) return null;
    let best = null;
    for (const v of variants(answer)) {
      const want = splitArticle(v, lang);
      const strict = lang !== 'en';
      if (strict && typed.art && typed.art !== want.art) continue;
      const articleOk = !strict || typed.art === want.art;
      if (typed.rest === want.rest) {
        if (articleOk) return 'exact';
        best = 'almost';
        continue;
      }
      const a = fold(typed.rest), b = fold(want.rest);
      const umlaut = want.rest.replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss');
      if (a === b || typed.rest === umlaut || (b.length >= 6 && oneTypoApart(a, b))) best = 'almost';
    }
    return best;
  }

  function checkTyped(input) {
    const { from, to } = session;
    let result = null;
    for (const w of session.pool) {
      if (w !== current && !sharesText(w, current, from)) continue;
      const m = matchTyped(input, w[to], to);
      if (m === 'exact') return m;
      result = result || m;
    }
    // A "typo" that spells another word of the level is a wrong word, not a typo.
    if (result) {
      const text = splitArticle(norm(bare(input)), to).rest;
      const isOther = session.pool.some(w => !sharesText(w, current, to) &&
        variants(w[to]).some(v => splitArticle(v, to).rest === text));
      if (isOther) return null;
    }
    return result;
  }

  const sharesText = (a, b, lang) => {
    const vb = variants(b[lang]);
    return variants(a[lang]).some(v => vb.includes(v));
  };

  // ── Storage and spaced repetition ──

  const read = (key, fallback) => {
    try { return JSON.parse(localStorage.getItem(key)) || fallback; } catch (e) { return fallback; }
  };
  const write = (key, value) => {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { console.warn('vocab4 storage:', e); }
  };
  const srsKey = () => 'vocab4-srs:' + $('level').value + ':' + $('from').value + '>' + $('to').value;
  const dayStart = offset => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() + offset);
    return d.getTime();
  };
  const isDue = card => card.due <= Date.now();
  // Cards saved before the flag existed: reps 0 means the last answer was wrong.
  const isFailed = card => !!card && (card.failed ?? card.reps === 0);

  function nextCard(prev, correct) {
    // Extra practice before the due date must not push the card further away.
    if (prev && correct && !isDue(prev)) return { ...prev, failed: false };
    const ease = prev ? prev.ease : 2.5;
    if (!correct) return { reps: 0, interval: 1, ease: Math.max(1.3, ease - 0.2), due: dayStart(1), failed: true };
    const reps = (prev ? prev.reps : 0) + 1;
    const interval = reps === 1 ? 1 : reps === 2 ? 3 : Math.round(prev.interval * ease);
    return { reps, interval, ease, due: dayStart(interval), failed: false };
  }

  // ── Speech ──

  function speak(text, lang, onDone) {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(bare(text).replace(/\s*\/\s*/g, ', ').replace(/…/g, ', '));
    u.lang = LANGS[lang].voice;
    const voice = speechSynthesis.getVoices().find(v => v.lang.replace('_', '-').startsWith(lang));
    const exact = speechSynthesis.getVoices().find(v => v.lang.replace('_', '-') === u.lang);
    if (exact || voice) u.voice = exact || voice;
    if (onDone) u.onend = u.onerror = onDone;
    speechSynthesis.speak(u);
  }

  // ── Setup ──

  async function fetchJson(url) {
    const r = await fetch(url);
    if (!r.ok) throw new Error(url + ' ' + r.status);
    return r.json();
  }

  async function loadLevel() {
    const level = LEVELS[$('level').value];
    $('start').disabled = true;
    try {
      const [base, extra] = await Promise.all([fetchJson(level.base), fetchJson(level.extra)]);
      lists = {};
      for (const name in base) {
        lists[name] = base[name].de.map((de, i) => {
          const t = extra[de];
          return t && { de, es: base[name].es[i], en: t[0], fr: t[1], deOnly: !!t[2], list: name };
        }).filter(Boolean);
      }
    } catch (e) {
      console.error('vocab4 load:', e);
      lists = {};
      $('stats').textContent = 'No se pudo cargar el vocabulario. Recarga la página.';
      return;
    }
    const sel = $('list'), previous = sel.value || read(PREFS_KEY, {}).list;
    sel.replaceChildren(new Option('Todas', ''));
    Object.keys(lists).forEach(n => sel.add(new Option(n, n)));
    sel.value = lists[previous] ? previous : '';
    refresh();
  }

  // Everything usable with the chosen pair; German particles have no real equivalent elsewhere.
  function levelWords() {
    const german = $('from').value === 'de' || $('to').value === 'de';
    return Object.values(lists).flat().filter(w => german || !w.deOnly);
  }
  function chosenWords() {
    const name = $('list').value;
    return levelWords().filter(w => !name || w.list === name);
  }

  function refresh() {
    lastPair = [$('from').value, $('to').value];
    write(PREFS_KEY, { from: $('from').value, to: $('to').value, level: $('level').value, list: $('list').value, count: $('count').value, write: $('write').checked, audio: $('audio').checked });
    [...$('quick').children].forEach(b => b.setAttribute('aria-pressed', b.dataset.pair === $('from').value + '>' + $('to').value));
    const words = chosenWords();
    const cards = read(srsKey(), {});
    const failed = words.filter(w => isFailed(cards[w.de]));
    const shown = onlyFailed ? failed : words;
    renderWords(shown, cards);
    $('only-failed').textContent = onlyFailed ? 'Ver toda la lista' : `Ver falladas (${failed.length})`;
    $('only-failed').setAttribute('aria-pressed', onlyFailed);
    $('start').textContent = onlyFailed ? 'Practicar falladas' : 'Empezar';
    $('start').disabled = !shown.length;
    const seen = words.filter(w => cards[w.de]);
    const due = seen.filter(w => isDue(cards[w.de])).length;
    $('stats').textContent = `${words.length} palabras · ${due} para repasar hoy · ${words.length - seen.length} nuevas`;
  }

  function renderWords(words, cards) {
    const from = $('from').value, to = $('to').value;
    $('th-from').textContent = LANGS[from].label;
    $('th-to').textContent = LANGS[to].label;
    $('no-words').hidden = words.length > 0;
    $('words').replaceChildren(...words.map(w => {
      const tr = document.createElement('tr');
      const failed = isFailed(cards[w.de]);
      if (failed) tr.className = 'failed';
      [from, to].forEach((lang, i) => {
        const td = tr.insertCell();
        td.lang = lang;
        td.textContent = (failed && !i ? '✗ ' : '') + w[lang];
      });
      return tr;
    }));
  }

  function setPair(from, to) {
    $('from').value = from;
    $('to').value = to;
    refresh();
  }

  // ── Session ──

  function shuffle(a) {
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function startChosen() {
    const cards = read(srsKey(), {});
    const words = chosenWords().filter(w => !onlyFailed || isFailed(cards[w.de]));
    const count = Math.floor(Number($('count').value));
    startSession(words, count > 0 ? count : words.length);
  }

  function startSession(chosen, size) {
    const cards = read(srsKey(), {});
    const words = shuffle(chosen.slice());
    const due = words.filter(w => cards[w.de] && isDue(cards[w.de])).sort((a, b) => cards[a.de].due - cards[b.de].due);
    const fresh = words.filter(w => !cards[w.de]);
    const later = words.filter(w => cards[w.de] && !isDue(cards[w.de]));
    const queue = shuffle(due.concat(fresh, later).slice(0, size));
    if (!queue.length) return;
    session = {
      key: srsKey(), from: $('from').value, to: $('to').value, write: $('write').checked, audio: $('audio').checked,
      pool: levelWords(), queue, total: queue.length, done: 0, correct: 0, graded: new Set(), failed: [],
    };
    show('game');
    $('game-fails').hidden = true;
    renderGameFails();
    nextQuestion();
  }

  function show(id) {
    ['setup', 'game', 'end'].forEach(s => { $(s).hidden = s !== id; });
  }

  function pickOptions(word) {
    const { from, to, pool } = session;
    const isNoun = w => /^(der|die|das) /.test(w.de);
    const picked = [word];
    const add = candidates => {
      for (const w of shuffle(candidates.slice())) {
        if (picked.length === 4) return;
        if (sharesText(w, word, from) || picked.some(p => sharesText(w, p, to))) continue;
        picked.push(w);
      }
    };
    const sameKind = pool.filter(w => isNoun(w) === isNoun(word));
    add(sameKind.filter(w => w.list === word.list));
    add(sameKind);
    add(pool);
    return shuffle(picked);
  }

  function nextQuestion() {
    clearTimeout(advanceTimer);
    session.locked = false;
    if (!session.queue.length) return finish();
    current = session.queue.shift();
    const { from, to } = session;
    $('progress').textContent = session.graded.has(current.de)
      ? 'Repaso de fallos' : `${session.done + 1} de ${session.total}`;
    $('dir').textContent = LANGS[from].label + ' → ' + LANGS[to].label;
    $('word').textContent = current[from];
    $('word').lang = from;
    $('feedback').hidden = true;
    $('options').hidden = session.write;
    $('form').hidden = !session.write;
    if (session.write) {
      $('typed-label').textContent = 'Escribe en ' + LANGS[to].label.toLowerCase();
      $('typed').value = '';
      $('typed').lang = to;
      $('typed').readOnly = false;
      $('override').hidden = !session.missed;
      if (session.missed) $('override').textContent = `«${session.missed.typed}» también valía`;
      $('typed').focus();
      return;
    }
    $('options').replaceChildren(...pickOptions(current).map((w, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'opt';
      b.lang = to;
      b.textContent = `${i + 1}. ${w[to]}`;
      b.onclick = () => {
        if (session.locked) return;
        [...$('options').children].forEach(x => { x.disabled = true; });
        if (w !== current) b.classList.add('bad');
        answered(w === current ? 'exact' : null);
      };
      b.word = w;
      return b;
    }));
  }

  function grade(correct) {
    const first = !session.graded.has(current.de);
    let undo;
    if (first) {
      session.graded.add(current.de);
      session.done++;
      const cards = read(session.key, {});
      undo = cards[current.de];
      cards[current.de] = nextCard(undo, correct);
      write(session.key, cards);
      if (correct) session.correct++;
      else session.failed.push(current);
    }
    if (!correct) session.queue.push(current);
    session.missed = !correct && session.write ? { word: current, first, undo, typed: $('typed').value.trim() } : null;
    renderGameFails();
  }

  function answered(result) {
    const { to } = session;
    session.locked = true;
    $('override').hidden = true;
    grade(!!result);
    [...$('options').children].forEach(b => { if (b.word === current) b.classList.add('ok'); });
    $('feedback').className = 'card feedback ' + (result ? 'ok' : 'bad');
    $('verdict').textContent = result === 'exact' ? '✓ Correcto' : result ? '✓ Casi: fíjate en cómo se escribe' : '✗ No es correcto';
    $('answer').textContent = current[to];
    $('answer').lang = to;
    $('others').textContent = Object.keys(LANGS).filter(l => l !== to && l !== session.from)
      .map(l => LANGS[l].label + ': ' + current[l]).join(' · ');
    $('feedback').hidden = false;
    if (window.speechSynthesis) speechSynthesis.cancel();
    if (!result) return advanceAfter(WRONG_MS);
    if (!session.audio || !window.speechSynthesis) return advanceAfter(result === 'exact' ? SILENT_OK_MS : SILENT_ALMOST_MS);
    const word = current;
    // Some browsers never fire onend (no voice, muted tab), so a timer always backs it up.
    advanceAfter(2500 + word[to].length * 100);
    speak(word[to], to, () => { if (session.locked && current === word) advanceAfter(200); });
  }

  function advanceAfter(ms) {
    clearTimeout(advanceTimer);
    advanceTimer = setTimeout(nextQuestion, ms);
  }

  // Wrong answers only stay 0.5 s on screen, so a valid synonym is claimed from the next question.
  function overrideWrong() {
    const { word, first, undo } = session.missed;
    session.missed = null;
    $('override').hidden = true;
    if (first) {
      session.failed = session.failed.filter(w => w !== word);
      session.correct++;
      const cards = read(session.key, {});
      cards[word.de] = nextCard(undo, true);
      write(session.key, cards);
      renderGameFails();
    }
    const i = session.queue.lastIndexOf(word);
    if (i >= 0) session.queue.splice(i, 1);
    else if (current === word) return nextQuestion();
    $('typed').focus();
  }

  function failsList() {
    const ul = document.createElement('ul');
    session.failed.forEach(w => {
      const li = document.createElement('li');
      li.textContent = w[session.from] + ' → ' + w[session.to];
      ul.appendChild(li);
    });
    return ul;
  }

  function renderGameFails() {
    const n = session.failed.length;
    if (!n) $('game-fails').hidden = true;
    $('show-fails').hidden = !n;
    $('show-fails').textContent = `Falladas (${n})`;
    $('show-fails').setAttribute('aria-expanded', !$('game-fails').hidden);
    $('game-fails').replaceChildren(failsList());
  }

  function finish() {
    clearTimeout(advanceTimer);
    session.locked = false;
    $('override').hidden = true;
    if (window.speechSynthesis) speechSynthesis.cancel();
    if (!session.done) { show('setup'); refresh(); return; }
    $('score').textContent = `${session.correct} de ${session.done} a la primera`;
    const box = $('fails');
    box.replaceChildren();
    if (session.failed.length) {
      const p = document.createElement('p');
      p.className = 'muted';
      p.textContent = 'Falladas:';
      box.append(p, failsList());
    }
    $('retry').hidden = !session.failed.length;
    show('end');
  }

  // ── Init ──

  Object.entries(LANGS).forEach(([code, l]) => {
    $('from').add(new Option(l.label, code));
    $('to').add(new Option(l.label, code));
  });
  Object.entries(LEVELS).forEach(([code, l]) => $('level').add(new Option(l.label, code)));
  QUICK.forEach(([from, to]) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'btn';
    b.dataset.pair = from + '>' + to;
    b.textContent = LANGS[from].label + ' → ' + LANGS[to].label;
    b.onclick = () => setPair(from, to);
    $('quick').appendChild(b);
  });

  const prefs = Object.assign({ from: 'de', to: 'en', level: 'b1', audio: true }, read(PREFS_KEY, {}));
  $('from').value = prefs.from;
  $('to').value = prefs.to;
  $('level').value = LEVELS[prefs.level] ? prefs.level : 'b1';
  $('write').checked = !!prefs.write;
  $('audio').checked = !!prefs.audio;
  $('count').value = prefs.count || '';

  ['from', 'to'].forEach((id, i) => {
    $(id).onchange = () => {
      // Picking the language already used on the other side swaps them.
      if ($('from').value === $('to').value) $(i ? 'from' : 'to').value = lastPair[i];
      refresh();
    };
  });
  $('swap').onclick = () => setPair($('to').value, $('from').value);
  $('level').onchange = loadLevel;
  ['list', 'write', 'audio'].forEach(id => { $(id).onchange = refresh; });
  $('count').onchange = refresh;
  $('start').onclick = $('again').onclick = startChosen;
  $('retry').onclick = () => startSession(session.failed, session.failed.length);
  $('only-failed').onclick = () => { onlyFailed = !onlyFailed; refresh(); };
  $('show-fails').onclick = () => {
    $('game-fails').hidden = !$('game-fails').hidden;
    renderGameFails();
    if (session.write) $('typed').focus();
  };
  $('back').onclick = () => { onlyFailed = false; show('setup'); refresh(); };
  $('quit').onclick = finish;
  $('override').onclick = overrideWrong;
  $('say').onclick = () => { if (!session.locked && window.speechSynthesis) speak(current[session.from], session.from); };
  $('form').onsubmit = e => {
    e.preventDefault();
    if (session.locked || !$('typed').value.trim()) return;
    $('typed').readOnly = true;
    answered(checkTyped($('typed').value));
  };
  document.addEventListener('keydown', e => {
    if ($('game').hidden || session.write || session.locked || !/^[1-4]$/.test(e.key)) return;
    const b = $('options').children[e.key - 1];
    if (b) b.click();
  });

  loadLevel();
})();
