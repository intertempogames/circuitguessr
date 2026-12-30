-- TrackMap leagues. Paste the whole file into Supabase: SQL Editor, New query, Run.
-- It's safe to run again: it never deletes scores, players or leagues.
--
-- How it works: each player's phone makes up a long random secret. The game sends it with every call,
-- and only a fingerprint (SHA-256) of it is stored. Nobody can read the tables directly. The game can only
-- use the tm_ functions at the bottom, which show a player nothing but the leagues they're in.

create table if not exists public.tm_players(
  id uuid primary key default gen_random_uuid(),
  secret bytea not null unique,
  nick text not null check(char_length(nick) between 1 and 16),
  backup jsonb check(pg_column_size(backup) < 60000),
  created_at timestamptz not null default now(),
  seen_at timestamptz not null default now());

create table if not exists public.tm_leagues(
  code text primary key,
  name text not null check(char_length(name) between 1 and 24),
  created_at timestamptz not null default now());

create table if not exists public.tm_members(
  code text not null references public.tm_leagues on delete cascade,
  player uuid not null references public.tm_players on delete cascade,
  joined_at timestamptz not null default now(),
  primary key(code, player));
create index if not exists tm_members_player on public.tm_members(player);

create table if not exists public.tm_scores(
  player uuid not null references public.tm_players on delete cascade,
  day date not null,
  points smallint not null check(points between 0 and 1000),
  corner smallint check(corner between 0 and 100),
  primary key(player, day));

-- Row level security with no policies, and no rights: the tables are closed to everyone but the functions.
alter table public.tm_players enable row level security;
alter table public.tm_leagues enable row level security;
alter table public.tm_members enable row level security;
alter table public.tm_scores enable row level security;
revoke all on public.tm_players, public.tm_leagues, public.tm_members, public.tm_scores from public, anon, authenticated;

-- ---------- helpers, not callable from the game ----------
create or replace function public.tm__today() returns date language sql stable set search_path='' as
$$ select (now() at time zone 'Europe/London')::date $$;

create or replace function public.tm__me(p_secret text) returns uuid language sql stable security definer set search_path='' as
$$ select id from public.tm_players where secret = sha256(convert_to(p_secret,'UTF8')) $$;

create or replace function public.tm__need(p_secret text) returns uuid language plpgsql stable security definer set search_path='' as $$
declare v uuid := public.tm__me(p_secret);
begin
  if v is null then raise exception 'unknown_player'; end if;
  return v;
end $$;

create or replace function public.tm__clean(p text, p_max int) returns text language sql immutable set search_path='' as
$$ select left(btrim(regexp_replace(regexp_replace(coalesce(p,''),'[[:cntrl:]<>]','','g'),'\s+',' ','g')), p_max) $$;

-- Finds the player for a secret, or makes one, and sets the nickname
create or replace function public.tm__player(p_secret text, p_nick text) returns uuid language plpgsql security definer set search_path='' as $$
declare v uuid; n text := btrim(public.tm__clean(p_nick,16));
begin
  if p_secret is null or p_secret !~ '^[0-9a-f]{32,64}$' then raise exception 'bad_secret'; end if;
  if n = '' then raise exception 'nick_empty'; end if;
  v := public.tm__me(p_secret);
  if v is null then
    insert into public.tm_players(secret, nick) values (sha256(convert_to(p_secret,'UTF8')), n)
      on conflict (secret) do update set seen_at = now() returning id into v;
  else
    if exists(select 1 from public.tm_members a join public.tm_members b on b.code = a.code and b.player <> a.player
              join public.tm_players p on p.id = b.player where a.player = v and lower(p.nick) = lower(n))
      then raise exception 'nick_taken'; end if;
    update public.tm_players set nick = n, seen_at = now() where id = v;
  end if;
  return v;
end $$;

-- ---------- what the game can call ----------
-- Scores: {"2026-12-30": {"p": [96,88,71,18,82], "c": 40}}. The server adds up the points itself,
-- takes this week's days only, and keeps the first score for each day.
create or replace function public.tm_sync(p_secret text, p_nick text, p_days jsonb) returns void language plpgsql security definer set search_path='' as $$
declare v uuid; k text; d jsonb; r int[]; c int; dt date; t date := public.tm__today();
begin
  v := public.tm__player(p_secret, p_nick);
  if jsonb_typeof(p_days) is distinct from 'object' then return; end if;
  for k, d in select * from jsonb_each(p_days) limit 14 loop
    if k !~ '^\d{4}-\d\d-\d\d$' then continue; end if;
    begin
      dt := k::date;
      r := array(select x::int from jsonb_array_elements_text(d->'p') x);
      c := (d->>'c')::int;
    exception when others then continue; end;
    if dt > t or dt < date_trunc('week', t)::date or array_length(r,1) is distinct from 5
       or exists(select 1 from unnest(r) x where x is null or x not between 0 and 100) then continue; end if;
    if c not between 0 and 100 then c := null; end if;
    insert into public.tm_scores as s values (v, dt, r[1]+r[2]+2*r[3]+3*r[4]+3*r[5], c)
      on conflict (player, day) do update set corner = coalesce(s.corner, excluded.corner);
  end loop;
