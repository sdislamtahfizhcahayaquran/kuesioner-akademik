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

  // --- Daftar kelas ---
  daftarKelas: ["1", "2", "3", "4", "5", "6"],

  // --- Guru yang diceritakan murid, per kelas ---
  // Setelah murid memilih kelasnya, kuesioner langsung menampilkan guru-guru ini
  // satu per satu (urut dari atas). Murid tidak perlu memilih guru.
  // Boleh ditambah foto: { nama: "Ustadzah Aisyah", peran: "Wali kelas", foto: "foto/aisyah.jpg" }
  guruPerKelas: {
    "1": [{ nama: "Walas Kelas 1", peran: "Wali kelas" }, { nama: "Partner Kelas 1", peran: "Guru partner" }],
    "2": [{ nama: "Walas Kelas 2", peran: "Wali kelas" }, { nama: "Partner Kelas 2", peran: "Guru partner" }],
    "3": [{ nama: "Walas Kelas 3", peran: "Wali kelas" }, { nama: "Partner Kelas 3", peran: "Guru partner" }],
    "4": [{ nama: "Walas Kelas 4", peran: "Wali kelas" }, { nama: "Partner Kelas 4", peran: "Guru partner" }],
    "5": [{ nama: "Walas Kelas 5", peran: "Wali kelas" }, { nama: "Partner Kelas 5", peran: "Guru partner" }],
    "6": [{ nama: "Walas Kelas 6", peran: "Wali kelas" }, { nama: "Partner Kelas 6", peran: "Guru partner" }],
  },

  // --- Pilihan guru favorit (di akhir kuesioner) ---
  // Biarkan kosong [] untuk memakai semua guru di guruPerKelas.
  // Isi kalau guru favorit boleh dipilih dari semua guru sekolah (guru Qur'an, mapel, dll.).
  daftarGuru: [],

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

  // --- Pesan untuk guru (dipilih, tidak diketik). Murid boleh melewati. ---
  pesanUntukGuru: [
    "Terima kasih sudah mengajariku",
    "Terima kasih sudah sabar",
    "Aku senang belajar bersamamu",
    "Semangat terus mengajar",
  ],
};
