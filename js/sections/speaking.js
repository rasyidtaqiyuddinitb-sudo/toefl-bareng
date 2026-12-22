/* Section SPEAKING: Listen and Repeat, Take an Interview (tanpa waktu persiapan). */
(function (T) {
  const { h } = T;

  /** Listen and Repeat: 8–12 detik, makin panjang kalimat makin lama. */
  const detikUlang = (kalimat) => Math.min(12, Math.max(8, Math.ceil(T.hitungKata(kalimat) * 0.6) + 5));

  T.daftarkanSection({
    key: "speaking",
    nama: "Speaking",
    deskripsi: "Listen and Repeat dan Take an Interview dengan timer otomatis.",

    render(wadah, q, saatKeluar) {
      const ulang = q.tipe === "listen-repeat";
      const daftar = ulang ? q.kalimat : q.pertanyaan;
      let nomor = 0;
      let stop = () => {};
      let sesi = 0; // membatalkan giliran lama saat pindah/ulang

      const judul = h("h2");
      const fase = h("p", { class: "fase" });
      const angka = h("p", { class: "angka", role: "timer" });
      const status = h("p", { class: "redup", role: "status" });
      const teks = h("p", { class: "tanya", hidden: true });
      const mulai = h("button", { class: "btn", onclick: jalankan });
      const lanjut = h("button", { class: "btn sekunder", onclick: () => pindah(nomor + 1) }, "Berikutnya →");
      const lihat = h("button", { class: "btn sekunder", onclick: () => (teks.hidden = !teks.hidden) }, "Lihat teks");
      const kotak = h("div", { class: "kartu timer" }, judul, fase, angka, teks, h("div", { class: "baris tengah" }, mulai, lihat, lanjut), status);
      const evaluasi = h("div", { class: "kartu", hidden: true });
      const lama = () => (ulang ? detikUlang(daftar[nomor]) : q.bicara);

      function batalkan() {
        sesi += 1;
        stop();
        T.audio.stopAudio();
      }

      function pindah(n) {
        batalkan();
        if (n >= daftar.length) return selesai();
        nomor = n;
        judul.textContent = `${ulang ? "Kalimat" : "Pertanyaan"} ${n + 1} dari ${daftar.length}`;
        kotak.className = "kartu timer";
        fase.textContent = "Siap?";
        angka.textContent = T.formatWaktu(lama());
        teks.textContent = daftar[n];
        teks.hidden = true;
        lihat.hidden = ulang; // teks Listen and Repeat baru boleh dilihat setelah menjawab
        status.textContent = "";
        mulai.textContent = "▶ Dengarkan & jawab";
        lanjut.textContent = n === daftar.length - 1 ? "Selesai" : "Berikutnya →";
      }

      function jalankan() {
        batalkan();
        const milikku = sesi;
        teks.hidden = true;
        kotak.className = "kartu timer persiapan";
        fase.textContent = "Dengarkan…";
        T.audio.playAudio(daftar[nomor], {
          mode: "speaking",
          rate: 1.0,
          onStatus: (s) => (status.textContent = s),
          onEnded: () => {
          if (milikku !== sesi) return;
          T.beep();
          kotak.className = "kartu timer bicara";
          fase.textContent = "Bicara sekarang!";
          stop = T.hitungMundur(lama(), (s) => (angka.textContent = T.formatWaktu(s)), () => {
            T.beep();
            kotak.className = "kartu timer";
            fase.textContent = "Waktu habis";
            mulai.textContent = "Ulangi";
            lihat.hidden = false;
          });
        }
        });
      }

      function selesai() {
        const info = h("span", { class: "redup", role: "status" });
        kotak.hidden = true;
        evaluasi.hidden = false;
        T.store.simpanHasil("speaking", q.id, T.store.hasil("speaking")[q.id] || { nilaiDiri: null });
        evaluasi.replaceChildren(
          h("h3", null, "Nilai dirimu sendiri (0–5)"),
          h("p", null, ulang
            ? "Seberapa lengkap dan jelas kamu mengulang kalimatnya?"
            : "Apakah jawabanmu relevan, lancar, dan jelas?"),
          h("div", { class: "baris" },
            [0, 1, 2, 3, 4, 5].map((n) => h("button", {
              class: "btn sekunder",
              onclick: () => {
                T.store.simpanHasil("speaking", q.id, { nilaiDiri: n });
                info.textContent = `Tersimpan: ${n}/5`;
              }
            }, String(n))),
            info),
          h("details", null, h("summary", null, "Lihat semua teks"), h("ol", null, daftar.map((d) => h("li", null, d)))),
          h("button", { class: "btn", onclick: () => T.render() }, "Ulangi latihan"));
      }

      wadah.append(
        h("div", { class: "kartu prompt" }, T.paragraf(q.situasi)),
        kotak,
        evaluasi,
        h("div", { class: "kartu" },
          h("label", { for: "catatan" }, "Catatan poin jawaban (tersimpan otomatis)"),
          h("textarea", {
            id: "catatan", rows: 5, value: T.store.teks(q.id),
            oninput: (e) => T.store.simpanTeks(q.id, e.target.value)
          })));
      pindah(0);
      saatKeluar(batalkan);
    }
  });
})(window.TOEFL);
