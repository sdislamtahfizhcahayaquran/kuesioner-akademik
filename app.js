const C = window.KUESIONER_CONFIG;
const GF = C.googleForm || {};
const modeUjiCoba = !GF.formResponseUrl;

document.getElementById("judul").textContent = C.judul;
document.getElementById("subjudul").textContent =
  `${C.namaSekolah} · ${C.tahunAjaran} · ${C.semester}`;

const layar = document.getElementById("layar");
const bar = document.getElementById("bar");

const WARNA_SKALA = ["#0f766e", "#14b8a6", "#f59e0b", "#ef4444"];

const IKON_SUARA = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/></svg>`;
const IKON_CENTANG = `<svg class="ikon-besar" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m7.5 12.5 3 3 6-6.5"/></svg>`;

let data;
function mulaiBaru() {
  data = {
    kelas: null,
    guru_favorit: null,
    alasan_favorit: null,
    penilaian: [], // [{ guru, q1: 4, ... }]
    idPengisian: buatId(),
    terkirim: 0, // jumlah penilaian yang sudah terkirim (agar tidak dobel saat kirim ulang)
  };
  guruSekarang = null;
  jawabanSekarang = {};
  tampil("kelas");
}
let guruSekarang = null;
let jawabanSekarang = {};

// ---------- alat bantu ----------
function buatId() {
  const acak = (crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2) + Date.now().toString(36));
  return acak.replace(/-/g, "").slice(0, 12).toUpperCase();
}

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function bacakan(teks) {
  if (!("speechSynthesis" in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(teks);
  u.lang = "id-ID";
  u.rate = 0.9;
  speechSynthesis.speak(u);
}

function tombolDengar(teks) {
  return `<button type="button" class="dengar" data-baca="${esc(teks)}" title="Dengarkan" aria-label="Dengarkan">${IKON_SUARA}</button>`;
}

function opsi(nama, nilai, label, dipilih, ekstra = "") {
  return `<button type="button" class="opsi${dipilih ? " dipilih" : ""}" data-nama="${esc(nama)}" data-nilai="${esc(nilai)}">
    <span class="bulat"></span>${ekstra}<span>${esc(label)}</span></button>`;
}

function setProgres(persen) { bar.style.width = persen + "%"; }

layar.addEventListener("click", (e) => {
  const d = e.target.closest(".dengar");
  if (d) { bacakan(d.dataset.baca); return; }
  const o = e.target.closest(".opsi");
  if (o) {
    const grup = layar.querySelectorAll(`.opsi[data-nama="${CSS.escape(o.dataset.nama)}"]`);
    grup.forEach((x) => x.classList.remove("dipilih"));
    o.classList.add("dipilih");
    pilihDiubah(o.dataset.nama, o.dataset.nilai);
  }
});

let pilihDiubah = () => {};

// ---------- layar ----------
function tampil(nama) {
  window.scrollTo({ top: 0, behavior: "smooth" });
  ({ kelas: layarKelas, favorit: layarFavorit, pilihGuru: layarPilihGuru, nilai: layarNilai, lagi: layarLagi, selesai: layarSelesai }[nama])();
}

function layarKelas() {
  setProgres(5);
  const teks = "Assalamu'alaikum. Kamu kelas berapa?";
  layar.innerHTML = `
    <div class="kartu">
      ${modeUjiCoba ? `<div class="pesan info" style="margin:0 0 14px">Mode uji coba: jawaban hanya disimpan di perangkat ini.</div>` : ""}
      <div class="langkah">Langkah 1</div>
      <div class="soal-judul"><span>${esc(teks)}</span>${tombolDengar(teks)}</div>
      <p style="color:var(--teks-pudar);margin-top:0">Kamu tidak perlu menulis nama. Jawablah dengan jujur, ya.</p>
      <div class="pilihan kolom-3">
        ${C.daftarKelas.map((k) => opsi("kelas", k, k, data.kelas === k)).join("")}
      </div>
      <div class="tombol-baris"><span></span>
        <button class="tombol" id="lanjut" ${data.kelas ? "" : "disabled"}>Lanjut</button>
      </div>
    </div>`;
  pilihDiubah = (_, v) => { data.kelas = v; document.getElementById("lanjut").disabled = false; };
  document.getElementById("lanjut").onclick = () => tampil("favorit");
}

function layarFavorit() {
  setProgres(25);
  const t1 = "Siapa guru favoritmu?";
  const t2 = "Kenapa kamu suka guru itu?";
  layar.innerHTML = `
    <div class="kartu">
      <div class="langkah">Langkah 2 · Guru favorit</div>
      <div class="soal">
        <div class="soal-judul"><span class="soal-nomor">1</span><span>${t1}</span>${tombolDengar(t1)}</div>
        <div class="pilihan kolom-2">
          ${C.daftarGuru.map((g) => opsi("fav", g, g, data.guru_favorit === g)).join("")}
        </div>
      </div>
      <div class="soal">
        <div class="soal-judul"><span class="soal-nomor">2</span><span>${t2}</span>${tombolDengar(t2 + " " + C.alasanFavorit.join(". "))}</div>
        <div class="pilihan">
          ${C.alasanFavorit.map((a) => opsi("alasan", a, a, data.alasan_favorit === a)).join("")}
        </div>
      </div>
      <div id="galat"></div>
      <div class="tombol-baris">
        <button class="tombol kedua" id="kembali">Kembali</button>
        <button class="tombol" id="lanjut">Lanjut</button>
      </div>
    </div>`;
  pilihDiubah = (n, v) => {
    if (n === "fav") data.guru_favorit = v;
    if (n === "alasan") data.alasan_favorit = v;
  };
  document.getElementById("kembali").onclick = () => tampil("kelas");
  document.getElementById("lanjut").onclick = () => {
    if (!data.guru_favorit || !data.alasan_favorit) {
      document.getElementById("galat").innerHTML = `<div class="pesan galat">Pilih guru favorit dan alasannya dulu, ya.</div>`;
      return;
    }
    tampil(data.penilaian.length ? "lagi" : "pilihGuru");
  };
}

function guruBelumDinilai() {
  const sudah = new Set(data.penilaian.map((p) => p.guru));
  return C.daftarGuru.filter((g) => !sudah.has(g));
}

function layarPilihGuru() {
  setProgres(40);
  const t = data.penilaian.length
    ? "Pilih guru lain yang mengajarmu."
    : "Sekarang kita menilai guru-gurumu. Pilih satu guru yang mengajarmu.";
  guruSekarang = null;
  layar.innerHTML = `
    <div class="kartu">
      <div class="langkah">Langkah 3 · Menilai guru</div>
      <div class="soal-judul"><span>${esc(t)}</span>${tombolDengar(t)}</div>
      <div class="pilihan kolom-2">
        ${guruBelumDinilai().map((g) => opsi("guru", g, g, false)).join("")}
      </div>
      <div class="tombol-baris">
        <button class="tombol kedua" id="kembali">Kembali</button>
        <button class="tombol" id="lanjut" disabled>Lanjut</button>
      </div>
    </div>`;
  pilihDiubah = (_, v) => { guruSekarang = v; document.getElementById("lanjut").disabled = false; };
  document.getElementById("kembali").onclick = () => tampil(data.penilaian.length ? "lagi" : "favorit");
  document.getElementById("lanjut").onclick = () => { jawabanSekarang = {}; tampil("nilai"); };
}

function layarNilai() {
  setProgres(60);
  const skala = C.skala;
  layar.innerHTML = `
    <div class="kartu">
      <div class="langkah">Langkah 3 · Menilai guru</div>
      <h2>${esc(guruSekarang)}</h2>
      ${C.pertanyaan.map((q, i) => `
        <div class="soal">
          <div class="soal-judul"><span class="soal-nomor">${i + 1}</span><span>${esc(q.teks)}</span>${tombolDengar(q.teks)}</div>
          <div class="pilihan kolom-2">
            ${skala.map((s, j) => opsi(q.id, s.skor, s.label, Number(jawabanSekarang[q.id]) === s.skor,
              `<span class="skala-tanda" style="background:${WARNA_SKALA[j] || "#9ca3af"}"></span>`)).join("")}
          </div>
        </div>`).join("")}
      <div id="galat"></div>
      <div class="tombol-baris">
        <button class="tombol kedua" id="kembali">Ganti guru</button>
        <button class="tombol" id="simpan">Simpan penilaian</button>
      </div>
    </div>`;
  pilihDiubah = (n, v) => { jawabanSekarang[n] = Number(v); };
  document.getElementById("kembali").onclick = () => tampil("pilihGuru");
  document.getElementById("simpan").onclick = () => {
    const kosong = C.pertanyaan.findIndex((q) => !jawabanSekarang[q.id]);
    if (kosong >= 0) {
      document.getElementById("galat").innerHTML =
        `<div class="pesan galat">Pertanyaan nomor ${kosong + 1} belum dijawab.</div>`;
      return;
    }
    data.penilaian.push({ guru: guruSekarang, ...jawabanSekarang });
    tampil("lagi");
  };
}

function layarLagi() {
  setProgres(80);
  const masihAda = guruBelumDinilai().length > 0;
  const t = "Terima kasih. Apakah kamu mau menilai guru lain?";
  layar.innerHTML = `
    <div class="kartu">
      <div class="langkah">Langkah 4</div>
      <div class="soal-judul"><span>${esc(t)}</span>${tombolDengar(t)}</div>
      <p style="margin-bottom:4px">Guru yang sudah kamu nilai:</p>
      <div class="daftar-dinilai">${data.penilaian.map((p) => `<span>${esc(p.guru)}</span>`).join("")}</div>
      <div id="galat"></div>
      <div class="tombol-baris">
        ${masihAda ? `<button class="tombol kedua" id="lagi">Nilai guru lain</button>` : "<span></span>"}
        <button class="tombol kuning" id="kirim">Selesai dan kirim</button>
      </div>
    </div>`;
  if (masihAda) document.getElementById("lagi").onclick = () => tampil("pilihGuru");
  document.getElementById("kirim").onclick = kirim;
}

// Setiap guru yang dinilai dikirim sebagai satu jawaban Google Form.
// Guru favorit ikut di setiap baris; rekap menghitungnya sekali per ID pengisian.
function isianForm(p) {
  const e = GF.entry || {};
  const isi = {
    idPengisian: data.idPengisian,
    tahunAjaran: C.tahunAjaran,
    semester: C.semester,
    kelas: data.kelas,
    guruFavorit: data.guru_favorit,
    alasanFavorit: data.alasan_favorit,
    guruDinilai: p.guru,
  };
  for (const q of C.pertanyaan) isi[q.id] = p[q.id];
  const body = new URLSearchParams();
  for (const [k, v] of Object.entries(isi)) if (e[k]) body.append(e[k], v);
  return body;
}

async function kirim() {
  const btn = document.getElementById("kirim");
  btn.disabled = true;
  btn.textContent = "Mengirim...";
  try {
    if (modeUjiCoba) {
      const simpan = JSON.parse(localStorage.getItem("kuesioner_uji_coba") || "[]");
      simpan.push({
        waktu: new Date().toISOString(), id: data.idPengisian, kelas: data.kelas,
        guru_favorit: data.guru_favorit, alasan_favorit: data.alasan_favorit, penilaian: data.penilaian,
      });
      localStorage.setItem("kuesioner_uji_coba", JSON.stringify(simpan));
    } else {
      while (data.terkirim < data.penilaian.length) {
        await fetch(GF.formResponseUrl, {
          method: "POST",
          mode: "no-cors",
          body: isianForm(data.penilaian[data.terkirim]),
        });
        data.terkirim++;
      }
    }
    tampil("selesai");
  } catch (err) {
    console.error(err);
    btn.disabled = false;
    btn.textContent = "Coba kirim lagi";
    document.getElementById("galat").innerHTML =
      `<div class="pesan galat">Jawaban belum terkirim. Periksa internet lalu tekan tombol lagi.</div>`;
  }
}

function layarSelesai() {
  setProgres(100);
  const t = "Jazakallahu khairan. Jawabanmu sudah terkirim.";
  layar.innerHTML = `
    <div class="kartu tengah">
      ${IKON_CENTANG}
      <h2>Jazakallahu khairan</h2>
      <p>Jawabanmu sudah terkirim. Terima kasih sudah jujur.</p>
      <button class="tombol" id="baru">Mulai untuk teman berikutnya</button>
    </div>`;
  bacakan(t);
  document.getElementById("baru").onclick = mulaiBaru;
}

mulaiBaru();
