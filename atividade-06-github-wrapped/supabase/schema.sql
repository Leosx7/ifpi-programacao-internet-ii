-- GitHub Wrapped: tabelas com prefixo gw_ para coexistir com outros apps.
-- Executar uma vez no SQL Editor. Não modifica tabelas de outros projetos.
begin;
create table public.gw_wrapped (
 id uuid primary key default gen_random_uuid(),
 username text not null check (username = lower(username) and username ~ '^[a-z0-9][a-z0-9-]{0,38}$'),
 year integer not null check (year between 2008 and 2200),
 data jsonb not null,
 views bigint not null default 0 check (views >= 0),
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now(),
 unique(username, year)
);
create table public.gw_reactions (
 id bigint generated always as identity primary key,
 wrapped_id uuid not null references public.gw_wrapped(id) on delete cascade,
 kind text not null check (kind in ('fogo','palmas','uau')),
 created_at timestamptz not null default now()
);
create index gw_reactions_wrapped_kind_idx on public.gw_reactions(wrapped_id,kind);
create index gw_wrapped_year_views_idx on public.gw_wrapped(year,views desc);
alter table public.gw_wrapped enable row level security;
alter table public.gw_reactions enable row level security;
create policy "gw_public_read" on public.gw_wrapped for select to anon, authenticated using (true);
create policy "gw_public_read" on public.gw_reactions for select to anon, authenticated using (true);
revoke all on public.gw_wrapped, public.gw_reactions from anon, authenticated;
grant select on public.gw_wrapped, public.gw_reactions to anon, authenticated;
grant all on public.gw_wrapped, public.gw_reactions to service_role;
grant usage,select on sequence public.gw_reactions_id_seq to service_role;
create function public.gw_increment_views(w uuid) returns bigint
language sql security invoker set search_path = '' as $$
 update public.gw_wrapped set views=views+1 where id=w returning views;
$$;
revoke all on function public.gw_increment_views(uuid) from public, anon, authenticated;
grant execute on function public.gw_increment_views(uuid) to service_role;
create view public.gw_rankings with (security_invoker=true) as
 select w.*,count(r.id)::integer as reaction_count,
 count(r.id) filter(where r.kind='fogo')::integer as fogo,
 count(r.id) filter(where r.kind='palmas')::integer as palmas,
 count(r.id) filter(where r.kind='uau')::integer as uau
 from public.gw_wrapped w left join public.gw_reactions r on r.wrapped_id=w.id
 group by w.id;
grant select on public.gw_rankings to anon, authenticated, service_role;
commit;
