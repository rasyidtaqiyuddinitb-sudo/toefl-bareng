/* Halaman utama: nama peserta + pilihan 4 section. */
(function (T) {
  const { h } = T;

  T.halaman.beranda = function (wadah) {
    const nama = T.store.peserta;

    const input = h("input", { id: "nama", type: "text", maxlength: 40, required: true, value: nama, autocomplete: "name" });
    const info = h("p", { role: "status" });
    let dikonfirmasi = "";
    const form = h("form", {
      class: "kartu",
      onsubmit: (e) => {
        e.preventDefault();
        const baru = input.value.trim();
        if (!baru) return input.focus();
        if (nama && baru !== nama && dikonfirmasi !== baru) {
          dikonfirmasi = baru;
          info.textContent = `Progres ${nama} akan dihapus. Tekan "Ganti nama" sekali lagi untuk lanjut.`;
          return;
        }
        T.store.setPeserta(baru);
        T.render();
      }
    },
      h("label", { for: "nama" }, "Nama peserta"),
      h("div", { class: "baris" }, input, h("button", { class: "btn", type: "submit" }, nama ? "Ganti nama" : "Mulai latihan")),
      info);

    wadah.append(
      h("h1", null, nama ? `Halo, ${nama}!` : "Belajar TOEFL iBT 2026 bareng"),
      h("p", { class: "redup" }, nama ? "Pilih section yang mau dilatih." : "Isi namamu dulu untuk membuka latihan."),
      form,
      h("div", { class: "grid" },
        T.sections.map((s) => {
          const total = T.bank[s.key].length;
          const selesai = T.bank[s.key].filter((q) => T.store.hasil(s.key)[q.id]).length;
          return h(nama ? "a" : "div", { class: `kartu section ${nama ? "" : "terkunci"}`, href: nama ? `#/${s.key}` : null },
            h("h2", null, s.nama),
            h("p", null, s.deskripsi),
            h("p", { class: "redup" }, nama ? `${selesai}/${total} dikerjakan` : `${total} latihan`));
        })),
      nama ? h("p", null, h("a", { class: "btn", href: "#/hasil" }, "Lihat hasil akhir")) : "");
  };
})(window.TOEFL);