end $$;

create or replace function public.tm_create(p_secret text, p_nick text, p_name text) returns text language plpgsql security definer set search_path='' as $$
declare v uuid; n text := btrim(public.tm__clean(p_name,24)); b bytea; c text; a text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
begin
  if n = '' then raise exception 'name_empty'; end if;
  v := public.tm__player(p_secret, p_nick);
  if (select count(*) from public.tm_members where player = v) >= 10 then raise exception 'too_many_leagues'; end if;
  b := uuid_send(gen_random_uuid());
  select string_agg(substr(a, 1 + get_byte(b, i) % 32, 1), '') into c from unnest(array[0,1,2,3,4,5,10,11]) i;
  insert into public.tm_leagues(code, name) values (c, n);
  insert into public.tm_members(code, player) values (c, v);
  return c;
end $$;

-- What an invite shows before joining: the league's name and how many are in it. No nicknames.
create or replace function public.tm_peek(p_code text) returns jsonb language sql stable security definer set search_path='' as
$$ select jsonb_build_object('name', l.name, 'size', (select count(*) from public.tm_members m where m.code = l.code))
   from public.tm_leagues l where l.code = upper(p_code) $$;

create or replace function public.tm_join(p_secret text, p_nick text, p_code text) returns text language plpgsql security definer set search_path='' as $$
declare v uuid; c text; n text := btrim(public.tm__clean(p_nick,16));
begin
  -- Locks the league, so two people can't take its last place or the same nickname at once
  select code into c from public.tm_leagues where code = upper(p_code) for update;
  if c is null then raise exception 'no_league'; end if;
  if exists(select 1 from public.tm_members m join public.tm_players p on p.id = m.player
            where m.code = c and lower(p.nick) = lower(n) and m.player is distinct from public.tm__me(p_secret)) then raise exception 'nick_taken'; end if;
  v := public.tm__player(p_secret, p_nick);
  if exists(select 1 from public.tm_members where code = c and player = v) then return c; end if;
  if (select count(*) from public.tm_members where code = c) >= 50 then raise exception 'league_full'; end if;
  if (select count(*) from public.tm_members where player = v) >= 10 then raise exception 'too_many_leagues'; end if;
  insert into public.tm_members(code, player) values (c, v);
  return c;
end $$;

create or replace function public.tm_leave(p_secret text, p_code text) returns void language plpgsql security definer set search_path='' as $$
declare v uuid := public.tm__need(p_secret);
begin
  delete from public.tm_members where code = upper(p_code) and player = v;
  delete from public.tm_leagues l where l.code = upper(p_code) and not exists(select 1 from public.tm_members m where m.code = l.code);
end $$;

-- Every league the player is in, with this week's scores for everyone in it
create or replace function public.tm_mine(p_secret text) returns jsonb language plpgsql stable security definer set search_path='' as $$
declare v uuid := public.tm__need(p_secret); w date := date_trunc('week', public.tm__today())::date;
begin
  return coalesce((select jsonb_agg(jsonb_build_object('code', l.code, 'name', l.name, 'players',
    (select jsonb_agg(jsonb_build_object('nick', p.nick, 'me', p.id = v, 'days',
       coalesce((select jsonb_object_agg(s.day, jsonb_build_object('s', s.points, 'c', s.corner)) from public.tm_scores s
                 where s.player = p.id and s.day >= w), '{}'::jsonb)) order by m.joined_at)
     from public.tm_members m join public.tm_players p on p.id = m.player where m.code = l.code)) order by mine.joined_at)
    from public.tm_members mine join public.tm_leagues l on l.code = mine.code where mine.player = v), '[]'::jsonb);
end $$;

-- A copy of a player's own progress, so a private link can bring it back on another phone
create or replace function public.tm_save(p_secret text, p_nick text, p_data jsonb) returns void language plpgsql security definer set search_path='' as $$
declare v uuid := public.tm__player(p_secret, p_nick);
begin update public.tm_players set backup = p_data where id = v; end $$;

create or replace function public.tm_load(p_secret text) returns jsonb language sql stable security definer set search_path='' as
$$ select jsonb_build_object('nick', nick, 'data', backup) from public.tm_players where id = public.tm__me(p_secret) $$;

-- Deletes the player, their scores and any league left with nobody in it
create or replace function public.tm_delete(p_secret text) returns void language plpgsql security definer set search_path='' as $$
declare v uuid := public.tm__me(p_secret);
begin
  delete from public.tm_players where id = v;
  delete from public.tm_leagues l where not exists(select 1 from public.tm_members m where m.code = l.code);
end $$;

-- Only the game's own functions can be called from outside
do $$ declare f regprocedure; begin
  for f in select p.oid::regprocedure from pg_proc p where p.pronamespace = 'public'::regnamespace and p.proname like 'tm\_%' loop
    execute format('revoke all on function %s from public, anon, authenticated', f);
    if f::text not like '%tm\_\_%' then execute format('grant execute on function %s to anon', f); end if;
  end loop;
end $$;
