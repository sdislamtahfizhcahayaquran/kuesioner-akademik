(function () {
  "use strict";

  var C = window.KUESIONER_CONFIG;
  var GF = C.googleForm || {};

  // ================= GAMBAR (SVG buatan sendiri, bukan emoji) =================
  var WARNA_JAWABAN = [
    { isi: "#ffd66b", garis: "#e0b23e", latar: "#fff4cf" },
    { isi: "#9be3b4", garis: "#5fbf86", latar: "#e2f8ea" },
    { isi: "#b9d7ff", garis: "#7eaee8", latar: "#e6f0ff" },
    { isi: "#f7c1d9", garis: "#de8fb3", latar: "#fde8f1" },
  ];
  var WARNA_KARTU = [
    ["#ffe3ef", "#f5b5cf"], ["#e3f4ff", "#a9d3f5"], ["#fff3cc", "#f0d27a"],
    ["#dff8ec", "#9ddcbd"], ["#efe9ff", "#c2b5f5"], ["#ffe8dc", "#f5bc9c"],
  ];
  var WARNA_AVATAR = ["#ff8fb8", "#7c6cf2", "#3fb8a0", "#ffa94d", "#5aa9f0", "#e07ad8"];

  function wajah(tingkat, w) {
    var gelap = "#4a3b5c";
    var mata, mulut, pipi = "";
    if (tingkat === 4) {
      mata = '<path d="M28 44 q7 -10 14 0" /><path d="M58 44 q7 -10 14 0" />';
      mulut = '<path d="M30 60 q20 26 40 0 z" fill="#8a3b4b" stroke="none"/><path d="M38 67 q12 9 24 0" fill="#ff8fa3" stroke="none"/>';
    } else if (tingkat === 3) {
      mata = '<circle cx="36" cy="42" r="5.5" fill="' + gelap + '" stroke="none"/><circle cx="64" cy="42" r="5.5" fill="' + gelap + '" stroke="none"/>';
      mulut = '<path d="M34 62 q16 15 32 0" />';
    } else if (tingkat === 2) {
      mata = '<circle cx="36" cy="43" r="5.5" fill="' + gelap + '" stroke="none"/><circle cx="64" cy="43" r="5.5" fill="' + gelap + '" stroke="none"/>';
      mulut = '<path d="M37 66 q13 -4 26 0" />';
    } else {
      mata = '<circle cx="36" cy="44" r="5.5" fill="' + gelap + '" stroke="none"/><circle cx="64" cy="44" r="5.5" fill="' + gelap + '" stroke="none"/>' +
        '<path d="M28 33 l12 3" /><path d="M72 33 l-12 3" />';
      mulut = '<path d="M38 70 q12 -9 24 0" />';
    }
    if (tingkat >= 3) {
      pipi = '<ellipse cx="24" cy="57" rx="7" ry="4.5" fill="#ff8fa3" opacity=".55" stroke="none"/><ellipse cx="76" cy="57" rx="7" ry="4.5" fill="#ff8fa3" opacity=".55" stroke="none"/>';
    }
    return '<svg viewBox="0 0 100 100" aria-hidden="true">' +
      '<circle cx="50" cy="52" r="44" fill="' + w.garis + '"/>' +
      '<circle cx="50" cy="48" r="44" fill="' + w.isi + '"/>' +
      '<ellipse cx="34" cy="22" rx="12" ry="6" fill="#fff" opacity=".45" transform="rotate(-20 34 22)"/>' +
      '<g fill="none" stroke="' + gelap + '" stroke-width="5" stroke-linecap="round">' + mata + mulut + "</g>" + pipi + "</svg>";
  }

  var IKON = {
    suara: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4V5z" fill="currentColor"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/></svg>',
    kembali: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>',
    main: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/></svg>',
    tambah: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    centang: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7"/></svg>',
    bintang: '<svg viewBox="0 0 24 24"><path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9z" fill="#ffc93c" stroke="#e8a817" stroke-width="1.2" stroke-linejoin="round"/></svg>',
    hati: '<svg viewBox="0 0 24 24"><path d="M12 20.5s-8-4.8-8-10.6A4.4 4.4 0 0 1 12 7.3a4.4 4.4 0 0 1 8 2.6c0 5.8-8 10.6-8 10.6z" fill="#ff7aa8" stroke="#e5528a" stroke-width="1.2"/></svg>',
    lampu: '<svg viewBox="0 0 24 24"><path d="M12 2.5a6.5 6.5 0 0 0-3.8 11.8c.5.4.8 1 .8 1.6V17h6v-1.1c0-.6.3-1.2.8-1.6A6.5 6.5 0 0 0 12 2.5z" fill="#ffd66b" stroke="#e0b23e" stroke-width="1.2"/><rect x="9" y="18" width="6" height="3" rx="1.2" fill="#a99fd6"/></svg>',
    piala: '<svg viewBox="0 0 24 24"><path d="M7 3h10v5a5 5 0 0 1-10 0z" fill="#ffc93c" stroke="#e8a817" stroke-width="1.2"/><path d="M7 5H4v1.5A3.5 3.5 0 0 0 7.5 10M17 5h3v1.5A3.5 3.5 0 0 1 16.5 10" fill="none" stroke="#e8a817" stroke-width="1.6"/><path d="M10.5 13h3v3.5h-3z" fill="#e8a817"/><rect x="7.5" y="16.5" width="9" height="3.5" rx="1.2" fill="#a99fd6"/></svg>',
    tangan: '<svg viewBox="0 0 24 24"><circle cx="8" cy="7" r="3.2" fill="#ffc7a6"/><circle cx="16" cy="7" r="3.2" fill="#ffc7a6"/><path d="M2.5 20c.4-4 2.6-6.5 5.5-6.5s5.1 2.5 5.5 6.5z" fill="#9cc9ff"/><path d="M10.5 20c.4-4 2.6-6.5 5.5-6.5s5.1 2.5 5.5 6.5z" fill="#ff8fb8"/></svg>',
    surat: '<svg viewBox="0 0 24 24"><rect x="2.5" y="5" width="19" height="14" rx="3" fill="#ffe3ef" stroke="#f5b5cf" stroke-width="1.4"/><path d="m3.5 7 8.5 6.5L20.5 7" fill="none" stroke="#e5528a" stroke-width="1.6" stroke-linecap="round"/></svg>',
  };

  function maskot() {
    return '<svg class="maskot" viewBox="0 0 200 200" aria-hidden="true">' +
      '<ellipse cx="100" cy="186" rx="52" ry="8" fill="#7c6cf2" opacity=".12"/>' +
      '<path d="M100 18 l20 42 46 6 -34 32 8 46 -40 -22 -40 22 8 -46 -34 -32 46 -6z" fill="#ffd66b" stroke="#e0b23e" stroke-width="7" stroke-linejoin="round"/>' +
      '<circle cx="86" cy="92" r="6" fill="#4a3b5c"/><circle cx="114" cy="92" r="6" fill="#4a3b5c"/>' +
      '<circle cx="88" cy="90" r="2" fill="#fff"/><circle cx="116" cy="90" r="2" fill="#fff"/>' +
      '<path d="M90 106 q10 10 20 0" fill="none" stroke="#4a3b5c" stroke-width="5" stroke-linecap="round"/>' +
      '<ellipse cx="74" cy="104" rx="7" ry="4.5" fill="#ff8fa3" opacity=".6"/><ellipse cx="126" cy="104" rx="7" ry="4.5" fill="#ff8fa3" opacity=".6"/>' +
      "</svg>";
  }

  // ================= DATA =================
  // profilGuru (config.js) menambahkan nama panggilan dan avatar untuk setiap nama lengkap
  function keObjek(g) {
    var o = typeof g === "string" ? { nama: g } : g, p = (C.profilGuru || {})[o.nama] || {}, h = {};
    Object.keys(p).forEach(function (k) { h[k] = p[k]; });
    Object.keys(o).forEach(function (k) { h[k] = o[k]; });
    return h;
  }
  var data, nomorSoal, idxGuru, sedangPindah = false, riwayat = [];

  function buatId() {
    var acak = (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : Math.random().toString(36).slice(2) + Date.now().toString(36);
    return acak.replace(/-/g, "").slice(0, 12).toUpperCase();
  }

  // daftar level kelas: kunci-kunci di perKelas ("1".."6")
  function daftarKelas() { return Object.keys(C.perKelas || {}); }
  function infoKelas() { return (C.perKelas || {})[data.kelas] || {}; }
  function walasKelas() { return (infoKelas().walas || []).map(keObjek); }
  function adaPesan() { return !!(C.pesanUntukGuru && C.pesanUntukGuru.length); }

  // guru yang diceritakan: wali kelas yang dipilih murid
  function guruKelas() { return data.walas ? [data.walas] : []; }

  // pilihan guru favorit:
  //   favoritDari "level" (bawaan): wali kelas dan guru yang mengajar di level ini
  //   favoritDari "semua": semua guru di semua level
  function pilihanFavorit() {
    var nama = [], hasil = [], sumber = walasKelas().concat((infoKelas().guru || []).map(keObjek));
    if (C.favoritDari === "semua") {
      sumber = [];
      Object.keys(C.perKelas || {}).forEach(function (k) {
        sumber = sumber.concat((C.perKelas[k].walas || []).map(keObjek), (C.perKelas[k].guru || []).map(keObjek));
      });
      sumber.sort(function (x, y) { return nm(x.nama).localeCompare(nm(y.nama)); });
    }
    sumber.forEach(function (g) {
      if (nama.indexOf(g.nama) < 0) { nama.push(g.nama); hasil.push(g); }
    });
    return hasil;
  }

  function mulaiBaru() {
    data = { id: buatId(), kelas: null, walas: null, favorit: null, alasan: null, cerita: [], terkirim: 0 };
    nomorSoal = 0; idxGuru = 0; riwayat = []; layarSekarang = null;
    tampil("sambut");
  }

  // ================= ALAT BANTU =================
  var layar = document.getElementById("layar");

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function inisial(nama) {
    var gelar = /^(ustadz|ustadzah|ustaz|ustazah|ust|pak|bu|bapak|ibu|mr|mrs|ms|miss|kak|bunda|ayah)\.?$/i;
    var kata = nama.split(/\s+/).filter(function (k) { return k && !gelar.test(k); });
    if (!kata.length) kata = nama.split(/\s+/);
    return (kata[0][0] + (kata[1] ? kata[1][0] : "")).toUpperCase();
  }

  function avatar(g, i, besar, kepala) {
    var gaya = besar ? "width:150px;height:150px;font-size:3.4rem;margin:0 auto 14px;" : "";
    var foto = kepala && g.kepala ? g.kepala : g.foto;
    if (foto) return '<div class="avatar ada-foto" style="' + gaya + '"><img src="' + esc(foto) + '" alt="" loading="lazy"></div>';
    return '<div class="avatar" style="' + gaya + "background:" + WARNA_AVATAR[i % WARNA_AVATAR.length] + '">' + esc(inisial(g.nama)) + "</div>";
  }

  function warnaKartu(i) {
    var w = WARNA_KARTU[i % WARNA_KARTU.length];
    return "--warna:" + w[0] + ";--bayang:" + w[1];
  }

  var teksBaca = "";
  function bacakan(teks) {
    if (!("speechSynthesis" in window) || !teks) return;
    speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(teks);
    u.lang = "id-ID";
    u.rate = 0.85;
    u.pitch = 1.15;
    var tombol = document.querySelector(".suara");
    if (tombol) {
      tombol.classList.add("bicara");
      u.onend = u.onerror = function () { tombol.classList.remove("bicara"); };
    }
    speechSynthesis.speak(u);
  }

  function tombolSuara(gaya) {
    return '<button type="button" class="suara" data-aksi="baca" aria-label="Dengarkan"' + (gaya ? ' style="' + gaya + '"' : "") + ">" + IKON.suara + "</button>";
  }

  function kepala(judulHtml, baca, kecil) {
    teksBaca = baca;
    return '<div class="kepala"><div style="flex:1"><h1 class="pertanyaan">' + judulHtml + "</h1>" +
      (kecil ? '<p class="kecil">' + esc(kecil) + "</p>" : "") + "</div>" + tombolSuara() + "</div>";
  }

  function tombolKembali() {
    return riwayat.length ? '<button type="button" class="kembali" data-aksi="kembali">' + IKON.kembali + "Kembali</button>" : "";
  }

  function setProgres(persen) {
    document.getElementById("isi").style.width = persen + "%";
    document.getElementById("bintang").style.left = persen + "%";
  }

  // progres di bagian cerita guru: 10% sampai 80%, dibagi rata untuk tiap guru
  function progresGuru(langkah) {
    var n = Math.max(1, guruKelas().length), per = 70 / n, total = C.pernyataan.length + (adaPesan() ? 2 : 1);
    return Math.round(10 + per * idxGuru + per * (langkah / total));
  }

  // nama yang tampil ke murid: tanpa gelar di belakang koma ("Adek Afrisilia, S.Hum." -> "Adek Afrisilia")
  // kalau ada nama panggilan di profilGuru (mis. "Ms. Adek"), itu yang dipakai
  function nm(nama) {
    var p = (C.profilGuru || {})[nama];
    return p && p.panggilan ? p.panggilan : String(nama).split(",")[0].trim();
  }
  function namaGuru(teks, nama) {
    return esc(teks).replace("{guru}", '<span class="nama-guru">' + esc(nm(nama)) + "</span>");
  }
  function teksPolos(teks, nama) { return teks.replace("{guru}", nm(nama)); }

  function guruSekarang() { return guruKelas()[idxGuru]; }
  function ceritaSekarang() {
    var g = guruSekarang();
    if (!data.cerita[idxGuru] || data.cerita[idxGuru].guru !== g.nama) {
      data.cerita[idxGuru] = { guru: g.nama, rombel: g.rombel || "", pesan: "" };
    }
    return data.cerita[idxGuru];
  }

  // ================= LAYAR =================
  var layarSekarang = null;
  var LAYAR = {};

  function tampil(nama, tanpaRiwayat) {
    if (layarSekarang && !tanpaRiwayat) {
      riwayat.push({ nama: layarSekarang.nama, soal: nomorSoal, guru: idxGuru });
    }
    layarSekarang = { nama: nama };
    window.scrollTo(0, 0);
    if ("speechSynthesis" in window) speechSynthesis.cancel();
    LAYAR[nama]();
    if (C.bacaOtomatis) setTimeout(function () { bacakan(teksBaca); }, 350);
  }

  function lanjutSetelah(fn) {
    if (sedangPindah) return;
    sedangPindah = true;
    setTimeout(function () { sedangPindah = false; fn(); }, 420);
  }

  // layar pertama: salam sekaligus pilih kelas (hemat satu klik)
  LAYAR.sambut = function () {
    setProgres(0);
    var t = "Assalamu'alaikum! Tidak ada jawaban yang salah. Cukup klik gambar yang paling cocok, ya! Kamu kelas berapa?";
    teksBaca = t;
    layar.innerHTML = '<div class="kartu tengah">' +
      maskot() +
      '<h1 class="pertanyaan" style="margin-bottom:6px">Assalamu\'alaikum!</h1>' +
      '<p class="kecil" style="margin-bottom:10px">Tidak ada jawaban yang salah. Cukup klik gambar yang paling cocok, ya!</p>' +
      tombolSuara("margin:0 auto 16px") +
      '<p style="font-size:1.45rem;font-weight:800;margin:0 0 14px">Kamu kelas berapa?</p>' +
      '<div class="grid kelas">' + daftarKelas().map(function (k, i) {
        return '<button type="button" class="pilih kelas-btn' + (data.kelas === k ? " dipilih" : "") + '" style="' + warnaKartu(i) + '" data-aksi="kelas" data-nilai="' + esc(k) + '"><small>Kelas</small>' + esc(k) + "</button>";
      }).join("") + "</div></div>";
  };

  LAYAR.walas = function () {
    setProgres(6);
    var t = "Guru siapa yang paling bikin kamu semangat belajar?";
    var baca = t + " " + walasKelas().map(function (g) { return nm(g.nama) + (g.rombel ? ", kelas " + g.rombel : ""); }).join(". ");
    layar.innerHTML = '<div class="kartu">' + tombolKembali() + kepala(esc(t), baca, "Klik satu guru.") +
      '<div class="grid guru">' + walasKelas().map(function (g, i) {
        return '<button type="button" class="pilih' + (data.walas && data.walas.nama === g.nama ? " dipilih" : "") + '" style="' + warnaKartu(i) + '" data-aksi="walas" data-nilai="' + i + '">' +
          avatar(g, i) + "<span>" + esc(nm(g.nama)) + "</span>" + (g.rombel ? '<small class="rombel">Kelas ' + esc(g.rombel) + "</small>" : "") + "</button>";
      }).join("") + "</div></div>";
  };

  // layar pembuka sebelum bercerita tentang satu guru
  LAYAR.kenalan = function () {
    setProgres(progresGuru(0));
    var g = guruSekarang();
    var awal = "Sekarang, ceritakan tentang ";
    var t = awal + nm(g.nama) + (g.peran ? ", " + g.peran.toLowerCase() + "mu" : "") + ".";
    teksBaca = t;
    layar.innerHTML = '<div class="kartu tengah">' + tombolKembali() +
      '<p class="kecil" style="margin:0 0 14px">Guru ke-' + (idxGuru + 1) + " dari " + guruKelas().length + "</p>" +
      avatar(g, idxGuru + 1, true) +
      '<h1 class="pertanyaan" style="margin-bottom:4px">' + esc(awal) + '<span class="nama-guru">' + esc(nm(g.nama)) + "</span></h1>" +
      (g.peran ? '<p style="font-size:1.25rem;font-weight:700;margin:0 0 22px;color:var(--teks-pudar)">' + esc(g.peran) + "</p>" : '<div style="height:22px"></div>') +
      tombolSuara("margin:0 auto 22px") + "<br>" +
      '<button type="button" class="besar" data-aksi="mulaiGuru">' + IKON.main + "Lanjut</button></div>";
  };

  LAYAR.soal = function () {
    var n = C.pernyataan.length, g = guruSekarang(), c = ceritaSekarang();
    setProgres(progresGuru(nomorSoal + 1));
    var p = C.pernyataan[nomorSoal];
    var baca = teksPolos(p.teks, g.nama) + " " + C.jawaban.map(function (j) { return j.label; }).join(", ");
    layar.innerHTML = '<div class="kartu">' + tombolKembali() +
      '<div class="chip-guru">' + avatar(g, idxGuru + 1, false, true) + "<span><b>" + esc(nm(g.nama)) + "</b>" + "<small>" + esc(g.rombel ? "Wali kelas " + g.rombel : (g.peran || "Wali kelas")) + "</small>" + "</span></div>" +
      kepala(namaGuru(p.teks, g.nama), baca, "Soal " + (nomorSoal + 1) + " dari " + n) +
      '<div class="grid wajah">' + C.jawaban.map(function (j, i) {
        var w = WARNA_JAWABAN[i] || WARNA_JAWABAN[3];
        return '<button type="button" class="pilih wajah-btn' + (Number(c[p.id]) === j.skor ? " dipilih" : "") +
          '" style="--warna:' + w.latar + ";--bayang:" + w.garis + '" data-aksi="jawab" data-nilai="' + j.skor + '">' +
          wajah(Math.max(1, Math.min(4, j.skor)), w) + "<span>" + esc(j.label) + "</span></button>";
      }).join("") + "</div></div>";
  };

  LAYAR.pesan = function () {
    setProgres(progresGuru(C.pernyataan.length + 1));
    var g = guruSekarang(), c = ceritaSekarang();
    var baca = "Mau kirim pesan untuk " + nm(g.nama) + "? " + C.pesanUntukGuru.join(". ");
    layar.innerHTML = '<div class="kartu">' + tombolKembali() +
      kepala("Mau kirim pesan untuk " + namaGuru("{guru}", g.nama) + "?", baca, "Pilih satu pesan, atau lewati.") +
      '<div class="grid daftar">' + C.pesanUntukGuru.map(function (t, i) {
        return '<button type="button" class="pilih baris' + (c.pesan === t ? " dipilih" : "") + '" style="' + warnaKartu(i + 2) + '" data-aksi="pesan" data-nilai="' + esc(t) + '"><span class="ikon">' + (i % 2 ? IKON.surat : IKON.hati) + "</span><span>" + esc(t) + "</span></button>";
      }).join("") + "</div>" +
      '<button type="button" class="lewati" data-aksi="pesan" data-nilai="">Lewati</button></div>';
  };

  LAYAR.favorit = function () {
    setProgres(85);
    var t = "Pilih guru hebatmu!";
    var k = "Terakhir! Klik satu guru.";
    layar.innerHTML = '<div class="kartu">' + tombolKembali() +
      kepala(esc(t), t + " " + k, k) +
      '<div class="grid guru' + (pilihanFavorit().length > 8 ? " banyak" : "") + '">' + pilihanFavorit().map(function (g, i) {
        return '<button type="button" class="pilih' + (data.favorit === g.nama ? " dipilih" : "") + '" style="' + warnaKartu(i) + '" data-aksi="favorit" data-nilai="' + esc(g.nama) + '">' + avatar(g, i) + "<span>" + esc(nm(g.nama)) + "</span></button>";
      }).join("") + "</div></div>";
  };

  LAYAR.alasan = function () {
    setProgres(92);
    var baca = "Kenapa kamu suka " + nm(data.favorit) + "? " + C.alasanFavorit.map(function (a) { return a.teks; }).join(". ");
    layar.innerHTML = '<div class="kartu">' + tombolKembali() +
      kepala("Kenapa kamu suka " + namaGuru("{guru}", data.favorit) + "?", baca, "Pilih satu yang paling cocok.") +
      '<div class="grid daftar">' + C.alasanFavorit.map(function (a, i) {
        return '<button type="button" class="pilih baris' + (data.alasan === a.teks ? " dipilih" : "") + '" style="' + warnaKartu(i) + '" data-aksi="alasan" data-nilai="' + esc(a.teks) + '"><span class="ikon">' + (IKON[a.ikon] || IKON.bintang) + "</span><span>" + esc(a.teks) + "</span></button>";
      }).join("") + "</div></div>";
  };

  LAYAR.kirim = function () {
    setProgres(96);
    teksBaca = "Sebentar, ya. Ceritamu sedang dikirim.";
    layar.innerHTML = '<div class="kartu tengah">' + maskot() +
      '<h1 class="pertanyaan">Sebentar, ya...</h1><p class="kecil">Ceritamu sedang dikirim.</p><div id="galat"></div></div>';
    kirim();
  };

  LAYAR.kosong = function () {
    setProgres(4);
    teksBaca = "Daftar guru untuk kelas ini belum diisi. Minta bantuan Ustadz atau Ustadzah, ya.";
    layar.innerHTML = '<div class="kartu tengah">' + tombolKembali() + maskot() +
      '<h1 class="pertanyaan">Daftar wali kelas ' + esc(data.kelas) + " belum diisi</h1>" +
      '<p class="kecil">Minta bantuan Ustadz/Ustadzah, ya.</p></div>';
  };

  LAYAR.selesai = function () {
    setProgres(100);
    var t = "Jazakallahu khairan! Terima kasih sudah bercerita. Kamu hebat!";
    teksBaca = t;
    layar.innerHTML = '<div class="kartu tengah">' + maskot() +
      '<h1 class="pertanyaan" style="margin-bottom:6px">Jazakallahu khairan!</h1>' +
      '<p style="font-size:1.35rem;font-weight:700;margin:0 0 28px">Terima kasih sudah bercerita. Kamu hebat!</p>' +
      '<button type="button" class="besar" data-aksi="baru">' + IKON.main + "Untuk teman berikutnya</button></div>";
    konfeti();
    bacakan(t);
  };

  function konfeti() {
    var wadah = document.getElementById("konfeti");
    var warna = ["#ff8fb8", "#ffd66b", "#8fe3c0", "#9cc9ff", "#c2b5f5", "#ffc7a6"];
    var html = "";
    for (var i = 0; i < 90; i++) {
      html += '<i style="left:' + Math.random() * 100 + "%;background:" + warna[i % warna.length] +
        ";animation-duration:" + (2.2 + Math.random() * 2.5) + "s;animation-delay:" + Math.random() * 0.8 +
        "s;border-radius:" + (i % 3 ? "4px" : "50%") + '"></i>';
    }
    wadah.innerHTML = html;
    setTimeout(function () { wadah.innerHTML = ""; }, 6000);
  }

  // ================= KIRIM =================
  // Setiap guru yang diceritakan dikirim sebagai satu jawaban Google Form (satu baris di Sheet).
  function isianForm(c) {
    var e = GF.entry || {};
    var isi = {
      idPengisian: data.id, tahunAjaran: C.tahunAjaran, semester: C.semester, kelas: data.kelas,
      guruFavorit: data.favorit, alasanFavorit: data.alasan, guruDinilai: c.guru, rombel: c.rombel || "", pesan: c.pesan || "",
    };
    C.pernyataan.forEach(function (p) { isi[p.id] = c[p.id]; });
    var body = new URLSearchParams();
    Object.keys(isi).forEach(function (k) { if (e[k]) body.append(e[k], isi[k]); });
    return body;
  }

  function diHalamanResmi() {
    if (!C.alamatResmi) return true;
    var h = location.hostname;
    try { return h === new URL(C.alamatResmi).hostname || h === "localhost" || h === "127.0.0.1"; } catch (e) { return true; }
  }

  // Kirim satu baris ke Google Form. Coba fetch dulu (mode no-cors, jadi
  // jawabannya tidak bisa dibaca). Kalau fetch gagal, kirim lewat formulir
  // tersembunyi ke iframe, yang tidak terkena aturan CORS.
  function kirimSatu(body) {
    return fetch(GF.formResponseUrl, { method: "POST", mode: "no-cors", body: body })
      .catch(function (err) {
        console.warn("fetch gagal, coba lewat formulir tersembunyi", err);
        return kirimLewatForm(body);
      });
  }

  function kirimLewatForm(body) {
    return new Promise(function (berhasil, gagal) {
      var nama = "kirim_" + Date.now() + "_" + Math.floor(Math.random() * 1e6);
      var iframe = document.createElement("iframe");
      iframe.name = nama;
      iframe.style.display = "none";
      var form = document.createElement("form");
      form.method = "POST";
      form.action = GF.formResponseUrl;
      form.target = nama;
      form.style.display = "none";
      body.forEach(function (nilai, kunci) {
        var input = document.createElement("input");
        input.type = "hidden"; input.name = kunci; input.value = nilai;
        form.appendChild(input);
      });
      var selesai = false;
      var waktu = setTimeout(function () {
        if (selesai) return; selesai = true; bersihkan();
        gagal(new Error("Google Form tidak menjawab"));
      }, 15000);
      function bersihkan() { setTimeout(function () { form.remove(); iframe.remove(); }, 1000); }
      iframe.addEventListener("load", function () {
        if (selesai) return; selesai = true; clearTimeout(waktu); bersihkan(); berhasil();
      });
      document.body.appendChild(iframe);
      document.body.appendChild(form);
      form.submit();
    });
  }

  function kirim() {
    var cerita = data.cerita.slice(0, guruKelas().length);
    if (!diHalamanResmi()) {
      document.getElementById("galat").innerHTML =
        '<div class="pesan-galat">Ini halaman pratinjau, jadi jawaban tidak dikirim. Untuk murid, buka: ' + esc(C.alamatResmi) + "</div>";
      return;
    }
    var proses = !GF.formResponseUrl
      ? Promise.reject(new Error("Alamat Google Form belum diisi di config.js"))
      : (function berikut() {
          if (data.terkirim >= cerita.length) return Promise.resolve();
          return kirimSatu(isianForm(cerita[data.terkirim]))
            .then(function () { data.terkirim++; return berikut(); });
        })();
    proses.then(function () { tampil("selesai", true); }).catch(function (err) {
      console.error(err);
      document.getElementById("galat").innerHTML =
        '<div class="pesan-galat">Belum terkirim. Minta bantuan Ustadz/Ustadzah untuk cek internet.' +
        '<small style="display:block;margin-top:6px;font-weight:400;opacity:.7">' + esc(String((err && err.message) || err)) + "</small></div>" +
        '<button type="button" class="besar" data-aksi="kirimLagi" style="margin-top:20px">Kirim lagi</button>';
    });
  }

  // ================= KLIK =================
  layar.addEventListener("click", function (e) {
    var el = e.target.closest("[data-aksi]");
    if (!el) return;
    var aksi = el.dataset.aksi, nilai = el.dataset.nilai;

    function tandai() {
      layar.querySelectorAll(".pilih.dipilih").forEach(function (x) { x.classList.remove("dipilih"); });
      el.classList.add("dipilih");
    }
    // setelah guru ini selesai: guru berikutnya di kelas ini, atau guru favorit
    function guruBerikutnya() {
      if (idxGuru < guruKelas().length - 1) {
        riwayat.push({ nama: layarSekarang.nama, soal: nomorSoal, guru: idxGuru });
        idxGuru++; nomorSoal = 0;
        tampil("kenalan", true);
      }
      else tampil("favorit");
    }

    switch (aksi) {
      case "baca": bacakan(teksBaca); break;
      case "kembali": {
        var prev = riwayat.pop();
        if (prev) { nomorSoal = prev.soal; idxGuru = prev.guru; tampil(prev.nama, true); }
        break;
      }
      case "kelas":
        tandai();
        if (data.kelas !== nilai) { data.cerita = []; data.walas = null; data.favorit = null; data.alasan = null; }
        data.kelas = nilai; idxGuru = 0; nomorSoal = 0;
        lanjutSetelah(function () {
          var w = walasKelas();
          if (!w.length) tampil("kosong");
          else if (w.length > 1) tampil("walas");
          else { data.walas = w[0]; tampil("soal"); } // hanya satu wali kelas: langsung ke pernyataan
        }); break;
      case "walas": {
        tandai();
        var dipilih = walasKelas()[Number(nilai)];
        if (!data.walas || data.walas.nama !== dipilih.nama) data.cerita = [];
        data.walas = dipilih; idxGuru = 0; nomorSoal = 0;
        lanjutSetelah(function () { tampil("soal"); }); break;
      }
      case "mulaiGuru": nomorSoal = 0; tampil("soal"); break;
      case "jawab":
        tandai(); ceritaSekarang()[C.pernyataan[nomorSoal].id] = Number(nilai);
        lanjutSetelah(function () {
          if (nomorSoal < C.pernyataan.length - 1) {
            riwayat.push({ nama: "soal", soal: nomorSoal, guru: idxGuru });
            nomorSoal++;
            tampil("soal", true);
          }
          else if (adaPesan()) tampil("pesan");
          else guruBerikutnya();
        });
        break;
      case "pesan":
        if (el.classList.contains("pilih")) tandai();
        ceritaSekarang().pesan = nilai;
        lanjutSetelah(guruBerikutnya);
        break;
      case "favorit":
        tandai();
        if (data.favorit !== nilai) data.alasan = null;
        data.favorit = nilai;
        lanjutSetelah(function () { tampil("alasan"); }); break;
      case "alasan":
        tandai(); data.alasan = nilai;
        lanjutSetelah(function () { riwayat = []; tampil("kirim", true); }); break;
      case "kirimLagi": el.disabled = true; kirim(); break;
      case "baru": mulaiBaru(); break;
    }
  });

  // ================= MULAI =================
  document.getElementById("logo").innerHTML = IKON.bintang + "<span>" + esc(C.judul) + "</span>";
  document.getElementById("bintang").innerHTML = IKON.bintang;
  document.title = C.judul;
  (function hiasan() {
    var posisi = [[6, 30, 26], [90, 40, 30], [15, 70, 20], [80, 75, 24], [50, 92, 18], [35, 8, 16], [65, 12, 22]];
    document.getElementById("hiasan").innerHTML = posisi.map(function (p, i) {
      return '<svg viewBox="0 0 24 24" style="left:' + p[0] + "%;top:" + p[1] + "%;width:" + p[2] + "px;height:" + p[2] + "px;animation-delay:" + i * 0.4 + 's"><path d="M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z" fill="' + WARNA_AVATAR[i % WARNA_AVATAR.length] + '"/></svg>';
    }).join("");
  })();

  mulaiBaru();
})();
