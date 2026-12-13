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
  // guru : guru lain yang mengajar di level itu (wali kelas di atas otomatis ikut).
  //        Data dari CQlass (penugasan guru semester 1); guru tahfizh belum dimasukkan.
  // Nama yang tampil ke murid tanpa gelar (bagian setelah koma tidak ditampilkan).
  // Boleh ditambah foto: { nama: "Ustadzah Aisyah", rombel: "1A Banat", foto: "foto/aisyah.jpg" }
  perKelas: {
    "1": {
      walas: [
        { nama: "Adek Afrisilia, S.Hum.", rombel: "1A Banat" },
        { nama: "Muhammad Ilham, M.Pd.", rombel: "1A Banin" },
        { nama: "Desyifa Fauziah, S.Kom.", rombel: "1B Banat" },
        { nama: "Dimas Hudda Satriani, S.Pd.", rombel: "1B Banin" },
      ],
      guru: [
        "Aisyah Lathifah",
        "Baharuddin, S.Pd.",
        "Muhamad Syifaul Wada",
        "Nazwa Natasya Rukmana",
        "Qeis Ann Ubaydilla",
        "Vanessa Vivanda Pattipeilohy",
      ],
    },
    "2": {
      walas: [
        { nama: "Mulya Widianti, S.Hum", rombel: "2A Banat" },
        { nama: "Hafizh Maulana S., S.Sos", rombel: "2A Banin" },
        { nama: "Devita Irmayani, S.Pd.", rombel: "2B Banat" },
        { nama: "M. Faris Aufarinsan, Lc", rombel: "2B Banin" },
      ],
      guru: [
        "Ai Hilma Nurjamilah",
        "Aryobimo Rayana Zidna Fann",
        "Hasan Nurrohman",
        "M. Dafa Yusya",
        "Malika Luthfi Azzahra",
        "Muna Hanifah",
        "Naufal Fikri Mahdi",
      ],
    },
    "3": {
      walas: [
        { nama: "Karina Vega Irawan, S.Pd.", rombel: "3A Banat" },
        { nama: "Yazid Abdurrohman, S.Pd.", rombel: "3A Banin" },
        { nama: "Najwa Azka Khairani, S.Pd.", rombel: "3B Banat" },
        { nama: "Faruq Ibrahim, S.Pd.", rombel: "3B Banin" },
      ],
      guru: [
        "Agung Efendi",
        "Ali Rahmatan Lil Alamin, S.Pd.",
        "Aniquzzharati",
        "Aryobimo Rayana Zidna Fann",
        "Fika Hilman",
        "Hasna",
        "Riska Aiman",
      ],
    },
    "4": {
      walas: [
        { nama: "Dianita Priliasari, S.Pd.", rombel: "4A Banat" },
        { nama: "M. Luthfi Taufiqurrahman, S.H", rombel: "4A Banin" },
        { nama: "Salma Khoirunisa, S.Pd.", rombel: "4B Banat" },
        { nama: "Arif Hidayat", rombel: "4B Banin" },
      ],
      guru: [
        "Aghista Putri Amelia, S.Pd.",
        "Agung Efendi",
        "Aisyah Lathifah",
        "Ali Rahmatan Lil Alamin, S.Pd.",
        "Aniquzzharati",
        "Aryobimo Rayana Zidna Fann",
        "Azizah, S.Pd.",
        "Baharuddin, S.Pd.",
        "Dina Anis Faizah",
        "Fatih Raihan, S.Pd.",
        "Hasna",
        "M. Rifqi Qowi Barru Nasution",
        "Muhamad Azmi Mujahid Hasan",
        "Muhamad Syifaul Wada",
        "Nata Dian Pahira",
        "Riska Aiman",
        "Vanessa Vivanda Pattipeilohy",
        "Zeni Hardiyanita, S.Pd.",
      ],
    },
    "5": {
      walas: [
        { nama: "Aghista Putri Amelia, S.Pd.", rombel: "5A Banat" },
        { nama: "Ahmad Naufal Ekasukma, S.Ag.", rombel: "5A Banin" },
        { nama: "Zeni Hardiyanita, S.Pd.", rombel: "5B Banat" },
        { nama: "Muhammad Sa'ad Salim, S.Sos.", rombel: "5B Banin" },
      ],
      guru: [
        "Azizah, S.Pd.",
        "Dina Anis Faizah",
        "Fatih Raihan, S.Pd.",
        "M. Luthfi Taufiqurrahman, S.H",
        "M. Rifqi Qowi Barru Nasution",
        "Muhamad Azmi Mujahid Hasan",
        "Nata Dian Pahira",
        "Salma Khoirunisa, S.Pd.",
      ],
    },
    "6": {
      walas: [
        { nama: "Dila Nur Azizah, S.Pd.", rombel: "6 Banat" },
        { nama: "Abdurrokhman, M.Pd.", rombel: "6 Banin" },
      ],
      guru: [
        "Ai Hilma Nurjamilah",
        "Hasan Nurrohman",
        "M. Dafa Yusya",
        "Malika Luthfi Azzahra",
        "Muna Hanifah",
        "Naufal Fikri Mahdi",
        "Nazwa Natasya Rukmana",
        "Qeis Ann Ubaydilla",
      ],
    },
  },

  // Pilihan "guru hebatmu" di akhir:
  //   "level" = hanya guru yang mengajar di level kelas murid (bawaan)
  //   "semua" = semua guru di semua level
  favoritDari: "level",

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
