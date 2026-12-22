/* Titik mulai aplikasi: navigasi (router) dan kerangka halaman.
   Alamat: #/  #/reading  #/reading/r-001  #/hasil  #/panduan */
(function (T) {
  const { h } = T;
  const { valid, masalah } = T.periksa(T.data);
  T.bank = valid; // hanya soal yang lolos pemeriksaan yang ditampilkan

  let pembersih = []; // fungsi yang dijalankan saat pindah halaman

  function daftarSoal(wadah, section) {
    const soal = T.bank[section.key];
    wadah.append(
      h("h1", null, section.nama),
      h("p", { class: "redup" }, section.deskripsi),
      soal.length === 0 ? h("p", null, "Belum ada soal. Tambahkan lewat menu Tambah Soal.") : "",
      h("div", { class: "grid" },
        soal.map((q) => h("a", { class: "kartu section", href: `#/${section.key}/${encodeURIComponent(q.id)}` },
          h("span", { class: "lencana" }, T.TIPE[q.tipe].nama),
          h("h2", null, q.judul),
          h("p", { class: "redup" }, `oleh ${q.penulis || "Anonim"}${T.store.hasil(section.key)[q.id] ? " · ✓ dikerjakan" : ""}`)))));
  }

  function detailSoal(wadah, section, id) {
    const q = T.bank[section.key].find((x) => x.id === id);
    if (!q) return daftarSoal(wadah, section);
    wadah.append(
      h("p", null, h("a", { href: `#/${section.key}` }, `← Daftar ${section.nama}`)),
      h("h1", null, q.judul));
    section.render(wadah, q, (fn) => pembersih.push(fn));
  }

  function render() {
    pembersih.forEach((fn) => fn());
    pembersih = [];

    const [nama = "", id] = location.hash.replace(/^#\/?/, "").split("/").map(decodeURIComponent);
    const wadah = document.getElementById("konten");
    wadah.replaceChildren();

    const section = T.sections.find((s) => s.key === nama);
    if (nama === "panduan") T.halaman.panduan(wadah);
    else if (!T.store.peserta) T.halaman.beranda(wadah); // wajib isi nama dulu
    else if (section) id ? detailSoal(wadah, section, id) : daftarSoal(wadah, section);
    else if (nama === "hasil") T.halaman.hasil(wadah);
    else T.halaman.beranda(wadah);

    document.querySelectorAll("nav a").forEach((a) => {
      const aktif = a.getAttribute("href") === `#/${nama}`;
      aktif ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current");
    });
    window.scrollTo(0, 0);
  }

  function kerangka() {
    const menu = [["", "Beranda"], ...T.sections.map((s) => [s.key, s.nama]), ["hasil", "Hasil"], ["panduan", "Tambah Soal"]];
    document.getElementById("navigasi").append(...menu.map(([k, l]) => h("a", { href: `#/${k}` }, l)));

    const galat = T.galatMuat || [];
    if (!T.data) galat.push("data/questionsData.js tidak terbaca. Periksa koma, kurung, atau tanda kutip.");
    const semua = [...galat, ...masalah];
    if (semua.length) {
      document.getElementById("peringatan").append(
        h("div", { class: "peringatan" },
          h("strong", null, "Ada yang perlu diperbaiki:"),
          h("ul", null, semua.map((m) => h("li", null, m)))));
    }

    document.getElementById("kaki").append(
      h("h2", null, "Credits / Tim Pembuat"),
      h("ul", { class: "tim" }, (T.tim || []).map((a) => h("li", null, h("strong", null, a.nama), ` · ${a.peran}`))),
      h("p", { class: "redup" }, "Website latihan kelompok, format TOEFL iBT 2026. Tidak berafiliasi dengan ETS; TOEFL iBT adalah merek dagang ETS."));
  }

  T.render = render;
  kerangka();
  window.addEventListener("hashchange", render);
  render();
})(window.TOEFL);
