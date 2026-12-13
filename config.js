// ============================================================
//  PENGATURAN KUESIONER
//  File ini boleh diubah sendiri tanpa menyentuh file lain.
// ============================================================

window.KUESIONER_CONFIG = {
  namaSekolah: "SD Islam Tahfizh Cahaya Qur'an",
  judul: "Kuesioner Guruku",
  tahunAjaran: "2026/2027",
  semester: "Semester 1",

  // --- Penyimpanan jawaban: Google Form ---
  // Biarkan formResponseUrl kosong untuk "mode uji coba": jawaban hanya
  // disimpan di perangkat ini (tidak terkirim ke mana pun).
  // Isi bagian ini memakai alamat dan kode "entry" dari Google Form
  // yang dibuat oleh skrip google-form/buat-form.gs (lihat README).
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
      q1: "", q2: "", q3: "", q4: "",
      q5: "", q6: "", q7: "", q8: "",
    },
  },

  // --- Daftar kelas ---
  daftarKelas: ["1", "2", "3", "4", "5", "6"],

  // --- Daftar guru ---
  // Ganti dengan nama guru yang sebenarnya. Satu nama per baris.
  daftarGuru: [
    "Guru A",
    "Guru B",
    "Guru C",
    "Guru D",
    "Guru E",
  ],

  // --- Pilihan jawaban untuk penilaian guru (skor 4 sampai 1) ---
  skala: [
    { label: "Selalu", skor: 4 },
    { label: "Sering", skor: 3 },
    { label: "Kadang-kadang", skor: 2 },
    { label: "Tidak pernah", skor: 1 },
  ],

  // --- Pertanyaan mutu guru (dijawab untuk setiap guru yang dinilai) ---
  // "aspek" adalah nama singkat yang tampil di halaman hasil.
  pertanyaan: [
    { id: "q1", aspek: "Tepat waktu", teks: "Guru datang ke kelas tepat waktu." },
    { id: "q2", aspek: "Penjelasan jelas", teks: "Guru menjelaskan pelajaran dengan jelas, aku mudah paham." },
    { id: "q3", aspek: "Sabar", teks: "Guru sabar saat aku belum bisa." },
    { id: "q4", aspek: "Lembut dan sopan", teks: "Guru berbicara dengan lembut dan sopan." },
    { id: "q5", aspek: "Adil", teks: "Guru adil kepada semua murid." },
    { id: "q6", aspek: "Menyenangkan", teks: "Belajar bersama guru ini menyenangkan." },
    { id: "q7", aspek: "Teladan adab", teks: "Guru memberi contoh adab yang baik." },
    { id: "q8", aspek: "Memberi semangat", teks: "Guru memberi semangat dan pujian saat aku berusaha." },
  ],

  // --- Alasan memilih guru favorit ---
  alasanFavorit: [
    "Cara mengajarnya seru",
    "Sabar dan baik hati",
    "Penjelasannya mudah dipahami",
    "Suka memberi semangat dan pujian",
    "Adil kepada semua murid",
    "Alasan lain",
  ],
};
