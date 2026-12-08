// Floating, draggable how-to window shared by the marketing pages.
(function () {
  const GUIDES = {
    estrategia: {
      title: '📊 Estrategia',
      steps: [
        'Léela antes de crear contenido: define a quién hablas y qué ofreces.',
        'En <b>Canales y enlaces</b>, haz clic en un enlace para copiarlo. Úsalo siempre al publicar: así sabrás de dónde llega cada registro.',
        'Sigue la <b>Rutina de contenido</b> cada semana.',
        '<b>Imprimir</b> sirve para guardarla en PDF.',
      ],
    },
    generador: {
      title: '🎠 Generador de carruseles y Reels',
      steps: [
        'Si no tienes tema, pulsa <b>Sugerir 6 ideas</b> o conversa en el asistente y pulsa <b>Usar esta idea</b>.',
        'Elige formato (Carrusel o Reel), nicho, fuente y nivel.',
        'En carrusel, elige el fondo. <b>Plantilla</b> es gratis; la imagen IA tiene coste.',
        'Pulsa <b>Generar</b> y revisa el texto antes de publicarlo.',
        'Carrusel: <b>Descargar todas</b> y <b>Copiar caption</b>. Reel: graba con el <b>Teleprompter</b>.',
        'Cada pieza se guarda sola en el Historial.',
      ],
    },
    testimonios: {
      title: '💬 Testimonios',
      steps: [
        'Pulsa <b>Copiar enlace del cuestionario</b> y envíaselo a tu alumno.',
        'El alumno entra con su cuenta, responde y marca si da permiso.',
        'Pulsa <b>Actualizar</b> y elige su respuesta en la lista: el formulario se rellena solo.',
        'Elige diseño, formato y color, y pulsa <b>Descargar PNG</b>.',
        'Solo aparecen las respuestas con permiso. No escribas testimonios por tu cuenta.',
      ],
    },
    infografia: {
      title: '🖼️ Infografía',
      steps: [
        'Elige nicho, tipo y fuente (regla, vocabulario o tema libre).',
        'Elige fondo y color.',
        'Pulsa <b>Generar infografía</b> y revisa los datos: la IA puede equivocarse.',
        '<b>Descargar PNG</b> y <b>Copiar caption</b>.',
      ],
    },
    curso: {
      title: '🎓 Publicidad de curso',
      steps: [
        'Escribe el nombre del curso y, si quieres, el estilo.',
        'Opcional: sube hasta 2 imágenes de referencia y pulsa <b>Analizar referencia</b>.',
        'Pulsa <b>Generar imagen</b> (máximo 3 por minuto).',
        'Descárgala y añade fechas, precio y horario en otro editor.',
        '<b>Guardar en historial</b> conserva los textos, no la imagen.',
      ],
    },
    historial: {
      title: '📚 Historial',
      steps: [
        'Filtra por estado, tipo o nivel.',
        'Desde cada pieza puedes recargarla, volver a exportarla, duplicarla o borrarla.',
        '<b>Reutilizar</b> convierte un Reel o carrusel en otras piezas.',
        'Cambia el estado a <b>Publicado</b> cuando la subas: así cuenta en Resultados.',
      ],
    },
    emails: {
      title: '✉️ Emails',
      steps: [
        'Elige el tipo: bienvenida, resumen semanal o promoción.',
        'Completa los campos y pulsa <b>Generar email</b>.',
        'Elige uno de los dos asuntos y revisa el cuerpo.',
        'Para Gmail, usa <b>Copiar HTML</b> y pégalo en el mensaje. La plataforma no envía el correo: lo envías tú.',
      ],
    },
    calendario: {
      title: '📅 Calendario',
      steps: [
        'En <b>Sin programar</b>, pulsa <b>Programar</b> y luego un día.',
        'Mira <b>Esta semana</b>: lo atrasado sale en rojo.',
        'Al publicar una pieza, ábrela y pulsa <b>Marcar publicado</b>.',
        'Desde la pieza también puedes moverla o quitarla del calendario.',
      ],
    },
    resultados: {
      title: '📈 Resultados',
      steps: [
        'Revísalo una vez por semana.',
        '<b>Embudo</b>: cuántos se registran, usan la prueba y quedan autorizados.',
        '<b>De dónde vienen</b>: solo cuenta a quien llega por un enlace con seguimiento o desde otra web.',
        '<b>Publicaciones → registros</b>: registros en los 3 días siguientes. Es una pista, no una prueba de causa.',
        'Con 4 semanas de datos, fija las metas.',
      ],
    },
  };

  const PAGES = { 'contenido.html': 'generador', 'emails.html': 'emails', 'calendario.html': 'calendario', 'resultados.html': 'resultados' };

  function currentGuide() {
    const tab = document.querySelector('.view-tabs .pill.active');
    if (tab) return GUIDES[tab.id.replace('tab-', '')];
    return GUIDES[PAGES[location.pathname.split('/').pop()] || 'estrategia'];
  }

  const fab = document.createElement('button');
  fab.type = 'button';
  fab.className = 'help-fab';
  fab.textContent = '❓ Instructivo';
  fab.setAttribute('aria-expanded', 'false');

  const win = document.createElement('div');
  win.className = 'help-win';
  win.hidden = true;
  win.setAttribute('role', 'dialog');
  win.innerHTML = '<div class="help-head"><span class="help-title"></span><button type="button" aria-label="Cerrar">✕</button></div><ol class="help-steps"></ol>';
  document.body.append(fab, win);

  const head = win.querySelector('.help-head');

  function render() {
    const guide = currentGuide();
    win.querySelector('.help-title').textContent = guide.title;
    win.querySelector('.help-steps').innerHTML = guide.steps.map(s => `<li>${s}</li>`).join('');
  }

  function toggle(open) {
    win.hidden = !open;
    fab.setAttribute('aria-expanded', String(open));
    if (open) render();
  }

  fab.onclick = () => toggle(win.hidden);
  head.querySelector('button').onclick = () => toggle(false);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') toggle(false); });
  // Tabs can also change from inside the page (e.g. reloading a piece from the history).
  document.addEventListener('click', e => { if (!win.hidden && !win.contains(e.target)) setTimeout(render); });

  head.addEventListener('pointerdown', e => {
    if (e.target.closest('button')) return;
    const box = win.getBoundingClientRect();
    const dx = e.clientX - box.left;
    const dy = e.clientY - box.top;
    const clamp = (v, max) => Math.min(Math.max(v, 0), Math.max(max, 0));
    const move = ev => {
      win.style.left = clamp(ev.clientX - dx, innerWidth - box.width) + 'px';
      win.style.top = clamp(ev.clientY - dy, innerHeight - head.offsetHeight) + 'px';
      win.style.right = 'auto';
      win.style.bottom = 'auto';
    };
    head.setPointerCapture(e.pointerId);
    head.addEventListener('pointermove', move);
    head.addEventListener('lostpointercapture', () => head.removeEventListener('pointermove', move), { once: true });
  });
})();
