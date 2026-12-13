-- Tabel jawaban Kuesioner Guruku
-- Jalankan sekali di Supabase: SQL Editor > New query > tempel > Run.

create table if not exists public.respon_kuesioner (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  tahun_ajaran text not null,
  semester text not null,
  kelas text not null,
  guru_favorit text not null,
  alasan_favorit text not null,
  -- daftar penilaian: [{ "guru": "Nama", "q1": 4, ..., "q8": 3 }]
  penilaian jsonb not null default '[]'::jsonb,
  constraint penilaian_berupa_daftar check (jsonb_typeof(penilaian) = 'array'),
  constraint penilaian_tidak_kosong check (jsonb_array_length(penilaian) between 1 and 40),
  constraint teks_wajar check (
    length(kelas) <= 10 and length(guru_favorit) <= 100
    and length(alasan_favorit) <= 100 and length(tahun_ajaran) <= 20 and length(semester) <= 20
  )
);

alter table public.respon_kuesioner enable row level security;

-- Murid (tanpa login) hanya boleh MENGIRIM jawaban, tidak bisa membaca.
drop policy if exists "murid boleh mengirim" on public.respon_kuesioner;
create policy "murid boleh mengirim"
  on public.respon_kuesioner for insert
  to anon
  with check (true);

-- Daftar email yang boleh melihat hasil.
-- Akunnya dibuat di Authentication > Users, lalu emailnya dimasukkan ke tabel ini:
--   insert into public.admin_kuesioner (email) values ('email.admin@contoh.com');
create table if not exists public.admin_kuesioner (
  email text primary key
);
alter table public.admin_kuesioner enable row level security;
revoke all on public.admin_kuesioner from anon, authenticated;

create or replace function public.adalah_admin_kuesioner()
returns boolean
language sql
security definer
set search_path = ''
stable
as $$
  select exists (
    select 1 from public.admin_kuesioner a
    where lower(a.email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;
revoke all on function public.adalah_admin_kuesioner() from public, anon;
grant execute on function public.adalah_admin_kuesioner() to authenticated;

-- Hanya admin yang terdaftar di atas yang bisa membaca hasil.
drop policy if exists "admin boleh membaca" on public.respon_kuesioner;
create policy "admin boleh membaca"
  on public.respon_kuesioner for select
  to authenticated
  using (public.adalah_admin_kuesioner());

grant insert on public.respon_kuesioner to anon;
grant select on public.respon_kuesioner to authenticated;
revoke select, update, delete on public.respon_kuesioner from anon;
