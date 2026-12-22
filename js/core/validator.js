/* Pemeriksa format soal. Aturannya mengikuti daftar di types.js.
   Dipakai oleh web (browser) dan oleh tools/cek-soal.js (Node). */
(function (global) {
  const TIPE = typeof module !== "undefined" && module.exports ? require("./types.js") : global.TOEFL.TIPE;
  const SECTION = ["reading", "listening", "writing", "speaking"];
  const HURUF = ["A", "B", "C", "D"];
  const isi = (v) => typeof v === "string" && v.trim() !== "";
  const daftar = (v) => Array.isArray(v) && v.length > 0;

  function cekPilihanGanda(list, kunciTanya, salah) {
    if (!daftar(list)) return salah("daftar 'soal' masih kosong");
    list.forEach((s, i) => {
      const no = `soal nomor ${i + 1}`;
      if (!s) return salah(`${no} kosong`);
      if (!isi(s[kunciTanya])) salah(`${no}: '${kunciTanya}' kosong`);
      if (!daftar(s.pilihan) || s.pilihan.length < 2 || s.pilihan.length > 4 || !s.pilihan.every(isi)) {
        salah(`${no}: 'pilihan' harus berisi 2 sampai 4 teks`);
      } else if (!HURUF.slice(0, s.pilihan.length).includes(s.jawaban)) {
        salah(`${no}: 'jawaban' harus huruf yang sesuai pilihan (A, B, C, D)`);
      }
      if (!isi(s.pembahasan)) salah(`${no}: 'pembahasan' kosong`);
    });
  }

  const CEK = {
    teks: (v) => isi(v),
    panjang: (v) => isi(v),
    angka: (v) => Number.isFinite(v) && v > 0,
    baris: (v) => daftar(v) && v.every(isi),
    diskusi: (v) => daftar(v) && v.every((d) => d && isi(d.nama) && isi(d.pendapat)),
    susun: (v) => daftar(v) && v.every((k) => k && isi(k.awal) && isi(k.jawaban) && k.jawaban.split("/").filter((p) => p.trim()).length >= 2)
  };

  function cekSoal(q, salah) {
    TIPE[q.tipe].kolom.forEach(([kunci, , jenis]) => {
      if (jenis === "pg") cekPilihanGanda(q[kunci], "pertanyaan", salah);
      else if (jenis === "pg-audio") cekPilihanGanda(q[kunci], "ucapan", salah);
      else if (!CEK[jenis](q[kunci])) salah(`'${kunci}' kosong atau formatnya salah`);
    });
    if (q.tipe === "complete-words" && isi(q.teks) && !/\[[A-Za-z]+\]/.test(q.teks)) {
      salah("'teks' belum punya huruf dalam kurung siku, contoh: impor[tant]");
    }
  }

  /** Memisahkan soal yang valid dari yang bermasalah. */
  function periksa(data) {
    const valid = {};
    const masalah = [];
    const idTerpakai = new Set();

    SECTION.forEach((section) => {
      valid[section] = [];
      ((data && data[section]) || []).forEach((q, i) => {
        const temuan = [];
        const salah = (pesan) => temuan.push(pesan);

        if (!q) salah("soal kosong (mungkin ada koma ganda)");
        else {
          if (!isi(q.id)) salah("'id' kosong");
          else if (idTerpakai.has(q.id)) salah(`'id' ${q.id} sudah dipakai soal lain`);
          if (!isi(q.judul)) salah("'judul' kosong");
          if (!TIPE[q.tipe] || TIPE[q.tipe].section !== section) salah(`'tipe' tidak dikenal untuk ${section}`);
          else cekSoal(q, salah);
        }

        if (temuan.length === 0) {
          idTerpakai.add(q.id);
          valid[section].push(q);
        } else {
          const nama = (q && q.id) || `urutan ke-${i + 1}`;
          temuan.forEach((t) => masalah.push(`${section} (${nama}): ${t}`));
        }
      });
    });

    return { valid, masalah };
  }

  if (typeof module !== "undefined" && module.exports) module.exports = { periksa };
  else global.TOEFL.periksa = periksa;
})(typeof window !== "undefined" ? window : globalThis);
