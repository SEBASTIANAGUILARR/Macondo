// Worker de Cloudflare para Macondo.
// Sirve la web estática (binding ASSETS) y ejecuta las antiguas funciones de Netlify
// en las mismas rutas /.netlify/functions/<nombre>, así el HTML no cambia.
import { handlers } from './routes.js';
import { handleApi, handleApiExtra, refreshInstagramToken } from './api.js';
import processEmailJobs from '../netlify/functions/process-email-jobs.mjs';

const FN_PREFIXES = ['/.netlify/functions/', '/api/'];
// Reescrituras 200 que hacía netlify.toml
const REWRITES = { '/contacto': '/' };
// /reservas ya no existe: redirige a la sección de contacto
const REDIRECTS = { '/reservas': '/#visitanos' };

// Orígenes que pueden llamar a la API desde un navegador
const ALLOWED_ORIGINS = new Set([
  'https://macondo.pl',
  'https://www.macondo.pl',
  'https://macondo.sebastian-aguilargutierrez.workers.dev',
]);

// Límite de peticiones por IP (binding de Cloudflare; si no existe, no se aplica)
const STRICT = new Set(['staff-login', 'cover-redeem', 'reservation', 'cover-private-register',
  'cover-create-checkout-session', 'cover-purchase-manual']);
const NO_LIMIT = new Set(['stripe-cover-webhook']);

// Funciones que nunca deben llamarse desde fuera (solo por el cron interno)
const INTERNAL_ONLY = new Set(['process-email-jobs']);

const SECURITY_HEADERS = {
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Frame-Options': 'SAMEORIGIN',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(self "https://js.stripe.com")',
};

function syncEnv(env) {
  // Con nodejs_compat process.env ya trae los secretos; esto lo garantiza igualmente.
  for (const [k, v] of Object.entries(env)) {
    if (typeof v === 'string' && process.env[k] === undefined) process.env[k] = v;
  }
  if (env.SITE_URL && !process.env.URL) process.env.URL = env.SITE_URL;
}

async function toNetlifyEvent(request, url, name) {
  const headers = {};
  request.headers.forEach((v, k) => { headers[k.toLowerCase()] = v; });
  const qs = {};
  url.searchParams.forEach((v, k) => { qs[k] = v; });
  let body = null;
  if (!['GET', 'HEAD'].includes(request.method)) body = await request.text();
  return {
    httpMethod: request.method,
    headers,
    multiValueHeaders: {},
    queryStringParameters: qs,
    multiValueQueryStringParameters: {},
    body,
    isBase64Encoded: false,
    path: url.pathname,
    rawUrl: url.toString(),
    rawQuery: url.search.replace(/^\?/, ''),
    name,
  };
}

function fromNetlifyResult(res) {
  if (!res) return new Response(null, { status: 204 });
  const headers = new Headers(res.headers || {});
  for (const [k, vals] of Object.entries(res.multiValueHeaders || {})) {
    for (const v of vals) headers.append(k, v);
  }
  let body = res.body ?? null;
  if (body && res.isBase64Encoded) body = Uint8Array.from(atob(body), c => c.charCodeAt(0));
  // No filtrar detalles internos (mensajes de Supabase, rutas, etc.) en errores 5xx
  if ((res.statusCode || 200) >= 500) {
    console.error('Function error', body);
    body = JSON.stringify({ error: 'Error interno. Inténtalo de nuevo más tarde.' });
    headers.set('Content-Type', 'application/json');
  }
  return new Response(body, { status: res.statusCode || 200, headers });
}

async function runFunction(name, request, url) {
  const mod = handlers[name];
  const handler = mod && (mod.handler || mod.default?.handler);
  if (!handler) return null;
  const event = await toNetlifyEvent(request, url, name);
  const result = await handler(event, {});
  return fromNetlifyResult(result);
}

async function rateLimited(env, name, request) {
  if (NO_LIMIT.has(name)) return false;
  const limiter = STRICT.has(name) ? env.RL_STRICT : env.RL_API;
  if (!limiter) return false;
  const ip = request.headers.get('cf-connecting-ip') || 'unknown';
  const { success } = await limiter.limit({ key: `${name}:${ip}` });
  return !success;
}

