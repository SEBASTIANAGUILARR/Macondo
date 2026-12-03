# Migración de Netlify a Cloudflare Workers

La web y las funciones ahora corren en un único Worker (`macondo`).
Las rutas `/.netlify/functions/<nombre>` se mantienen, así que el HTML no cambia.

## Qué cambió
- `wrangler.toml`: configuración del Worker, dominio macondo.pl y cron cada 5 min (cola de emails).
- `worker/`: adaptador que ejecuta las funciones de `netlify/functions/` tal cual.
- `_headers`: mismas cabeceras de caché que había en `netlify.toml`.
- `.assetsignore`: evita publicar código, SQL y configuración.
- Stripe: uso de `createFetchHttpClient()` y `constructEventAsync()` (necesario en Workers).

## Puesta en marcha
```bash
npm install
npx wrangler login
# Cargar cada secreto (pide el valor):
npx wrangler secret put SUPABASE_URL
npx wrangler secret put SUPABASE_ANON_KEY
npx wrangler secret put SUPABASE_SERVICE_ROLE_KEY
npx wrangler secret put STRIPE_SECRET_KEY
npx wrangler secret put STRIPE_WEBHOOK_SECRET
npx wrangler secret put ZEPTOMAIL_TOKEN
npx wrangler secret put ZEPTOMAIL_FROM_ADDRESS
npx wrangler secret put ZEPTOMAIL_FROM_ADDRESS_COVER
npx wrangler secret put ZEPTOMAIL_FROM_NAME
npx wrangler secret put ADMIN_EMAILS
npx wrangler secret put STAFF_PIN_SALT
npx wrangler secret put STAFF_TOKEN_SECRET
npm run deploy
```

## De dónde sacar cada valor (sin pagar Netlify)
| Secreto | Dónde |
|---|---|
| SUPABASE_URL / ANON_KEY / SERVICE_ROLE_KEY | Supabase → org "Macondo Bar Latino" → proyecto → Project Settings → API |
| STRIPE_SECRET_KEY | Stripe → Developers → API keys |
| STRIPE_WEBHOOK_SECRET | Stripe → Webhooks → nuevo endpoint `https://macondo.pl/.netlify/functions/stripe-cover-webhook` → copiar `whsec_...` |
| ZEPTOMAIL_TOKEN | ZeptoMail → Mail Agents → API → generar token |
| ZEPTOMAIL_FROM_* | Las direcciones remitentes (p. ej. cover@macondo.pl) y "Macondo Bar Latino" |
| ADMIN_EMAILS | Correos de admin separados por comas |
| STAFF_TOKEN_SECRET | Cualquier texto aleatorio nuevo (solo cierra sesiones del staff) |
| STAFF_PIN_SALT | Ideal recuperarlo de Netlify. Si se pierde, poner uno nuevo y volver a asignar los PIN del staff desde el admin |

## Dominio
macondo.pl debe estar añadido como zona en Cloudflare (nameservers apuntando a Cloudflare).
Al hacer deploy, Wrangler crea los dominios personalizados `macondo.pl` y `www.macondo.pl`.

## Pendiente
- `confirm-reservation.html` llama a `/.netlify/functions/confirm-reservation`, que no existe en el repo (ya fallaba en Netlify).

## Seguridad (dic 2026)
- `supabase_security.sql`: activa RLS. Ejecutarlo en Supabase → SQL Editor. Antes, la clave pública permitía leer clientes, reservas, admins, etc.
- Reservas y disponibilidad de mesas pasan por el servidor (`/api/reservation`, `/api/availability` en `worker/api.js`) con validación y campo trampa anti-bots.
- Límite de peticiones por IP (`RL_API` 60/min, `RL_STRICT` 5/min para login staff, tickets y reservas).
- CORS solo para macondo.pl, cabeceras de seguridad y CSP en `_headers`, errores 5xx sin detalles internos.
- `process-email-jobs` ya no se puede llamar desde fuera (solo el cron).
- `send-email` y `email-templates` ya no quedan abiertos si falta `ADMIN_EMAILS`.
