# Daftar Pertanyaan "Cerita Kelasku"

Untuk murid SD Islam Tahfizh Cahaya Qur'an. Semua dijawab dengan klik, tanpa mengetik dan tanpa menulis nama.
Guru tampil dengan avatar chibi dan nama panggilannya (Ms., Mr., Ust., Ustz.), sedangkan Sheet mencatat nama lengkap.
Satu pertanyaan per layar, tombol besar, dan setiap layar punya tombol suara untuk mendengarkan pertanyaannya.

Cukup sekitar **11 klik** per murid (kurang lebih 2 sampai 3 menit), supaya antrean lab cepat jalan.

## 1. Assalamu'alaikum! Kamu kelas berapa?
Salam dan tombol kelas 1 sampai 6 ada di layar pertama.

## 2. Guru siapa yang paling bikin kamu semangat belajar?
Muncul kartu wali kelas di level itu (kelas 1-5 ada 4 wali kelas, kelas 6 ada 2): avatar, nama panggilan, dan kelasnya, misalnya Kelas 4A Banat. Murid klik satu.
Kalau level itu hanya punya satu wali kelas, layar ini dilewati.

## 3. Cerita tentang guru yang dipilih
Nama dan foto wali kelas tampil di atas setiap pernyataan. Ada 7 pernyataan, jawabannya empat wajah yang digambar:
**Iya, banget!** · **Iya** · **Kadang-kadang** · **Belum**

1. Aku senang belajar bersama (nama guru).
2. Aku mudah paham kalau (nama guru) menjelaskan.
3. Aku berani bertanya kepada (nama guru).
4. Aku merasa dibantu (nama guru) saat aku belum bisa.
5. Aku jadi semangat belajar di kelas (nama guru).
6. Aku merasa nyaman dan aman di kelas (nama guru).
7. Aku belajar adab yang baik dari (nama guru).

## 4. Pilih guru hebatmu!
Kartu semua guru yang mengajar di level itu (10 sampai 22 guru, diambil dari penugasan guru di CQlass). Klik satu.
Kalau `favoritDari` di `config.js` diganti `"semua"`, yang muncul semua guru sekolah. Guru tahfizh tiap level sudah termasuk.
Di sini murid bebas memilih guru selain wali kelasnya.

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

Pertanyaan, pilihan jawaban, serta wali kelas dan guru tiap level (`perKelas`) bisa diubah sendiri di file `config.js`.
Pesan untuk guru juga bisa dimunculkan lagi lewat `pesanUntukGuru`,
tapi setiap tambahan membuat pengisian lebih lama.
