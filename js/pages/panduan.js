/* Halaman "Panduan Kontributor & Tambah Soal": form → Export JSON. */
(function (T) {
  const { h } = T;

  /* Kolom form tiap tipe tugas diatur di js/core/types.js */
  function kolom(labelTeks, kontrol) {
    return h("label", { class: "kolom" }, h("span", null, labelTeks), kontrol);
  }

  function blokSoal(audio) {
    const ref = {
      tanya: h("input", { type: "text" }),
      pilihan: [0, 1, 2, 3].map(() => h("input", { type: "text" })),
      jawaban: h("select", null, [..."ABCD"].map((x) => h("option", { value: x }, x))),
      pembahasan: h("textarea", { rows: 2 })
    };
    ref.el = h("fieldset", { class: "kartu" },
      h("legend", null, "Soal pilihan ganda"),
      kolom(audio ? "Ucapan yang didengar" : "Pertanyaan", ref.tanya),
      ref.pilihan.map((p, i) => kolom(`Pilihan ${"ABCD"[i]}`, p)),
      kolom("Jawaban benar", ref.jawaban),
      kolom("Pembahasan", ref.pembahasan),
      h("button", { class: "btn sekunder", type: "button", onclick: () => ref.el.remove() }, "Hapus soal ini"));
    ref.ambil = () => ({
      [audio ? "ucapan" : "pertanyaan"]: ref.tanya.value.trim(),
      pilihan: ref.pilihan.map((p) => p.value.trim()),
      jawaban: ref.jawaban.value,
      pembahasan: ref.pembahasan.value.trim()
    });
    return ref;
  }

  const perBaris = (v) => v.split(/\n+/).map((b) => b.trim()).filter(Boolean);
  const belah = (baris, pemisah) => {
    const i = baris.indexOf(pemisah);
    return [baris.slice(0, Math.max(0, i)).trim(), baris.slice(i + 1).trim()];
  };

  /* Cara mengubah isi kolom menjadi data, sesuai jenisnya */
  const UBAH = {
    teks: (v) => v,
    panjang: (v) => v,
    angka: Number,
    baris: perBaris,
    diskusi: (v) => perBaris(v).map((b) => { const [nama, pendapat] = belah(b, ":"); return { nama, pendapat }; }),
    susun: (v) => perBaris(v).map((b) => { const [awal, jawaban] = belah(b, "|"); return { awal, jawaban }; })
  };

  function buatForm(tipe) {
    const info = T.TIPE[tipe];
    const judul = h("input", { type: "text" });
    const penulis = h("input", { type: "text", value: T.store.peserta });
    const pengambil = [];

    const elemen = info.kolom.map(([kunci, label, jenis, awal]) => {
      if (jenis === "pg" || jenis === "pg-audio") {
        const daftar = h("div");
        const blok = [];
        const tambah = () => {
          const b = blokSoal(jenis === "pg-audio");
          blok.push(b);
          daftar.append(b.el);
        };
        tambah();
        pengambil.push([kunci, () => blok.filter((b) => b.el.isConnected).map((b) => b.ambil())]);
        return h("div", null, daftar, h("button", { class: "btn sekunder", type: "button", onclick: tambah }, "+ Tambah pertanyaan"));
      }
      const kontrol = jenis === "angka" ? h("input", { type: "number", min: 1, value: awal })
        : jenis === "teks" ? h("input", { type: "text" })
          : h("textarea", { rows: 4 });
      pengambil.push([kunci, () => UBAH[jenis](kontrol.value.trim())]);
      return kolom(label, kontrol);
    });

    /** Ubah isi form menjadi objek soal. */
    function ambil() {
      const hasil = {
        section: info.section,
        id: `${info.section[0]}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`,
        tipe,
        judul: judul.value.trim(),
        penulis: penulis.value.trim() || "Anonim"
      };
      pengambil.forEach(([kunci, baca]) => (hasil[kunci] = baca()));
      return hasil;
    }

    return { el: h("div", null, kolom("Judul", judul), kolom("Nama pembuat soal", penulis), elemen), ambil };
  }

  function unduh(nama, isi) {
    const url = URL.createObjectURL(new Blob([isi], { type: "application/json" }));
    const a = h("a", { href: url, download: nama });
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  T.halaman.panduan = function (wadah) {
    let form;
    const tempat = h("div");
    const pesan = h("div", { role: "status" });
    const keluaran = h("textarea", { rows: 12, readonly: true, "aria-label": "Hasil JSON" });
    const kotakHasil = h("div", { hidden: true });

    const pilihTipe = h("select", { onchange: () => ganti() },
      T.sections.map((s) => h("optgroup", { label: s.nama },
        Object.entries(T.TIPE).filter(([, t]) => t.section === s.key).map(([k, t]) => h("option", { value: k }, t.nama)))));

    function ganti() {
      form = buatForm(pilihTipe.value);
      tempat.replaceChildren(form.el);
      pesan.replaceChildren();
      kotakHasil.hidden = true;
    }

    function ekspor() {
      const soal = form.ambil();
      const { masalah } = T.periksa({ [soal.section]: [soal] });
      if (masalah.length) {
        kotakHasil.hidden = true;
        pesan.replaceChildren(h("ul", { class: "peringatan" }, masalah.map((m) => h("li", null, m.replace(/^.*?\): /, "")))));
        return;
      }
      keluaran.value = JSON.stringify(soal, null, 2) + ",";
      kotakHasil.hidden = false;
      pesan.replaceChildren(h("p", null, "Format benar. Salin lalu kirim ke grup WA."));
    }

    ganti();
    wadah.append(
      h("h1", null, "Panduan Kontributor & Tambah Soal"),
      h("div", { class: "kartu" },
        h("h2", null, "Untuk penyumbang soal"),
        h("ol", null,
          h("li", null, "Pilih tipe tugas, lalu isi form di bawah."),
          h("li", null, "Tekan Export JSON, lalu salin atau unduh hasilnya."),
          h("li", null, "Kirim ke grup WA.")),
        h("h2", null, "Untuk penggabung soal"),
        h("ol", null,
          h("li", null, "Buka data/questionsData.js."),
          h("li", null, "Lihat nilai \"section\" pada kiriman, cari komentar TAMBAHKAN SOAL BARU DI SINI untuk section itu."),
          h("li", null, "Tempel tepat di atas komentar, simpan, lalu muat ulang halaman.")),
        h("p", { class: "redup" }, "Tulis soal buatan sendiri. Jangan menyalin dari buku atau tes resmi.")),
      h("div", { class: "kartu" },
        kolom("Tipe tugas", pilihTipe),
        tempat,
        h("button", { class: "btn", type: "button", onclick: ekspor }, "Export JSON"),
        pesan,
        kotakHasil));

    kotakHasil.append(
      keluaran,
      h("div", { class: "baris" },
        h("button", {
          class: "btn wa", type: "button",
          onclick: async () => {
            const ok = await T.salin(keluaran.value);
            pesan.replaceChildren(h("p", null, ok ? "JSON disalin. Tempel di grup WA." : "Gagal menyalin, salin manual."));
          }
        }, "Salin JSON"),
        // Unduhan diblokir jika web tampil di dalam bingkai (mis. pratinjau online)
        h("button", {
          class: "btn sekunder", type: "button", hidden: window.self !== window.top,
          onclick: () => unduh(`soal-${pilihTipe.value}.json`, keluaran.value.replace(/,$/, ""))
        }, "Unduh file .json")));
  };
})(window.TOEFL);
