-- =====================================================================
-- MACONDO · Seguridad de la base de datos (Row Level Security)
-- Ejecutar UNA vez en Supabase → SQL Editor → New query → Run.
--
-- Qué hace:
--  * Activa RLS en todas las tablas y borra las reglas antiguas.
--  * El público solo puede: ver eventos y menú, y registrar analíticas.
--  * Los admins (tabla "admins") con sesión iniciada pueden gestionar todo.
--  * El servidor (Cloudflare, con la service_role key) sigue pudiendo todo:
--    reservas, tickets, emails, etc. pasan por él.
-- =====================================================================

-- 1) ¿El usuario conectado es admin?
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.admins a
    where lower(a.email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;
revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

-- 2) El trigger de emails debe poder escribir en email_jobs aunque quien
--    cambie la reserva sea un admin desde el panel.
do $$
begin
  if to_regprocedure('public.enqueue_reservation_email_job()') is not null then
    alter function public.enqueue_reservation_email_job() security definer;
    alter function public.enqueue_reservation_email_job() set search_path = public;
  end if;
end $$;

-- 3) Activar RLS, borrar reglas antiguas y dar acceso total solo a admins
do $$
declare
  t text;
  p record;
  tables text[] := array[
    'admins','analytics','clients','events','menu_items','orders','reservations',
    'email_jobs','email_templates','cover_config','cover_intents','cover_tickets',
    'site_config','staff_users','images','email_campaigns'
  ];
begin
  foreach t in array tables loop
    if to_regclass('public.' || t) is null then
      continue;
    end if;

    execute format('alter table public.%I enable row level security', t);

    for p in select policyname from pg_policies where schemaname = 'public' and tablename = t loop
      execute format('drop policy %I on public.%I', p.policyname, t);
    end loop;

    execute format(
      'create policy admin_all on public.%I for all to authenticated using (public.is_admin()) with check (public.is_admin())',
      t
    );
  end loop;
end $$;

-- 4) Lo único público
do $$
begin
  if to_regclass('public.events') is not null then
    create policy public_read on public.events for select to anon, authenticated using (true);
  end if;
  if to_regclass('public.menu_items') is not null then
    create policy public_read on public.menu_items for select to anon, authenticated using (true);
  end if;
  if to_regclass('public.analytics') is not null then
    create policy public_insert on public.analytics for insert to anon, authenticated with check (true);
  end if;
end $$;

-- 5) Comprobación: debe listar RLS = true en todas las tablas
select c.relname as tabla, c.relrowsecurity as rls_activado,
       (select count(*) from pg_policies p where p.schemaname = 'public' and p.tablename = c.relname) as reglas
from pg_class c
join pg_namespace n on n.oid = c.relnamespace
where n.nspname = 'public' and c.relkind = 'r'
order by 1;
