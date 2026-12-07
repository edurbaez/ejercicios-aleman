-- Marketing phase 2: signup attribution (UTM), NPS, trial funnel view and the 'linkedin' piece kind.

-- profiles is read-only for clients (026), so attribution lives in its own table,
-- written only through claim_signup_attribution().
create table if not exists public.signup_attribution (
    user_id       uuid primary key references auth.users(id) on delete cascade,
    utm_source    text,
    utm_medium    text,
    utm_campaign  text,
    referrer      text,
    first_seen_at timestamptz,
    created_at    timestamptz not null default now()
);

alter table public.signup_attribution enable row level security;

drop policy if exists "signup_attribution select admin" on public.signup_attribution;
create policy "signup_attribution select admin" on public.signup_attribution
    for select using (
        exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin')
    );

-- Only accounts created in the last 2 days are attributed: an existing student who
-- clicks a campaign link is not a signup from that campaign.
create or replace function public.claim_signup_attribution(
    p_source text, p_medium text, p_campaign text, p_referrer text, p_first_seen timestamptz
)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
    insert into signup_attribution (user_id, utm_source, utm_medium, utm_campaign, referrer, first_seen_at)
    select p.id, left(p_source, 80), left(p_medium, 80), left(p_campaign, 120), left(p_referrer, 200), p_first_seen
      from profiles p
     where p.id = auth.uid() and p.created_at > now() - interval '2 days'
    on conflict (user_id) do nothing;
end;
$$;

revoke execute on function public.claim_signup_attribution(text, text, text, text, timestamptz) from public, anon;
grant execute on function public.claim_signup_attribution(text, text, text, text, timestamptz) to authenticated;

create table if not exists public.nps_responses (
    id         uuid primary key default gen_random_uuid(),
    user_id    uuid not null references auth.users(id) on delete cascade,
    score      smallint not null check (score between 0 and 10),
    comment    text check (char_length(comment) <= 1000),
    created_at timestamptz not null default now()
);

create index if not exists nps_responses_user_idx on public.nps_responses (user_id, created_at);

alter table public.nps_responses enable row level security;

drop policy if exists "nps insert own" on public.nps_responses;
create policy "nps insert own" on public.nps_responses
    for insert with check (auth.uid() = user_id);

drop policy if exists "nps select own" on public.nps_responses;
create policy "nps select own" on public.nps_responses
    for select using (auth.uid() = user_id);

drop policy if exists "nps select admin" on public.nps_responses;
create policy "nps select admin" on public.nps_responses
    for select using (
        exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin')
    );

-- One row per non-admin user. app='auth' events are excluded: a blocked attempt after
-- the trial is not usage.
create or replace view public.marketing_trial_funnel
with (security_invoker = true) as
select p.id as user_id,
       p.created_at,
       p.status,
       a.utm_source,
       a.utm_medium,
       a.utm_campaign,
       a.referrer,
       count(distinct u.created_at::date)
           filter (where u.created_at < p.created_at + interval '15 days')::int as trial_active_days,
       coalesce(bool_or(u.created_at >= p.created_at + interval '7 days'
                    and u.created_at <  p.created_at + interval '14 days'), false) as active_d7
from public.profiles p
left join public.signup_attribution a on a.user_id = p.id
left join public.usage_events u on u.user_id = p.id and u.app <> 'auth'
where p.role is distinct from 'admin'
group by p.id, p.created_at, p.status, a.utm_source, a.utm_medium, a.utm_campaign, a.referrer;

alter table public.marketing_posts drop constraint if exists marketing_posts_kind_check;
alter table public.marketing_posts
    add constraint marketing_posts_kind_check
    check (kind in ('carrusel','reel','testimonio','infografia','curso_ad','email','linkedin'));
