begin;

create table public.experiences (
  id uuid primary key default gen_random_uuid(),
  school_name text not null,
  theme text not null check (theme in ('reuse', 'open_source', 'data')),
  body text not null,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default now(),
  reviewed_at timestamptz,
  constraint school_name_normalized check (
    char_length(school_name) between 2 and 100 and
    school_name = btrim(school_name, U&'\0009\000A\000B\000C\000D\0020\00A0\1680\2000\2001\2002\2003\2004\2005\2006\2007\2008\2009\200A\2028\2029\202F\205F\3000\FEFF')
  ),
  constraint body_normalized check (
    char_length(body) between 20 and 1200 and
    body = btrim(body, U&'\0009\000A\000B\000C\000D\0020\00A0\1680\2000\2001\2002\2003\2004\2005\2006\2007\2008\2009\200A\2028\2029\202F\205F\3000\FEFF')
  ),
  constraint review_matches_status check ((status = 'pending') = (reviewed_at is null))
);

create index experiences_status_created_at_idx
  on public.experiences (status, created_at desc, id desc);

alter table public.experiences enable row level security;
revoke all on table public.experiences from public, anon, authenticated, service_role;
grant select, insert (school_name, theme, body), update (status, reviewed_at)
  on table public.experiences to service_role;

commit;
