// Guided testimonial questionnaire: window.openTestimonialSurvey({ app, nivel }).
// The quote is built only from the student's own answers and stays editable by them.
(function () {
  const PENDING_KEY = 'ejaleman_testimonial_pending';
  const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  const FIELD = 'width:100%;box-sizing:border-box;padding:9px 10px;margin:4px 0 12px;border:1px solid #ccc;border-radius:6px;font:14px/1.4 inherit;background:#fff;color:#222;';

  let source = 'cuestionario';
  let quoteEdited = false;

  const $ = id => document.getElementById(id);
  const value = id => $(id).value.trim();

  function sentence(label, text) {
    return text ? `${label}: ${text}${/[.!?…]$/.test(text) ? '' : '.'}` : '';
  }

  function composeQuote() {
    if (quoteEdited) return;
    $('ts-cita').value = [
      sentence('Antes', value('ts-antes')),
      sentence('Ahora', value('ts-despues')),
      sentence('Lo que más me ayudó', value('ts-ayuda')),
    ].filter(Boolean).join(' ');
  }

  function build() {
    if ($('testimonial-modal')) return;
    const el = document.createElement('div');
    el.id = 'testimonial-modal';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-labelledby', 'ts-title');
    el.style.cssText = 'display:none;position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:9998;align-items:center;justify-content:center;';
    el.innerHTML = `
      <div style="background:#fff;color:#222;border-radius:12px;padding:22px;width:90%;max-width:440px;max-height:85vh;overflow-y:auto;text-align:left;font-size:14px;box-shadow:0 8px 32px rgba(0,0,0,.25);">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:6px;">
          <h3 id="ts-title" style="margin:0;color:#222;">Tu opinión</h3>
          <button type="button" id="ts-close" aria-label="Cerrar" style="background:none;border:0;font-size:18px;cursor:pointer;color:#666;">✕</button>
        </div>
        <div id="ts-form">
          <p style="margin:0 0 14px;color:#555;">Son 2 minutos. Responde con tus palabras.</p>
          <label>Tu nombre de pila<input id="ts-nombre" type="text" maxlength="40" autocomplete="given-name" style="${FIELD}"></label>
          <label>Tu nivel actual<select id="ts-nivel" style="${FIELD}">${LEVELS.map(l => `<option>${l}</option>`).join('')}</select></label>
          <label>¿Qué te costaba antes?<textarea id="ts-antes" rows="2" maxlength="200" style="${FIELD}"></textarea></label>
          <label>¿Qué puedes hacer ahora?<textarea id="ts-despues" rows="2" maxlength="200" style="${FIELD}"></textarea></label>
          <label>¿Qué te ayudó más?<input id="ts-ayuda" type="text" maxlength="120" style="${FIELD}"></label>
          <label>Algún logro concreto (opcional)<input id="ts-logro" type="text" maxlength="100" placeholder="p. ej. aprobé el B1" style="${FIELD}"></label>
          <label>Así queda tu opinión (puedes editarla)<textarea id="ts-cita" rows="4" maxlength="600" style="${FIELD}"></textarea></label>
          <label style="display:flex;gap:8px;align-items:flex-start;margin-bottom:12px;cursor:pointer;"><input id="ts-permiso" type="checkbox" style="margin-top:3px;"><span>Doy permiso para publicar mi opinión con mi nombre de pila (opcional).</span></label>
          <p id="ts-error" role="alert" style="display:none;color:#c62828;margin:0 0 10px;"></p>
          <button type="button" id="ts-send" style="width:100%;padding:10px;background:#1976D2;color:#fff;border:0;border-radius:6px;cursor:pointer;font-size:14px;">Enviar opinión</button>
        </div>
        <p id="ts-done" style="display:none;margin:12px 0 0;">¡Gracias! Tu opinión se ha enviado.</p>
      </div>`;
    document.body.appendChild(el);

    $('ts-close').onclick = () => { el.style.display = 'none'; };
    $('ts-send').onclick = send;
    ['ts-antes', 'ts-despues', 'ts-ayuda'].forEach(id => $(id).addEventListener('input', composeQuote));
    $('ts-cita').addEventListener('input', () => { quoteEdited = value('ts-cita') !== ''; });
  }

  function showError(msg) {
    $('ts-error').textContent = msg;
    $('ts-error').style.display = 'block';
  }

  async function send() {
    const nombre = value('ts-nombre');
    const cita = value('ts-cita');
    $('ts-error').style.display = 'none';
    if (!nombre || !cita) { showError('Escribe tu nombre y responde al menos una pregunta.'); return; }

    const btn = $('ts-send');
    btn.disabled = true;
    try {
      const { data, error } = await window.sb.from('feedback_reports').insert({
        user_id: window.currentUser.id,
        tipo: 'mensaje',
        mensaje: cita,
        pagina: window.location.pathname,
        contexto: {
          app: source,
          clase: 'testimonio',
          nombre,
          nivel: value('ts-nivel'),
          antes: value('ts-antes'),
          despues: value('ts-despues'),
          logro: value('ts-logro'),
          permiso: $('ts-permiso').checked,
        },
      }).select('id').single();
      if (error) throw error;

      $('ts-form').style.display = 'none';
      $('ts-done').style.display = 'block';

      const token = window.getAuthToken();
      if (token) {
        fetch('/api/push-subscribe', {
          method: 'POST',
          headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'notify-admins', report_id: data.id }),
        }).catch(() => {});
      }
    } catch (e) {
      showError('No se pudo enviar. Inténtalo de nuevo.');
    } finally {
      btn.disabled = false;
    }
  }

  window.openTestimonialSurvey = function (opts) {
    const o = opts || {};
    if (!window.currentUser) {
      sessionStorage.setItem(PENDING_KEY, '1');
      window.openAuthModal();
      return;
    }
    build();
    source = o.app || 'cuestionario';
    quoteEdited = false;
    ['ts-nombre', 'ts-antes', 'ts-despues', 'ts-ayuda', 'ts-logro', 'ts-cita'].forEach(id => { $(id).value = ''; });
    $('ts-permiso').checked = false;
    $('ts-error').style.display = 'none';
    $('ts-form').style.display = 'block';
    $('ts-done').style.display = 'none';
    let level = o.nivel;
    try { level = level || localStorage.getItem('onboarding_level'); } catch (e) {}
    $('ts-nivel').value = LEVELS.includes((level || '').toUpperCase()) ? level.toUpperCase() : 'A1';
    $('testimonial-modal').style.display = 'flex';
  };

  // ?opinion=1 is the link the teacher shares; the flag survives the login round-trip.
  const requested = new URLSearchParams(location.search).get('opinion') === '1';
  if (requested) sessionStorage.setItem(PENDING_KEY, '1');

  const previousSignedIn = window.onAuthSignedIn;
  window.onAuthSignedIn = async function () {
    if (previousSignedIn) await previousSignedIn();
    if (!sessionStorage.getItem(PENDING_KEY)) return;
    sessionStorage.removeItem(PENDING_KEY);
    window.openTestimonialSurvey();
  };

  if (requested && document.body.classList.contains('is-guest')) window.openAuthModal?.();
})();
