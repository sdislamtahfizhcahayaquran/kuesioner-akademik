# Kuesioner Guruku

Kuesioner kepuasan murid terhadap guru untuk SD Islam Tahfizh Cahaya Qur'an.
Tujuannya mengetahui **guru favorit** murid dan **mutu guru** menurut murid.

- `index.html`: halaman yang diisi murid (pilihan ganda, ada tombol suara untuk kelas bawah).
- `config.js`: daftar guru, pertanyaan, pilihan jawaban, dan alamat Google Form. Ubah di sini saja.
- `google-form/buat-form.gs`: skrip yang membuat Google Form dan Google Sheet penyimpan jawaban.
- `PERTANYAAN.md`: daftar pertanyaan lengkap.

## Ke mana jawaban disimpan

Murid mengisi halaman kuesioner, lalu jawabannya dikirim ke Google Form.
Google Form mencatat semuanya di Google Sheet "Hasil Kuesioner Guruku", tab **Jawaban**.

Setiap guru yang dinilai menjadi satu baris. Murid yang menilai 3 guru menghasilkan 3 baris
dengan **ID Pengisian** yang sama, jadi guru favoritnya dihitung sekali per ID.
Skor: Selalu 4, Sering 3, Kadang-kadang 2, Tidak pernah 1.

## Menyiapkan Google Form (sekali saja)

1. Buka https://script.google.com dan buat **Proyek baru**.
2. Tempel isi `google-form/buat-form.gs`, simpan, pilih fungsi `buatForm`, lalu **Jalankan** dan beri izin.
3. Di **Log eksekusi** muncul LINK FORM, LINK SHEET, dan kode `entry`.
4. Masukkan alamat `formResponseUrl` dan kode `entry` itu ke `config.js`.

## Mode uji coba

Selama `formResponseUrl` di `config.js` masih kosong, kuesioner tetap bisa dicoba.
Jawaban hanya tersimpan di browser perangkat itu dan tidak terkirim ke mana pun.

## Menayangkan dengan GitHub Pages

Repo harus publik dulu (Settings > General > Danger Zone > Change visibility).
Lalu buka **Settings > Pages**, pilih **Deploy from a branch**, branch `main`, folder `/ (root)`.
Alamatnya menjadi `https://sdislamtahfizhcahayaquran.github.io/kuesioner-akademik/`.

## Tips pelaksanaan

- Murid mengisi di lab komputer, tablet, atau HP sekolah. Setelah selesai, tekan
  **Mulai untuk teman berikutnya** supaya perangkat siap dipakai murid lain.
- Untuk kelas 1-2, guru pendamping bisa membacakan atau murid menekan tombol suara.
- Pendamping sebaiknya bukan guru yang sedang dinilai, supaya murid berani jujur.
