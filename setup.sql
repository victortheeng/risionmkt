-- Execute no SQL Editor de um projeto Supabase dedicado à Rision.
create table if not exists public.rision_members(user_id uuid primary key references auth.users(id) on delete cascade);
create table if not exists public.rision_workspace(id integer primary key check(id=1),payload jsonb,revision bigint not null default 0);
insert into public.rision_workspace(id) values(1) on conflict do nothing;
alter table public.rision_members enable row level security;
alter table public.rision_workspace enable row level security;
revoke all on public.rision_members,public.rision_workspace from anon,authenticated;
grant select on public.rision_members to authenticated;
grant select,update on public.rision_workspace to authenticated;
create policy member_self on public.rision_members for select to authenticated using(user_id=auth.uid());
create policy workspace_read on public.rision_workspace for select to authenticated using(exists(select 1 from public.rision_members where user_id=auth.uid()));
create policy workspace_write on public.rision_workspace for update to authenticated using(exists(select 1 from public.rision_members where user_id=auth.uid())) with check(exists(select 1 from public.rision_members where user_id=auth.uid()));
-- Após criar usuários em Authentication > Users, execute para cada e-mail:
-- insert into public.rision_members select id from auth.users where email='SEU_EMAIL' on conflict do nothing;
