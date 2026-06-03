create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  display_name text,
  created_at timestamptz default now()
);

create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  name text not null,
  color text default 'neutral',
  created_at timestamptz default now()
);

create table if not exists public.routine_templates (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  title text not null,
  description text,
  sort_order int default 0,
  is_active boolean default true,
  created_at timestamptz default now()
);

create table if not exists public.daily_tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  task_date date not null,
  title text not null,
  is_done boolean default false,
  sort_order int default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.daily_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  log_date date not null,
  keyword_count int default 0,
  published_count int default 0,
  review_note text,
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  unique(user_id, log_date)
);

create table if not exists public.keywords (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  category_id uuid references public.categories(id) on delete set null,
  keyword_date date not null default current_date,
  keyword text not null,
  search_intent text,
  platform text,
  competition_level text,
  profit_level text,
  difficulty_level text,
  priority_score int default 0,
  status text,
  is_favorite boolean default false,
  published_url text,
  memo text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.keyword_metrics (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  keyword_id uuid references public.keywords(id) on delete cascade not null,
  checked_date date not null default current_date,
  views int default 0,
  clicks int default 0,
  rank_position int,
  memo text,
  created_at timestamptz default now()
);

create table if not exists public.keyword_notes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  keyword_id uuid references public.keywords(id) on delete cascade not null,
  note text not null,
  created_at timestamptz default now()
);

create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists set_daily_tasks_updated_at on public.daily_tasks;
create trigger set_daily_tasks_updated_at
before update on public.daily_tasks
for each row execute function public.set_updated_at();

drop trigger if exists set_daily_logs_updated_at on public.daily_logs;
create trigger set_daily_logs_updated_at
before update on public.daily_logs
for each row execute function public.set_updated_at();

drop trigger if exists set_keywords_updated_at on public.keywords;
create trigger set_keywords_updated_at
before update on public.keywords
for each row execute function public.set_updated_at();

create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, display_name)
  values (new.id, new.email, coalesce(new.raw_user_meta_data->>'display_name', split_part(new.email, '@', 1)))
  on conflict (id) do nothing;
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

create or replace function public.ensure_keyword_relationships_are_owned()
returns trigger as $$
begin
  if new.category_id is not null and not exists (
    select 1 from public.categories
    where id = new.category_id and user_id = new.user_id
  ) then
    raise exception 'category_id must belong to the same user';
  end if;

  return new;
end;
$$ language plpgsql;

drop trigger if exists ensure_keywords_owned_relationships on public.keywords;
create trigger ensure_keywords_owned_relationships
before insert or update on public.keywords
for each row execute function public.ensure_keyword_relationships_are_owned();

create or replace function public.ensure_metric_keyword_is_owned()
returns trigger as $$
begin
  if not exists (
    select 1 from public.keywords
    where id = new.keyword_id and user_id = new.user_id
  ) then
    raise exception 'keyword_id must belong to the same user';
  end if;

  return new;
end;
$$ language plpgsql;

drop trigger if exists ensure_keyword_metrics_owned_relationships on public.keyword_metrics;
create trigger ensure_keyword_metrics_owned_relationships
before insert or update on public.keyword_metrics
for each row execute function public.ensure_metric_keyword_is_owned();

drop trigger if exists ensure_keyword_notes_owned_relationships on public.keyword_notes;
create trigger ensure_keyword_notes_owned_relationships
before insert or update on public.keyword_notes
for each row execute function public.ensure_metric_keyword_is_owned();

alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.routine_templates enable row level security;
alter table public.daily_tasks enable row level security;
alter table public.daily_logs enable row level security;
alter table public.keywords enable row level security;
alter table public.keyword_metrics enable row level security;
alter table public.keyword_notes enable row level security;

drop policy if exists "profiles are owned by user" on public.profiles;
create policy "profiles are owned by user" on public.profiles
  for all using (auth.uid() = id) with check (auth.uid() = id);

drop policy if exists "categories are owned by user" on public.categories;
create policy "categories are owned by user" on public.categories
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "routine templates are owned by user" on public.routine_templates;
create policy "routine templates are owned by user" on public.routine_templates
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "daily tasks are owned by user" on public.daily_tasks;
create policy "daily tasks are owned by user" on public.daily_tasks
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "daily logs are owned by user" on public.daily_logs;
create policy "daily logs are owned by user" on public.daily_logs
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "keywords are owned by user" on public.keywords;
create policy "keywords are owned by user" on public.keywords
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "keyword metrics are owned by user" on public.keyword_metrics;
create policy "keyword metrics are owned by user" on public.keyword_metrics
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "keyword notes are owned by user" on public.keyword_notes;
create policy "keyword notes are owned by user" on public.keyword_notes
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create index if not exists categories_user_id_idx on public.categories(user_id);
create index if not exists routine_templates_user_id_idx on public.routine_templates(user_id);
create index if not exists daily_tasks_user_date_idx on public.daily_tasks(user_id, task_date);
create index if not exists daily_logs_user_date_idx on public.daily_logs(user_id, log_date);
create index if not exists keywords_user_date_idx on public.keywords(user_id, keyword_date desc);
create index if not exists keywords_user_favorite_idx on public.keywords(user_id, is_favorite);
create index if not exists keyword_metrics_user_keyword_idx on public.keyword_metrics(user_id, keyword_id);
