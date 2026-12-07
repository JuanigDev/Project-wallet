# Project-wallet ("Mis Finanzas")

PWA personal de finanzas, sin build ni dependencias locales.

## Estructura
- `index.html`: toda la app (HTML + CSS + JS en un solo archivo). El JS está en un único `<script>` inline.
- `sw.js`: service worker. La caché se versiona en `const C='fin-v3'`.
- `manifest.json`, `icon.svg`: instalación como PWA.

## Backend
- Supabase (Auth, Postgres, Realtime) vía `supabase-js` por CDN.
- Tablas: accounts, categories, movements, purchases, loans, loan_payments, holdings.
- La clave `anon` en el cliente es pública por diseño; la seguridad depende de RLS.

## Reglas
- Cada vez que se modifique `index.html`, `manifest.json` o `icon.svg`, subir la versión de caché en `sw.js` (`fin-v3` -> `fin-v4`...). Usar `/bump-cache`.
- NUNCA escribir una clave `service_role` ni otros secretos en el repo.
- Escapar con `e()` todo dato de usuario que se inserte en HTML.
- Los saldos de tarjetas dependen de `stmtYM`, `stmt`, `charges`, `debtNow`: probar casos borde (compra después del cierre, cuotas que cruzan de año, meses de 28 días) antes de tocarlas.
- Dinero: ARS y USD conviven; convertir siempre con `conv()` / `toARS()`.

## Verificación
- Sintaxis JS: un hook corre `node .claude/hooks/check-js.js` tras cada edición.
- UI: usar el MCP de Playwright abriendo `index.html` con un servidor estático (`npx serve .`).
