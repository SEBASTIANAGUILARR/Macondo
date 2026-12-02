// Worker de Cloudflare para Macondo.
// Sirve la web estática (binding ASSETS) y ejecuta las antiguas funciones de Netlify
// en las mismas rutas /.netlify/functions/<nombre>, así el HTML no cambia.
import { handlers } from './routes.js';
import processEmailJobs from '../netlify/functions/process-email-jobs.mjs';

const FN_PREFIXES = ['/.netlify/functions/', '/api/'];
// Reescrituras 200 que hacía netlify.toml
const REWRITES = { '/reservas': '/', '/contacto': '/' };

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
  return new Response(body, { status: res.statusCode || 200, headers });
}

async function runFunction(name, request, url) {
  if (name === 'process-email-jobs') return processEmailJobs(request);
  const mod = handlers[name];
  const handler = mod && (mod.handler || mod.default?.handler);
  if (!handler) {
    return new Response(JSON.stringify({ error: `Function not found: ${name}` }), {
      status: 404,
      headers: { 'Content-Type': 'application/json' },
    });
  }
  const event = await toNetlifyEvent(request, url, name);
  const result = await handler(event, {});
  return fromNetlifyResult(result);
}

export default {
  async fetch(request, env, ctx) {
    syncEnv(env);
    const url = new URL(request.url);

    for (const prefix of FN_PREFIXES) {
      if (url.pathname.startsWith(prefix)) {
        const name = url.pathname.slice(prefix.length).replace(/\/+$/, '');
        try {
          return await runFunction(name, request, url);
        } catch (err) {
          console.error(`Function ${name} failed`, err);
          return new Response(JSON.stringify({ error: 'Internal error' }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' },
          });
        }
      }
    }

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
  },
};
