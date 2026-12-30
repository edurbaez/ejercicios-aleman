(function () {
  'use strict';

  const APP = 'oraciones';
  const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  const BATCH = 15;
  const MAX_WORDS = 100;
  const TEMAS = ['la vida diaria', 'un viaje', 'el trabajo', 'la familia', 'la salud', 'la ciudad', 'la comida', 'el tiempo libre', 'la tecnología', 'el medio ambiente'];
  const PREF_KEY = 'oraciones_prefs';

  const $ = id => document.getElementById(id);

  function loadPrefs() {
    try { return JSON.parse(localStorage.getItem(PREF_KEY)) || {}; } catch { return {}; }
  }
  function savePrefs(patch) {
    try { localStorage.setItem(PREF_KEY, JSON.stringify({ ...loadPrefs(), ...patch })); } catch {}
  }

  /* ── IndexedDB (sets de oraciones, solo en este navegador) ── */

  const DB_NAME = 'oraciones-db', STORE = 'sets';
  let _db = null;
  function openDb() {
    if (_db) return Promise.resolve(_db);
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = e => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE, { keyPath: 'id' });
      };
      req.onsuccess = e => { _db = e.target.result; resolve(_db); };
      req.onerror = () => reject(req.error);
    });
  }
  async function dbAll() {
    const db = await openDb();
    return new Promise(resolve => {
      const req = db.transaction(STORE).objectStore(STORE).getAll();
      req.onsuccess = () => resolve((req.result || []).sort((a, b) => b.createdAt - a.createdAt));
      req.onerror = () => resolve([]);
    });
  }
  async function dbTx(fn) {
    const db = await openDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, 'readwrite');
      fn(tx.objectStore(STORE));
      tx.oncomplete = resolve; tx.onerror = () => reject(tx.error);
    });
  }
  const dbPut = set => dbTx(s => s.put(set));
  const dbDelete = id => dbTx(s => s.delete(id));

  /* ── Tabs ── */

  function showTab(name) {
    document.querySelectorAll('.or-tab').forEach(b => b.setAttribute('aria-selected', String(b.dataset.tab === name)));
    ['crear', 'sets', 'repetir'].forEach(t => { $('or-' + t).hidden = t !== name; });
    if (name !== 'repetir') stopAuto();
    savePrefs({ tab: name });
  }

  /* ── Listas de origen ── */

  const listsById = new Map();

  async function loadSourceLists() {
    const sel = $('or-lista');
    const groups = [];
    let personal = [];
    try { personal = await window.PersonalLists.getLists(); } catch {}
    if (personal.length) {
      groups.push({ label: 'Mis listas', items: personal.map(l => ({ id: 'p:' + l.id, name: l.nombre, words: l.de })) });
    }
    const results = await Promise.all(LEVELS.map(lv =>
      window.PersonalLists.systemLists(lv.toLowerCase()).then(lists => ({ lv, lists }), () => ({ lv, lists: null }))));
    for (const { lv, lists } of results) {
      if (!lists) continue;
      const items = Object.entries(lists)
        .filter(([, w]) => w && Array.isArray(w.de) && w.de.length)
        .map(([name, w]) => ({ id: lv + ':' + name, name, words: w.de }));
      if (items.length) groups.push({ label: 'Vocabulario ' + lv, items });
    }

    sel.textContent = '';
    if (!groups.length) {
      sel.appendChild(new Option('No se pudieron cargar las listas', ''));
      return;
    }
    sel.appendChild(new Option('Elige una lista…', ''));
    for (const g of groups) {
      const og = document.createElement('optgroup');
      og.label = g.label;
      for (const it of g.items) {
        listsById.set(it.id, it);
        og.appendChild(new Option(`${it.name} (${it.words.length})`, it.id));
      }
      sel.appendChild(og);
    }
    const prev = loadPrefs().lista;
    const linked = `${link.get('nivel')}:${link.get('lista')}`;
    if (listsById.has(linked)) sel.value = linked;
    else if (prev && listsById.has(prev)) sel.value = prev;
    updateListaInfo();
  }

  function updateListaInfo() {
    const l = listsById.get($('or-lista').value);
    $('or-lista-info').textContent = l
      ? `${l.words.length} palabras · ${l.words.slice(0, 6).join(', ')}${l.words.length > 6 ? '…' : ''}`
      : '';
  }

  function pickWords(list, n, random) {
    const uniq = [...new Set(list.words.map(w => String(w).trim()).filter(Boolean))];
    const pool = random ? uniq.sort(() => Math.random() - 0.5) : uniq;
    return pool.slice(0, n);
  }

  /* ── Generación ── */

  let draft = null; // { nivel, tema, lista, items: [...] }

  // Deep link from plan.js: ?nivel=A1&lista=…&tema=…&n=8&reglas=a1-02,a1-03 (rules already taught).
  const link = new URLSearchParams(location.search);
  const linkRules = (link.get('reglas') || '').split(',').filter(Boolean);
  const rulesFor = nivel => linkRules.filter(id => id.startsWith(nivel.toLowerCase() + '-'));

  async function callApi(level, tema, words) {
    const token = typeof window.getAuthToken === 'function' ? window.getAuthToken() : null;
    if (!token) throw new Error('Inicia sesión para generar oraciones.');
    const resp = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ action: 'generate-sentences', level, tema, words, ruleIds: rulesFor(level) }),
    });
    const raw = await resp.text();
    let data;
    try { data = JSON.parse(raw); } catch { throw new Error(raw.slice(0, 200) || 'Respuesta vacía'); }
    if (!resp.ok) throw new Error(data.error || 'Error de API');
    return data.oraciones || [];
  }

  async function generar() {
    const list = listsById.get($('or-lista').value);
    const tema = $('or-tema').value.trim();
    const nivel = $('or-nivel').value;
    const n = Math.min(MAX_WORDS, Math.max(1, parseInt($('or-cantidad').value, 10) || 20));
    const status = $('or-status');
    if (!list) { status.textContent = 'Elige una lista de palabras.'; return; }
    if (!tema) { status.textContent = 'Escribe un tema.'; $('or-tema').focus(); return; }
    savePrefs({ lista: $('or-lista').value, nivel, cantidad: n, aleatorio: $('or-aleatorio').checked });

    const words = pickWords(list, n, $('or-aleatorio').checked);
    const btn = $('or-generar');
    btn.disabled = true;
    draft = { nivel, tema, lista: list.name, items: [] };
    renderDraft();
    try {
      for (let i = 0; i < words.length; i += BATCH) {
        status.textContent = `Generando ${Math.min(i + BATCH, words.length)} de ${words.length}…`;
        const res = await callApi(nivel, tema, words.slice(i, i + BATCH));
        draft.items.push(...res);
        renderDraft();
      }
      const fallidas = draft.items.filter(it => !it.ok).length;
      status.textContent = `${draft.items.length - fallidas} oraciones listas` + (fallidas ? ` · ${fallidas} fallidas (pulsa ↻)` : '') + '. Revísalas y guarda el set.';
      window.logEvent?.(APP, 'generate', { level: nivel, n: words.length });
    } catch (err) {
      status.textContent = 'Error: ' + (err.message || err);
    } finally {
      btn.disabled = false;
    }
  }

  async function regenerarItem(idx) {
    const it = draft?.items[idx];
    if (!it) return;
    it.loading = true;
    renderDraft();
    try {
      const [res] = await callApi(draft.nivel, draft.tema, [it.word]);
      if (res) draft.items[idx] = res;
    } catch (err) {
      $('or-status').textContent = 'Error al regenerar: ' + (err.message || err);
    }
    delete draft.items[idx]?.loading;
    renderDraft();
  }

  function renderDraft() {
    const wrap = $('or-items');
    $('or-review').hidden = !draft;
    if (!draft) return;
    wrap.textContent = '';
    draft.items.forEach((it, idx) => {
      const card = document.createElement('div');
      card.className = 'or-card or-item' + (it.ok ? '' : ' is-failed');

      const head = document.createElement('div');
      head.className = 'or-item-head';
      const word = document.createElement('span');
      word.className = 'or-word';
      word.textContent = it.word;
      const rule = document.createElement('span');
      rule.className = 'or-rule';
      rule.textContent = it.ruleTitle || '';
      head.append(word, rule);

      const body = document.createElement('div');
      if (it.loading) {
        body.innerHTML = '<p class="or-hint">Generando…</p>';
      } else if (it.ok) {
        body.appendChild(sentenceLines(it));
        if (it.aviso) {
          const w = document.createElement('p');
          w.className = 'or-aviso';
          w.textContent = '⚠ ' + it.aviso;
          body.appendChild(w);
        }
      } else {
        const p = document.createElement('p');
        p.className = 'or-aviso';
        p.textContent = it.error || 'No se generó la oración';
        body.appendChild(p);
      }

      const actions = document.createElement('div');
      actions.className = 'or-item-actions';
      if (it.ok) actions.appendChild(iconBtn('🔊', 'Escuchar', () => speakOnce(it.de, 'de-DE')));
      actions.appendChild(iconBtn('↻', 'Regenerar', () => regenerarItem(idx), it.loading));
      actions.appendChild(iconBtn('✕', 'Quitar', () => { draft.items.splice(idx, 1); renderDraft(); }, it.loading));

      card.append(head, body, actions);
      wrap.appendChild(card);
    });
    const nombre = $('or-nombre');
    if (!nombre.value || nombre.dataset.auto === '1') {
      nombre.value = `${draft.tema} · ${draft.nivel}`;
      nombre.dataset.auto = '1';
    }
  }

  function sentenceLines(it) {
    const frag = document.createDocumentFragment();
    const de = document.createElement('p');
    de.className = 'or-de';
    de.lang = 'de';
    fillHighlighted(de, it.de, it.uso);
    const es = document.createElement('p');
    es.className = 'or-es';
    es.textContent = it.es;
    frag.append(de, es);
    return frag;
  }

  // Marks the fragment where the grammar rule is applied, without innerHTML.
  function fillHighlighted(el, text, frag) {
    el.textContent = '';
    const i = frag ? text.toLowerCase().indexOf(frag.toLowerCase()) : -1;
    if (i < 0) { el.textContent = text; return; }
    const mark = document.createElement('mark');
    mark.textContent = text.slice(i, i + frag.length);
    el.append(text.slice(0, i), mark, text.slice(i + frag.length));
  }

  function iconBtn(label, title, onClick, disabled) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'or-icon-btn';
    b.textContent = label;
    b.title = title;
    b.setAttribute('aria-label', title);
    b.disabled = !!disabled;
    b.addEventListener('click', onClick);
    return b;
  }

  async function guardar() {
    if (!draft) return;
    const items = draft.items.filter(it => it.ok && !it.loading)
      .map(({ word, de, es, uso, ruleId, ruleTitle }) => ({ word, de, es, uso: uso || '', ruleId, ruleTitle }));
    if (!items.length) { $('or-status').textContent = 'No hay oraciones válidas para guardar.'; return; }
    const set = {
      id: Date.now(),
      nombre: $('or-nombre').value.trim() || `${draft.tema} · ${draft.nivel}`,
      nivel: draft.nivel,
      tema: draft.tema,
      listaOrigen: draft.lista,
      items,
      createdAt: Date.now(),
    };
    try {
      await dbPut(set);
    } catch (err) {
      $('or-status').textContent = 'No se pudo guardar: ' + (err?.message || err);
      return;
    }
    window.logEvent?.(APP, 'save_set', { level: set.nivel, n: items.length });
    draft = null;
    $('or-nombre').value = '';
    renderDraft();
    $('or-status').textContent = `✓ Set «${set.nombre}» guardado (${items.length} oraciones).`;
    await refreshSets();
    selectRepSet(set.id);
    showTab('repetir');
  }

  /* ── Mis oraciones ── */

  let sets = [];

  async function refreshSets() {
    sets = await dbAll();
    renderSets();
    renderRepSelect();
  }

  function renderSets() {
    const wrap = $('or-sets-list');
    $('or-set-detail').hidden = true;
    wrap.textContent = '';
    if (!sets.length) {
      wrap.innerHTML = '<p class="or-hint">Aún no tienes sets. Créalos en ✨ Crear.</p>';
      return;
    }
    for (const s of sets) {
      const card = document.createElement('div');
      card.className = 'or-card or-set';
      const info = document.createElement('div');
      info.className = 'or-set-info';
      const t = document.createElement('p');
      t.className = 'or-set-title';
      t.textContent = s.nombre;
      const m = document.createElement('p');
      m.className = 'or-hint';
      m.textContent = `${s.items.length} oraciones · ${s.nivel} · lista «${s.listaOrigen}» · ${new Date(s.createdAt).toLocaleDateString()}`;
      info.append(t, m);

      const actions = document.createElement('div');
      actions.className = 'or-set-actions';
      const rep = document.createElement('button');
      rep.type = 'button'; rep.className = 'or-btn or-btn-primary'; rep.textContent = '🔁 Repetir';
      rep.addEventListener('click', () => { selectRepSet(s.id); showTab('repetir'); });
      const ver = document.createElement('button');
      ver.type = 'button'; ver.className = 'or-btn'; ver.textContent = 'Ver';
      ver.addEventListener('click', () => showSetDetail(s));
      const del = document.createElement('button');
      del.type = 'button'; del.className = 'or-btn or-btn-danger'; del.textContent = 'Borrar';
      del.addEventListener('click', () => confirmDelete(actions, s));
      actions.append(rep, ver, del);

      card.append(info, actions);
      wrap.appendChild(card);
    }
  }

  function confirmDelete(actions, s) {
    actions.textContent = '';
    const q = document.createElement('span');
    q.className = 'or-hint';
    q.textContent = '¿Borrar este set?';
    const yes = document.createElement('button');
    yes.type = 'button'; yes.className = 'or-btn or-btn-danger'; yes.textContent = 'Sí, borrar';
    yes.addEventListener('click', async () => { await dbDelete(s.id); await refreshSets(); });
    const no = document.createElement('button');
    no.type = 'button'; no.className = 'or-btn'; no.textContent = 'Cancelar';
    no.addEventListener('click', renderSets);
    actions.append(q, yes, no);
  }

  function showSetDetail(s) {
    const d = $('or-set-detail');
    d.hidden = false;
    d.textContent = '';
    const h = document.createElement('h2');
    h.className = 'or-detail-title';
    h.textContent = s.nombre;
    d.appendChild(h);
    for (const it of s.items) {
      const card = document.createElement('div');
      card.className = 'or-card or-item';
      const head = document.createElement('div');
      head.className = 'or-item-head';
      const w = document.createElement('span'); w.className = 'or-word'; w.textContent = it.word;
      const r = document.createElement('span'); r.className = 'or-rule'; r.textContent = it.ruleTitle || '';
      head.append(w, r);
      const actions = document.createElement('div');
      actions.className = 'or-item-actions';
      actions.appendChild(iconBtn('🔊', 'Escuchar', () => speakOnce(it.de, 'de-DE')));
      card.append(head, sentenceLines(it), actions);
      d.appendChild(card);
    }
    d.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /* ── Repetición (TTS del navegador) ── */

  const Rep = {
    setId: null, idx: 0, order: [], random: false, dual: false, auto: false, showTrad: true,
    count: 0, limit: 50, rate: 0.9, pause: 1.5, runId: 0,
  };

  function currentSet() { return sets.find(s => s.id === Rep.setId) || null; }

  function renderRepSelect() {
    const sel = $('or-rep-set');
    sel.textContent = '';
    if (!sets.length) {
      sel.appendChild(new Option('Sin sets guardados', ''));
      Rep.setId = null;
      renderRep();
      return;
    }
    for (const s of sets) sel.appendChild(new Option(`${s.nombre} (${s.items.length})`, String(s.id)));
    if (!currentSet()) Rep.setId = sets[0].id;
    sel.value = String(Rep.setId);
    buildOrder();
    renderRep();
  }

  function selectRepSet(id) {
    stopAuto();
    Rep.setId = id;
    $('or-rep-set').value = String(id);
    buildOrder();
    renderRep();
  }

  function buildOrder() {
    const s = currentSet();
    const n = s ? s.items.length : 0;
    Rep.order = Array.from({ length: n }, (_, i) => i);
    if (Rep.random) Rep.order.sort(() => Math.random() - 0.5);
    Rep.idx = 0;
  }

  function currentItem() {
    const s = currentSet();
    if (!s || !Rep.order.length) return null;
    return s.items[Rep.order[Rep.idx % Rep.order.length]];
  }

  function renderRep() {
    const it = currentItem();
    const s = currentSet();
    if (it) fillHighlighted($('or-rep-de'), it.de, it.uso);
    else $('or-rep-de').textContent = 'Guarda un set para empezar';
    $('or-rep-es').textContent = it ? (Rep.showTrad ? it.es : '· · ·') : '—';
    $('or-rep-meta').textContent = it ? `${(Rep.idx % Rep.order.length) + 1}/${Rep.order.length} · ${it.word} · ${it.ruleTitle || ''} · ${s.nivel}` : '';
    $('or-counter').textContent = `${Rep.count}/${Rep.limit}`;
  }

  function step(delta) {
    if (!Rep.order.length) return;
    Rep.idx = (Rep.idx + delta + Rep.order.length) % Rep.order.length;
    if (Rep.idx === 0 && delta > 0 && Rep.random) buildOrder();
    renderRep();
  }

  function speakOnce(text, lang) {
    if (!text || !('speechSynthesis' in window)) return Promise.resolve(0);
    return new Promise(resolve => {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = lang;
      u.rate = lang.startsWith('de') ? Rep.rate : 1;
      const t0 = performance.now();
      const done = () => resolve(performance.now() - t0);
      u.onend = done; u.onerror = done;
      speechSynthesis.speak(u);
    });
  }

  const wait = ms => new Promise(r => setTimeout(r, ms));

  // Speaks the current item once; the "repeat after me" pause scales with how
  // long the German sentence took to say.
  async function speakCurrent(runId) {
    const it = currentItem();
    if (!it) return;
    if (Rep.dual) {
      await speakOnce(it.es, 'es-ES');
      if (runId !== Rep.runId) return;
      await wait(300);
    }
    const dur = await speakOnce(it.de, 'de-DE');
    if (runId !== Rep.runId) return;
    if (Rep.pause > 0) await wait(Math.min(15000, dur * Rep.pause));
  }

  async function autoLoop() {
    const runId = ++Rep.runId;
    requestWakeLock();
    while (Rep.auto && runId === Rep.runId) {
      await speakCurrent(runId);
      if (!Rep.auto || runId !== Rep.runId) return;
      Rep.count++;
      if (Rep.count >= Rep.limit) { stopAuto(); renderRep(); return; }
      await wait(400);
      step(1);
    }
  }

  function setAutoUI() {
    const b = $('or-auto');
    b.textContent = Rep.auto ? 'Auto: ON' : 'Auto: OFF';
    b.setAttribute('aria-pressed', String(Rep.auto));
  }

  function stopAuto() {
    if (!Rep.auto) return;
    Rep.auto = false;
    Rep.runId++;
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    releaseWakeLock();
    setAutoUI();
  }

  let wakeLock = null;
  async function requestWakeLock() {
    if (!('wakeLock' in navigator) || wakeLock) return;
    try { wakeLock = await navigator.wakeLock.request('screen'); wakeLock.addEventListener('release', () => { wakeLock = null; }); } catch {}
  }
  function releaseWakeLock() { if (wakeLock) { wakeLock.release(); wakeLock = null; } }
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && Rep.auto) requestWakeLock();
  });

  function bindRep() {
    $('or-rep-set').addEventListener('change', e => selectRepSet(Number(e.target.value)));
    $('or-prev').addEventListener('click', () => { stopAuto(); step(-1); });
    $('or-next').addEventListener('click', () => { stopAuto(); step(1); });
    $('or-leer').addEventListener('click', () => {
      if ('speechSynthesis' in window) speechSynthesis.cancel();
      if (Rep.auto) { autoLoop(); return; }
      speakCurrent(++Rep.runId);
    });
    $('or-auto').addEventListener('click', () => {
      if (Rep.auto) { stopAuto(); return; }
      if (!currentItem()) return;
      Rep.auto = true;
      Rep.count = 0;
      setAutoUI();
      renderRep();
      window.logEvent?.(APP, 'auto_session_start', {});
      autoLoop();
    });
    $('or-dual').addEventListener('click', e => {
      Rep.dual = !Rep.dual;
      e.currentTarget.textContent = Rep.dual ? 'ES-DE' : 'DE';
      e.currentTarget.setAttribute('aria-pressed', String(Rep.dual));
      savePrefs({ dual: Rep.dual });
    });
    $('or-orden').addEventListener('click', e => {
      Rep.random = !Rep.random;
      e.currentTarget.textContent = Rep.random ? 'Aleatorio' : 'En orden';
      e.currentTarget.setAttribute('aria-pressed', String(Rep.random));
      buildOrder();
      renderRep();
      savePrefs({ random: Rep.random });
    });
    $('or-trad').addEventListener('click', e => {
      Rep.showTrad = !Rep.showTrad;
      e.currentTarget.textContent = Rep.showTrad ? 'Traducción: sí' : 'Traducción: no';
      e.currentTarget.setAttribute('aria-pressed', String(Rep.showTrad));
      renderRep();
      savePrefs({ showTrad: Rep.showTrad });
    });
    $('or-rep-es').addEventListener('click', () => {
      if (Rep.showTrad) return;
      const it = currentItem();
      if (it) $('or-rep-es').textContent = it.es;
    });
    $('or-rate').addEventListener('input', e => {
      Rep.rate = Number(e.target.value);
      $('or-rate-out').textContent = Rep.rate.toFixed(2);
      savePrefs({ rate: Rep.rate });
    });
    $('or-pausa').addEventListener('change', e => { Rep.pause = Number(e.target.value); savePrefs({ pause: Rep.pause }); });
    $('or-limite').addEventListener('change', e => {
      const v = parseInt(e.target.value, 10);
      if (v > 0) { Rep.limit = v; savePrefs({ limit: v }); renderRep(); }
    });
  }

  function applyRepPrefs(p) {
    if (p.dual) $('or-dual').click();
    if (p.random) $('or-orden').click();
    if (p.showTrad === false) $('or-trad').click();
    if (p.rate) { $('or-rate').value = p.rate; $('or-rate').dispatchEvent(new Event('input')); }
    if (p.pause !== undefined) { $('or-pausa').value = String(p.pause); Rep.pause = Number($('or-pausa').value); }
    if (p.limit) { $('or-limite').value = p.limit; Rep.limit = p.limit; }
  }

  /* ── Init ── */

  function init() {
    const p = loadPrefs();
    document.querySelectorAll('.or-tab').forEach(b => b.addEventListener('click', () => showTab(b.dataset.tab)));

    if (p.nivel && LEVELS.includes(p.nivel)) $('or-nivel').value = p.nivel;
    if (p.cantidad) $('or-cantidad').value = p.cantidad;
    if (p.aleatorio === false) $('or-aleatorio').checked = false;

    if (LEVELS.includes(link.get('nivel'))) $('or-nivel').value = link.get('nivel');
    if (parseInt(link.get('n'), 10) > 0) $('or-cantidad').value = parseInt(link.get('n'), 10);
    if (link.get('tema')) $('or-tema').value = link.get('tema');
    const showRulesHint = () => {
      const n = rulesFor($('or-nivel').value).length;
      $('or-reglas').textContent = n ? `Solo se usarán las ${n} reglas que ya viste en tu plan.` : '';
    };
    $('or-nivel').addEventListener('change', showRulesHint);
    showRulesHint();

    const chips = $('or-temas');
    for (const t of TEMAS) {
      const c = document.createElement('button');
      c.type = 'button'; c.className = 'or-chip'; c.textContent = t;
      c.addEventListener('click', () => { $('or-tema').value = t; });
      chips.appendChild(c);
    }

    $('or-lista').addEventListener('change', updateListaInfo);
    $('or-generar').addEventListener('click', generar);
    $('or-guardar').addEventListener('click', guardar);
    $('or-nombre').addEventListener('input', e => { e.target.dataset.auto = '0'; });

    if (!('speechSynthesis' in window)) {
      const w = $('or-tts-warn');
      w.hidden = false;
      w.textContent = 'Tu navegador no tiene síntesis de voz: puedes leer las oraciones, pero no escucharlas.';
    }

    bindRep();
    applyRepPrefs(p);
    showTab(!link.has('lista') && ['crear', 'sets', 'repetir'].includes(p.tab) ? p.tab : 'crear');
    refreshSets();
    loadSourceLists();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
