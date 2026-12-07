# Landing & public pages

Detail doc split out of the root `CLAUDE.md` (which keeps a one-line index entry per file). Keep this file in sync per the root Maintenance rule.

## Active Files rows

| File | Purpose |
|------|---------|
| `index.html` | Landing page principal. `<body data-no-auto-login>`: `auth.js` no abre el modal de login a visitantes. Un script inline síncrono añade `body.is-guest` si no hay clave `sb-*-auth-token` en localStorage (evita parpadeo); `auth.js` la corrige al resolver la sesión. CSS `.guest-only` / `.member-only` alternan las dos vistas: **visitante** = hero con propuesta de valor + CTA «Empieza gratis: 15 días» (`.js-signup` → `openAuthModal()`), 3 beneficios, bloque «Hecha en el aula», «Cómo funciona» en 3 pasos, CTA final; **alumno** = hero «Jeden Tag…» + tarjeta «Tu plan de hoy». Las tarjetas de apps se ven en ambas. El tour de `onboarding.js` no arranca solo para visitantes. SEO: title/description orientados a búsqueda, canonical/OG/Twitter (`summary_large_image`) en `https://ejercicios-aleman-sand.vercel.app/` — **ojo: `ejercicios-aleman.vercel.app` es otro sitio ajeno, no usarlo**. Footer con link a `privacidad.html`. |
| `og-image.png` | Imagen 1200×630 para `og:image`/`twitter:image` (las redes no muestran SVG). Renderizada desde HTML con Playwright (fondo papel, titular Literata, chips A1–C2, CTA «Prueba gratis 15 días»); regenerarla si cambia la propuesta. |
| `sitemap.xml` / `robots.txt` | Sitemap con `/`, `gramaticaA1…C2.html` (estáticas, sin `auth.js`, cada una con meta description, canonical y CTA a `/` en el footer) y `privacidad.html`; `robots.txt` lo referencia. Añadir aquí cualquier página pública nueva. |
| `privacidad.html` | Política de privacidad, pública (sin login, no carga `auth.js`/`config.js` a propósito — evita el modal de login automático en una página que un visitante sin cuenta puede querer leer antes de registrarse). Standalone, sin navbar/dropdown compartido; solo un link "← Volver a Inicio". Cubre qué datos se recogen (cuenta, progreso, textos/imágenes de tareas, audio de voz, tiempo de uso, dispositivo/sesión activa de `active_sessions`, reportes de feedback), con quién se comparten (OpenAI, DeepSeek, Supabase, Vercel), retención y derechos del usuario. Enlazada desde el footer de `index.html`. |
