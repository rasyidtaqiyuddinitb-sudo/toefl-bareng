/* Helper kecil untuk membuat elemen HTML dengan aman.
   Teks selalu dimasukkan sebagai teks biasa (bukan HTML),
   sehingga soal kiriman anggota tidak bisa merusak halaman. */
window.TOEFL = window.TOEFL || {};

(function (T) {
  /** Contoh: T.h("button", { class: "btn", onclick: fn }, "Mulai") */
  T.h = function (tag, attrs, ...anak) {
    const el = document.createElement(tag);
    Object.entries(attrs || {}).forEach(([kunci, nilai]) => {
      if (nilai === undefined || nilai === null || nilai === false) return;
      if (kunci.startsWith("on")) el.addEventListener(kunci.slice(2), nilai);
      else if (kunci === "value") el.value = nilai;
      else el.setAttribute(kunci, nilai === true ? "" : nilai);
    });
    anak.flat().forEach((a) => {
      if (a !== null && a !== undefined && a !== false) el.append(a);
    });
    return el;
  };

  /** Ubah teks berbaris menjadi beberapa paragraf. */
  T.paragraf = function (teks) {
    return String(teks || "")
      .split(/\n+/)
      .filter((baris) => baris.trim())
      .map((baris) => T.h("p", null, baris));
  };

  T.hitungKata = function (teks) {
    const bersih = String(teks || "").trim();
    return bersih ? bersih.split(/\s+/).length : 0;
  };

  T.formatWaktu = function (detik) {
    const m = Math.floor(detik / 60);
    const s = String(detik % 60).padStart(2, "0");
    return `${m}:${s}`;
  };

  /** Salin ke clipboard. Mengembalikan true jika berhasil. */
  T.salin = async function (teks) {
    try {
      await navigator.clipboard.writeText(teks);
      return true;
    } catch (e) {
      // Cadangan untuk browser lama atau halaman yang dibuka dari file
      const area = T.h("textarea", { value: teks });
      document.body.append(area);
      area.select();
      let berhasil = false;
      try { berhasil = document.execCommand("copy"); } catch (e2) { /* abaikan */ }
      area.remove();
      return berhasil;
    }
  };
})(window.TOEFL);
