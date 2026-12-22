-- MLC shared reader polls
-- Run this entire script in Supabase Dashboard > SQL Editor > New query.

create table if not exists public.mlc_poll_votes (
  id bigint generated always as identity primary key,
  poll_id text not null check (
    poll_id in ('americanah', 'purple-hibiscus', 'percy-jackson')
  ),
  option_index integer not null check (option_index between 0 and 9),
  created_at timestamptz not null default now()
);

alter table public.mlc_poll_votes enable row level security;

-- Votes are only written/read through the two narrowly scoped RPC functions.
revoke all on table public.mlc_poll_votes from anon, authenticated;

create or replace function public.mlc_cast_poll_vote(
  p_poll_id text,
  p_option_index integer
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if p_poll_id not in ('americanah', 'purple-hibiscus', 'percy-jackson') then
    raise exception 'Unknown poll';
  end if;

  if p_option_index is null or p_option_index < 0 or p_option_index > 9 then
    raise exception 'Invalid poll option';
  end if;

  insert into public.mlc_poll_votes (poll_id, option_index)
  values (p_poll_id, p_option_index);
end;
$$;

create or replace function public.mlc_get_poll_results(p_poll_id text)
returns table(option_index integer, vote_count bigint)
language plpgsql
security definer
set search_path = ''
as $$
begin
  if p_poll_id not in ('americanah', 'purple-hibiscus', 'percy-jackson') then
    raise exception 'Unknown poll';
  end if;

  return query
    select v.option_index, count(*)::bigint
    from public.mlc_poll_votes as v
    where v.poll_id = p_poll_id
    group by v.option_index
    order by v.option_index;
end;
$$;

revoke all on function public.mlc_cast_poll_vote(text, integer) from public;
revoke all on function public.mlc_get_poll_results(text) from public;
grant execute on function public.mlc_cast_poll_vote(text, integer) to anon, authenticated;
grant execute on function public.mlc_get_poll_results(text) to anon, authenticated;
