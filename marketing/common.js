window.MarketingCommon = (() => {
  let sb = null;

  // Returns the Supabase client, or null after redirecting a non-admin / logged-out visitor.
  async function init() {
    sb = window.supabase.createClient(window.SUPA_URL, window.SUPA_KEY);
    const { data: { session } } = await sb.auth.getSession();
    if (!session) { location.href = '/'; return null; }
    const { data: profile } = await sb.from('profiles').select('role').eq('id', session.user.id).single();
    if (!profile || profile.role !== 'admin') { location.href = '/'; return null; }
    return sb;
  }

  async function getToken() {
    const { data: { session } } = await sb.auth.getSession();
    if (!session) { location.href = '/'; throw new Error('Sesión expirada'); }
    return session.access_token;
  }

  async function deepseekRaw(system, messages, maxTokens) {
    const res = await fetch('/api/deepseek-chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${await getToken()}` },
      body: JSON.stringify({ system, max_tokens: maxTokens, messages }),
    });
    const raw = await res.text();
    let data;
    try { data = JSON.parse(raw); } catch { throw new Error('Respuesta no válida del servidor: ' + raw.slice(0, 200)); }
    if (!res.ok) throw new Error(data.error || 'Error del asistente');
    return { reply: data.reply, truncated: data.truncated === true };
  }

  async function deepseek(system, messages, maxTokens) {
    return (await deepseekRaw(system, messages, maxTokens)).reply;
  }

  function parseJsonReply(reply) {
    const clean = reply.replace(/```json/gi, '').replace(/```/g, '').trim();
    const start = clean.indexOf('{');
    const end = clean.lastIndexOf('}');
    if (start === -1 || end === -1) throw new Error('La IA no devolvió JSON');
    try {
      return JSON.parse(clean.slice(start, end + 1));
    } catch {
      throw new Error('La IA devolvió un JSON incompleto o mal formado');
    }
  }

  // One automatic retry on truncation, invalid JSON, or when `validate` (throws Error) rejects the result.
  async function deepseekJson(system, messages, maxTokens, validate) {
    let lastErr;
    let tokens = maxTokens;
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const { reply, truncated } = await deepseekRaw(system, messages, tokens);
        if (truncated) {
          tokens = Math.min(4096, Math.round(tokens * 1.3));
          throw new Error('la respuesta se cortó por límite de longitud');
        }
        const parsed = parseJsonReply(reply);
        if (validate) validate(parsed);
        return parsed;
      } catch (e) {
        lastErr = e;
      }
    }
    throw new Error(`La IA no devolvió un resultado válido tras 2 intentos: ${lastErr.message}. Vuelve a generar.`);
  }

  function hideSaveWarning() {
    const el = document.getElementById('save-warning');
    if (el) el.remove();
  }

  function showSaveWarning(post, reason) {
    hideSaveWarning();
    const el = document.createElement('div');
    el.id = 'save-warning';
    el.style.cssText = 'position:fixed;bottom:16px;left:50%;transform:translateX(-50%);z-index:9999;max-width:90vw;background:#fff3f3;border:1px solid var(--red,#c0392b);color:var(--red,#c0392b);border-radius:10px;padding:10px 14px;font-size:14px;display:flex;gap:12px;align-items:center;box-shadow:0 4px 16px rgba(0,0,0,.2)';
    const msg = document.createElement('span');
    msg.textContent = '⚠️ No se guardó: ' + reason;
    const retry = document.createElement('button');
    retry.type = 'button';
    retry.textContent = 'Reintentar guardado';
    retry.onclick = async () => {
      retry.disabled = true;
      if (await savePost(post)) hideSaveWarning();
      else retry.disabled = false;
    };
    el.append(msg, retry);
    document.body.appendChild(el);
  }

  async function savePost(post) {
    try {
      const { error } = await sb.from('marketing_posts').insert(post);
      if (error) throw error;
      hideSaveWarning();
      return true;
    } catch (e) {
      console.warn('No se pudo guardar en marketing_posts:', e.message);
      showSaveWarning(post, e.message);
      return false;
    }
  }

  return { init, getToken, deepseek, deepseekJson, parseJsonReply, savePost, hideSaveWarning };
})();
