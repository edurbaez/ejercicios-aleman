// Floating dictionary popup: select (or tap) a German word inside an attached container.
// Lookup chain mirrors diccionario.js: IndexedDB "diccionario" -> Supabase diccionario_cache -> /api/chat lookup-word.
(function () {
    const DB_NAME = 'diccionario';
    const DB_STORE = 'palabras';
    const WORD_RE = /^[\p{L}\p{M}][\p{L}\p{M}' .-]{0,59}$/u;
    const memo = new Map();
    let dbPromise = null;
    let pop = null;
    let currentWord = '';
    let lastOpenedAt = 0;

    const CSS = `
#dict-popup{position:absolute;z-index:9999;width:min(320px,calc(100vw - 16px));box-sizing:border-box;background:var(--paper-raised,#fffdf9);color:var(--ink,#2b2520);border:1px solid var(--line-strong,#d3c6b4);border-radius:var(--radius,10px);box-shadow:var(--shadow-3,0 20px 44px -12px rgba(64,42,20,.24));padding:12px 14px;font:0.9rem/1.4 var(--font-sans,system-ui,sans-serif);display:none}
body.dark #dict-popup{background:#2a2622;color:#eee;border-color:#4a443d}
#dict-popup .dp-head{display:flex;align-items:center;gap:8px;margin-bottom:6px}
#dict-popup .dp-word{font-weight:700;font-size:1.05rem;flex:1;overflow-wrap:anywhere}
#dict-popup .dp-lvl{font-size:.72rem;font-weight:700;padding:1px 7px;border-radius:999px;background:var(--line,#e5dccf);color:var(--ink,#2b2520)}
body.dark #dict-popup .dp-lvl{background:#4a443d;color:#eee}
#dict-popup .dp-x{border:0;background:none;color:inherit;font-size:1.2rem;line-height:1;cursor:pointer;padding:0 2px;opacity:.6}
#dict-popup .dp-tr{font-size:1rem;font-weight:600;margin-bottom:4px}
#dict-popup .dp-def{opacity:.85;margin-bottom:6px}
#dict-popup .dp-row{margin-top:6px;font-size:.82rem}
#dict-popup .dp-lab{opacity:.65;margin-right:4px}
#dict-popup .dp-chip{display:inline-block;margin:2px 4px 2px 0;padding:1px 8px;border-radius:999px;border:1px solid var(--line-strong,#d3c6b4);font-size:.82rem}
#dict-popup .dp-link{display:inline-block;margin-top:8px;font-size:.8rem;color:inherit;opacity:.8}
#dict-popup .dp-msg{opacity:.75}
.dp-hit{cursor:help}
`;

    function esc(s) {
        return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    }

    function openDB() {
        if (dbPromise) return dbPromise;
        dbPromise = new Promise((resolve, reject) => {
            const req = indexedDB.open(DB_NAME, 1);
            req.onupgradeneeded = e => e.target.result.createObjectStore(DB_STORE, { keyPath: 'id' });
            req.onsuccess = e => resolve(e.target.result);
            req.onerror = () => reject(req.error);
        });
        return dbPromise;
    }

    async function idbGet(id) {
        try {
            const db = await openDB();
            return await new Promise(resolve => {
                const r = db.transaction(DB_STORE).objectStore(DB_STORE).get(id);
                r.onsuccess = () => resolve(r.result || null);
                r.onerror = () => resolve(null);
            });
        } catch { return null; }
    }

    async function idbSet(word, info) {
        try {
            const db = await openDB();
            db.transaction(DB_STORE, 'readwrite').objectStore(DB_STORE)
                .put({ ...info, id: word.toLowerCase(), _palabra: word });
        } catch {}
    }

    async function lookup(word) {
        const id = word.toLowerCase();
        if (memo.has(id)) return memo.get(id);

        let entry = await idbGet(id);
        if (!(entry && entry.definicion)) {
            entry = null;
            try {
                const { data } = await window.sb.from('diccionario_cache').select('*').eq('id', id).maybeSingle();
                if (data && data.definicion) entry = data;
            } catch {}
        }
        if (!entry) {
            const token = window.getAuthToken ? await window.getAuthToken() : null;
            if (!token) throw new Error('Inicia sesión para usar el diccionario.');
            const res = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
                body: JSON.stringify({ action: 'lookup-word', palabra: word }),
            });
            const raw = await res.text();
            let data;
            try { data = JSON.parse(raw); } catch { throw new Error('Respuesta inválida del servidor'); }
            if (!res.ok || data.error) throw new Error(data.error || 'Error del servidor');
            entry = data.entry;
        }
        idbSet(word, entry);
        memo.set(id, entry);
        window.logEvent?.('diccionario', 'lookup', { word, source: 'popup' });
        return entry;
    }

    function ensurePopup() {
        if (pop) return pop;
        const style = document.createElement('style');
        style.textContent = CSS;
        document.head.appendChild(style);
        pop = document.createElement('div');
        pop.id = 'dict-popup';
        pop.setAttribute('role', 'dialog');
        document.body.appendChild(pop);
        pop.addEventListener('mousedown', e => e.stopPropagation());
        pop.addEventListener('click', e => {
            if (e.target.closest('.dp-x')) close();
        });
        document.addEventListener('mousedown', e => { if (pop.style.display === 'block' && !pop.contains(e.target)) close(); });
        document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
        window.addEventListener('scroll', () => { if (pop.style.display === 'block') close(); }, { passive: true, capture: false });
        return pop;
    }

    function close() {
        if (pop) pop.style.display = 'none';
        currentWord = '';
    }

    function place(rect) {
        const w = pop.offsetWidth, h = pop.offsetHeight;
        const sx = window.scrollX, sy = window.scrollY;
        let left = rect.left + sx + rect.width / 2 - w / 2;
        left = Math.max(sx + 8, Math.min(sx + window.innerWidth - w - 8, left));
        let top = rect.bottom + sy + 8;
        if (rect.bottom + h + 16 > window.innerHeight && rect.top - h - 8 > 0) top = rect.top + sy - h - 8;
        pop.style.left = left + 'px';
        pop.style.top = top + 'px';
    }

    function render(word, body) {
        pop.innerHTML = `<div class="dp-head"><span class="dp-word">${esc(word)}</span>${body.nivel ? `<span class="dp-lvl">${esc(body.nivel)}</span>` : ''}<button class="dp-x" aria-label="Cerrar">×</button></div>${body.html}`;
    }

    async function show(word, rect) {
        ensurePopup();
        currentWord = word;
        lastOpenedAt = Date.now();
        render(word, { html: '<div class="dp-msg">Buscando…</div>' });
        pop.style.display = 'block';
        place(rect);
        try {
            const e = await lookup(word);
            if (currentWord !== word) return;
            const sins = Array.isArray(e.sinonimos) ? e.sinonimos : [];
            const ant = e.antonimo && e.antonimo !== 'null' ? e.antonimo : '';
            render(word, {
                nivel: e.nivel,
                html: `<div class="dp-tr">${esc(e.traduccion || '—')}</div>`
                    + (e.definicion ? `<div class="dp-def">${esc(e.definicion)}</div>` : '')
                    + (sins.length ? `<div class="dp-row"><span class="dp-lab">Sinónimos:</span>${sins.map(s => `<span class="dp-chip">${esc(s)}</span>`).join('')}</div>` : '')
                    + (ant ? `<div class="dp-row"><span class="dp-lab">Antónimo:</span><span class="dp-chip">${esc(ant)}</span></div>` : '')
                    + `<a class="dp-link" href="diccionario.html?q=${encodeURIComponent(word)}" target="_blank" rel="noopener">Abrir en el diccionario ↗</a>`,
            });
        } catch (err) {
            if (currentWord !== word) return;
            render(word, { html: `<div class="dp-msg">${esc(err.message || err)}</div>` });
        }
        place(rect);
    }

    function wordFromPoint(x, y) {
        let node, offset;
        if (document.caretPositionFromPoint) {
            const p = document.caretPositionFromPoint(x, y);
            if (p) { node = p.offsetNode; offset = p.offset; }
        } else if (document.caretRangeFromPoint) {
            const r = document.caretRangeFromPoint(x, y);
            if (r) { node = r.startContainer; offset = r.startOffset; }
        }
        if (!node || node.nodeType !== Node.TEXT_NODE) return null;
        const text = node.textContent;
        const isL = ch => ch && /[\p{L}\p{M}'-]/u.test(ch);
        let s = offset, e = offset;
        while (s > 0 && isL(text[s - 1])) s--;
        while (e < text.length && isL(text[e])) e++;
        if (s === e) return null;
        const range = document.createRange();
        range.setStart(node, s);
        range.setEnd(node, e);
        const word = text.slice(s, e).replace(/^[-']+|[-']+$/g, '');
        return word ? { word, rect: range.getBoundingClientRect() } : null;
    }

    // opts.skip: CSS selector of descendants that must not trigger the popup (inputs, buttons…).
    function attach(container, opts) {
        const skip = (opts && opts.skip) || 'input,textarea,button,select,a,[contenteditable="true"]';
        ensurePopup();
        let downX = 0, downY = 0;
        container.addEventListener('pointerdown', e => { downX = e.clientX; downY = e.clientY; });
        container.addEventListener('pointerup', e => {
            if (e.target.closest(skip)) return;
            if (Date.now() - lastOpenedAt < 250) return;
            setTimeout(() => {
                const sel = window.getSelection();
                let word = '', rect = null;
                if (sel && !sel.isCollapsed) {
                    const txt = sel.toString().trim().replace(/[.,;:!?"“”„()]+$/g, '').replace(/^[.,;:!?"“”„()]+/g, '');
                    if (!txt || txt.split(/\s+/).length > 3 || !WORD_RE.test(txt)) return;
                    if (!container.contains(sel.anchorNode)) return;
                    word = txt;
                    rect = sel.getRangeAt(0).getBoundingClientRect();
                } else if (Math.hypot(e.clientX - downX, e.clientY - downY) < 5) {
                    const hit = wordFromPoint(e.clientX, e.clientY);
                    if (!hit || !WORD_RE.test(hit.word) || hit.word.length < 2) return;
                    word = hit.word;
                    rect = hit.rect;
                }
                if (word && rect) show(word, rect);
            }, 0);
        });
    }

    window.DictPopup = { attach, close, show };
})();
