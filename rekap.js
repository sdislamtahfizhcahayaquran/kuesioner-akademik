import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

const C = window.KUESIONER_CONFIG;
const modeUjiCoba = !C.supabaseUrl || !C.supabaseAnonKey;
const supabase = modeUjiCoba ? null : createClient(C.supabaseUrl, C.supabaseAnonKey);
const layar = document.getElementById("layar");
document.getElementById("subjudul").textContent = `${C.namaSekolah} · ${C.tahunAjaran} · ${C.semester}`;

let semuaData = [];
let filterKelas = "semua";

function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
const satuDesimal = (n) => (Math.round(n * 10) / 10).toLocaleString("id-ID");

function predikat(nilai) {
  if (nilai >= 85) return ["Sangat baik", "p4"];
  if (nilai >= 70) return ["Baik", "p3"];
  if (nilai >= 55) return ["Cukup", "p2"];
  return ["Perlu pembinaan", "p1"];
}

// ---------- masuk ----------
async function mulai() {
  if (modeUjiCoba) {
    semuaData = JSON.parse(localStorage.getItem("kuesioner_uji_coba") || "[]");
    tampilkanRekap();
    return;
  }
  const { data: { session } } = await supabase.auth.getSession();
  if (session) await muatData();
  else layarMasuk();
}

function layarMasuk(pesan = "") {
  layar.innerHTML = `
    <div class="kartu">
      <h2 class="tengah">Masuk admin</h2>
      <form class="masuk" id="form">
        <input type="email" id="email" placeholder="Email" required autocomplete="username">
        <input type="password" id="sandi" placeholder="Kata sandi" required autocomplete="current-password">
        <button class="tombol" type="submit">Masuk</button>
        ${pesan ? `<div class="pesan galat">${esc(pesan)}</div>` : ""}
      </form>
    </div>`;
  document.getElementById("form").onsubmit = async (e) => {
    e.preventDefault();
    const { error } = await supabase.auth.signInWithPassword({
      email: document.getElementById("email").value.trim(),
      password: document.getElementById("sandi").value,
    });
    if (error) layarMasuk("Email atau kata sandi salah.");
    else muatData();
  };
}

async function muatData() {
  layar.innerHTML = `<div class="kartu tengah">Memuat data...</div>`;
  const hasil = [];
  const ukuran = 1000;
  for (let dari = 0; ; dari += ukuran) {
    const { data, error } = await supabase
      .from("respon_kuesioner")
      .select("*")
      .order("created_at", { ascending: true })
      .range(dari, dari + ukuran - 1);
    if (error) { layarMasuk("Gagal memuat data: " + error.message); return; }
    hasil.push(...data);
    if (data.length < ukuran) break;
  }
  semuaData = hasil;
  tampilkanRekap();
}

// ---------- hitung ----------
function hitung(rows) {
  const fav = new Map(); // guru -> { jumlah, alasan: Map }
  const mutu = new Map(); // guru -> { n, jumlah: {q1: total}, hitung: {q1: n} }
  let jumlahPenilaian = 0;

  for (const r of rows) {
    if (r.guru_favorit) {
      const f = fav.get(r.guru_favorit) || { jumlah: 0, alasan: new Map() };
      f.jumlah++;
      f.alasan.set(r.alasan_favorit, (f.alasan.get(r.alasan_favorit) || 0) + 1);
      fav.set(r.guru_favorit, f);
    }
    for (const p of r.penilaian || []) {
      jumlahPenilaian++;
      const m = mutu.get(p.guru) || { n: 0, total: {}, cacah: {} };
      m.n++;
      for (const q of C.pertanyaan) {
        const v = Number(p[q.id]);
        if (v >= 1 && v <= 4) {
          m.total[q.id] = (m.total[q.id] || 0) + v;
          m.cacah[q.id] = (m.cacah[q.id] || 0) + 1;
        }
      }
      mutu.set(p.guru, m);
    }
  }

  const daftarFav = [...fav.entries()]
    .map(([guru, f]) => ({
      guru, jumlah: f.jumlah,
      alasanUtama: [...f.alasan.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] || "-",
    }))
    .sort((a, b) => b.jumlah - a.jumlah);

  const daftarMutu = [...mutu.entries()].map(([guru, m]) => {
    const rata = {};
    let jum = 0, k = 0;
    for (const q of C.pertanyaan) {
      if (m.cacah[q.id]) {
        rata[q.id] = m.total[q.id] / m.cacah[q.id];
        jum += rata[q.id]; k++;
      }
    }
    const rataTotal = k ? jum / k : 0;
    const nilai = (rataTotal / 4) * 100;
    const terendah = C.pertanyaan.filter((q) => rata[q.id] != null)
      .sort((a, b) => rata[a.id] - rata[b.id])[0];
    return { guru, n: m.n, rata, nilai, terendah };
  }).sort((a, b) => b.nilai - a.nilai);

  return { daftarFav, daftarMutu, jumlahPenilaian };
}

