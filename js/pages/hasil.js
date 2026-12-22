/* Halaman hasil akhir + tombol share ke grup WA. */
(function (T) {
  const { h } = T;
  const jumlah = (arr) => arr.reduce((a, b) => a + b, 0);

  function estimasiBand(persen) {
    if (persen >= 92) return "6.0 (C2)";
    if (persen >= 83) return "5.5 (C1)";
    if (persen >= 74) return "5.0 (C1)";
    if (persen >= 64) return "4.5 (B2)";
    if (persen >= 54) return "4.0 (B2)";
    if (persen >= 44) return "3.5 (B1)";
    if (persen >= 34) return "3.0 (B1)";
    if (persen >= 24) return "2.5 (A2)";
    return "2.0 (A2)";
  }

  /** Satu baris ringkasan untuk tiap section. */
  function ringkas(section) {
    const soal = T.bank[section.key];
    const hasil = soal.map((q) => T.store.hasil(section.key)[q.id]).filter(Boolean);
    const dikerjakan = `${hasil.length}/${soal.length} latihan`;
    if (hasil.length === 0) return "belum dikerjakan";

    if (section.key === "speaking") {
      const nilai = hasil.map((r) => r.nilaiDiri).filter((n) => typeof n === "number");
      const rata = nilai.length ? `, nilai diri ${(jumlah(nilai) / nilai.length).toFixed(1)}/5` : "";
      return dikerjakan + rata;
    }

    const bagian = [];
    const objektif = hasil.filter((r) => r.total);
    if (objektif.length) {
      const benar = jumlah(objektif.map((r) => r.benar));
      const total = jumlah(objektif.map((r) => r.total));
      const persen = Math.round((benar / total) * 100);
      bagian.push(`${benar}/${total} benar (${persen}% · est. Band ${estimasiBand(persen)})`);
    }
    const tulisan = hasil.filter((r) => r.kata !== undefined);
    if (tulisan.length) bagian.push(`total ${jumlah(tulisan.map((r) => r.kata))} kata`);
    return [...bagian, dikerjakan].join(", ");
  }

  T.halaman.hasil = function (wadah) {
    const nama = T.store.peserta;
    const baris = T.sections.map((s) => ({ nama: s.nama, teks: ringkas(s) }));
    const tanggal = new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
    const pesan = [
      "*Hasil Latihan TOEFL iBT 2026*",
      `Nama: ${nama}`,
      `Tanggal: ${tanggal}`,
      "",
      ...baris.map((b) => `• ${b.nama}: ${b.teks}`),
      "",
      "(Estimasi skala band 1–6 hanya untuk latihan kelompok, bukan skor resmi ETS TOEFL)"
    ].join("\n");

    const status = h("p", { role: "status" });

    wadah.append(
      h("h1", null, `Hasil latihan ${nama}`),
      h("div", { class: "kartu" },
        h("table", null, h("tbody", null,
          baris.map((b) => h("tr", null, h("th", { scope: "row" }, b.nama), h("td", null, b.teks)))))),
      h("div", { class: "kartu" },
        h("label", { for: "ringkasan" }, "Ringkasan yang akan disalin"),
        h("textarea", { id: "ringkasan", rows: 11, readonly: true, value: pesan }),
        h("div", { class: "baris" },
          h("button", {
            class: "btn wa",
            onclick: async () => {
              const ok = await T.salin(pesan);
              status.textContent = ok
                ? "Skor disalin. Buka grup WA lalu tempel (paste)."
                : "Gagal menyalin otomatis. Pilih teks di atas lalu salin manual.";
            }
          }, "Share Skor ke Grup WA"),
          h("a", { class: "btn sekunder", href: `https://wa.me/?text=${encodeURIComponent(pesan)}`, target: "_blank", rel: "noopener" }, "Buka WhatsApp")),
        status));
  };
})(window.TOEFL);
