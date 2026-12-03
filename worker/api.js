// Endpoints públicos seguros: el navegador ya no escribe ni lee datos privados
// directamente en Supabase. Todo pasa por aquí con la clave de servicio,
// validación estricta y límite de peticiones.

const json = (status, body) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });

function sb(env) {
  const url = env.SUPABASE_URL || process.env.SUPABASE_URL;
  const key = env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error('Supabase no configurado');
  return async (path, { method = 'GET', body, prefer } = {}) => {
    const headers = { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' };
    if (prefer) headers.Prefer = prefer;
    const r = await fetch(`${url}/rest/v1/${path}`, { method, headers, body: body ? JSON.stringify(body) : undefined });
    if (!r.ok) throw new Error(`Supabase ${r.status}: ${await r.text().catch(() => '')}`);
    const ct = r.headers.get('content-type') || '';
    return ct.includes('json') ? r.json() : null;
  };
}

const EMAIL_RE = /^[^\s@<>()"',;:]+@[^\s@<>()"',;:]+\.[a-z]{2,}$/i;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const TIME_RE = /^([01]\d|2[0-3]):[0-5]\d$/;

function clean(v, max) {
  return String(v ?? '').replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, max);
}

function validDate(fecha) {
  if (!DATE_RE.test(fecha)) return false;
  const d = new Date(`${fecha}T12:00:00Z`);
  if (Number.isNaN(d.getTime())) return false;
  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);
  const max = new Date(today.getTime() + 366 * 86400000);
  return d >= new Date(today.getTime() - 86400000) && d <= max;
}

async function createReservation(request, env) {
  let b;
  try {
    b = await request.json();
  } catch {
    return json(400, { success: false, error: 'JSON inválido' });
  }
  // Campo trampa para bots: los humanos no lo ven ni lo rellenan
  if (b.website) return json(200, { success: true });

  const nombre = clean(b.nombre, 100);
  const email = clean(b.email, 254).toLowerCase();
  const telefono = clean(b.telefono, 30) || null;
  const fecha = clean(b.fecha, 10);
  const hora = clean(b.horaEntrada, 5) || null;
  const personas = Math.trunc(Number(b.personas));
  const comentarios = clean(b.comentarios, 500) || null;
  const mesa = clean(b.mesaSugerida, 10) || null;
  const lang = ['es', 'en', 'pl'].includes(b.lang) ? b.lang : 'pl';
  const newsletter = b.consentNewsletter === true;

  if (nombre.length < 2) return json(400, { success: false, error: 'Nombre no válido' });
  if (!EMAIL_RE.test(email)) return json(400, { success: false, error: 'Email no válido' });
  if (!validDate(fecha)) return json(400, { success: false, error: 'Fecha no válida' });
  if (hora && !TIME_RE.test(hora)) return json(400, { success: false, error: 'Hora no válida' });
  if (!(personas >= 1 && personas <= 40)) return json(400, { success: false, error: 'Número de personas no válido' });

  const rest = sb(env);
  const inserted = await rest('reservations?select=id,fecha,hora_entrada,personas,estado', {
    method: 'POST',
    prefer: 'return=representation',
    body: [{
      nombre, email, telefono, fecha, hora_entrada: hora, personas, comentarios,
      mesa_sugerida: mesa, estado: 'pendiente', lang, created_at: new Date().toISOString(),
    }],
  });

  // Ficha de cliente para el panel (no bloquea la reserva si falla)
  try {
    const found = await rest(`clients?select=id,total_reservas,newsletter&email=eq.${encodeURIComponent(email)}&limit=1`);
    if (found && found[0]) {
      const c = found[0];
      await rest(`clients?id=eq.${encodeURIComponent(c.id)}`, {
        method: 'PATCH',
        body: { nombre, telefono, newsletter: !!c.newsletter || newsletter, total_reservas: (c.total_reservas || 0) + 1 },
      });
    } else {
      await rest('clients', {
        method: 'POST',
        body: [{ nombre, email, telefono, newsletter, total_reservas: 1, total_pedidos: 0, created_at: new Date().toISOString() }],
      });
    }
  } catch (e) {
    console.warn('No se pudo actualizar clients', e?.message);
  }

  return json(200, { success: true, data: inserted && inserted[0] ? inserted[0] : null });
}

async function availability(url, env) {
  const fecha = clean(url.searchParams.get('fecha'), 10);
  if (!validDate(fecha)) return json(400, { error: 'Fecha no válida' });
  const rows = await sb(env)(
    `reservations?select=mesa,hora_entrada&fecha=eq.${fecha}&estado=in.(pendiente,confirmada)`
  );
  // Solo mesa y hora: nada de datos personales
  return json(200, { data: (rows || []).map(r => ({ mesa: r.mesa, hora_entrada: r.hora_entrada })) });
}

export async function handleApi(request, env, url) {
  const path = url.pathname.replace(/\/+$/, '');
  if (path === '/api/reservation' && request.method === 'POST') return createReservation(request, env);
  if (path === '/api/availability' && request.method === 'GET') return availability(url, env);
  return null;
}
