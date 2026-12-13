// ============================================================
//  PENGATURAN "CERITA KELASKU"
//  File ini boleh diubah sendiri tanpa menyentuh file lain.
// ============================================================

window.KUESIONER_CONFIG = {
  namaSekolah: "SD Islam Tahfizh Cahaya Qur'an",
  judul: "Cerita Kelasku",
  tahunAjaran: "2026/2027",
  semester: "Semester 1",

  // Bacakan pertanyaan otomatis setiap ganti layar.
  // Biarkan false kalau di lab banyak komputer tanpa headset (supaya tidak ramai).
  // Tombol suara tetap ada di setiap layar.
  bacaOtomatis: false,

  // --- Penyimpanan jawaban: Google Form ---
  // Biarkan formResponseUrl kosong untuk "mode uji coba": jawaban hanya
  // disimpan di perangkat ini (tidak terkirim ke mana pun).
  // Isi memakai alamat dan kode "entry" dari Google Form yang dibuat oleh
  // skrip google-form/buat-form.gs (lihat README).
  googleForm: {
    formResponseUrl: "", // contoh: "https://docs.google.com/forms/d/e/XXXX/formResponse"
    entry: {
      idPengisian: "",   // contoh: "entry.123456789"
      tahunAjaran: "",
      semester: "",
      kelas: "",
      guruFavorit: "",
      alasanFavorit: "",
      guruDinilai: "",
      rombel: "",
      p1: "", p2: "", p3: "", p4: "", p5: "", p6: "", p7: "",
      pesan: "",
    },
  },

  // --- Guru per level kelas ---
  // Layar pertama: murid memilih kelas (tombolnya dari kunci "1" sampai "6" di bawah).
  // walas: wali kelas di level itu. Murid memilih wali kelasnya sendiri, lalu menjawab 7 pernyataan.
  //        Kalau level itu hanya punya satu wali kelas, layar pilih wali kelas dilewati.
  // guru : guru lain yang mengajar di level itu (guru partner, guru Qur'an, guru mapel).
  // Pilihan "guru hebatmu" di akhir = semua walas + guru di level itu.
  // Boleh ditambah foto: { nama: "Ustadzah Aisyah", rombel: "1A", foto: "foto/aisyah.jpg" }
  perKelas: {
    "1": {
      walas: [{ nama: "Walas 1A", rombel: "1A" }, { nama: "Walas 1B", rombel: "1B" }],
      guru: ["Partner 1A", "Partner 1B", "Guru Qur'an Kelas 1", "Guru Mapel Kelas 1"],
    },
    "2": {
      walas: [{ nama: "Walas 2A", rombel: "2A" }, { nama: "Walas 2B", rombel: "2B" }],
      guru: ["Partner 2A", "Partner 2B", "Guru Qur'an Kelas 2", "Guru Mapel Kelas 2"],
    },
    "3": {
      walas: [{ nama: "Walas 3A", rombel: "3A" }, { nama: "Walas 3B", rombel: "3B" }],
      guru: ["Partner 3A", "Partner 3B", "Guru Qur'an Kelas 3", "Guru Mapel Kelas 3"],
    },
    "4": {
      walas: [{ nama: "Walas 4A", rombel: "4A" }, { nama: "Walas 4B", rombel: "4B" }],
      guru: ["Partner 4A", "Partner 4B", "Guru Qur'an Kelas 4", "Guru Mapel Kelas 4"],
    },
    "5": {
      walas: [{ nama: "Walas 5A", rombel: "5A" }, { nama: "Walas 5B", rombel: "5B" }],
      guru: ["Partner 5A", "Partner 5B", "Guru Qur'an Kelas 5", "Guru Mapel Kelas 5"],
    },
    "6": {
      walas: [{ nama: "Walas 6A", rombel: "6A" }, { nama: "Walas 6B", rombel: "6B" }],
      guru: ["Partner 6A", "Partner 6B", "Guru Qur'an Kelas 6", "Guru Mapel Kelas 6"],
    },
  },

  // --- Pilihan jawaban (wajah). Skor hanya untuk rekap, tidak tampil ke murid. ---
  jawaban: [
    { label: "Iya, banget!", skor: 4 },
    { label: "Iya", skor: 3 },
    { label: "Kadang-kadang", skor: 2 },
    { label: "Belum", skor: 1 },
  ],

  // --- Pernyataan tentang perasaan murid (untuk setiap guru yang diceritakan) ---
  // {guru} akan diganti dengan nama guru. "aspek" adalah nama singkat untuk rekap.
  pernyataan: [
    { id: "p1", aspek: "Senang belajar", teks: "Aku senang belajar bersama {guru}." },
    { id: "p2", aspek: "Mudah paham", teks: "Aku mudah paham kalau {guru} menjelaskan." },
    { id: "p3", aspek: "Berani bertanya", teks: "Aku berani bertanya kepada {guru}." },
    { id: "p4", aspek: "Merasa dibantu", teks: "Aku merasa dibantu {guru} saat aku belum bisa." },
    { id: "p5", aspek: "Jadi semangat", teks: "Aku jadi semangat belajar di kelas {guru}." },
    { id: "p6", aspek: "Nyaman di kelas", teks: "Aku merasa nyaman dan aman di kelas {guru}." },
    { id: "p7", aspek: "Belajar adab", teks: "Aku belajar adab yang baik dari {guru}." },
  ],

  // --- Alasan memilih guru favorit (ikon: bintang, hati, lampu, piala, tangan) ---
  alasanFavorit: [
    { teks: "Cara mengajarnya seru", ikon: "bintang" },
    { teks: "Sabar dan baik hati", ikon: "hati" },
    { teks: "Penjelasannya mudah dipahami", ikon: "lampu" },
    { teks: "Suka memberi semangat", ikon: "piala" },
    { teks: "Sayang kepada semua murid", ikon: "tangan" },
  ],

  // --- Pesan untuk guru (satu klik tambahan per guru) ---
  // Sengaja dikosongkan supaya pengisian cepat. Untuk memunculkan lagi, isi misalnya:
  // ["Terima kasih sudah mengajariku", "Terima kasih sudah sabar",
  //  "Aku senang belajar bersamamu", "Semangat terus mengajar"]
  pesanUntukGuru: [],
};
