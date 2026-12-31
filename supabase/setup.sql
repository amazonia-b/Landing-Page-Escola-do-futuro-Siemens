-- Escolas do Futuro, edição Siemens: banco do painel.
-- Rodar no SQL Editor do Supabase da Amazônia B. Pode rodar mais de uma vez.
-- Cria somente objetos com prefixo "sie_" e os buckets "sie-pendentes" e "sie-publicas".
begin;

create table if not exists public.sie_admins (user_id uuid primary key references auth.users(id) on delete cascade);

create table if not exists public.sie_config (
  id boolean primary key default true check (id),
  moment smallint not null default 1 check (moment in (1,2)),
  volunteer_name text check (char_length(volunteer_name) <= 80),
  updated_on date
);
create table if not exists public.sie_schools (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 160),
  city text not null default '',
  stage text not null default 'Em instalação' check (stage in ('Em instalação','Aguardando produção de gás','Teste de chama realizado','Em operação')),
  tracker_id text, installed_at date, launched_at date, flame_at date,
  workshops int check (workshops >= 0), trained int check (trained >= 0), volunteers int check (volunteers >= 0),
  sort int not null default 0
);
create table if not exists public.sie_dates (
  id bigint generated always as identity primary key,
  school text not null unique, install_start date not null, install_end date not null, launch date not null,
  sort int not null default 0,
  check (install_end >= install_start and launch > install_end)
);
create table if not exists public.sie_photos (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.sie_schools(id) on delete cascade,
  path text not null unique,
  alt text not null check (char_length(alt) between 3 and 200),
  quote text check (char_length(quote) <= 400),
  consent boolean not null default false,
  approved boolean not null default false,
  created_at timestamptz not null default now(),
  check (not approved or consent)  -- sem autorização de imagem não há publicação
);
create table if not exists public.sie_leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  volunteer_name text not null, participation text not null, people int not null,
  interest text not null default '', name text not null, email text not null
);

create or replace function public.sie_is_admin() returns boolean
language sql stable security definer set search_path = ''
as $$ select exists (select 1 from public.sie_admins where user_id = auth.uid()) $$;
revoke all on function public.sie_is_admin() from public, anon;
grant execute on function public.sie_is_admin() to authenticated;

alter table public.sie_admins  enable row level security;
alter table public.sie_config  enable row level security;
alter table public.sie_schools enable row level security;
alter table public.sie_dates   enable row level security;
alter table public.sie_photos  enable row level security;
alter table public.sie_leads   enable row level security;

revoke all on public.sie_admins, public.sie_config, public.sie_schools, public.sie_dates, public.sie_photos, public.sie_leads from anon, authenticated;
grant select on public.sie_config, public.sie_schools, public.sie_dates, public.sie_photos to anon, authenticated;
grant insert, update, delete on public.sie_config, public.sie_schools, public.sie_dates, public.sie_photos to authenticated;
grant select, delete on public.sie_leads to authenticated;

do $$
declare t text;
begin
  foreach t in array array['sie_config','sie_schools','sie_dates'] loop
    execute format('drop policy if exists %I on public.%I', t || '_leitura', t);
    execute format('create policy %I on public.%I for select to anon, authenticated using (true)', t || '_leitura', t);
  end loop;
  foreach t in array array['sie_config','sie_schools','sie_dates','sie_photos','sie_leads'] loop
    execute format('drop policy if exists %I on public.%I', t || '_equipe', t);
    execute format('create policy %I on public.%I for all to authenticated using (public.sie_is_admin()) with check (public.sie_is_admin())', t || '_equipe', t);
  end loop;
end $$;

drop policy if exists sie_photos_publicadas on public.sie_photos;
create policy sie_photos_publicadas on public.sie_photos for select to anon, authenticated using (approved and consent);

insert into public.sie_config (id) values (true) on conflict do nothing;
insert into public.sie_dates (school, install_start, install_end, launch, sort) values
  ('Escola 01','2027-06-24','2027-06-25','2027-07-29',1),
  ('Escola 02','2027-07-29','2027-07-30','2027-08-24',2),
  ('Escola 03','2027-08-05','2027-08-06','2027-08-31',3),
  ('Escola 04','2027-08-12','2027-08-13','2027-09-09',4),
  ('Escola 05','2027-08-26','2027-08-27','2027-09-22',5),
  ('Escola 06','2027-09-09','2027-09-10','2027-10-06',6)
on conflict (school) do nothing;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types) values
  ('sie-pendentes','sie-pendentes', false, 8388608, array['image/webp']),
  ('sie-publicas','sie-publicas', true, 8388608, array['image/webp'])
on conflict (id) do nothing;

drop policy if exists sie_fotos_equipe on storage.objects;
create policy sie_fotos_equipe on storage.objects for all to authenticated
  using (bucket_id in ('sie-pendentes','sie-publicas') and public.sie_is_admin())
  with check (bucket_id in ('sie-pendentes','sie-publicas') and public.sie_is_admin());

commit;

-- Depois: criar o usuário em Authentication > Users e liberar o acesso:
-- insert into public.sie_admins (user_id) select id from auth.users where email = 'email-da-pessoa';
