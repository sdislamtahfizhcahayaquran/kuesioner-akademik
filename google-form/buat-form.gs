/**
 * Pembuat Google Form + Google Sheet untuk Cerita Kelasku.
 *
 * Cara pakai (sekali saja):
 * 1. Buka https://script.google.com, klik "Proyek baru".
 * 2. Hapus isi editor, tempel seluruh isi file ini, lalu simpan.
 * 3. Pilih fungsi "buatForm" di atas, lalu klik "Jalankan".
 *    Google akan meminta izin. Izin ini hanya untuk membuat Form dan Sheet di Drive kamu.
 * 4. Buka "Log eksekusi" di bawah. Salin LINK FORM dan LINK SHEET yang tertulis di sana.
 *
 * PENTING: jangan dijalankan lagi setelah berhasil. Setiap kali dijalankan,
 * skrip ini membuat Form dan Sheet BARU yang tidak dipakai halaman Cerita Kelasku.
 *
 * Form ini tidak diisi langsung oleh murid. Murid mengisi halaman Cerita Kelasku,
 * lalu halaman itu yang mengirim jawabannya ke Form ini.
 * Jangan mengubah urutan atau judul pertanyaan di Form setelah dibuat.
 */

var JUDUL_KOLOM = [
  'ID Pengisian',
  'Tahun Ajaran',
  'Semester',
  'Kelas',
  'Guru Hebat Pilihan',
  'Alasan Memilih',
  'Wali Kelas Dipilih',
  'Rombel',
  'P1 Senang belajar',
  'P2 Mudah paham',
  'P3 Berani bertanya',
  'P4 Merasa dibantu',
  'P5 Jadi semangat',
  'P6 Nyaman di kelas',
  'P7 Belajar adab'
];

var KUNCI_CONFIG = [
  'idPengisian', 'tahunAjaran', 'semester', 'kelas', 'guruFavorit', 'alasanFavorit', 'guruDinilai', 'rombel',
  'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7'
];

function buatForm() {
  var form = FormApp.create('Cerita Kelasku (jawaban)');
  form.setDescription('Penyimpan jawaban Cerita Kelasku. Murid mengisi lewat halaman Cerita Kelasku, bukan lewat Form ini. Skor jawaban: Iya banget 4, Iya 3, Kadang-kadang 2, Belum 1.');
  form.setCollectEmail(false);
  form.setLimitOneResponsePerUser(false);
  form.setAllowResponseEdits(false);
  form.setShowLinkToRespondAgain(false);
  form.setProgressBar(false);
  try {
    // Untuk akun Google Workspace sekolah: izinkan pengisian tanpa login.
    form.setRequireLogin(false);
  } catch (e) {
    // Akun Gmail biasa tidak punya pengaturan ini, dan memang tidak perlu.
  }

  var items = JUDUL_KOLOM.map(function (judul) {
    return form.addTextItem().setTitle(judul);
  });

  var ss = SpreadsheetApp.create('Hasil Cerita Kelasku');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());
  SpreadsheetApp.flush();
  Utilities.sleep(2000);

  ss = SpreadsheetApp.openById(ss.getId());
  ss.getSheets().forEach(function (sh) {
    if (sh.getFormUrl()) {
      sh.setName('Jawaban');
    } else if (ss.getSheets().length > 1) {
      ss.deleteSheet(sh);
    }
  });

  // Ambil kode "entry" tiap pertanyaan dari tautan isian otomatis.
  var resp = form.createResponse();
  items.forEach(function (it) {
    resp.withItemResponse(it.createResponse('x'));
  });
  var prefill = resp.toPrefilledUrl();
  var kode = prefill.match(/entry\.\d+/g) || [];
  var entry = {};
  KUNCI_CONFIG.forEach(function (k, i) { entry[k] = kode[i] || ''; });

  Logger.log('LINK FORM  : ' + form.getPublishedUrl());
  Logger.log('LINK SHEET : ' + ss.getUrl());
  Logger.log('Kirim dua link di atas ke Claude. Bagian di bawah ini hanya cadangan untuk config.js:');
  Logger.log('formResponseUrl: "' + form.getPublishedUrl().replace(/\/viewform.*$/, '/formResponse') + '"');
  Logger.log('entry: ' + JSON.stringify(entry, null, 2));
}
