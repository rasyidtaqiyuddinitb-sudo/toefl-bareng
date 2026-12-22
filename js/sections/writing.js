/* Section WRITING: Build a Sentence, Write an Email, Academic Discussion */
(function (T) {
  const { h } = T;

  const acak = (list) => {
    const hasil = [...list];
    for (let i = hasil.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [hasil[i], hasil[j]] = [hasil[j], hasil[i]];
    }
    return hasil;
  };

  /** Susun potongan kata dengan cara diklik. */
  function susunKalimat(q) {
    const soal = q.kalimat.map((k, no) => {
      const benar = k.jawaban.split("/").map((p) => p.trim()).filter(Boolean);
      const dipilih = [];
      const bank = h("div", { class: "keping" });
      const jawab = h("div", { class: "keping jawab", "aria-label": "Kalimat susunanmu" });
      const bahas = h("div", { hidden: true });
      const keping = acak(benar).map((teks) => ({ teks }));
      let terkunci = false;

      function gambar() {
        const tombol = (item, aksi) => h("button", { type: "button", class: "btn sekunder", disabled: terkunci, onclick: aksi }, item.teks);
        jawab.replaceChildren(...dipilih.map((item) => tombol(item, () => { dipilih.splice(dipilih.indexOf(item), 1); gambar(); })));
        bank.replaceChildren(...keping.filter((item) => !dipilih.includes(item)).map((item) => tombol(item, () => { dipilih.push(item); gambar(); })));
      }
      gambar();

      return {
        el: h("fieldset", { class: "kartu" },
          h("legend", null, `Soal ${no + 1}`),
          h("p", { class: "tanya" }, k.awal), jawab, bank, bahas),
        periksa() {
          const tepat = dipilih.map((i) => i.teks).join(" ") === benar.join(" ");
          terkunci = true;
          gambar();
          bahas.hidden = false;
          bahas.className = `pembahasan ${tepat ? "benar" : "salah"}`;
          bahas.textContent = tepat ? "✓ Benar" : `✗ Susunan yang tepat: ${benar.join(" ")}`;
          return tepat;
        }
      };
    });

    const skor = h("p", { class: "skor", role: "status" });
    const periksa = h("button", {
      class: "btn", type: "button",
      onclick: () => {
        const benar = soal.filter((s) => s.periksa()).length;
        skor.textContent = `Skor: ${benar} dari ${soal.length}`;
        periksa.hidden = true;
        T.store.simpanHasil("writing", q.id, { benar, total: soal.length });
      }
    }, "Periksa jawaban");

    return h("div", null,
      h("p", { class: "redup" }, "Klik potongan kata sesuai urutan untuk membalas kalimat pertama."),
      soal.map((s) => s.el),
      h("div", { class: "baris" }, periksa,
        h("button", { class: "btn sekunder", type: "button", onclick: () => T.render() }, "Kerjakan ulang")),
      skor);
  }

  function materi(q) {
    if (q.tipe === "discussion") {
      return h("div", { class: "kartu bacaan" },
        h("h3", null, "Professor"),
        T.paragraf(q.pertanyaanDosen),
        q.diskusi.map((d) => h("blockquote", null, h("strong", null, d.nama), T.paragraf(d.pendapat))));
    }
    return h("div", { class: "kartu bacaan" },
      T.paragraf(q.situasi),
      h("p", null, h("strong", null, "Write an email. In your email, do the following:")),
      h("ul", null, q.poin.map((p) => h("li", null, p))),
      h("p", null, "Write as much as you can and in complete sentences."),
      h("p", null, h("strong", null, "To: "), q.kepada),
      h("p", null, h("strong", null, "Subject: "), q.subjek));
  }

  /** Editor dengan timer dan penghitung kata (Email & Discussion). */
  function tulisBebas(q, saatKeluar, kontrolTimer) {
    let stop = () => {};
    let berjalan = false;
    const angka = h("strong", { class: "angka-kecil", role: "timer" }, T.formatWaktu(q.waktuMenit * 60));
    const jumlah = h("span", { class: "hitung-kata" });
    const status = h("p", { class: "redup", role: "status" }, "Tekan Mulai untuk menulis.");
    const area = h("textarea", {
      id: "esai", rows: 16, readonly: true, spellcheck: "false", value: T.store.teks(q.id),
      placeholder: "Write your response in English…",
      oninput: () => { T.store.simpanTeks(q.id, area.value); perbaruiJumlah(); }
    });
    const mulai = h("button", { class: "btn", onclick: jalankan }, "Mulai");
    const selesai = h("button", { class: "btn sekunder", hidden: true, onclick: () => akhiri("Jawaban disimpan.") }, "Selesai & simpan");

    function perbaruiJumlah() {
      const n = T.hitungKata(area.value);
      if (q.minKata) {
        jumlah.textContent = `${n} kata (target minimal ${q.minKata})`;
        jumlah.classList.toggle("tercapai", n >= q.minKata);
      } else if (q.tipe === "email") {
        jumlah.textContent = `${n} kata (disarankan 80–120+ kata)`;
        jumlah.classList.toggle("tercapai", n >= 80);
      } else {
        jumlah.textContent = `${n} kata`;
        jumlah.classList.remove("tercapai");
      }
    }

    function jalankan() {
      berjalan = true;
      area.readOnly = false;
      area.focus();
      mulai.hidden = true;
      selesai.hidden = false;
      status.textContent = "Waktu berjalan.";
      stop = T.hitungMundur(q.waktuMenit * 60,
        (s) => {
          angka.textContent = T.formatWaktu(s);
          if (kontrolTimer) kontrolTimer.setDetik(s);
        },
        () => { T.beep(); akhiri("Waktu habis. Jawaban disimpan."); });
    }

    function akhiri(pesan) {
      if (!berjalan) return;
      berjalan = false;
      stop();
      area.readOnly = true;
      selesai.hidden = true;
      mulai.hidden = false;
      mulai.textContent = "Lanjutkan / ulangi";
      status.textContent = pesan;
      T.store.simpanHasil("writing", q.id, { kata: T.hitungKata(area.value) });
    }

    saatKeluar(() => stop());
    perbaruiJumlah();

    return h("div", { class: "dua-kolom" },
      materi(q),
      h("div", { class: "kartu" },
        h("div", { class: "baris antara" }, angka, jumlah),
        h("label", { for: "esai" }, "Jawabanmu"),
        area,
        h("div", { class: "baris" }, mulai, selesai,
          h("button", {
            class: "btn sekunder",
            onclick: async () => {
              const ok = await T.salin(area.value);
              status.textContent = ok ? "Jawaban disalin." : "Gagal menyalin, salin manual.";
            }
          }, "Salin jawaban")),
        status));
  }

  T.daftarkanSection({
    key: "writing",
    nama: "Writing",
    deskripsi: "Build a Sentence, Write an Email, dan Academic Discussion.",

    render(wadah, q, saatKeluar, kontrolTimer) {
      wadah.append(q.tipe === "build-sentence" ? susunKalimat(q) : tulisBebas(q, saatKeluar, kontrolTimer));
    }
  });
})(window.TOEFL);
