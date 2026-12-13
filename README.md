# Kuesioner Guruku

Kuesioner kepuasan murid terhadap guru untuk SD Islam Tahfizh Cahaya Qur'an.
Tujuannya mengetahui **guru favorit** murid dan **mutu guru** menurut murid.

- `index.html`: halaman yang diisi murid (pilihan ganda, ada tombol suara untuk kelas bawah).
- `hasil.html`: halaman rekap untuk admin (perlu login).
- `config.js`: daftar guru, pertanyaan, pilihan jawaban, dan koneksi Supabase. Ubah di sini saja.
- `supabase/schema.sql`: tabel penyimpan jawaban.
- `PERTANYAAN.md`: daftar pertanyaan lengkap.

## Mode uji coba

Kalau `supabaseUrl` dan `supabaseAnonKey` di `config.js` masih kosong, kuesioner tetap bisa dicoba.
Jawaban hanya tersimpan di browser perangkat itu dan bisa dilihat di `hasil.html` pada perangkat yang sama.

## Menyambungkan ke Supabase

1. Di Supabase, buka **SQL Editor**, tempel isi `supabase/schema.sql`, lalu **Run**.
2. Buka **Authentication > Users**, buat akun admin (email dan kata sandi).
3. Daftarkan email admin itu di SQL Editor:
   `insert into public.admin_kuesioner (email) values ('email.admin@contoh.com');`
4. Buka **Project Settings > API**, salin **Project URL** dan **anon / publishable key** ke `config.js`.

Murid hanya bisa mengirim jawaban, tidak bisa membaca jawaban siapa pun.
Hasil hanya bisa dibaca oleh email yang terdaftar di tabel `admin_kuesioner`.

## Menayangkan dengan GitHub Pages

Repo harus publik dulu (Settings > General > Danger Zone > Change visibility).
Lalu buka **Settings > Pages**, pilih **Deploy from a branch**, branch `main`, folder `/ (root)`.
Alamatnya menjadi `https://sdislamtahfizhcahayaquran.github.io/kuesioner-akademik/`
dan halaman hasil di `.../kuesioner-akademik/hasil.html`.

## Tips pelaksanaan

- Murid mengisi di lab komputer, tablet, atau HP sekolah. Setelah selesai, tekan
  **Mulai untuk teman berikutnya** supaya perangkat siap dipakai murid lain.
- Untuk kelas 1-2, guru pendamping bisa membacakan atau murid menekan tombol suara.
- Pendamping sebaiknya bukan guru yang sedang dinilai, supaya murid berani jujur.
