# Daftar Pertanyaan "Cerita Kelasku"

Untuk murid SD Islam Tahfizh Cahaya Qur'an. Semua dijawab dengan klik, tanpa mengetik dan tanpa menulis nama.
Satu pertanyaan per layar, tombol besar, dan setiap layar punya tombol suara untuk mendengarkan pertanyaannya.

Cukup sekitar **10 klik** per murid (kurang lebih 2 sampai 3 menit), supaya antrean lab cepat jalan.

## 1. Assalamu'alaikum! Kamu kelas berapa?
Salam dan pilihan kelas ada di layar pertama. Tombol kelas diambil dari daftar wali kelas di `config.js`.

## 2. Cerita tentang wali kelasmu
Setelah memilih kelas, wali kelas rombel itu langsung muncul (nama dan fotonya tampil di atas setiap pernyataan).
Murid tidak perlu memilih guru. Ada 7 pernyataan, jawabannya empat wajah yang digambar:
**Iya, banget!** · **Iya** · **Kadang-kadang** · **Belum**

1. Aku senang belajar bersama (nama guru).
2. Aku mudah paham kalau (nama guru) menjelaskan.
3. Aku berani bertanya kepada (nama guru).
4. Aku merasa dibantu (nama guru) saat aku belum bisa.
5. Aku jadi semangat belajar di kelas (nama guru).
6. Aku merasa nyaman dan aman di kelas (nama guru).
7. Aku belajar adab yang baik dari (nama guru).

## 3. Terakhir! Siapa guru favoritmu di sekolah?
Kartu semua guru sekolah (wali kelas, guru partner, guru Qur'an, guru mapel) dengan lingkaran inisial atau foto. Klik satu.
Di sini murid bebas memilih guru selain wali kelasnya.

## 4. Kenapa kamu suka guru itu?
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

Pertanyaan, pilihan jawaban, wali kelas tiap rombel (`guruPerKelas`), dan daftar guru favorit (`daftarGuru`) bisa diubah sendiri di file `config.js`.
Kalau nanti guru partner ingin ikut diceritakan, tambahkan guru kedua di rombel itu. Pesan untuk guru juga bisa dimunculkan lagi lewat `pesanUntukGuru`,
tapi setiap tambahan membuat pengisian lebih lama.
