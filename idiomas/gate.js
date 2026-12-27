// Admin gate for /idiomas/. Load in <head> after supabase-js and /config.js.
(function () {
  const style = document.createElement('style');
  style.textContent = 'body{visibility:hidden}';
  document.head.appendChild(style);

  async function check() {
    try {
      const sb = window.supabase.createClient(window.SUPA_URL, window.SUPA_KEY);
      const { data: { session } } = await sb.auth.getSession();
      if (session) {
        const { data: profile } = await sb.from('profiles').select('role').eq('id', session.user.id).maybeSingle();
        if (profile && profile.role === 'admin') { style.remove(); return; }
      }
    } catch (e) {
      console.error('idiomas gate:', e);
    }
    location.replace('/');
  }

  check();
})();
