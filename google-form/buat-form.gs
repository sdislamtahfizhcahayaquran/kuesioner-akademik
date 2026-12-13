/**
 * Pembuat Google Form + Google Sheet untuk Kuesioner Guruku.
 *
 * Cara pakai (sekali saja):
 * 1. Buka https://script.google.com, klik "Proyek baru".
 * 2. Hapus isi editor, tempel seluruh isi file ini, lalu simpan.
 * 3. Pilih fungsi "buatForm" di atas, lalu klik "Jalankan".
 *    Google akan meminta izin. Izin ini hanya untuk membuat Form dan Sheet di Drive kamu.
 * 4. Buka "Log eksekusi" di bawah. Salin LINK FORM dan LINK SHEET yang tertulis di sana.
 *
 * Form ini tidak diisi langsung oleh murid. Murid mengisi halaman kuesioner,
 * lalu halaman itu yang mengirim jawabannya ke Form ini.
 * Jangan mengubah urutan atau judul pertanyaan di Form setelah dibuat.
 */

var JUDUL_KOLOM = [
  'ID Pengisian',
  'Tahun Ajaran',
  'Semester',
  'Kelas',
  'Guru Favorit',
  'Alasan Favorit',
  'Guru Dinilai',
  'Q1 Tepat waktu',
  'Q2 Penjelasan jelas',
  'Q3 Sabar',
  'Q4 Lembut dan sopan',
  'Q5 Adil',
  'Q6 Menyenangkan',
  'Q7 Teladan adab',
  'Q8 Memberi semangat'
];

var KUNCI_CONFIG = [
  'idPengisian', 'tahunAjaran', 'semester', 'kelas', 'guruFavorit', 'alasanFavorit', 'guruDinilai',
  'q1', 'q2', 'q3', 'q4', 'q5', 'q6', 'q7', 'q8'
];

function buatForm() {
  var form = FormApp.create('Kuesioner Guruku (jawaban)');
  form.setDescription('Penyimpan jawaban Kuesioner Guruku. Murid mengisi lewat halaman kuesioner, bukan lewat Form ini. Skor: Selalu 4, Sering 3, Kadang-kadang 2, Tidak pernah 1.');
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

  var ss = SpreadsheetApp.create('Hasil Kuesioner Guruku');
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
    resp.withItemResponse(it.asTextItem().createResponse('x'));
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
