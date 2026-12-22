/* Soal pilihan ganda (dipakai Reading dan Listening). */
(function (T) {
  const { h } = T;
  const HURUF = "ABCDEF";

  /** Untuk Listen and Choose a Response: ucapan diputar lewat playAudio/stopAudio. */
  function tombolDengar(ucapan, audioUrl, aksen) {
    const status = h("span", { class: "audio-status", role: "status" });
    const btnStop = h("button", {
      class: "btn sekunder btn-kecil",
      type: "button",
      disabled: true,
      onclick: () => {
        T.audio.stopAudio();
        btnStop.disabled = true;
        status.textContent = "Dihentikan.";
      }
    }, "■ Stop");

    const btnPlay = h("button", {
      class: "btn btn-kecil",
      type: "button",
      onclick: () => {
        btnStop.disabled = false;
        T.audio.playAudio({ audioUrl: audioUrl || "", transkrip: ucapan }, {
          mode: "choose-response",
          aksen: aksen || "",
          rate: 1.0,
          onStatus: (t) => (status.textContent = t),
          onStop: () => {
            btnStop.disabled = true;
            status.textContent = "";
          },
          onEnded: () => { btnStop.disabled = true; }
        });
      }
    }, "▶ Dengarkan");

    return h("div", { class: "baris" },
      btnPlay,
      btnStop,
      aksen ? h("span", { class: "aksen-badge aksen-badge-kecil" }, aksen) : "",
      status);
  }

  T.kuis = function (section, paket) {
    const jawabanUser = new Array(paket.soal.length).fill(null);
    const ringkasan = h("p", { class: "skor", role: "status" });
    const pembahasan = [];
    let sudahDiingatkan = false;

    const daftar = paket.soal.map((s, i) => {
      const bahas = h("div", { class: "pembahasan", hidden: true });
      pembahasan.push(bahas);
      return h("fieldset", { class: "kartu soal-kartu" },
        h("legend", null, `Question ${i + 1} of ${paket.soal.length}`),
        s.ucapan ? tombolDengar(s.ucapan, s.audioUrl || s.audio, s.aksen || paket.aksen || "") : h("p", { class: "tanya" }, s.pertanyaan),
        h("div", { class: "pilihan-list" },
          s.pilihan.map((teks, j) =>
            h("label", { class: "pilihan" },
              h("input", { type: "radio", name: `${paket.id}-${i}`, onchange: () => (jawabanUser[i] = HURUF[j]) }),
              h("span", { class: "pilihan-huruf" }, HURUF[j]),
              h("span", { class: "pilihan-teks" }, teks)))),
        bahas);
    });

    const kirim = h("button", { class: "btn", type: "submit" }, "Periksa jawaban");
    const ulang = h("button", { class: "btn sekunder", type: "button", hidden: true, onclick: () => T.render() }, "Kerjakan ulang");

    function periksa(event) {
      event.preventDefault();
      const kosong = jawabanUser.filter((j) => j === null).length;
      if (kosong && !sudahDiingatkan) {
        sudahDiingatkan = true;
        ringkasan.textContent = `${kosong} soal belum dijawab. Tekan sekali lagi untuk tetap memeriksa.`;
        return;
      }

      let benar = 0;
      paket.soal.forEach((s, i) => {
        const tepat = jawabanUser[i] === s.jawaban;
        if (tepat) benar += 1;
        pembahasan[i].hidden = false;
        pembahasan[i].className = `pembahasan ${tepat ? "benar" : "salah"}`;
        pembahasan[i].replaceChildren(
          h("strong", null, tepat ? "✓ Benar" : `✗ Jawaban yang tepat: ${s.jawaban}`),
          s.ucapan ? h("p", null, `Yang diucapkan: "${s.ucapan}"`) : "",
          h("p", null, s.pembahasan));
      });

      daftar.forEach((f) => (f.disabled = true));
      kirim.hidden = true;
      ulang.hidden = false;
      ringkasan.textContent = `Skor: ${benar} dari ${paket.soal.length}`;
      T.store.simpanHasil(section, paket.id, { benar, total: paket.soal.length });
    }

    return h("form", { onsubmit: periksa, class: "kuis-form" }, daftar, h("div", { class: "baris kuis-aksi" }, kirim, ulang), ringkasan);
  };
})(window.TOEFL);
