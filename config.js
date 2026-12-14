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
  // Jawaban langsung dikirim ke Google Form. Selama formResponseUrl kosong,
  // tombol Kirim akan menampilkan pesan "Belum terkirim".
  // Isi memakai alamat dan kode "entry" dari Google Form yang dibuat oleh
  // skrip google-form/buat-form.gs (lihat README).
  // Alamat resmi untuk murid. Di alamat lain (misalnya halaman pratinjau),
  // jawaban tidak dikirim dan muncul pesan untuk membuka alamat ini.
  alamatResmi: "https://sdislamtahfizhcahayaquran.github.io/kuesioner-akademik/",

  googleForm: {
    formResponseUrl: "https://docs.google.com/forms/d/e/1FAIpQLSeFwHwVvNebwQ0MPpaxlsRH5SsmeJ2hsxqWqshNXPVk1mgaBw/formResponse",
    entry: {
      idPengisian: "entry.1433767209",
      tahunAjaran: "entry.1645888022",
      semester: "entry.910577843",
      kelas: "entry.1433356935",
      guruFavorit: "entry.1504676116",
      alasanFavorit: "entry.2036648075",
      guruDinilai: "entry.2078732058",
      rombel: "entry.862582357",
      p1: "entry.1385833690", p2: "entry.138197270", p3: "entry.541901070", p4: "entry.1483855461", p5: "entry.1279521241", p6: "entry.1002052805", p7: "entry.1542057525",
    },
  },

  // --- Guru per level kelas ---
  // Layar pertama: murid memilih kelas (tombolnya dari kunci "1" sampai "6" di bawah).
  // walas: wali kelas di level itu. Murid memilih wali kelasnya sendiri, lalu menjawab 7 pernyataan.
  //        Kalau level itu hanya punya satu wali kelas, layar pilih wali kelas dilewati.
  // guru : guru lain yang mengajar di level itu (wali kelas di atas otomatis ikut).
  //        Data dari CQlass (penugasan guru semester 1, hanya guru berstatus AKTIF), termasuk guru tahfizh.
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

  // --- Nama panggilan dan avatar (dari Avatar Walas SDCQ dan Avatar Guru Tahfizh, versi Chibi) ---
  // Yang tampil ke murid adalah nama panggilan. Yang tercatat di Sheet tetap nama lengkap.
  // Guru yang tidak ada di sini tampil dengan nama tanpa gelar dan lingkaran inisial.
  profilGuru: {
    "Abdurrokhman, M.Pd.": { panggilan: "Ust. Abdurrohman", foto: "avatar/abdurrokhman.webp", kepala: "avatar/abdurrokhman-kepala.webp" },
    "Adek Afrisilia, S.Hum.": { panggilan: "Ms. Adek", foto: "avatar/adek-afrisilia.webp", kepala: "avatar/adek-afrisilia-kepala.webp" },
    "Aghista Putri Amelia, S.Pd.": { panggilan: "Ms. Aghista", foto: "avatar/aghista-putri-amelia.webp", kepala: "avatar/aghista-putri-amelia-kepala.webp" },
    "Agung Efendi": { panggilan: "Ust. Agung", foto: "avatar/agung-efendi.webp", kepala: "avatar/agung-efendi-kepala.webp" },
    "Ai Hilma Nurjamilah": { panggilan: "Ustz. Ai Hilma", foto: "avatar/ai-hilma-nurjamilah.webp", kepala: "avatar/ai-hilma-nurjamilah-kepala.webp" },
    "Aisyah Lathifah": { panggilan: "Ustz. Aisyah", foto: "avatar/aisyah-lathifah.webp", kepala: "avatar/aisyah-lathifah-kepala.webp" },
    "Ali Rahmatan Lil Alamin, S.Pd.": { panggilan: "Ust. Ali Rahmatan", foto: "avatar/ali-rahmatan-lil-alamin.webp", kepala: "avatar/ali-rahmatan-lil-alamin-kepala.webp" },
    "Aniquzzharati": { panggilan: "Ustzh. Aniq", foto: "avatar/aniquzzharati.webp", kepala: "avatar/aniquzzharati-kepala.webp" },
    "Arif Hidayat": { panggilan: "Ust. Arif", foto: "avatar/arif-hidayat.webp", kepala: "avatar/arif-hidayat-kepala.webp" },
    "Aryobimo Rayana Zidna Fann": { panggilan: "Ust. Aryobimo", foto: "avatar/aryobimo-rayana-zidna-fann.webp", kepala: "avatar/aryobimo-rayana-zidna-fann-kepala.webp" },
    "Azizah, S.Pd.": { panggilan: "Ustz. Azizah", foto: "avatar/azizah.webp", kepala: "avatar/azizah-kepala.webp" },
    "Muhamad Azmi Mujahid Hasan": { panggilan: "Ust. Azmi", foto: "avatar/muhamad-azmi-mujahid-hasan.webp", kepala: "avatar/muhamad-azmi-mujahid-hasan-kepala.webp" },
    "Baharuddin, S.Pd.": { panggilan: "Ust. Baharudin", foto: "avatar/baharuddin.webp", kepala: "avatar/baharuddin-kepala.webp" },
    "M. Dafa Yusya": { panggilan: "Ust. Dafa", foto: "avatar/m-dafa-yusya.webp", kepala: "avatar/m-dafa-yusya-kepala.webp" },
    "Desyifa Fauziah, S.Kom.": { panggilan: "Ms. Desyifa", foto: "avatar/desyifa-fauziah.webp", kepala: "avatar/desyifa-fauziah-kepala.webp" },
    "Devita Irmayani, S.Pd.": { panggilan: "Ms. Devita", foto: "avatar/devita-irmayani.webp", kepala: "avatar/devita-irmayani-kepala.webp" },
    "Dianita Priliasari, S.Pd.": { panggilan: "Ms. Dianita", foto: "avatar/dianita-priliasari.webp", kepala: "avatar/dianita-priliasari-kepala.webp" },
    "Dila Nur Azizah, S.Pd.": { panggilan: "Ms. Dila", foto: "avatar/dila-nur-azizah.webp", kepala: "avatar/dila-nur-azizah-kepala.webp" },
    "Dimas Hudda Satriani, S.Pd.": { panggilan: "Mr. Dimas", foto: "avatar/dimas-hudda-satriani.webp", kepala: "avatar/dimas-hudda-satriani-kepala.webp" },
    "Dina Anis Faizah": { panggilan: "Ustz. Dina", foto: "avatar/dina-anis-faizah.webp", kepala: "avatar/dina-anis-faizah-kepala.webp" },
    "M. Faris Aufarinsan, Lc": { panggilan: "Ust. Fariz", foto: "avatar/m-faris-aufarinsan.webp", kepala: "avatar/m-faris-aufarinsan-kepala.webp" },
    "Faruq Ibrahim, S.Pd.": { panggilan: "Ust. Faruq", foto: "avatar/faruq-ibrahim.webp", kepala: "avatar/faruq-ibrahim-kepala.webp" },
    "Fatih Raihan, S.Pd.": { panggilan: "Ust. Fatih", foto: "avatar/fatih-raihan.webp", kepala: "avatar/fatih-raihan-kepala.webp" },
    "Hafizh Maulana S., S.Sos": { panggilan: "Ust. Hafizh", foto: "avatar/hafizh-maulana-s.webp", kepala: "avatar/hafizh-maulana-s-kepala.webp" },
    "Hasan Nurrohman": { panggilan: "Ust. Hasan", foto: "avatar/hasan-nurrohman.webp", kepala: "avatar/hasan-nurrohman-kepala.webp" },
    "Hasna": { panggilan: "Ustz. Hasna", foto: "avatar/hasna.webp", kepala: "avatar/hasna-kepala.webp" },
    "Muhammad Ilham, M.Pd.": { panggilan: "Ust. Ilham", foto: "avatar/muhammad-ilham.webp", kepala: "avatar/muhammad-ilham-kepala.webp" },
    "Karina Vega Irawan, S.Pd.": { panggilan: "Ms. Karina", foto: "avatar/karina-vega-irawan.webp", kepala: "avatar/karina-vega-irawan-kepala.webp" },
    "M. Luthfi Taufiqurrahman, S.H": { panggilan: "Mr. Luthfi", foto: "avatar/m-luthfi-taufiqurrahman.webp", kepala: "avatar/m-luthfi-taufiqurrahman-kepala.webp" },
    "Malika Luthfi Azzahra": { panggilan: "Ustz. Malika", foto: "avatar/malika-luthfi-azzahra.webp", kepala: "avatar/malika-luthfi-azzahra-kepala.webp" },
    "Mulya Widianti, S.Hum": { panggilan: "Ms. Mulya", foto: "avatar/mulya-widianti.webp", kepala: "avatar/mulya-widianti-kepala.webp" },
    "Muna Hanifah": { panggilan: "Ustz. Muna", foto: "avatar/muna-hanifah.webp", kepala: "avatar/muna-hanifah-kepala.webp" },
    "Najwa Azka Khairani, S.Pd.": { panggilan: "Ms. Najwa", foto: "avatar/najwa-azka-khairani.webp", kepala: "avatar/najwa-azka-khairani-kepala.webp" },
    "Nata Dian Pahira": { panggilan: "Ustz. Nata", foto: "avatar/nata-dian-pahira.webp", kepala: "avatar/nata-dian-pahira-kepala.webp" },
    "Ahmad Naufal Ekasukma, S.Ag.": { panggilan: "Ust. Naufal", foto: "avatar/ahmad-naufal-ekasukma.webp", kepala: "avatar/ahmad-naufal-ekasukma-kepala.webp" },
    "Naufal Fikri Mahdi": { panggilan: "Ust. Naufal", foto: "avatar/naufal-fikri-mahdi.webp", kepala: "avatar/naufal-fikri-mahdi-kepala.webp" },
    "Nazwa Natasya Rukmana": { panggilan: "Ustz. Nazwa", foto: "avatar/nazwa-natasya-rukmana.webp", kepala: "avatar/nazwa-natasya-rukmana-kepala.webp" },
    "Qeis Ann Ubaydilla": { panggilan: "Ust. Qeis", foto: "avatar/qeis-ann-ubaydilla.webp", kepala: "avatar/qeis-ann-ubaydilla-kepala.webp" },
    "M. Rifqi Qowi Barru Nasution": { panggilan: "Ust. Qowi", foto: "avatar/m-rifqi-qowi-barru-nasution.webp", kepala: "avatar/m-rifqi-qowi-barru-nasution-kepala.webp" },
    "Riska Aiman": { panggilan: "Ustz. Riska", foto: "avatar/riska-aiman.webp", kepala: "avatar/riska-aiman-kepala.webp" },
    "Muhammad Sa'ad Salim, S.Sos.": { panggilan: "Ust. Saad", foto: "avatar/muhammad-sa-ad-salim.webp", kepala: "avatar/muhammad-sa-ad-salim-kepala.webp" },
    "Salma Khoirunisa, S.Pd.": { panggilan: "Ms. Salma", foto: "avatar/salma-khoirunisa.webp", kepala: "avatar/salma-khoirunisa-kepala.webp" },
    "Muhamad Syifaul Wada": { panggilan: "Ust. Syifaul", foto: "avatar/muhamad-syifaul-wada.webp", kepala: "avatar/muhamad-syifaul-wada-kepala.webp" },
    "Vanessa Vivanda Pattipeilohy": { panggilan: "Ustz. Vanessa", foto: "avatar/vanessa-vivanda-pattipeilohy.webp", kepala: "avatar/vanessa-vivanda-pattipeilohy-kepala.webp" },
    "Yazid Abdurrohman, S.Pd.": { panggilan: "Ust. Yazid", foto: "avatar/yazid-abdurrohman.webp", kepala: "avatar/yazid-abdurrohman-kepala.webp" },
    "Zeni Hardiyanita, S.Pd.": { panggilan: "Ms. Zeni", foto: "avatar/zeni-hardiyanita.webp", kepala: "avatar/zeni-hardiyanita-kepala.webp" },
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
