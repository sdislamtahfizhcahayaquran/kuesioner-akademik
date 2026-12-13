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
      peranGuru: "",
      p1: "", p2: "", p3: "", p4: "", p5: "", p6: "", p7: "",
      pesan: "",
    },
  },

  // --- Wali kelas tiap kelas/rombel ---
  // Tombol kelas di layar pertama diambil dari nama-nama di sini (boleh "4A", "4B", dst.).
  // Setelah murid memilih kelasnya, wali kelasnya langsung muncul. Murid tidak perlu memilih guru.
  // Boleh ditambah foto: { nama: "Ustadzah Aisyah", peran: "Wali kelas", foto: "foto/aisyah.jpg" }
  // Kalau nanti ingin guru partner ikut diceritakan, tambahkan guru kedua di kelas itu.
  guruPerKelas: {
    "1": [{ nama: "Walas Kelas 1", peran: "Wali kelas" }],
    "2": [{ nama: "Walas Kelas 2", peran: "Wali kelas" }],
    "3": [{ nama: "Walas Kelas 3", peran: "Wali kelas" }],
    "4": [{ nama: "Walas Kelas 4", peran: "Wali kelas" }],
    "5": [{ nama: "Walas Kelas 5", peran: "Wali kelas" }],
    "6": [{ nama: "Walas Kelas 6", peran: "Wali kelas" }],
  },

  // --- Pilihan guru favorit (di akhir kuesioner) ---
  // Semua guru sekolah: wali kelas, guru partner, guru Qur'an, guru mapel.
  // Kalau dikosongkan [], yang muncul hanya guru di guruPerKelas.
  daftarGuru: [
    "Walas Kelas 1", "Walas Kelas 2", "Walas Kelas 3", "Walas Kelas 4", "Walas Kelas 5", "Walas Kelas 6",
    "Guru Partner A", "Guru Partner B", "Guru Qur'an A", "Guru Qur'an B", "Guru Mapel A", "Guru Mapel B",
  ],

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