function withApiHeaders(response, request) {
  const res = new Response(response.body, response);
  const origin = request.headers.get('Origin');
  res.headers.delete('Access-Control-Allow-Origin');
  if (origin && ALLOWED_ORIGINS.has(origin)) {
    res.headers.set('Access-Control-Allow-Origin', origin);
    res.headers.set('Vary', 'Origin');
  }
  if (!res.headers.get('Cache-Control')) res.headers.set('Cache-Control', 'no-store');
  for (const [k, v] of Object.entries(SECURITY_HEADERS)) res.headers.set(k, v);
  return res;
}

const jsonError = (status, error) =>
  new Response(JSON.stringify({ error }), { status, headers: { 'Content-Type': 'application/json' } });

export default {
  async fetch(request, env, ctx) {
    syncEnv(env);
    const url = new URL(request.url);

    // Redirigir www -> dominio principal
    if (url.hostname === 'www.macondo.pl') {
      url.hostname = 'macondo.pl';
      return Response.redirect(url.toString(), 301);
    }

    const prefix = FN_PREFIXES.find(p => url.pathname.startsWith(p));
    if (prefix) {
      const name = url.pathname.slice(prefix.length).replace(/\/+$/, '');
      let response;
      try {
        if (request.method === 'OPTIONS') {
          response = new Response(null, {
            status: 204,
            headers: {
              'Access-Control-Allow-Headers': 'Content-Type, Authorization',
              'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
              'Access-Control-Max-Age': '86400',
            },
          });
        } else if (INTERNAL_ONLY.has(name)) {
          response = jsonError(404, 'Not found');
        } else if (await rateLimited(env, name, request)) {
          response = jsonError(429, 'Demasiadas peticiones. Espera un momento y vuelve a intentarlo.');
        } else {
          response = (prefix === '/api/' && ((await handleApi(request, env, url)) || (await handleApiExtra(request, env, url, ctx)))) ||
            (await runFunction(name, request, url)) ||
            jsonError(404, 'Not found');
        }
      } catch (err) {
        console.error(`API ${name} failed`, err);
        response = jsonError(500, 'Error interno. Inténtalo de nuevo más tarde.');
      }
      return withApiHeaders(response, request);
    }

    // Vídeos: respuesta por fragmentos (Range), necesaria en Safari/iPhone
    if (url.pathname.endsWith('.mp4')) {
      const asset = await env.ASSETS.fetch(new Request(url.toString(), { method: 'GET' }));
      if (!asset.ok) return asset;
      const buf = await asset.arrayBuffer();
      const size = buf.byteLength;
      const base = { 'Content-Type': 'video/mp4', 'Accept-Ranges': 'bytes', 'Cache-Control': 'public, max-age=86400' };
      const range = request.headers.get('Range');
      const m = range && /bytes=(\d*)-(\d*)/.exec(range);
      if (m) {
        let start = m[1] === '' ? size - Number(m[2]) : Number(m[1]);
        let end = m[1] !== '' && m[2] !== '' ? Number(m[2]) : size - 1;
        if (start < 0) start = 0;
        if (end >= size) end = size - 1;
        if (start > end) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${size}` } });
        return new Response(buf.slice(start, end + 1), { status: 206, headers: { ...base, 'Content-Range': `bytes ${start}-${end}/${size}`, 'Content-Length': String(end - start + 1) } });
      }
      return new Response(request.method === 'HEAD' ? null : buf, { headers: { ...base, 'Content-Length': String(size) } });
    }

    const redirect = REDIRECTS[url.pathname.replace(/\/+$/, '')];
    if (redirect) return Response.redirect(new URL(redirect, url).toString(), 301);

    const rewrite = REWRITES[url.pathname.replace(/\/+$/, '')];
    if (rewrite) {
      const target = new URL(rewrite, url);
      return env.ASSETS.fetch(new Request(target, request));
    }

    return env.ASSETS.fetch(request);
  },

  // Sustituye al "schedule" de Netlify: procesa la cola de emails cada 5 minutos.
  async scheduled(controller, env, ctx) {
    syncEnv(env);
    const req = new Request('https://internal/process-email-jobs', {
      method: 'POST',
      body: JSON.stringify({ next_run: new Date(controller.scheduledTime + 5 * 60 * 1000).toISOString() }),
    });
    ctx.waitUntil(processEmailJobs(req).then(r => r.text()).then(t => console.log('cron', t)));
    // Una vez al día (a las 4:00 UTC) renovar el permiso de Instagram
    const d = new Date(controller.scheduledTime);
    if (d.getUTCHours() === 4 && d.getUTCMinutes() < 5) ctx.waitUntil(refreshInstagramToken(env));
  },
};
