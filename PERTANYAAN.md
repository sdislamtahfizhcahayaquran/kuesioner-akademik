# Daftar Pertanyaan "Cerita Kelasku"

Untuk murid SD Islam Tahfizh Cahaya Qur'an. Semua dijawab dengan klik, tanpa mengetik dan tanpa menulis nama.
Satu pertanyaan per layar, tombol besar, dan setiap layar punya tombol suara untuk mendengarkan pertanyaannya.

## 1. Kamu kelas berapa?
Tombol besar: 1, 2, 3, 4, 5, 6

## 2. Cerita tentang guru di kelasmu
Setelah memilih kelas, guru kelas itu muncul sendiri satu per satu: **wali kelas** dulu, lalu **guru partner**.
Murid tidak perlu memilih guru. Untuk setiap guru ada layar perkenalan ("Sekarang, ceritakan tentang ..."), lalu 7 pernyataan.
Jawabannya empat wajah yang digambar:
**Iya, banget!** · **Iya** · **Kadang-kadang** · **Belum**

1. Aku senang belajar bersama (nama guru).
2. Aku mudah paham kalau (nama guru) menjelaskan.
3. Aku berani bertanya kepada (nama guru).
4. Aku merasa dibantu (nama guru) saat aku belum bisa.
5. Aku jadi semangat belajar di kelas (nama guru).
6. Aku merasa nyaman dan aman di kelas (nama guru).
7. Aku belajar adab yang baik dari (nama guru).

## 3. Mau kirim pesan untuk (nama guru)?
- Terima kasih sudah mengajariku
- Terima kasih sudah sabar
- Aku senang belajar bersamamu
- Semangat terus mengajar
- (atau Lewati)

Langkah 2 dan 3 berulang untuk guru berikutnya di kelas itu.

## 4. Terakhir! Siapa guru favoritmu di sekolah?
Kartu guru dengan lingkaran inisial atau foto. Klik satu.

## 5. Kenapa kamu suka guru itu?
- Cara mengajarnya seru
- Sabar dan baik hati
- Penjelasannya mudah dipahami
- Suka memberi semangat
- Sayang kepada semua murid

Setelah itu jawaban langsung terkirim, lalu muncul ucapan terima kasih dan konfeti.

## Cara membaca hasil

Jawaban masuk ke Google Sheet "Hasil Cerita Kelasku". Rekapnya dibuat tanpa peringkat dan tanpa skor angka:

- **Guru favorit**: jumlah murid yang memilih tiap guru dan alasannya.
- **Yang paling disukai murid**: pernyataan dengan jawaban "Iya, banget!" dan "Iya" terbanyak untuk tiap guru.
- **Yang bisa ditingkatkan**: pernyataan dengan jawaban "Kadang-kadang" dan "Belum" terbanyak.
- **Pesan untuk guru**: kumpulan pesan yang dipilih murid.

Pertanyaan, pilihan jawaban, pesan, daftar guru per kelas (`guruPerKelas`), dan daftar guru favorit (`daftarGuru`) bisa diubah sendiri di file `config.js`.
Kalau `daftarGuru` dibiarkan kosong, pilihan guru favorit diambil dari semua guru di `guruPerKelas`.
