/* auth.js — módulo de autenticación compartido para todas las páginas */

// Single theme preference shared by every app. Falls back to the OS setting
// until the user toggles it once; the old per-app darkMode_* keys are ignored.
(function () {
  const KEY = 'ejaleman_theme';
  function stored() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function osDark() { return !!(window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches); }
  window.ThemePref = {
    isDark() { const v = stored(); return v ? v === 'dark' : osDark(); },
    set(dark) { try { localStorage.setItem(KEY, dark ? 'dark' : 'light'); } catch (e) {} },
    apply() { if (document.body) document.body.classList.toggle('dark', this.isDark()); },
  };
})();

(function () {
  window.sb = supabase.createClient(SUPA_URL, SUPA_KEY);
  window.currentUser = null;
  let _sessionResolved = false;
  let _otpEmail = '';
  let _cachedToken = null;

  // --- Signup attribution (first tracked touch) ---
  // Kept in localStorage until the visitor has an account, then stored server-side by
  // claim_signup_attribution() (migration 034), which ignores accounts older than 2 days.
  const ATTR_KEY = 'ejaleman_attribution';
  const ATTR_TTL_MS = 30 * 24 * 60 * 60 * 1000;

  function _readAttribution() {
    try {
      const a = JSON.parse(localStorage.getItem(ATTR_KEY));
      return a && Date.now() - Date.parse(a.firstSeen) < ATTR_TTL_MS ? a : null;
    } catch { return null; }
  }

  function _captureAttribution() {
    if (_readAttribution()) return;
    const q = new URLSearchParams(location.search);
    let referrer = null;
    try {
      const host = new URL(document.referrer).hostname;
      // OAuth round-trips set a referrer too and are not a traffic source.
      if (host !== location.hostname && !/(^|\.)supabase\.co$|^accounts\.google\./.test(host)) referrer = host;
    } catch {}
    const source = q.get('utm_source');
    if (!source && !referrer) return;
    try {
      localStorage.setItem(ATTR_KEY, JSON.stringify({
        source, medium: q.get('utm_medium'), campaign: q.get('utm_campaign'),
        referrer, firstSeen: new Date().toISOString(),
      }));
    } catch {}
  }

  async function _claimAttribution() {
    const a = _readAttribution();
    if (!a || !window.currentUser) return;
    const { error } = await window.sb.rpc('claim_signup_attribution', {
      p_source: a.source, p_medium: a.medium, p_campaign: a.campaign,
      p_referrer: a.referrer, p_first_seen: a.firstSeen,
    });
    if (!error) localStorage.removeItem(ATTR_KEY);
  }

  _captureAttribution();

  // --- NPS: one question above the feedback button, after 7 days with the account ---
  const NPS_PAGES = ['page-home', 'page-plan'];
  const NPS_MIN_AGE_MS = 7 * 24 * 60 * 60 * 1000;
  const NPS_REPEAT_MS = 90 * 24 * 60 * 60 * 1000;
  const NPS_SNOOZE_MS = 30 * 24 * 60 * 60 * 1000;
  let _npsChecked = false;

  async function _maybeShowNps(profile) {
    if (_npsChecked || !profile || profile.role === 'admin' || !_isAccessValid(profile)) return;
    if (!NPS_PAGES.includes(document.body.id)) return;
    const user = window.currentUser;
    if (Date.now() - Date.parse(user.created_at) < NPS_MIN_AGE_MS) return;
    _npsChecked = true;
    const snoozeKey = 'ejaleman_nps_snooze:' + user.id;
    if (Number(localStorage.getItem(snoozeKey)) > Date.now()) return;
    const { data, error } = await window.sb.from('nps_responses').select('id')
      .eq('user_id', user.id)
      .gte('created_at', new Date(Date.now() - NPS_REPEAT_MS).toISOString())
      .limit(1);
    if (error || data.length) return;
    _showNpsCard(snoozeKey);
  }

  function _showNpsCard(snoozeKey) {
    const card = document.createElement('div');
    card.id = 'nps-card';
    card.setAttribute('role', 'dialog');
    card.setAttribute('aria-label', 'Encuesta de una pregunta');
    card.style.cssText = 'position:fixed;right:20px;bottom:80px;width:300px;max-width:calc(100vw - 40px);box-sizing:border-box;background:#fff;color:#222;border-radius:12px;padding:16px;box-shadow:0 8px 32px rgba(0,0,0,.25);z-index:9997;font-size:13px;line-height:1.45;';
    const scores = Array.from({ length: 11 }, (_, n) =>
      `<button type="button" data-score="${n}" style="padding:7px 0;border:1px solid #ccc;border-radius:6px;background:#fff;color:#222;cursor:pointer;font-size:13px;">${n}</button>`).join('');
    card.innerHTML = `
      <button type="button" data-close aria-label="Cerrar" style="position:absolute;top:8px;right:10px;background:none;border:none;cursor:pointer;color:#666;font-size:16px;">✕</button>
      <div style="font-weight:600;margin:0 20px 10px 0;">Del 0 al 10, ¿recomendarías esta plataforma a otra persona que aprende alemán?</div>
      <div style="display:grid;grid-template-columns:repeat(6,1fr);gap:4px;">${scores}</div>
      <div data-step style="display:none;margin-top:10px;">
        <textarea rows="2" maxlength="1000" placeholder="¿Por qué? (opcional)" style="width:100%;box-sizing:border-box;padding:8px;border:1px solid #ccc;border-radius:6px;font-size:13px;resize:vertical;"></textarea>
        <button type="button" data-send style="width:100%;margin-top:8px;padding:8px;background:#1976D2;color:#fff;border:none;border-radius:6px;cursor:pointer;font-size:13px;">Enviar</button>
      </div>`;
    let score = null;
    const snooze = ms => localStorage.setItem(snoozeKey, String(Date.now() + ms));
    card.addEventListener('click', async e => {
      const btn = e.target.closest('button');
      if (!btn) return;
      if (btn.hasAttribute('data-close')) { snooze(NPS_SNOOZE_MS); card.remove(); return; }
      if (btn.dataset.score !== undefined) {
        score = Number(btn.dataset.score);
        card.querySelectorAll('[data-score]').forEach(b => {
          const on = b === btn;
          b.style.background = on ? '#1976D2' : '#fff';
          b.style.color = on ? '#fff' : '#222';
        });
        card.querySelector('[data-step]').style.display = 'block';
        return;
      }
      btn.disabled = true;
      const comment = card.querySelector('textarea').value.trim() || null;
      const { error } = await window.sb.from('nps_responses')
        .insert({ user_id: window.currentUser.id, score, comment });
      if (error) { btn.disabled = false; btn.textContent = 'No se pudo enviar. Reintentar'; return; }
      snooze(NPS_REPEAT_MS);
      card.textContent = '¡Gracias por tu respuesta!';
      setTimeout(() => card.remove(), 2500);
    });
    document.body.appendChild(card);
  }

  // --- Push notifications helpers ---
  function _urlBase64ToUint8Array(b64) {
    const pad = '='.repeat((4 - b64.length % 4) % 4);
    const base64 = (b64 + pad).replace(/-/g, '+').replace(/_/g, '/');
    const raw = atob(base64);
    return new Uint8Array([...raw].map(c => c.charCodeAt(0)));
  }

  function _collapsible(title, body) {
    return `<details class="sp-collapse">
      <summary>${title}</summary>
      <div style="padding-top:10px;">${body}</div>
    </details>`;
  }

  function _renderPassSection() {
    const el = document.getElementById('pass-section');
    if (!el) return;
    const inputCss = 'width:100%;padding:8px 10px;border:1px solid #ddd;border-radius:6px;margin-bottom:8px;box-sizing:border-box;font-size:14px;';
    el.innerHTML = _collapsible('🔑 Contraseña', `
      <div style="font-size:12px;color:#777;line-height:1.4;margin-bottom:10px;">Créala una vez y entra sin abrir el correo.</div>
      <form onsubmit="event.preventDefault();window.savePassword()">
      <input type="email" name="username" autocomplete="username" value="${(window.currentUser && window.currentUser.email) || ''}" hidden>
      <input id="pass-new" type="password" autocomplete="new-password" placeholder="Nueva contraseña (mín. 8)" style="${inputCss}">
      <input id="pass-new2" type="password" autocomplete="new-password" placeholder="Repetir contraseña" style="${inputCss}">
      <button type="button" onclick="window.suggestPassword()" style="background:none;border:none;padding:0;margin-bottom:8px;color:#1976D2;cursor:pointer;font-size:12px;text-decoration:underline;">🎲 Sugerir una contraseña segura</button>
      <div id="pass-msg" style="display:none;font-size:12px;line-height:1.4;margin-bottom:8px;"></div>
      <button id="pass-save-btn" type="submit" style="width:100%;padding:8px;background:#1976D2;color:#fff;border:none;border-radius:6px;cursor:pointer;font-size:13px;">Guardar contraseña</button>
      </form>`);
  }

  function _passMsg(text, ok) {
    const el = document.getElementById('pass-msg');
    if (!el) return;
    el.textContent = text || '';
    el.style.color = ok ? '#2e7d32' : '#c62828';
    el.style.display = text ? 'block' : 'none';
  }

  // Sin l/I/1 ni O/0: la contraseña tiene que poder dictarse o copiarse a mano sin ambigüedad.
  const PASS_ALPHABET = 'abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789!@#$%&*?';

  function _generatePassword() {
    const need = [/[a-z]/, /[A-Z]/, /[0-9]/, /[^a-zA-Z0-9]/];
    for (;;) {
      const bytes = new Uint32Array(16);
      crypto.getRandomValues(bytes);
      const pass = [...bytes].map(n => PASS_ALPHABET[n % PASS_ALPHABET.length]).join('');
      if (need.every(re => re.test(pass))) return pass;
    }
  }

  window.suggestPassword = async function () {
    const p1 = document.getElementById('pass-new');
    const p2 = document.getElementById('pass-new2');
    if (!p1 || !p2) return;
    const pass = _generatePassword();
    p1.value = p2.value = pass;
    p1.type = p2.type = 'text';
    let copied = false;
    try { await navigator.clipboard.writeText(pass); copied = true; } catch (e) { /* sin permiso de portapapeles */ }
    _passMsg(copied
      ? 'Generada y copiada al portapapeles. Guárdala en tu gestor de contraseñas y pulsa «Guardar contraseña».'
      : 'Generada. Cópiala y guárdala antes de pulsar «Guardar contraseña».', true);
  };

  window.savePassword = async function () {
    const p1 = document.getElementById('pass-new').value;
    const p2 = document.getElementById('pass-new2').value;
    if (p1.length < 8) { _passMsg('La contraseña debe tener al menos 8 caracteres.'); return; }
    if (p1 !== p2) { _passMsg('Las contraseñas no coinciden.'); return; }
    _passMsg('');
    const btn = document.getElementById('pass-save-btn');
    btn.disabled = true; btn.textContent = 'Guardando...';
    const { error } = await window.sb.auth.updateUser({ password: p1 });
    btn.disabled = false; btn.textContent = 'Guardar contraseña';
    if (error) { _passMsg('No se pudo guardar: ' + error.message); return; }
    document.getElementById('pass-new').value = '';
    document.getElementById('pass-new2').value = '';
    document.getElementById('pass-new').type = 'password';
    document.getElementById('pass-new2').type = 'password';
    _passMsg('Listo. Ya puedes entrar con tu email y esta contraseña.', true);
  };

  const NOTIF_INTERVALS_MIN = [30, 60, 120, 180, 240, 360];

  async function _renderNotifSection() {
    const el = document.getElementById('notif-section');
    if (!el) return;

    if (!('serviceWorker' in navigator) || !('PushManager' in window) || !window.VAPID_PUBLIC_KEY) {
      el.style.display = 'none';
      return;
    }

    let reg;
    try { reg = await navigator.serviceWorker.ready; } catch { el.style.display = 'none'; return; }

    const perm = Notification.permission;
    const sub = await reg.pushManager.getSubscription();
    const isEnabled = perm === 'granted' && !!sub;

    let settings = { interval_minutes: 60, window_start: 8, window_end: 20 };
    if (isEnabled && window.getAuthToken()) {
      try {
        const r = await fetch('/api/push-subscribe', {
          headers: { Authorization: `Bearer ${window.getAuthToken()}` }
        });
        if (r.ok) {
          const d = await r.json();
          if (d.subscription) {
            Object.assign(settings, d.subscription);
            settings.interval_minutes = d.subscription.interval_minutes ?? d.subscription.interval_hours * 60;
          }
        }
      } catch {}
    }

    window._notifInterval = settings.interval_minutes;

    const intervalBtns = NOTIF_INTERVALS_MIN.map(m => {
      const active = settings.interval_minutes === m;
      return `<button onclick="window._setNotifInterval(${m})" id="notif-i-${m}"
        style="padding:4px 10px;border-radius:4px;border:1px solid ${active ? '#1976D2' : '#ddd'};
               background:${active ? '#1976D2' : '#fff'};color:${active ? '#fff' : '#333'};
               font-size:12px;cursor:pointer;">${m < 60 ? `${m} min` : `${m / 60}h`}</button>`;
    }).join('');

    el.innerHTML = _collapsible('🔔 Recordatorios', `
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;">
        <span style="font-size:12px;color:#666;">Avisos para practicar</span>
        <label style="display:flex;align-items:center;gap:6px;cursor:pointer;user-select:none;">
          <input type="checkbox" id="notif-toggle" ${isEnabled ? 'checked' : ''}
            onchange="window.toggleNotifications(this.checked)"
            style="width:16px;height:16px;cursor:pointer;">
          <span id="notif-status-label"
            style="font-size:12px;color:${isEnabled ? '#2e7d32' : '#999'};">
            ${isEnabled ? 'Activados' : 'Desactivados'}
          </span>
        </label>
      </div>
      <div id="notif-settings" style="display:${isEnabled ? 'block' : 'none'};">
        <div style="margin-bottom:10px;">
          <div style="font-size:11px;color:#666;letter-spacing:.5px;margin-bottom:6px;">CADA</div>
          <div style="display:flex;gap:5px;flex-wrap:wrap;">${intervalBtns}</div>
        </div>
        <div style="display:flex;gap:16px;margin-bottom:12px;">
          <div>
            <div style="font-size:11px;color:#666;letter-spacing:.5px;margin-bottom:4px;">DESDE</div>
            <div style="display:flex;align-items:center;gap:4px;">
              <input type="number" id="notif-start" min="0" max="23" value="${settings.window_start}"
                style="width:52px;padding:5px;border:1px solid #ddd;border-radius:4px;font-size:14px;text-align:center;">
              <span style="font-size:11px;color:#999;">h</span>
            </div>
          </div>
          <div>
            <div style="font-size:11px;color:#666;letter-spacing:.5px;margin-bottom:4px;">HASTA</div>
            <div style="display:flex;align-items:center;gap:4px;">
              <input type="number" id="notif-end" min="1" max="24" value="${settings.window_end}"
                style="width:52px;padding:5px;border:1px solid #ddd;border-radius:4px;font-size:14px;text-align:center;">
              <span style="font-size:11px;color:#999;">h</span>
            </div>
          </div>
        </div>
        <button onclick="window.saveNotifSettings()" id="notif-save-btn"
          style="width:100%;padding:8px;background:#1976D2;color:#fff;border:none;border-radius:6px;cursor:pointer;font-size:13px;">
          Guardar preferencias
        </button>
      </div>
    `);
  }

  window._setNotifInterval = function (m) {
    window._notifInterval = m;
    NOTIF_INTERVALS_MIN.forEach(i => {
      const b = document.getElementById(`notif-i-${i}`);
      if (!b) return;
      const active = i === m;
      b.style.background = active ? '#1976D2' : '#fff';
      b.style.color = active ? '#fff' : '#333';
      b.style.borderColor = active ? '#1976D2' : '#ddd';
    });
  };

  async function _pushSubscribeOnServer(pushSub) {
    const start = parseInt(document.getElementById('notif-start')?.value ?? '8');
    const end   = parseInt(document.getElementById('notif-end')?.value   ?? '20');
    const r = await fetch('/api/push-subscribe', {
      method: 'POST',
      headers: { Authorization: `Bearer ${window.getAuthToken()}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        subscription: pushSub.toJSON(),
        interval_minutes: window._notifInterval || 60,
        window_start: start,
        window_end: end,
        utc_offset_minutes: -new Date().getTimezoneOffset(),
      }),
    });
    if (!r.ok) throw new Error(`push-subscribe ${r.status}`);
  }

  window.toggleNotifications = async function (enable) {
    if (!window.VAPID_PUBLIC_KEY) return;
    let reg;
    try { reg = await navigator.serviceWorker.ready; } catch { return; }

    if (!enable) {
      const existing = await reg.pushManager.getSubscription();
      if (existing) await existing.unsubscribe();
      await fetch('/api/push-subscribe', {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${window.getAuthToken()}` },
      });
      const label = document.getElementById('notif-status-label');
      if (label) { label.textContent = 'Desactivados'; label.style.color = '#999'; }
      const s = document.getElementById('notif-settings');
      if (s) s.style.display = 'none';
      return;
    }

    const perm = await Notification.requestPermission();
    if (perm !== 'granted') {
      alert('Permiso de notificaciones denegado. Actívalo en la configuración del navegador.');
      const cb = document.getElementById('notif-toggle');
      if (cb) cb.checked = false;
      return;
    }

    const subscribe = () => reg.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: _urlBase64ToUint8Array(window.VAPID_PUBLIC_KEY),
    });

    try {
      let pushSub = await reg.pushManager.getSubscription();
      if (!pushSub) {
        try {
          pushSub = await subscribe();
        } catch (err) {
          // Chrome sometimes fails right after an unsubscribe ("push service error"); one retry usually clears it.
          if (err.name !== 'AbortError') throw err;
          await new Promise(r => setTimeout(r, 1500));
          pushSub = await subscribe();
        }
      }
      await _pushSubscribeOnServer(pushSub);
      const label = document.getElementById('notif-status-label');
      if (label) { label.textContent = 'Activados'; label.style.color = '#2e7d32'; }
      const s = document.getElementById('notif-settings');
      if (s) s.style.display = 'block';
    } catch (err) {
      const blocked = err.name === 'NotAllowedError' || /permission denied/i.test(err.message);
      alert(blocked
        ? 'El teléfono tiene bloqueadas las notificaciones de esta app. Actívalas en Ajustes → Apps → (esta app o Chrome) → Notificaciones, y vuelve a intentarlo.'
        : 'Error al activar notificaciones: ' + err.message);
      const cb = document.getElementById('notif-toggle');
      if (cb) cb.checked = false;
    }
  };

  window.saveNotifSettings = async function () {
    let reg;
    try { reg = await navigator.serviceWorker.ready; } catch { return; }
    const pushSub = await reg.pushManager.getSubscription();
    if (!pushSub) return;

    const btn = document.getElementById('notif-save-btn');
    if (btn) { btn.disabled = true; btn.textContent = 'Guardando...'; }

    try {
      await _pushSubscribeOnServer(pushSub);
      if (btn) {
        btn.textContent = '✓ Guardado';
        setTimeout(() => { btn.textContent = 'Guardar preferencias'; btn.disabled = false; }, 2000);
      }
    } catch {
      if (btn) {
        btn.textContent = 'Error al guardar — reintenta';
        setTimeout(() => { btn.textContent = 'Guardar preferencias'; btn.disabled = false; }, 2500);
      }
    }
  };

  function _injectModal() {
    if (document.getElementById('auth-modal')) return;
    const el = document.createElement('div');
    el.id = 'auth-modal';
    el.style.cssText = 'display:none;position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:9999;align-items:center;justify-content:center;';
    el.innerHTML = `
      <div style="background:#fff;border-radius:12px;padding:24px;min-width:280px;max-width:340px;width:90%;box-shadow:0 8px 32px rgba(0,0,0,.2);">
        <h3 style="margin:0 0 16px;color:#222">Iniciar sesión</h3>
        <button onclick="window.signInWithGoogle()" style="width:100%;padding:10px;border:1px solid #ddd;border-radius:6px;cursor:pointer;font-size:14px;display:flex;align-items:center;justify-content:center;gap:8px;margin-bottom:14px;background:#fff;">
          <svg width="18" height="18" viewBox="0 0 48 48" style="flex-shrink:0"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>
          Continuar con Google
        </button>
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:14px;">
          <div style="flex:1;height:1px;background:#e0e0e0;"></div>
          <span style="font-size:12px;color:#999;">o</span>
          <div style="flex:1;height:1px;background:#e0e0e0;"></div>
        </div>
        <div id="auth-error" style="display:none;background:#ffebee;color:#c62828;font-size:12.5px;line-height:1.45;padding:8px 10px;border-radius:6px;margin-bottom:12px;"></div>
        <div id="auth-email-step">
          <!-- A real <form> scopes the password manager: without it Chrome treats every formless input on the page as one login form and autofills the saved email into unrelated fields (e.g. gramatica.html's search box). -->
          <form onsubmit="event.preventDefault();window.signInPassword()">
          <input id="auth-email" type="email" name="email" placeholder="tu@email.com" autocomplete="username" style="width:100%;padding:9px 10px;border:1px solid #ccc;border-radius:6px;margin-bottom:10px;box-sizing:border-box;font-size:15px;">
          <input id="auth-pass" type="password" name="password" placeholder="Contraseña" autocomplete="current-password" style="width:100%;padding:9px 10px;border:1px solid #ccc;border-radius:6px;margin-bottom:12px;box-sizing:border-box;font-size:15px;">
          <div style="display:flex;gap:8px;">
            <button id="auth-login-btn" type="submit" style="flex:1;padding:9px;background:#1976D2;color:#fff;border:none;border-radius:6px;cursor:pointer;font-size:14px;">Entrar</button>
            <button type="button" onclick="window.closeAuthModal()" style="padding:9px 14px;border:1px solid #ccc;border-radius:6px;cursor:pointer;font-size:14px;">Cancelar</button>
          </div>
          </form>
          <button id="auth-send-btn" onclick="window.sendOtp()" style="width:100%;margin-top:10px;padding:6px;background:none;border:none;color:#1976D2;cursor:pointer;font-size:12.5px;text-decoration:underline;">Entrar con un código al correo</button>
          <p style="margin:8px 0 0;font-size:11.5px;color:#999;line-height:1.4;">¿Primera vez o no tienes contraseña? Entra con un código y créala desde «Mi progreso».</p>
        </div>
        <div id="auth-otp-step" style="display:none">
          <p id="auth-otp-label" style="margin:0 0 12px;font-size:13px;color:#555;"></p>
          <input id="auth-otp" type="text" placeholder="Código de 6 dígitos" maxlength="6" style="width:100%;padding:9px 10px;border:1px solid #ccc;border-radius:6px;margin-bottom:12px;box-sizing:border-box;letter-spacing:6px;font-size:20px;text-align:center;">
          <div style="display:flex;gap:8px;">
            <button id="auth-verify-btn" onclick="window.verifyOtp()" style="flex:1;padding:9px;background:#1976D2;color:#fff;border:none;border-radius:6px;cursor:pointer;font-size:14px;">Verificar</button>
            <button onclick="window.closeAuthModal()" style="padding:9px 14px;border:1px solid #ccc;border-radius:6px;cursor:pointer;font-size:14px;">Cancelar</button>
          </div>
        </div>
      </div>`;
    document.body.appendChild(el);
  }

  window.openAuthModal = function () {
    _injectModal();
    document.getElementById('auth-modal').style.display = 'flex';
    document.getElementById('auth-email-step').style.display = 'block';
    document.getElementById('auth-otp-step').style.display = 'none';
    document.getElementById('auth-email').value = '';
    document.getElementById('auth-pass').value = '';
    _authError('');
  };

  window.closeAuthModal = function () {
    const m = document.getElementById('auth-modal');
    if (m) m.style.display = 'none';
  };

  function _authError(msg) {
    const el = document.getElementById('auth-error');
    if (!el) return;
    el.textContent = msg || '';
    el.style.display = msg ? 'block' : 'none';
  }

  window.signInPassword = async function () {
    const email = document.getElementById('auth-email').value.trim();
    const password = document.getElementById('auth-pass').value;
    if (!email || !password) { _authError('Escribe tu email y tu contraseña.'); return; }
    _authError('');
    const btn = document.getElementById('auth-login-btn');
    btn.disabled = true; btn.textContent = 'Entrando...';
    const { error } = await window.sb.auth.signInWithPassword({ email, password });
    btn.disabled = false; btn.textContent = 'Entrar';
    if (error) {
      // Las cuentas creadas con código o con Google no tienen contraseña: el mensaje debe
      // señalar cómo crearla, no dejar al usuario en un callejón sin salida.
      _authError(/not confirmed/i.test(error.message)
        ? 'Tu email todavía no está confirmado. Revisa tu correo.'
        : 'Email o contraseña incorrectos. Si antes entrabas con Google o con un código, entra así y crea tu contraseña desde «Mi progreso».');
      return;
    }
    window.closeAuthModal();
  };

  window.sendOtp = async function () {
    const email = document.getElementById('auth-email').value.trim();
    if (!email) { _authError('Escribe tu email.'); return; }
    _authError('');
    const btn = document.getElementById('auth-send-btn');
    btn.disabled = true; btn.textContent = 'Enviando...';
    const { error } = await window.sb.auth.signInWithOtp({ email });
    btn.disabled = false; btn.textContent = 'Entrar con un código al correo';
    if (error) { _authError('No se pudo enviar el código: ' + error.message); return; }
    _otpEmail = email;
    document.getElementById('auth-email-step').style.display = 'none';
    document.getElementById('auth-otp-step').style.display = 'block';
    document.getElementById('auth-otp-label').textContent = 'Código enviado a ' + email;
    document.getElementById('auth-otp').value = '';
    document.getElementById('auth-otp').focus();
  };

  window.verifyOtp = async function () {
    const token = document.getElementById('auth-otp').value.trim();
    if (!token) return;
    const btn = document.getElementById('auth-verify-btn');
    btn.disabled = true; btn.textContent = 'Verificando...';
    const { error } = await window.sb.auth.verifyOtp({ email: _otpEmail, token, type: 'email' });
    btn.disabled = false; btn.textContent = 'Verificar';
    if (error) { _authError('Código incorrecto o expirado.'); return; }
    window.closeAuthModal();
  };

  window.signInWithGoogle = async function () {
    await window.sb.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: window.location.href }
    });
  };

  window.logout = async function () {
    await window.sb.auth.signOut();
  };

  async function _getAccessProfile() {
    if (!window.currentUser) return null;
    const { data } = await window.sb.from('profiles').select('role, status, access_expires_at').eq('id', window.currentUser.id).maybeSingle();
    return data;
  }

  // See supabase/migrations/009_access_control.sql `is_access_valid()` — same rule, client-side.
  // A missing profile row (should not happen — handle_new_user() always creates one) fails open,
  // matching the fail-open convention of api/_lib.js's checkAccess().
  function _isAccessValid(profile) {
    if (!profile) return true;
    return profile.status !== 'blocked'
      && (!profile.access_expires_at || new Date(profile.access_expires_at) > new Date());
  }

  function _injectBlockedModal() {
    if (document.getElementById('access-blocked-modal')) return;
    const el = document.createElement('div');
    el.id = 'access-blocked-modal';
    el.style.cssText = 'display:none;position:fixed;inset:0;background:rgba(0,0,0,.75);z-index:10000;align-items:center;justify-content:center;';
    el.innerHTML = `
      <div style="background:#fff;border-radius:12px;padding:28px;min-width:280px;max-width:360px;width:90%;box-shadow:0 8px 32px rgba(0,0,0,.3);text-align:center;">
        <h3 id="access-blocked-title" style="margin:0 0 12px;color:#c62828;">Acceso restringido</h3>
        <p id="access-blocked-msg" style="margin:0 0 18px;color:#444;font-size:14px;line-height:1.5;"></p>
        <a id="access-blocked-plans" href="/ofertas.html" style="display:block;margin:0 0 14px;padding:9px 16px;background:#B5562B;color:#fff;border-radius:6px;font-size:14px;text-decoration:none;">Ver planes y precios</a>
        <button onclick="window.logout()" style="padding:9px 16px;background:#455a64;color:#fff;border:none;border-radius:6px;cursor:pointer;font-size:14px;">Cerrar sesión</button>
      </div>`;
    document.body.appendChild(el);
  }

  window.showAccessBlockedModal = function (reason, expiresAt) {
    _injectBlockedModal();
    const msgEl = document.getElementById('access-blocked-msg');
    msgEl.textContent = reason === 'blocked'
      ? 'Tu acceso fue restringido por un administrador. Contacta al administrador si crees que es un error.'
      : 'Tu periodo de acceso terminó' + (expiresAt ? ' el ' + new Date(expiresAt).toLocaleDateString() : '') + '. Elige un plan para reactivarlo.';
    document.getElementById('access-blocked-plans').style.display = reason === 'blocked' ? 'none' : 'block';
    document.getElementById('access-blocked-modal').style.display = 'flex';
  };

  window.hideAccessBlockedModal = function () {
    const m = document.getElementById('access-blocked-modal');
    if (m) m.style.display = 'none';
  };

  function _injectFeedbackButton() {
    if (document.getElementById('feedback-fab')) return;
    const btn = document.createElement('button');
    btn.id = 'feedback-fab';
    btn.type = 'button';
    btn.title = 'Escribinos un mensaje, problema o sugerencia';
    btn.textContent = '💬';
    btn.style.cssText = 'position:fixed;bottom:20px;right:20px;width:48px;height:48px;border-radius:50%;background:var(--accent, #B5562B);color:var(--on-accent, #fff);border:none;font-size:20px;cursor:pointer;box-shadow:var(--shadow-2, 0 2px 10px rgba(0,0,0,.25));z-index:9998;transition:background .2s;';
    btn.onclick = window.openFeedbackModal;
    document.body.appendChild(btn);
    _checkUnreadFeedbackReplies();
  }

  function _setFeedbackFabState(hasUnread) {
    window._fbUnread = hasUnread;
    const btn = document.getElementById('feedback-fab');
    if (btn) {
      btn.style.background = hasUnread ? '#2E7D32' : 'var(--accent, #B5562B)';
      btn.title = hasUnread ? '¡Tenés una respuesta nueva!' : 'Escribinos un mensaje, problema o sugerencia';
    }
    const dot = document.getElementById('fb-tab-dot');
    if (dot) dot.style.display = hasUnread ? 'block' : 'none';
  }

  async function _checkUnreadFeedbackReplies() {
    if (!window.currentUser || !window.sb) return;
    try {
      const { data } = await window.sb.from('feedback_reports')
        .select('id')
        .eq('user_id', window.currentUser.id)
        .eq('respuesta_leida', false)
        .not('respuesta', 'is', null)
        .limit(1);
      _setFeedbackFabState(!!(data && data.length));
    } catch (e) {}
  }

  function _fbEsc(s) {
    return String(s || '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function _injectFeedbackModal() {
    if (document.getElementById('feedback-modal')) return;
    const el = document.createElement('div');
    el.id = 'feedback-modal';
    el.style.cssText = 'display:none;position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:9999;align-items:center;justify-content:center;';
    el.innerHTML = `
      <div style="background:#fff;border-radius:12px;padding:24px;min-width:280px;max-width:400px;width:90%;max-height:80vh;overflow-y:auto;box-shadow:0 8px 32px rgba(0,0,0,.2);">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;">
          <h3 style="margin:0;color:#222">💬 Contacto</h3>
          <button onclick="window.closeFeedbackModal()" style="background:none;border:none;font-size:18px;cursor:pointer;color:#666;line-height:1;">✕</button>
        </div>
        <div style="display:flex;gap:6px;margin-bottom:16px;">
          <button id="fb-tab-nuevo" onclick="window._fbSwitchView('compose')" style="flex:1;padding:8px;border:1px solid #1976D2;border-radius:6px;background:#1976D2;color:#fff;cursor:pointer;font-size:13px;">✍️ Nuevo</button>
          <button id="fb-tab-historial" onclick="window._fbSwitchView('history')" style="flex:1;padding:8px;border:1px solid #ccc;border-radius:6px;background:#fff;color:#333;cursor:pointer;font-size:13px;position:relative;">📨 Mis mensajes<span id="fb-tab-dot" style="display:none;position:absolute;top:4px;right:6px;width:8px;height:8px;border-radius:50%;background:#2E7D32;"></span></button>
        </div>
        <div id="fb-compose">
          <div id="fb-contexto" style="display:none;background:#f5f5f5;border-left:3px solid #1976D2;border-radius:6px;padding:8px 10px;margin-bottom:12px;font-size:13px;color:#333;"></div>
          <select id="fb-tipo" style="width:100%;padding:9px 10px;border:1px solid #ccc;border-radius:6px;margin-bottom:12px;box-sizing:border-box;font-size:14px;">
            <option value="mensaje">💬 Mensaje</option>
            <option value="bug">🐛 Reportar un fallo</option>
            <option value="sugerencia">💡 Sugerencia</option>
          </select>
          <textarea id="fb-mensaje" rows="4" placeholder="Escribí tu mensaje, duda, problema o sugerencia..." style="width:100%;padding:9px 10px;border:1px solid #ccc;border-radius:6px;margin-bottom:12px;box-sizing:border-box;font-size:14px;resize:vertical;"></textarea>
          <label id="fb-consent" style="display:none;gap:8px;align-items:flex-start;font-size:13px;color:#333;margin-bottom:12px;cursor:pointer;"><input type="checkbox" id="fb-consent-check" style="margin-top:2px;"><span id="fb-consent-text"></span></label>
          <p id="fb-error" style="display:none;color:#c62828;font-size:13px;margin:0 0 10px;"></p>
          <div style="display:flex;gap:8px;">
            <button id="fb-send-btn" onclick="window.submitFeedback()" style="flex:1;padding:9px;background:#1976D2;color:#fff;border:none;border-radius:6px;cursor:pointer;font-size:14px;">Enviar</button>
            <button onclick="window.closeFeedbackModal()" style="padding:9px 14px;border:1px solid #ccc;border-radius:6px;cursor:pointer;font-size:14px;">Cancelar</button>
          </div>
        </div>
        <div id="fb-history" style="display:none;">
          <div id="fb-history-list" style="display:flex;flex-direction:column;gap:10px;"></div>
        </div>
      </div>`;
    document.body.appendChild(el);
  }

  window._fbSwitchView = function (view) {
    const isCompose = view === 'compose';
    document.getElementById('fb-compose').style.display = isCompose ? 'block' : 'none';
    document.getElementById('fb-history').style.display = isCompose ? 'none' : 'block';
    const tabNuevo = document.getElementById('fb-tab-nuevo');
    const tabHist  = document.getElementById('fb-tab-historial');
    tabNuevo.style.background = isCompose ? '#1976D2' : '#fff';
    tabNuevo.style.color      = isCompose ? '#fff' : '#333';
    tabHist.style.background  = isCompose ? '#fff' : '#1976D2';
    tabHist.style.color       = isCompose ? '#333' : '#fff';
    if (!isCompose) _fbLoadHistory();
  };

  async function _fbLoadHistory() {
    const list = document.getElementById('fb-history-list');
    if (!window.currentUser || !window.sb) return;
    list.innerHTML = '<p style="color:#888;font-size:13px;">Cargando…</p>';
    const { data, error } = await window.sb.from('feedback_reports')
      .select('id, tipo, mensaje, respuesta, respuesta_leida, created_at')
      .eq('user_id', window.currentUser.id)
      .order('created_at', { ascending: false })
      .limit(30);
    if (error || !data || !data.length) {
      list.innerHTML = '<p style="color:#888;font-size:13px;">Todavía no enviaste ningún mensaje.</p>';
      return;
    }
    const ICONS = { bug: '🐛', sugerencia: '💡', mensaje: '💬' };
    list.innerHTML = data.map(r => `
      <div style="border:1px solid #e0e0e0;border-radius:8px;padding:10px 12px;">
        <div style="font-size:12px;color:#888;margin-bottom:4px;">${ICONS[r.tipo] || '💬'} ${new Date(r.created_at).toLocaleDateString()}</div>
        <div style="font-size:14px;color:#333;margin-bottom:${r.respuesta ? '8px' : '0'};">${_fbEsc(r.mensaje)}</div>
        ${r.respuesta
          ? `<div style="background:#e8f5e9;border-radius:6px;padding:8px 10px;font-size:13px;color:#2e7d32;"><strong>Respuesta:</strong><div style="white-space:pre-wrap;">${_fbEsc(r.respuesta)}</div></div>`
          : `<div style="font-size:12px;color:#aaa;">Sin respuesta todavía.</div>`}
      </div>`).join('');

    const unreadIds = data.filter(r => r.respuesta && !r.respuesta_leida).map(r => r.id);
    if (unreadIds.length) {
      await Promise.all(unreadIds.map(id => window.sb.rpc('mark_feedback_seen', { p_report_id: id })));
      _setFeedbackFabState(false);
    }
  }

  // opts (optional, from an app's "report this item" button):
  // { tipo, contexto, resumen, resumenTitulo, placeholder, consentimiento }.
  // `consentimiento` shows an unchecked opt-in whose value is saved as contexto.permiso.
  // `contexto` is stored in feedback_reports.contexto so the admin can locate/hide the exact item.
  // The FAB passes its click event here, hence the Event check.
  window.openFeedbackModal = function (opts) {
    if (!window.currentUser) { window.openAuthModal(); return; }
    const o = opts && !(opts instanceof Event) ? opts : {};
    _injectFeedbackModal();
    window._fbContexto = o.contexto || null;
    const ctxEl = document.getElementById('fb-contexto');
    ctxEl.style.display = o.resumen ? 'block' : 'none';
    ctxEl.innerHTML = o.resumen ? `<strong>${_fbEsc(o.resumenTitulo || 'Ejercicio reportado:')}</strong><br>${_fbEsc(o.resumen)}` : '';
    document.getElementById('fb-consent').style.display = o.consentimiento ? 'flex' : 'none';
    document.getElementById('fb-consent-check').checked = false;
    document.getElementById('fb-consent-text').textContent = o.consentimiento || '';
    document.getElementById('fb-tipo').value = o.tipo || 'mensaje';
    const msg = document.getElementById('fb-mensaje');
    msg.value = '';
    msg.placeholder = o.placeholder || 'Escribí tu mensaje, duda, problema o sugerencia...';
    document.getElementById('fb-error').style.display = 'none';
    document.getElementById('feedback-modal').style.display = 'flex';
    window._fbSwitchView(o.contexto ? 'compose' : (window._fbUnread ? 'history' : 'compose'));
    if (o.contexto) msg.focus();
  };

  window.closeFeedbackModal = function () {
    const m = document.getElementById('feedback-modal');
    if (m) m.style.display = 'none';
  };

  window.submitFeedback = async function () {
    const tipo = document.getElementById('fb-tipo').value;
    const mensaje = document.getElementById('fb-mensaje').value.trim();
    const errEl = document.getElementById('fb-error');
    errEl.style.display = 'none';
    if (!mensaje) { errEl.textContent = 'Escribí un mensaje antes de enviar.'; errEl.style.display = 'block'; return; }

    const btn = document.getElementById('fb-send-btn');
    btn.disabled = true; btn.textContent = 'Enviando...';
    try {
      const row = { user_id: window.currentUser.id, tipo, mensaje, pagina: window.location.pathname };
      const contexto = window._fbContexto;
      if (contexto && document.getElementById('fb-consent').style.display !== 'none') {
        contexto.permiso = document.getElementById('fb-consent-check').checked;
      }
      let { data, error } = await window.sb.from('feedback_reports')
        .insert(contexto ? { ...row, contexto } : row).select('id').single();
      // Before migration 023 the column doesn't exist: keep the report, with the context as text.
      if (error && contexto && /contexto/.test(error.message || '')) {
        ({ data, error } = await window.sb.from('feedback_reports')
          .insert({ ...row, mensaje: `${mensaje}\n\n[contexto] ${JSON.stringify(contexto)}` }).select('id').single());
      }
      if (error) throw error;

      window._fbContexto = null;
      window.closeFeedbackModal();
      if (contexto && typeof window.onFeedbackReported === 'function') window.onFeedbackReported(contexto);

      const token = window.getAuthToken();
      if (token) {
        fetch('/api/push-subscribe', {
          method: 'POST',
          headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'notify-admins', report_id: data.id }),
        }).catch(() => {});
      }
    } catch (e) {
      errEl.textContent = 'No se pudo enviar. Intentalo de nuevo.';
      errEl.style.display = 'block';
    } finally {
      btn.disabled = false; btn.textContent = 'Enviar';
    }
  };

  const ADMIN_LINKS = [
    { id: 'nav-dashboard-link', href: '/admin/', text: 'Dashboard →', color: '#1976D2' },
    { id: 'nav-marketing-link', href: '/marketing/', text: 'Marketing →', color: '#6A1B9A' },
    { id: 'nav-chatvoz2-link', href: '/chatvoz2/', text: 'Chat de Voz 2 →', color: '#1565C0' },
    { id: 'nav-finanzas-link', href: '/finance/finanzas-dashboard.html', text: 'Dashboard Financiero →', color: '#0F172A' },
    { id: 'nav-teacher-link', href: '/teacher/', text: 'Clases →', color: '#00695C' },
    { id: 'nav-agente-link', href: '/agente/', text: 'Agente →', color: '#00695C' },
    { id: 'nav-idiomas-link', href: '/idiomas/', text: 'Idiomas →', color: '#A84717' }
  ];

  const NAV_ITEMS = [
    { href: 'plan.html', label: 'Plan 30 días', bodyId: 'page-plan' },
    { type: 'group', label: 'Vocabulario', items: [
        { type: 'submenu', label: 'Quiz por nivel ▸', items: [
            { href: 'A1.html', label: 'A1', bodyId: 'page-a1' },
            { href: 'A2.html', label: 'A2', bodyId: 'page-a2' },
            { href: 'B1.html', label: 'B1', bodyId: 'page-b1' },
            { href: 'B2.html', label: 'B2', bodyId: 'page-b2' },
            { href: 'C1.html', label: 'C1', bodyId: 'page-c1' },
            { href: 'C2.html', label: 'C2', bodyId: 'page-c2' },
        ] },
        { href: 'oraciones.html', label: 'Oraciones', bodyId: 'page-ora' },
        { href: 'diccionario.html', label: 'Diccionario', bodyId: 'page-dic' },
    ] },
    { type: 'group', label: 'Hablar', items: [
        { href: 'chat-voz.html', label: 'Chat de Voz', bodyId: 'page-cv' },
        { href: 'mundliche.html', label: 'Mündliche Prüfung', bodyId: 'page-mp' },
        { href: 'aussprache.html', label: 'Pronunciación', bodyId: 'page-aus' },
    ] },
    { type: 'group', label: 'Escribir', items: [
        { href: 'escritura.html', label: 'Escritura', bodyId: 'page-esc' },
        { href: 'corrector.html', label: 'Corrector', bodyId: 'page-cor' },
        { href: 'kasus.html', label: 'Kasus-Trainer', bodyId: 'page-kas' },
        { href: 'chat-reformulaciones.html', label: 'Reformulaciones', bodyId: 'page-cr' },
    ] },
    { type: 'group', label: 'Estudio', items: [
        { href: 'gramatica.html', label: 'Gramática', bodyId: 'page-gram' },
        { href: 'lectura veloz.html', label: 'Entrenamiento de lectura', bodyId: 'page-lv' },
        { href: 'timer.html', label: 'Temporizador', bodyId: 'page-timer' },
    ] },
    { href: 'ofertas.html', label: 'Planes y precios', bodyId: 'page-ofertas' },
  ];

  function _renderNavMenu() {
    const menu = document.querySelector('.nav-dropdown-menu');
    if (!menu) return;
    const bodyId = document.body.id;
    let anyActive = false;

    function renderItem(item, parent) {
      if (item.type === 'group') {
        const h = document.createElement('div');
        h.className = 'nav-group-label';
        h.textContent = item.label;
        parent.appendChild(h);
        item.items.forEach(function (it) { renderItem(it, parent); });
      } else if (item.type === 'submenu') {
        const wrap = document.createElement('div');
        wrap.className = 'nav-submenu';
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'nav-submenu-btn';
        btn.textContent = item.label;
        btn.onclick = function (e) {
          this.closest('.nav-submenu').classList.toggle('open');
          e.stopPropagation();
        };
        const sub = document.createElement('div');
        sub.className = 'nav-submenu-menu';
        item.items.forEach(function (subItem) {
          const a = document.createElement('a');
          a.href = subItem.href;
          a.textContent = subItem.label;
          if (subItem.bodyId === bodyId) {
            a.classList.add('active');
            btn.classList.add('active');
            anyActive = true;
          }
          sub.appendChild(a);
        });
        wrap.appendChild(btn);
        wrap.appendChild(sub);
        parent.appendChild(wrap);
      } else {
        const a = document.createElement('a');
        a.href = item.href;
        a.textContent = item.label;
        if (item.bodyId === bodyId) {
          a.classList.add('active');
          anyActive = true;
        }
        parent.appendChild(a);
      }
    }

    NAV_ITEMS.forEach(function (item) { renderItem(item, menu); });

    if (anyActive) {
      const menuBtn = document.querySelector('.nav-menu-btn');
      if (menuBtn) menuBtn.classList.add('active');
    }
  }

  function _toggleAdminOnlyEls(show) {
    document.querySelectorAll('[data-admin-only]').forEach(function (el) {
      el.style.display = show ? '' : 'none';
    });
  }

  function _removeDashboardLink() {
    ADMIN_LINKS.forEach(function (l) {
      const el = document.getElementById(l.id);
      if (el) el.remove();
    });
    _toggleAdminOnlyEls(false);
  }

  function _addDashboardLink() {
    _toggleAdminOnlyEls(true);
    if (document.getElementById('nav-dashboard-link')) return;
    const menu = document.querySelector('.nav-dropdown-menu');
    if (!menu) return;
    ADMIN_LINKS.forEach(function (l) {
      const a = document.createElement('a');
      a.id = l.id;
      a.href = l.href;
      a.textContent = l.text;
      a.style.cssText = 'font-weight:600;color:' + l.color + ';';
      menu.appendChild(a);
    });
  }

  window.updateAuthUI = async function () {
    const btn = document.getElementById('auth-btn');
    if (!btn) return;
    if (_sessionResolved) document.body.classList.toggle('is-guest', !window.currentUser);
    if (window.currentUser) {
      const meta = window.currentUser.user_metadata || {};
      const name = (meta.full_name || meta.name || window.currentUser.email).split(/[\s@]/)[0];
      btn.textContent = name;
      btn.title = 'Ver mi progreso';
      btn.onclick = window.openStatsPanel;
      const profile = await _getAccessProfile();
      const role = profile ? profile.role : null;
      window.VOICE_DAILY_LIMIT_MS = (role !== 'admin' && profile && profile.status !== 'approved')
        ? window.VOICE_LIMIT_TRIAL_MS
        : window.VOICE_LIMIT_FULL_MS;
      if (role === 'admin') _addDashboardLink();
      await _claimDeviceTrial(profile);
      // Admins are never gated, even if their own row somehow had a stale status/expiry.
      if (role !== 'admin' && profile && !_isAccessValid(profile) && !document.body.hasAttribute('data-access-free')) {
        window.logEvent('auth', 'access_blocked_attempt', { status: profile.status, expires_at: profile.access_expires_at });
        window.showAccessBlockedModal(profile.status === 'blocked' ? 'blocked' : 'expired', profile.access_expires_at);
      } else {
        window.hideAccessBlockedModal();
      }
      _checkUnreadFeedbackReplies();
      _claimAttribution();
      _maybeShowNps(profile);
    } else {
      btn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>';
      btn.title = 'Iniciar sesión';
      btn.onclick = window.openAuthModal;
      _removeDashboardLink();
      window.hideAccessBlockedModal();
      _setFeedbackFabState(false);
      document.getElementById('nps-card')?.remove();
      _npsChecked = false;
    }
  };

  // Mirrors admin/index.html's APP_NAMES/INFRA_EVENTS (admin doesn't load auth.js).
  const _APP_NAMES = {
    'a1': 'Vocabulario A1', 'a2': 'Vocabulario A2', 'b1': 'Vocabulario B1',
    'b2': 'Vocabulario B2', 'c1': 'Vocabulario C1', 'c2': 'Vocabulario C2',
    'diccionario': 'Diccionario',
    'chat-voz': 'Chat de Voz',
    'chatvoz2': 'Chat de Voz 2',
    'lectura-veloz': 'Entrenamiento de lectura',
    'corrector': 'Corrector',
    'kasus': 'Kasus Trainer',
    'gramatica': 'Gramática',
    'chat-reformulaciones': 'Reformulaciones',
    'plan': 'Plan 30 días',
    'mundliche': 'Práctica Oral',
    'escritura': 'Escritura',
    'aussprache': 'Pronunciación',
    'oraciones': 'Oraciones',
    'auth': 'Acceso / Autenticación',
  };
  const _INFRA_EVENTS = new Set(['session_start', 'session_end', 'mode_change', 'auto_session_end']);

  function _escHtml(s) {
    return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  window.closeStatsPanel = function () {
    const p = document.getElementById('stats-panel');
    if (p) p.style.display = 'none';
  };

  window.openStatsPanel = async function () {
    if (!window.currentUser) { window.openAuthModal(); return; }
    await _flushEvents();

    let panel = document.getElementById('stats-panel');
    if (!panel) {
      panel = document.createElement('div');
      panel.id = 'stats-panel';
      panel.style.cssText = 'display:none;position:fixed;top:0;right:0;height:100%;width:320px;max-width:92vw;background:#fff;box-shadow:-4px 0 28px rgba(0,0,0,.18);z-index:9998;overflow-y:auto;padding:24px 20px 32px;box-sizing:border-box;';
      panel.innerHTML = `
        <style>
          #stats-panel .sp-collapse > summary { list-style:none;display:flex;align-items:center;justify-content:space-between;cursor:pointer;user-select:none;font-size:13px;font-weight:600;color:#333; }
          #stats-panel .sp-collapse > summary::-webkit-details-marker { display:none; }
          #stats-panel .sp-collapse > summary::after { content:'▾';font-size:12px;color:#999;transition:transform .2s; }
          #stats-panel .sp-collapse:not([open]) > summary::after { transform:rotate(-90deg); }
        </style>
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:20px;">
          <h3 style="margin:0;font-size:17px;color:#222;">Mi progreso</h3>
          <button onclick="window.closeStatsPanel()" style="background:none;border:none;font-size:20px;cursor:pointer;color:#666;line-height:1;">✕</button>
        </div>
        <div id="stats-user-info" style="margin-bottom:18px;padding-bottom:14px;border-bottom:1px solid #eee;font-size:13px;color:#555;"></div>
        <div id="stats-content" style="font-size:14px;color:#333;"></div>
        <div id="pass-section" style="margin-top:20px;padding-top:16px;border-top:1px solid #eee;"></div>
        <div id="notif-section" style="margin-top:20px;padding-top:16px;border-top:1px solid #eee;"></div>
        <div style="margin-top:16px;padding-top:16px;border-top:1px solid #eee;">
          <button onclick="window.logout();window.closeStatsPanel();" style="width:100%;padding:9px;background:#f44336;color:#fff;border:none;border-radius:6px;cursor:pointer;font-size:14px;">Cerrar sesión</button>
        </div>`;
      document.body.appendChild(panel);
    }

    panel.style.display = 'block';

    const meta = window.currentUser.user_metadata || {};
    const name = meta.full_name || meta.name || '';
    document.getElementById('stats-user-info').innerHTML =
      `<strong>${name || window.currentUser.email}</strong><br>${name ? window.currentUser.email : ''}`;

    const content = document.getElementById('stats-content');
    content.innerHTML = '<p style="color:#999;font-size:13px;">Cargando estadísticas…</p>';

    const last5Cutoff = new Date();
    last5Cutoff.setHours(0, 0, 0, 0);
    last5Cutoff.setDate(last5Cutoff.getDate() - 4); // today + 4 previous days
    // PostgREST caps responses at 1000 rows: page through instead of a large .limit().
    const fetchAll = async (build, max = 20000) => {
      const rows = [];
      for (let from = 0; from < max; from += 1000) {
        const { data: page, error } = await build().range(from, from + 999);
        if (error) throw error;
        rows.push(...page);
        if (page.length < 1000) break;
      }
      return rows;
    };
    let data, recentEvents = [];
    try {
      [data, recentEvents] = await Promise.all([
        fetchAll(() => window.sb.from('usage_events').select('event_type,app,payload,created_at')
          .eq('user_id', window.currentUser.id)
          .in('event_type', ['quiz_session_end', 'auto_session_end', 'audio_sent', 'text_evaluated', 'photo_evaluated', 'kasus_answered', 'revision', 'sprint_end', 'comp_completed', 'quiz_completed', 'exam_completed'])
          .order('created_at', { ascending: true })),
        fetchAll(() => window.sb.from('usage_events').select('app,event_type,payload,created_at')
          .eq('user_id', window.currentUser.id)
          .gte('created_at', last5Cutoff.toISOString())
          .order('created_at', { ascending: false }), 5000),
      ]);
    } catch (err) {
      content.innerHTML = '<p style="color:#e53935;">Error al cargar estadísticas.</p>';
      return;
    }

    const quizSessions = data.filter(e => e.event_type === 'quiz_session_end');
    const escrituras = data.filter(e => e.event_type === 'text_evaluated' || e.event_type === 'photo_evaluated');

    const localDay = e => new Date(e.created_at).toLocaleDateString('sv-SE');

    // Today (local date)
    const todayStr     = new Date().toLocaleDateString('sv-SE');
    const todayQuiz    = quizSessions.filter(e => localDay(e) === todayStr);
    const todayWords   = todayQuiz.reduce((s, e) => s + (e.payload?.total || 0), 0);
    const todayCorrect = todayQuiz.reduce((s, e) => s + (e.payload?.correct || 0), 0);
    const todayPct     = todayWords > 0 ? Math.round(todayCorrect / todayWords * 100) : null;
    const todayAudios  = data.filter(e => e.event_type === 'audio_sent' && localDay(e) === todayStr).length;

    // Last 30 days array (oldest → newest)
    const days30 = [];
    for (let i = 29; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      days30.push(d.toLocaleDateString('sv-SE'));
    }
    const countByDay  = Object.fromEntries(days30.map(d => [d, 0]));
    const audiosByDay = Object.fromEntries(days30.map(d => [d, 0]));
    quizSessions.forEach(e => {
      const day = localDay(e);
      if (countByDay[day] !== undefined) countByDay[day] += e.payload?.total || 0;
    });
    data.filter(e => e.event_type === 'audio_sent').forEach(e => {
      const day = localDay(e);
      if (audiosByDay[day] !== undefined) audiosByDay[day]++;
      if (countByDay[day] !== undefined) countByDay[day]++;
    });
    const counts   = days30.map(d => countByDay[d]);
    const maxCount = Math.max(...counts, 1);

    // Activity per day for streak: quiz + escritura + kasus + revisión + audio + sprint + comprensión + gramática
    const activityByDay = Object.fromEntries(days30.map(d => [d, 0]));
    quizSessions.forEach(e => {
      const day = localDay(e);
      if (activityByDay[day] !== undefined) activityByDay[day]++;
    });
    escrituras.forEach(e => {
      const day = localDay(e);
      if (activityByDay[day] !== undefined) activityByDay[day]++;
    });
    data.filter(e => e.event_type === 'kasus_answered').forEach(e => {
      const day = localDay(e);
      if (activityByDay[day] !== undefined) activityByDay[day]++;
    });
    data.filter(e => e.event_type === 'revision').forEach(e => {
      const day = localDay(e);
      if (activityByDay[day] !== undefined) activityByDay[day]++;
    });
    data.filter(e => e.event_type === 'audio_sent').forEach(e => {
      const day = localDay(e);
      if (activityByDay[day] !== undefined) activityByDay[day]++;
    });
    data.filter(e => e.event_type === 'sprint_end').forEach(e => {
      const day = localDay(e);
      if (activityByDay[day] !== undefined) activityByDay[day]++;
    });
    data.filter(e => e.event_type === 'comp_completed').forEach(e => {
      const day = localDay(e);
      if (activityByDay[day] !== undefined) activityByDay[day]++;
    });
    data.filter(e => e.event_type === 'auto_session_end').forEach(e => {
      const day = localDay(e);
      if (activityByDay[day] !== undefined) activityByDay[day]++;
    });
    data.filter(e => e.event_type === 'quiz_completed' || e.event_type === 'exam_completed').forEach(e => {
      const day = localDay(e);
      if (activityByDay[day] !== undefined) activityByDay[day]++;
    });
    const activityCounts = days30.map(d => activityByDay[d]);

    // Streak: consecutive days with any activity, ending on the last active day
    let streak = 0;
    let si = activityCounts.length - 1;
    while (si >= 0 && activityCounts[si] === 0) si--; // skip trailing empty days
    while (si >= 0 && activityCounts[si] > 0) { streak++; si--; }

    // Last 5 days, same weighting as admin/index.html's renderLast5Days():
    // quiz sessions count their words, infra events count 0, everything else 1.
    const byDay = {};
    for (const e of recentEvents) {
      const w = e.event_type === 'quiz_session_end' ? (e.payload?.total || 0)
        : _INFRA_EVENTS.has(e.event_type) ? 0 : 1;
      if (!w) continue;
      const day = localDay(e);
      const name = _APP_NAMES[e.app] || e.app || '?';
      byDay[day] = byDay[day] || {};
      byDay[day][name] = (byDay[day][name] || 0) + w;
    }
    const last5Html = Object.keys(byDay).length === 0
      ? '<div style="color:#aaa;font-size:13px;padding:6px 0;">Sin actividad en los últimos 5 días.</div>'
      : Object.keys(byDay).sort().reverse().map(day => {
          const [y, m, d] = day.split('-');
          const pills = Object.entries(byDay[day]).sort((a, b) => b[1] - a[1])
            .map(([name, n]) => `<span style="background:#f0f6ff;color:#1565C0;padding:1px 8px;border-radius:20px;font-size:11px;font-weight:500;">${_escHtml(name)}: ${n}</span>`)
            .join('');
          return `<div style="display:flex;gap:8px;align-items:flex-start;padding:5px 0;border-bottom:1px solid #f0f0f0;">
            <span style="font-size:11px;color:#aaa;width:72px;flex-shrink:0;padding-top:1px;">${d}/${m}/${y}</span>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">${pills}</div>
          </div>`;
        }).join('');

    const bars = days30.map((day, i) => {
      const count    = counts[i];
      const audDay   = audiosByDay[day];
      const hasAct   = activityByDay[day] > 0;
      const hPct     = Math.round(count / maxCount * 100);
      const isToday  = day === todayStr;
      const bg       = isToday ? '#1976D2' : hasAct ? '#90CAF9' : '#e8e8e8';
      const label    = day.slice(5).replace('-', '/'); // MM/DD
      const tip      = `${label}\n📝 ${count} palabra${count !== 1 ? 's' : ''}\n🎙 ${audDay} audio${audDay !== 1 ? 's' : ''}`;
      return `<div title="${tip}"
        style="flex:1;height:70px;display:flex;flex-direction:column;justify-content:flex-end;cursor:default;">
        <div style="width:100%;height:${Math.max(hPct,hasAct?5:2)}%;background:${bg};border-radius:2px 2px 0 0;min-height:${hasAct?'3px':'2px'};"></div>
      </div>`;
    }).join('');

    content.innerHTML = `
      <div style="margin-bottom:16px;">
        <div style="font-size:11px;font-weight:600;color:#1565C0;letter-spacing:.5px;margin-bottom:6px;">HOY</div>
        <div style="display:flex;gap:8px;">
          <div style="flex:1;padding:12px 10px;background:#E3F2FD;border-radius:8px;text-align:center;">
            <div style="font-size:14px;font-weight:700;color:#1976D2;line-height:1;">${todayWords}</div>
            <div style="font-size:11px;color:#555;margin-top:4px;">palabra${todayWords !== 1 ? 's' : ''}</div>
            <div style="font-size:11px;color:#1565C0;margin-top:2px;">${todayPct !== null ? `${todayPct}% ✓` : '—'}</div>
          </div>
          <div style="flex:1;padding:12px 10px;background:#E8F5E9;border-radius:8px;text-align:center;">
            <div style="font-size:14px;font-weight:700;color:#388E3C;line-height:1;">${todayAudios}</div>
            <div style="font-size:11px;color:#555;margin-top:4px;">audio${todayAudios !== 1 ? 's' : ''}</div>
            <div style="font-size:11px;color:#2E7D32;margin-top:2px;">enviado${todayAudios !== 1 ? 's' : ''}</div>
          </div>
        </div>
      </div> 
      ${streak > 1 ? `<div style="text-align:center;margin-bottom:14px;font-size:13px;color:#E65100;font-weight:600;">🔥 ${streak} día${streak !== 1 ? 's' : ''} seguido${streak !== 1 ? 's' : ''}</div>` : ''}
      <div style="margin-bottom:20px;">
        <div style="font-size:11px;font-weight:600;color:#999;letter-spacing:.5px;margin-bottom:8px;">ÚLTIMOS 30 DÍAS</div>
        <div style="display:flex;align-items:flex-end;gap:1px;width:100%;">
          ${bars}
        </div>
        <div style="display:flex;justify-content:space-between;font-size:10px;color:#bbb;margin-top:3px;">
          <span>${days30[0].slice(5).replace('-','/')}</span><span>hoy</span>
        </div>
      </div>
      ${_collapsible('📅 Actividad últimos 5 días', last5Html)}
    `;

    _renderPassSection();
    _renderNotifSection();
  };

  window.getAuthToken = function () {
    return _cachedToken;
  };

  let _eventQueue = [];
  let _flushTimer = null;

  async function _flushEvents() {
    if (!_eventQueue.length || !window.currentUser) return;
    const batch = _eventQueue.splice(0);
    try {
      const { error } = await window.sb.from('usage_events').insert(
        batch.map(e => ({ user_id: window.currentUser.id, ...e }))
      );
      if (error) throw error;
    } catch {
      _eventQueue.unshift(...batch);
    }
  }

  function _scheduleFlush() {
    if (_flushTimer) return;
    _flushTimer = setTimeout(() => { _flushTimer = null; _flushEvents(); }, 30000);
  }

  window.addEventListener('pagehide', () => _flushEvents());

  window.logEvent = function (app, eventType, payload) {
    if (!window.currentUser) return;
    _eventQueue.push({ app, event_type: eventType, payload: payload || {} });
    _scheduleFlush();
  };

  // Apps that consume OpenAI STT; their 'audio_sent' events share a single daily cap.
  window.VOICE_STT_APPS = ['mundliche', 'chat-voz', 'chatvoz2', 'chat-reformulaciones'];

  // Authorized students get 60 min/day; accounts still on the automatic 15-day trial
  // get 10. Set from the profile in updateAuthUI(); the voice apps read it instead of
  // hardcoding a limit. api/whisper.js enforces the same two values server-side, so
  // this is only what the UI shows and pre-checks.
  window.VOICE_LIMIT_FULL_MS  = 60 * 60 * 1000;
  window.VOICE_LIMIT_TRIAL_MS = 10 * 60 * 1000;
  window.VOICE_DAILY_LIMIT_MS = window.VOICE_LIMIT_FULL_MS;

  // --- Daily active-time tracking (per app), local-first ---
  // Each calendar day gets its own localStorage record, updated every 15s
  // while the tab is visible and a user is signed in — zero DB calls during
  // the day. On sign-in/page-load/tab-refocus, any record whose day isn't
  // today is synced (1 RPC call each, additive across devices) and removed
  // locally. Body id → canonical appId, matching ids used elsewhere
  // (admin/index.html's APP_NAMES, logEvent).
  const _DT_BODY_APP = {
    'page-b1': 'b1', 'page-b2': 'b2', 'page-a1': 'a1', 'page-a2': 'a2', 'page-c1': 'c1', 'page-c2': 'c2',
    'page-gram': 'gramatica', 'page-lv': 'lectura-veloz', 'page-esc': 'escritura',
    'page-cr': 'chat-reformulaciones', 'page-kas': 'kasus', 'page-cv': 'chat-voz', 'page-cv2': 'chatvoz2',
    'page-mp': 'mundliche', 'page-dic': 'diccionario', 'page-cor': 'corrector', 'page-plan': 'plan',
    'page-aus': 'aussprache', 'page-ora': 'oraciones', 'page-home': 'home',
  };
  const DT_PREFIX = 'ejaleman_daily_time_';
  const DT_TICK_MS = 15000;
  let _dtLastTick = null;

  function _dtToday() {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function _dtAppId() {
    const bodyId = document.body && document.body.id;
    if (bodyId && _DT_BODY_APP[bodyId]) return _DT_BODY_APP[bodyId];
    // Fallback for pages with no mapped body id (admin/teacher/marketing/chatvoz2).
    const seg = location.pathname.split('/').filter(Boolean);
    if (!seg.length) return 'home';
    if (seg[0] === 'marketing') return seg[1] ? `marketing-${seg[1].replace('.html', '')}` : 'marketing';
    return seg[seg.length - 1].replace(/\.html$/, '') || seg[0];
  }

  function _dtKey(date) { return DT_PREFIX + date; }

  function _dtLoadApps(date) {
    try { return JSON.parse(localStorage.getItem(_dtKey(date))) || {}; } catch { return {}; }
  }

  function _dtSaveApps(date, apps) {
    try { localStorage.setItem(_dtKey(date), JSON.stringify(apps)); } catch {}
  }

  async function _dtSyncStaleDays() {
    if (!window.currentUser) return;
    const todayKey = _dtKey(_dtToday());
    for (const key of Object.keys(localStorage)) {
      if (!key.startsWith(DT_PREFIX) || key === todayKey) continue;
      let apps;
      try { apps = JSON.parse(localStorage.getItem(key)); } catch { apps = null; }
      if (!apps || !Object.keys(apps).length) { localStorage.removeItem(key); continue; }
      try {
        const { error } = await window.sb.rpc('upsert_daily_usage_time', { p_date: key.slice(DT_PREFIX.length), p_apps: apps });
        if (error) throw error;
        localStorage.removeItem(key);
      } catch {
        // Keep it local; retried on the next sign-in/load. Lost only if the
        // user never reopens the app again (accepted tradeoff).
      }
    }
  }

  function _dtTick() {
    if (!window.currentUser || document.visibilityState !== 'visible') { _dtLastTick = null; return; }
    const now = Date.now();
    if (_dtLastTick == null) { _dtLastTick = now; return; }
    const delta = Math.min(now - _dtLastTick, DT_TICK_MS * 2);
    _dtLastTick = now;
    if (delta <= 0) return;
    const today = _dtToday();
    const apps = _dtLoadApps(today);
    const appId = _dtAppId();
    apps[appId] = (apps[appId] || 0) + delta;
    _dtSaveApps(today, apps);
  }

  function _dtInit() {
    setInterval(_dtTick, DT_TICK_MS);
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') { _dtLastTick = Date.now(); _dtSyncStaleDays(); }
      else _dtTick();
    });
    window.addEventListener('pagehide', _dtTick);
  }

  // --- Active session / device tracking (concurrency detection) ---
  // Each browser gets a stable device id (localStorage), refreshed every 60s
  // while a tab is visible and a user is signed in, via a security-definer
  // RPC (see migration 018_active_sessions.sql, table active_sessions).
  // admin/index.html reads this to flag when a user has 2+ devices active
  // at the same time.
  const AS_DEVICE_KEY = 'ejaleman_device_id';
  const AS_TICK_MS = 60000;
  let _asLastTick = 0;

  function _asDeviceId() {
    try {
      let id = localStorage.getItem(AS_DEVICE_KEY);
      if (!id) { id = crypto.randomUUID(); localStorage.setItem(AS_DEVICE_KEY, id); }
      return id;
    } catch { return null; }
  }

  function _asDeviceLabel() {
    const ua = navigator.userAgent || '';
    let browser = 'Navegador';
    if (/Edg\//.test(ua)) browser = 'Edge';
    else if (/OPR\//.test(ua)) browser = 'Opera';
    else if (/Chrome\//.test(ua)) browser = 'Chrome';
    else if (/Firefox\//.test(ua)) browser = 'Firefox';
    else if (/Safari\//.test(ua)) browser = 'Safari';
    let os = 'Dispositivo';
    if (/Windows/.test(ua)) os = 'Windows';
    else if (/Android/.test(ua)) os = 'Android';
    else if (/iPhone|iPad|iPod/.test(ua)) os = 'iOS';
    else if (/Mac OS X/.test(ua)) os = 'Mac';
    else if (/Linux/.test(ua)) os = 'Linux';
    return `${browser} · ${os}`;
  }

  async function _asTick() {
    if (!window.currentUser || document.visibilityState !== 'visible') return;
    const now = Date.now();
    if (now - _asLastTick < AS_TICK_MS) return;
    _asLastTick = now;
    const sessionId = _asDeviceId();
    if (!sessionId) return;
    try {
      await window.sb.rpc('upsert_active_session', { p_session_id: sessionId, p_device: _asDeviceLabel() });
    } catch {}
  }

  function _asForceTick() { _asLastTick = 0; _asTick(); }

  // One trial per browser: claim_device_trial() (migration 020_device_trials.sql) ties
  // this device's id to the first trial account that uses it. A second trial account on
  // the same device gets its trial ended on the spot and has to be authorized by an
  // admin — which is also what a legitimately shared computer (a classroom, a family)
  // will hit, so this only slows down throwaway signups, it doesn't decide anything
  // permanently. Clearing localStorage resets it; the real barrier is payment.
  const AS_TRIAL_CLAIMED_KEY = 'ejaleman_trial_claimed';

  async function _claimDeviceTrial(profile) {
    if (!window.currentUser || !profile || profile.role === 'admin') return;
    const deviceId = _asDeviceId();
    if (!deviceId) return;
    const marker = AS_TRIAL_CLAIMED_KEY + ':' + window.currentUser.id;
    try { if (localStorage.getItem(marker)) return; } catch {}
    try {
      const { data, error } = await window.sb.rpc('claim_device_trial', { p_device_id: deviceId });
      if (error) return;
      try { localStorage.setItem(marker, '1'); } catch {}
      if (data === false) {
        window.logEvent('auth', 'device_trial_reused', { device_id: deviceId });
        window.showAccessBlockedModal('expired', new Date().toISOString());
      }
    } catch {}
  }

  function _asInit() {
    _asTick();
    setInterval(_asTick, AS_TICK_MS);
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') _asTick(); });
  }

  window.sb.auth.onAuthStateChange(async function (event, session) {
    _cachedToken = session?.access_token || null;
    window.currentUser = session ? session.user : null;
    _sessionResolved = true;
    window.updateAuthUI();
    _dtSyncStaleDays();
    _asForceTick();
    if (event === 'SIGNED_IN' && typeof window.onAuthSignedIn === 'function') {
      await window.onAuthSignedIn();
    }
    if (event === 'SIGNED_OUT' && typeof window.onAuthSignedOut === 'function') {
      window.onAuthSignedOut();
    }
  });

  window.sb.auth.getSession().then(function (result) {
    const session = result.data.session;
    _cachedToken = session?.access_token || null;
    window.currentUser = session ? session.user : null;
    _sessionResolved = true;
    window.updateAuthUI();
    _dtSyncStaleDays();
    _asForceTick();
    if (window.currentUser && typeof window.onAuthSignedIn === 'function') {
      window.onAuthSignedIn();
    }
    if (!window.currentUser && !document.body.hasAttribute('data-no-auto-login')) {
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', window.openAuthModal);
      } else {
        window.openAuthModal();
      }
    }
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', _injectModal);
  } else {
    _injectModal();
  }

  document.addEventListener('DOMContentLoaded', function () {
    _renderNavMenu();
    _injectFeedbackButton();
    window.updateAuthUI();
    _dtInit();
    _asInit();
    if (window.currentUser && typeof window.onAuthSignedIn === 'function') {
      window.onAuthSignedIn();
    }
  });
})();

