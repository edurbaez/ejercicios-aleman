// Shared access to the vocab quiz's personal lists (IndexedDB `listas-personales`)
// and system lists, for pages that don't load shared-game.js. Schema and DB version must stay in sync
// with abrirDBListasP() / guardarListaP() in shared-game.js.
(function () {
  const LP_DB = 'listas-personales', LP_STORE = 'listas', LP_SYS_STORE = 'sys-cache';
  let _db = null;

  function openDb() {
    if (_db) return Promise.resolve(_db);
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(LP_DB, 2);
      req.onupgradeneeded = e => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(LP_STORE))
          db.createObjectStore(LP_STORE, { keyPath: 'id' });
        if (!db.objectStoreNames.contains(LP_SYS_STORE))
          db.createObjectStore(LP_SYS_STORE, { keyPath: 'key' });
      };
      req.onsuccess = e => { _db = e.target.result; resolve(_db); };
      req.onerror = () => reject(req.error);
    });
  }

  async function getAll() {
    const db = await openDb();
    return new Promise(resolve => {
      const req = db.transaction(LP_STORE).objectStore(LP_STORE).getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => resolve([]);
    });
  }

  async function put(lista) {
    const db = await openDb();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(LP_STORE, 'readwrite');
      tx.objectStore(LP_STORE).put(lista);
      tx.oncomplete = resolve; tx.onerror = () => reject(tx.error);
    });
  }

  async function syncToSupabase(lista) {
    try {
      if (!window.sb) return;
      const { data: { user } } = await window.sb.auth.getUser();
      if (!user) return;
      await window.sb.from('word_lists').upsert({
        id: lista.supabase_id,
        user_id: user.id,
        app_id: 'shared',
        name: lista.nombre,
        is_system: false,
        words: { de: lista.de, es: lista.es },
      }, { onConflict: 'id' });
    } catch {}
  }

  async function listNames() {
    return (await getAll()).map(l => l.nombre).sort((a, b) => a.localeCompare(b));
  }

  // Appends {de, es} items to the list named `nombre` (created if missing), skipping
  // entries whose `de` already exists (case-insensitive). Returns { added, skipped }.
  async function appendToList(nombre, items) {
    nombre = String(nombre || '').trim();
    if (!nombre) throw new Error('Nombre de lista vacío');
    const all = await getAll();
    let lista = all.find(l => l.nombre === nombre);
    if (!lista) lista = { id: Date.now(), supabase_id: crypto.randomUUID(), nombre, de: [], es: [] };
    if (!lista.supabase_id) lista.supabase_id = crypto.randomUUID();
    const seen = new Set(lista.de.map(w => String(w).trim().toLowerCase()));
    let added = 0, skipped = 0;
    for (const it of items) {
      const de = String(it.de || '').trim(), es = String(it.es || '').trim();
      if (!de || !es) continue;
      const key = de.toLowerCase();
      if (seen.has(key)) { skipped++; continue; }
      seen.add(key);
      lista.de.push(de); lista.es.push(es);
      added++;
    }
    if (added) {
      await put(lista);
      syncToSupabase(lista);
    }
    return { added, skipped };
  }

  async function getLists() {
    return (await getAll()).filter(l => Array.isArray(l.de) && l.de.length);
  }

  // Same lookup order and cache key as loadSystemLists() in shared-game.js:
  // sys-cache (5 min) → Supabase word_lists → Data{LEVEL}.json.
  const SYS_CACHE_TTL = 5 * 60 * 1000;
  async function systemLists(level) {
    try {
      const db = await openDb();
      const entry = await new Promise(resolve => {
        const req = db.transaction(LP_SYS_STORE).objectStore(LP_SYS_STORE).get('lists-' + level);
        req.onsuccess = () => resolve(req.result); req.onerror = () => resolve(null);
      });
      if (entry && Date.now() - entry.cached_at < SYS_CACHE_TTL) return entry.lists;
    } catch {}
    try {
      if (window.sb) {
        const { data, error } = await window.sb.from('word_lists').select('name, words')
          .eq('app_id', level).eq('is_system', true);
        if (!error && data?.length) {
          const lists = {};
          data.forEach(r => { lists[r.name] = r.words; });
          return lists;
        }
      }
    } catch {}
    const r = await fetch(`Data${level.toUpperCase()}.json`);
    return r.json();
  }

  window.PersonalLists = { listNames, appendToList, getLists, systemLists };
})();
