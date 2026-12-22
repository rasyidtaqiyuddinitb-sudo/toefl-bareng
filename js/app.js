/* Titik mulai aplikasi: navigasi (router) dan kerangka halaman.
   Alamat: #/  #/reading  #/reading/r-001  #/hasil  #/panduan */
(function (T) {
  const { h } = T;
  const { valid, masalah } = T.periksa(T.data);
  T.bank = valid; // hanya soal yang lolos pemeriksaan yang ditampilkan

  let pembersih = []; // fungsi yang dijalankan saat pindah halaman

  function durasiDefault(sectionKey, q) {
    if (sectionKey === "writing" && q.waktuMenit) return q.waktuMenit * 60;
    const peta = {
      "complete-words": 180,
      "daily-life": 180,
      "academic-passage": 480,
      "choose-response": 180,
      "conversation": 300,
      "announcement": 240,
      "academic-talk": 360,
      "build-sentence": 360,
      "listen-repeat": 240,
      "interview": 240
    };
    return peta[q.tipe] || 300;
  }

  function buatToolbarTes(section, daftar, idx, q, daftarBersih) {
    const prev = idx > 0 ? daftar[idx - 1] : null;
    const next = idx < daftar.length - 1 ? daftar[idx + 1] : null;
    const tipeLabel = T.TIPE[q.tipe] ? T.TIPE[q.tipe].nama : section.nama;

    const timerText = h("span", { class: "ets-timer-value", role: "timer", "aria-live": "off" }, "00:00");
    const timerBox = h("div", { class: "ets-timer" },
      h("span", { class: "ets-timer-icon", "aria-hidden": "true" }, "⏱"),
      timerText);

    let disembunyikan = false;
    const btnHideTime = h("button", {
      type: "button",
      class: "ets-hide-time",
      "aria-pressed": "false",
      onclick: () => {
        disembunyikan = !disembunyikan;
        timerBox.classList.toggle("is-hidden", disembunyikan);
        btnHideTime.setAttribute("aria-pressed", String(disembunyikan));
        btnHideTime.textContent = disembunyikan ? "Show Time" : "Hide Time";
      }
    }, "Hide Time");

    const perbaruiTampilanWaktu = (detik) => {
      const sisa = Math.max(0, Math.round(detik));
      timerText.textContent = T.formatWaktu(sisa);
      timerBox.classList.toggle("is-warning", sisa > 0 && sisa <= 60 && sisa > 30);
      timerBox.classList.toggle("is-danger", sisa <= 30);
    };

    let stopTimer = () => {};
    const kontrolTimer = {
      setDetik: perbaruiTampilanWaktu,
      hentikan() { stopTimer(); },
      mulai(detik, onSelesai) {
        stopTimer();
        stopTimer = T.hitungMundur(detik, perbaruiTampilanWaktu, onSelesai || (() => {}));
      }
    };

    const awalDetik = durasiDefault(section.key, q);
    // Pada tugas menulis bebas (email/discussion) & Speaking, timer disinkronkan oleh modul masing-masing
    if (q.tipe === "email" || q.tipe === "discussion" || section.key === "speaking") {
      perbaruiTampilanWaktu(awalDetik);
    } else {
      kontrolTimer.mulai(awalDetik, () => {
        timerBox.classList.add("is-danger");
      });
    }
    daftarBersih(() => stopTimer());

    const pergiKe = (target) => {
      if (!target) return;
      location.hash = `#/${section.key}/${encodeURIComponent(target.id)}`;
    };

    const el = h("div", { class: "ets-toolbar", role: "region", "aria-label": "Kontrol tes" },
      h("div", { class: "ets-toolbar-left" },
        h("a", { class: "ets-back-list", href: `#/${section.key}`, title: `Kembali ke daftar ${section.nama}` }, "‹ Daftar"),
        h("div", { class: "ets-section-info" },
          h("strong", { class: "ets-section-name" }, section.nama),
          h("span", { class: "ets-task-badge" }, tipeLabel))),
      h("div", { class: "ets-toolbar-center" },
        h("span", { class: "ets-question-indicator" }, `Question ${idx + 1} of ${daftar.length}`)),
      h("div", { class: "ets-toolbar-right" },
        h("div", { class: "ets-timer-group" }, timerBox, btnHideTime),
        h("div", { class: "ets-nav-buttons" },
          h("button", {
            type: "button",
            class: "ets-nav-btn ets-nav-back",
            disabled: !prev,
            onclick: () => pergiKe(prev)
          }, "‹ Back"),
          h("button", {
            type: "button",
            class: "ets-nav-btn ets-nav-next",
            disabled: !next,
            onclick: () => pergiKe(next)
          }, "Next ›"))));

    return { el, kontrolTimer };
  }

  function daftarSoal(wadah, section) {
    const soal = T.bank[section.key];
    wadah.append(
      h("div", { class: "page-heading" },
        h("h1", null, section.nama),
        h("p", { class: "redup" }, section.deskripsi)),
      soal.length === 0 ? h("p", null, "Belum ada soal. Tambahkan lewat menu Tambah Soal.") : "",
      h("div", { class: "grid" },
        soal.map((q, idx) => {
          const sudah = Boolean(T.store.hasil(section.key)[q.id]);
          return h("a", { class: `kartu section ${sudah ? "is-done" : ""}`, href: `#/${section.key}/${encodeURIComponent(q.id)}` },
            h("div", { class: "baris antara card-top-row" },
              h("span", { class: "lencana" }, T.TIPE[q.tipe].nama),
              h("span", { class: "redup card-num" }, `#${idx + 1}`)),
            h("h2", null, q.judul),
            q.aksen ? h("div", { class: "card-accent-row" }, h("span", { class: "aksen-badge" }, `Aksen: ${q.aksen}`)) : "",
            h("p", { class: "redup card-meta" }, `oleh ${q.penulis || "Anonim"}${sudah ? " · ✓ Selesai" : ""}`));
        })));
  }

  function detailSoal(wadah, section, id) {
    const daftar = T.bank[section.key];
    const idx = daftar.findIndex((x) => x.id === id);
    if (idx === -1) return daftarSoal(wadah, section);
    const q = daftar[idx];

    document.body.classList.add("mode-tes");
    const daftarBersih = (fn) => pembersih.push(fn);
    const toolbar = buatToolbarTes(section, daftar, idx, q, daftarBersih);

    wadah.append(
      toolbar.el,
      h("div", { class: "tes-header" },
        h("h1", null, q.judul),
        h("div", { class: "tes-header-meta" },
          q.aksen ? h("span", { class: "aksen-badge" }, `Aksen: ${q.aksen}`) : "",
          h("span", { class: "redup tes-meta" }, `oleh ${q.penulis || "Anonim"}`))));

    section.render(wadah, q, daftarBersih, toolbar.kontrolTimer);
  }

  function render() {
    pembersih.forEach((fn) => fn());
    pembersih = [];
    document.body.classList.remove("mode-tes");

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

    isiCredits(document.getElementById("kaki"));
  }

  /** Footer: identitas pemilik, tim, dan hak cipta. Datanya di data/team.js */
  function isiCredits(kaki) {
    const p = T.pemilik || {};
    const tim = T.tim || [];
    const tautan = [["GitHub", p.github], ["LinkedIn", p.linkedin], ["Instagram", p.instagram], ["Email", p.email && `mailto:${p.email}`]]
      .filter(([, url]) => url)
      .map(([label, url]) => h("a", { href: url, target: "_blank", rel: "noopener" }, label));

    kaki.append(
      h("div", { class: "kredit" },
        h("img", { class: "kredit-logo", src: "assets/logo.png", alt: "", width: 96, height: 96 }),
        h("div", null,
          h("p", { class: "kredit-label" }, "Dibuat oleh"),
          h("h2", null, p.nama),
          h("p", null, [p.peran, p.instansi].filter(Boolean).join(" · ")),
          h("p", { class: "kredit-tautan" }, tautan))),
      tim.length ? h("div", null,
        h("p", { class: "kredit-label" }, "Kontributor"),
        h("ul", { class: "tim" }, tim.map((a) => h("li", null, h("strong", null, a.nama), ` · ${a.peran}`)))) : "",
      h("p", { class: "redup kredit-hak" },
        `© ${new Date().getFullYear()} ${p.nama}. Website latihan TOEFL iBT format 2026. Tidak berafiliasi dengan ETS; TOEFL iBT adalah merek dagang ETS.`));
  }

  T.render = render;
  kerangka();
  window.addEventListener("hashchange", render);
  render();
})(window.TOEFL);
