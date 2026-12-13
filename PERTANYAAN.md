# Daftar Pertanyaan Kuesioner Guruku

Untuk murid SD Islam Tahfizh Cahaya Qur'an. Semua pertanyaan pilihan ganda, tanpa menulis nama.
Setiap pertanyaan punya tombol suara, jadi murid kelas bawah bisa mendengarkan pertanyaannya.

## Langkah 1. Identitas

**Kamu kelas berapa?**
1 / 2 / 3 / 4 / 5 / 6

## Langkah 2. Guru favorit

**1. Siapa guru favoritmu?**
(pilih satu nama dari daftar guru)

**2. Kenapa kamu suka guru itu?**
- Cara mengajarnya seru
- Sabar dan baik hati
- Penjelasannya mudah dipahami
- Suka memberi semangat dan pujian
- Adil kepada semua murid
- Alasan lain

## Langkah 3. Menilai mutu guru

Murid memilih guru yang mengajarnya, lalu menjawab 8 pertanyaan di bawah ini.
Setelah selesai, murid boleh menilai guru lain (sebanyak yang dia mau, minimal satu guru).

Pilihan jawaban untuk setiap pertanyaan:
**Selalu** (skor 4) · **Sering** (3) · **Kadang-kadang** (2) · **Tidak pernah** (1)

| No | Pertanyaan | Aspek yang diukur |
|----|------------|-------------------|
| 1 | Guru datang ke kelas tepat waktu. | Tepat waktu |
| 2 | Guru menjelaskan pelajaran dengan jelas, aku mudah paham. | Penjelasan jelas |
| 3 | Guru sabar saat aku belum bisa. | Sabar |
| 4 | Guru berbicara dengan lembut dan sopan. | Lembut dan sopan |
| 5 | Guru adil kepada semua murid. | Adil |
| 6 | Belajar bersama guru ini menyenangkan. | Menyenangkan |
| 7 | Guru memberi contoh adab yang baik. | Teladan adab |
| 8 | Guru memberi semangat dan pujian saat aku berusaha. | Memberi semangat |

## Cara membaca hasil

Jawaban masuk ke Google Sheet "Hasil Kuesioner Guruku". Tab rekap di Sheet itu menghitung:

- **Guru favorit**: jumlah suara per guru (dihitung sekali per murid).
- **Nilai mutu guru**: rata-rata 8 aspek diubah ke skala 0-100.
  - 85 ke atas: Sangat baik
  - 70 sampai 84: Baik
  - 55 sampai 69: Cukup
  - di bawah 55: Perlu pembinaan
- **Rata-rata per aspek**: untuk melihat aspek mana yang paling perlu diperbaiki tiap guru.

Pertanyaan, pilihan jawaban, dan daftar guru bisa diubah sendiri di file `config.js`.
Kalau pertanyaan diubah, judul kolom di Google Form ikut disesuaikan.