// ---------- tampil ----------
function tampilkanRekap() {
  const rows = filterKelas === "semua" ? semuaData : semuaData.filter((r) => r.kelas === filterKelas);
  const { daftarFav, daftarMutu, jumlahPenilaian } = hitung(rows);
  const totalSuara = daftarFav.reduce((a, b) => a + b.jumlah, 0) || 1;

  layar.innerHTML = `
    ${modeUjiCoba ? `<div class="pesan info" style="margin-bottom:16px">Mode uji coba: data diambil dari jawaban yang diisi di perangkat ini.</div>` : ""}
    <div class="kartu alat">
      <label>Kelas:
        <select id="kelas">
          <option value="semua">Semua kelas</option>
          ${C.daftarKelas.map((k) => `<option value="${esc(k)}" ${filterKelas === k ? "selected" : ""}>Kelas ${esc(k)}</option>`).join("")}
        </select>
      </label>
      <span style="flex:1"></span>
      <button class="tombol kedua" id="unduh">Unduh CSV</button>
      ${modeUjiCoba ? "" : `<button class="tombol kedua" id="keluar">Keluar</button>`}
    </div>

    <div class="ringkas" style="margin-bottom:18px">
      <div class="kartu"><div class="besar">${rows.length}</div><div class="kecil">murid mengisi</div></div>
      <div class="kartu"><div class="besar">${jumlahPenilaian}</div><div class="kecil">penilaian guru</div></div>
      <div class="kartu"><div class="besar">${esc(daftarFav[0]?.guru || "-")}</div><div class="kecil">guru favorit terbanyak</div></div>
    </div>

    <div class="kartu">
      <h2>Guru favorit</h2>
      <div class="gulir"><table>
        <thead><tr><th>#</th><th>Guru</th><th class="angka">Suara</th><th>Persentase</th><th>Alasan terbanyak</th></tr></thead>
        <tbody>
          ${daftarFav.length ? daftarFav.map((f, i) => {
            const pr = (f.jumlah / totalSuara) * 100;
            return `<tr><td>${i + 1}</td><td>${esc(f.guru)}</td><td class="angka">${f.jumlah}</td>
              <td><div style="display:flex;gap:8px;align-items:center"><div class="batang" style="flex:1"><div style="width:${pr}%"></div></div>${satuDesimal(pr)}%</div></td>
              <td>${esc(f.alasanUtama)}</td></tr>`;
          }).join("") : `<tr><td colspan="5">Belum ada data.</td></tr>`}
        </tbody>
      </table></div>
    </div>

    <div class="kartu">
      <h2>Mutu guru</h2>
      <div class="gulir"><table>
        <thead><tr><th>Guru</th><th class="angka">Dinilai oleh</th><th class="angka">Nilai (0-100)</th><th>Predikat</th><th>Aspek terendah</th></tr></thead>
        <tbody>
          ${daftarMutu.length ? daftarMutu.map((m) => {
            const [label, kls] = predikat(m.nilai);
            return `<tr><td>${esc(m.guru)}</td><td class="angka">${m.n} murid</td><td class="angka"><b>${satuDesimal(m.nilai)}</b></td>
              <td><span class="predikat ${kls}">${label}</span></td><td>${esc(m.terendah?.aspek || "-")}</td></tr>`;
          }).join("") : `<tr><td colspan="5">Belum ada data.</td></tr>`}
        </tbody>
      </table></div>
      <p class="catatan">Nilai = rata-rata semua aspek (Selalu 4, Sering 3, Kadang-kadang 2, Tidak pernah 1) diubah ke skala 100.
        Predikat: 85 ke atas Sangat baik, 70 sampai 84 Baik, 55 sampai 69 Cukup, di bawah 55 Perlu pembinaan.
        Guru yang dinilai kurang dari 10 murid sebaiknya dibaca hati-hati.</p>
    </div>

    <div class="kartu">
      <h2>Rincian per aspek (skala 1-4)</h2>
      <div class="gulir"><table>
        <thead><tr><th>Guru</th>${C.pertanyaan.map((q) => `<th class="angka" title="${esc(q.teks)}">${esc(q.aspek)}</th>`).join("")}</tr></thead>
        <tbody>
          ${daftarMutu.length ? daftarMutu.map((m) => `<tr><td>${esc(m.guru)}</td>${C.pertanyaan.map((q) => {
            const v = m.rata[q.id];
            return `<td class="angka ${v != null && v < 2.5 ? "sel-rendah" : ""}">${v == null ? "-" : satuDesimal(v)}</td>`;
          }).join("")}</tr>`).join("") : `<tr><td colspan="${C.pertanyaan.length + 1}">Belum ada data.</td></tr>`}
        </tbody>
      </table></div>
      <p class="catatan">Sel merah berarti rata-rata di bawah 2,5 (lebih sering "kadang-kadang" atau "tidak pernah").</p>
    </div>`;

  document.getElementById("kelas").onchange = (e) => { filterKelas = e.target.value; tampilkanRekap(); };
  document.getElementById("unduh").onclick = () => unduhCSV(rows);
  const keluar = document.getElementById("keluar");
  if (keluar) keluar.onclick = async () => { await supabase.auth.signOut(); layarMasuk(); };
}

function unduhCSV(rows) {
  const kepala = ["waktu", "tahun_ajaran", "semester", "kelas", "guru_favorit", "alasan_favorit", "guru_dinilai",
    ...C.pertanyaan.map((q) => q.aspek)];
  const baris = [kepala];
  for (const r of rows) {
    const daftar = (r.penilaian && r.penilaian.length) ? r.penilaian : [{}];
    for (const p of daftar) {
      baris.push([r.created_at, r.tahun_ajaran, r.semester, r.kelas, r.guru_favorit, r.alasan_favorit, p.guru || "",
        ...C.pertanyaan.map((q) => p[q.id] ?? "")]);
    }
  }
  const csv = baris.map((b) => b.map((x) => {
    let s = String(x ?? "");
    if (/^[=+\-@]/.test(s)) s = "'" + s;
    return `"${s.replace(/"/g, '""')}"`;
  }).join(",")).join("\r\n");
  const blob = new Blob(["﻿" + csv], { type: "text/csv;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `hasil-kuesioner-guru-${filterKelas}.csv`;
  a.click();
  URL.revokeObjectURL(a.href);
}

mulai();
