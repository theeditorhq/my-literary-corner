-- MLC shared reader polls with one vote per browser identity.
-- Run this whole script in Supabase Dashboard > SQL Editor > New query.

create table if not exists public.mlc_poll_votes (
  id bigint generated always as identity primary key,
  poll_id text not null check (poll_id in ('americanah', 'purple-hibiscus', 'percy-jackson')),
  option_index integer not null check (option_index between 0 and 9),
  voter_id text,
  created_at timestamptz not null default now()
);
alter table public.mlc_poll_votes add column if not exists voter_id text;
create unique index if not exists mlc_poll_votes_one_vote_per_browser on public.mlc_poll_votes (poll_id, voter_id);
alter table public.mlc_poll_votes enable row level security;
revoke all on table public.mlc_poll_votes from anon, authenticated;

drop function if exists public.mlc_cast_poll_vote(text, integer);

create or replace function public.mlc_cast_poll_vote(p_poll_id text, p_option_index integer, p_voter_id text)
returns boolean language plpgsql security definer set search_path = ''
as $$
declare inserted_count integer;
begin
  if p_poll_id not in ('americanah', 'purple-hibiscus', 'percy-jackson') then raise exception 'Unknown poll'; end if;
  if p_option_index is null or p_option_index < 0 or p_option_index > 9 then raise exception 'Invalid poll option'; end if;
  if p_voter_id is null or p_voter_id !~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$' then raise exception 'Invalid voter ID'; end if;
  insert into public.mlc_poll_votes (poll_id, option_index, voter_id)
  values (p_poll_id, p_option_index, p_voter_id)
  on conflict (poll_id, voter_id) do nothing;
  get diagnostics inserted_count = row_count;
  return inserted_count = 1;
end;
$$;

create or replace function public.mlc_get_poll_results(p_poll_id text)
returns table(option_index integer, vote_count bigint)
language plpgsql security definer set search_path = ''
as $$
begin
  if p_poll_id not in ('americanah', 'purple-hibiscus', 'percy-jackson') then raise exception 'Unknown poll'; end if;
  return query select v.option_index, count(*)::bigint from public.mlc_poll_votes as v
  where v.poll_id = p_poll_id group by v.option_index order by v.option_index;
end;
$$;

revoke all on function public.mlc_cast_poll_vote(text, integer, text) from public;
revoke all on function public.mlc_get_poll_results(text) from public;
grant execute on function public.mlc_cast_poll_vote(text, integer, text) to anon, authenticated;
grant execute on function public.mlc_get_poll_results(text) to anon, authenticated;
