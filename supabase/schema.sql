-- LinguaRead Supabase schema (for the optional cloud-sync backend).
-- The MVP runs fully offline in the browser (localStorage); these tables mirror that data model.

create table profiles (
  id uuid primary key references auth.users on delete cascade,
  learning_language text not null default 'nl',
  native_language text not null default 'en',
  cefr_level text not null default 'B1' check (cefr_level in ('A1','A2','B1','B2','C1','C2'))
);

create table books (
  id text primary key,
  title text not null,
  author text not null,
  description text,
  language text not null,
  genre text,
  source_name text not null,
  source_url text,
  license text not null,                      -- only legally free books are inserted
  cefr text not null,
  cefr_source text not null check (cefr_source in ('official','estimated'))
);

create table book_chapters (
  book_id text references books on delete cascade,
  idx int,
  title text,
  content text not null,
  estimated_cefr text,
  primary key (book_id, idx)
);

create table reading_progress (
  user_id uuid references profiles on delete cascade,
  book_id text references books,
  page int not null default 0,
  total_pages int not null default 1,
  pages_read int[] not null default '{}',
  seconds int not null default 0,
  completed boolean not null default false,
  last_read timestamptz default now(),
  primary key (user_id, book_id)
);

create table vocabulary (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles on delete cascade,
  word text not null,
  translation text not null,
  lemma text,
  pos text,
  example text,
  example_translation text,
  book_id text references books,
  learned boolean not null default false,
  added_at timestamptz default now()
);

create table translation_cache (
  from_lang text, to_lang text, text text, translation text not null,
  created_at timestamptz default now(),
  primary key (from_lang, to_lang, text)
);

alter table profiles enable row level security;
alter table reading_progress enable row level security;
alter table vocabulary enable row level security;
create policy "own profile" on profiles for all using (auth.uid() = id);
create policy "own progress" on reading_progress for all using (auth.uid() = user_id);
create policy "own vocab" on vocabulary for all using (auth.uid() = user_id);
