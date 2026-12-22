/* Section SPEAKING: Listen and Repeat (8–12 detik) & Take an Interview (45 detik, tanpa prep time).
   Seluruh soal menggunakan audio MP3 multi-aksen native resmi TOEFL iBT 2026. */
(function (T) {
  const { h } = T;

  /** Listen and Repeat: 8–12 detik, makin panjang kalimat makin lama (standar ETS 2026). */
  const detikUlang = (kalimat) => Math.min(12, Math.max(8, Math.ceil(T.hitungKata(kalimat) * 0.6) + 5));

  T.daftarkanSection({
    key: "speaking",
    nama: "Speaking",
    deskripsi: "Listen and Repeat dan Take an Interview dengan audio multi-aksen & timer otomatis.",

    render(wadah, q, saatKeluar, kontrolTimer) {
      const ulang = q.tipe === "listen-repeat";
      const daftar = ulang ? q.kalimat : q.pertanyaan;
      const daftarAudio = Array.isArray(q.audio) ? q.audio : [];
      const aksen = q.aksen || "North American (en-US)";
      let nomor = 0;
      let stop = () => {};
      let sesi = 0; // membatalkan giliran lama saat pindah/ulang

      const judul = h("h2");
      const fase = h("p", { class: "fase" });
      const angka = h("p", { class: "angka", role: "timer" });
      const status = h("p", { class: "redup speaking-status", role: "status" });
      const infoSuara = h("p", { class: "redup audio-voice speaking-voice" });
      const teks = h("p", { class: "tanya", hidden: true });
      const kecepatan = h("select", { "aria-label": "Kecepatan audio", class: "audio-rate" },
        [["0.85", "0.85× Lambat"], ["0.94", "0.94× Sedang"], ["1.0", "1.0× Normal"], ["1.1", "1.1× Cepat"]].map(([v, l]) =>
          h("option", { value: v, selected: v === "1.0" }, l)));
      const mulai = h("button", { class: "btn", type: "button", onclick: jalankan });
      const stopBtn = h("button", { class: "btn sekunder", type: "button", disabled: true, onclick: () => {
        batalkan();
        kotak.className = "kartu timer";
        fase.textContent = "Dihentikan";
        status.textContent = "Tekan Dengarkan untuk mengulang.";
        mulai.disabled = false;
        stopBtn.disabled = true;
      } }, "■ Stop");
      const lanjut = h("button", { class: "btn sekunder", type: "button", onclick: () => pindah(nomor + 1) }, "Berikutnya →");
      const lihat = h("button", { class: "btn sekunder", type: "button", onclick: () => (teks.hidden = !teks.hidden) }, "Lihat teks");

      const panelMeta = h("div", { class: "speaking-meta" },
        h("span", { class: "aksen-badge aksen-badge-kecil" }, `Aksen: ${aksen}`),
        h("span", { class: "redup speaking-rule" }, ulang ? "Ulangi langsung (8–12 dtk)" : "Tanpa waktu persiapan · 45 dtk"));

      const kotak = h("div", { class: "kartu timer" },
        panelMeta,
        judul,
        fase,
        angka,
        teks,
        h("div", { class: "baris tengah" }, mulai, stopBtn, kecepatan, lihat, lanjut),
        status,
        infoSuara);
      const evaluasi = h("div", { class: "kartu", hidden: true });
      const lama = () => (ulang ? detikUlang(daftar[nomor]) : q.bicara);

      function sinkronTimer(detik) {
        angka.textContent = T.formatWaktu(detik);
        if (kontrolTimer) kontrolTimer.setDetik(detik);
      }

      function batalkan() {
        sesi += 1;
        stop();
        stop = () => {};
        T.audio.stopAudio();
      }

      function pindah(n) {
        batalkan();
        if (n >= daftar.length) return selesai();
        nomor = n;
        judul.textContent = `${ulang ? "Kalimat" : "Pertanyaan"} ${n + 1} dari ${daftar.length}`;
        kotak.className = "kartu timer";
        fase.textContent = "Siap?";
        sinkronTimer(lama());
        teks.textContent = daftar[n];
        teks.hidden = true;
        // Standar TOEFL iBT: teks prompt disembunyikan sampai audio/jawaban selesai
        lihat.hidden = true;
        status.textContent = "Siap diputar";
        infoSuara.textContent = daftarAudio[n]
          ? `Audio Native (${aksen} · MP3 Studio)`
          : `Audio ${aksen} (otomatis)`;
        mulai.disabled = false;
        stopBtn.disabled = true;
        mulai.textContent = "▶ Dengarkan & jawab";
        lanjut.textContent = n === daftar.length - 1 ? "Selesai" : "Berikutnya →";
      }

      function jalankan() {
        batalkan();
        const milikku = sesi;
        const audioUrl = daftarAudio[nomor] || "";
        teks.hidden = true;
        lihat.hidden = true;
        mulai.disabled = true;
        stopBtn.disabled = false;
        kotak.className = "kartu timer persiapan";
        fase.textContent = "Dengarkan…";
        sinkronTimer(lama());

        T.audio.playAudio({ audioUrl, transkrip: daftar[nomor] }, {
          mode: "speaking",
          aksen,
          rate: Number(kecepatan.value),
          onStatus: (s) => { if (milikku === sesi) status.textContent = s; },
          onVoiceInfo: (info) => { if (milikku === sesi) infoSuara.textContent = info; },
          onStop: () => {
            if (milikku !== sesi) return;
            mulai.disabled = false;
            stopBtn.disabled = true;
          },
          onEnded: () => {
            if (milikku !== sesi) return;
            mulai.disabled = false;
            stopBtn.disabled = true;
            T.beep();
            kotak.className = "kartu timer bicara";
            fase.textContent = "Bicara sekarang!";
            status.textContent = ulang ? "Ulangi kalimat sejelas dan selengkap mungkin." : "Jawab pertanyaan dengan lancar dan terstruktur.";
            stop = T.hitungMundur(lama(), (s) => sinkronTimer(s), () => {
              T.beep();
              kotak.className = "kartu timer";
              fase.textContent = "Waktu habis";
              status.textContent = "Kamu bisa membuka teks untuk mengevaluasi jawabanmu.";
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
            ? "Seberapa lengkap, akurat, dan jelas pelafalanmu saat mengulang kalimat?"
            : "Apakah jawabanmu relevan, runtut, lancar, dan jelas dalam 45 detik?"),
          h("div", { class: "baris" },
            [0, 1, 2, 3, 4, 5].map((n) => h("button", {
              class: "btn sekunder",
              type: "button",
              onclick: () => {
                T.store.simpanHasil("speaking", q.id, { nilaiDiri: n });
                info.textContent = `Tersimpan: ${n}/5`;
              }
            }, String(n))),
            info),
          h("details", null,
            h("summary", null, `Lihat semua teks (${aksen})`),
            h("ol", null, daftar.map((d) => h("li", null, d)))),
          h("div", { class: "baris" },
            h("button", { class: "btn", type: "button", onclick: () => T.render() }, "Ulangi latihan")));
      }

      wadah.append(
        h("div", { class: "kartu prompt" },
          h("div", { class: "speaking-prompt-head" },
            h("strong", null, ulang ? "Listen and Repeat Scenario" : "Interview Prompt"),
            h("span", { class: "aksen-badge" }, `Aksen: ${aksen}`)),
          T.paragraf(q.situasi)),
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
