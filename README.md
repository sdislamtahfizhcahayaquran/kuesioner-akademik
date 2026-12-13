# Cerita Kelasku

Kuesioner bergambar untuk murid SD Islam Tahfizh Cahaya Qur'an tentang **guru favorit** dan **rasa nyaman belajar** bersama tiap guru.
Semua dijawab dengan klik (tanpa mengetik), satu pertanyaan per layar, dengan tombol suara.

- `index.html`, `app.js`, `style.css`: halaman yang diisi murid.
- `config.js`: wali kelas dan guru partner tiap kelas (`guruPerKelas`), daftar guru favorit, pernyataan, pilihan jawaban, pesan, dan alamat Google Form. Ubah di sini saja.
- `google-form/buat-form.gs`: skrip yang membuat Google Form dan Google Sheet penyimpan jawaban.
- `PERTANYAAN.md`: daftar pertanyaan lengkap.

## Ke mana jawaban disimpan

Murid mengisi halaman Cerita Kelasku, lalu jawabannya dikirim ke Google Form.
Google Form mencatat semuanya di Google Sheet "Hasil Cerita Kelasku", tab **Jawaban**.

Setiap guru yang diceritakan menjadi satu baris, lengkap dengan kolom **Peran Guru** (wali kelas atau guru partner).
Satu murid di kelas dengan wali kelas dan guru partner menghasilkan 2 baris dengan **ID Pengisian** yang sama,
jadi guru favoritnya dihitung sekali per ID. Nama murid tidak dicatat.
Jawaban disimpan sebagai angka: Iya banget 4, Iya 3, Kadang-kadang 2, Belum 1. Angka ini hanya untuk rekap dan tidak tampil ke murid.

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
  **Untuk teman berikutnya** supaya perangkat siap dipakai murid lain.
- Untuk kelas 1-2, guru pendamping bisa membacakan atau murid menekan tombol suara.
- Pendamping sebaiknya bukan guru yang sedang diceritakan, supaya murid berani jujur.
- Kalau di lab banyak komputer tanpa headset, biarkan `bacaOtomatis: false` supaya tidak ramai.
