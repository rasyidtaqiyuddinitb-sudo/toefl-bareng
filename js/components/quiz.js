/* Soal pilihan ganda (dipakai Reading dan Listening). */
(function (T) {
  const { h } = T;
  const HURUF = "ABCDEF";

  /** Untuk Listen and Choose a Response: ucapan hanya terdengar. */
  function tombolDengar(ucapan) {
    const status = h("span", { class: "redup", role: "status" });
    return h("div", { class: "baris" },
      h("button", { class: "btn sekunder", type: "button", onclick: () => T.audio.ucapkan(ucapan, (t) => (status.textContent = t), () => {}) }, "▶ Dengarkan"),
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
      return h("fieldset", { class: "kartu" },
        h("legend", null, `Soal ${i + 1}`),
        s.ucapan ? tombolDengar(s.ucapan) : h("p", { class: "tanya" }, s.pertanyaan),
        s.pilihan.map((teks, j) =>
          h("label", { class: "pilihan" },
            h("input", { type: "radio", name: `${paket.id}-${i}`, onchange: () => (jawabanUser[i] = HURUF[j]) }),
            h("span", null, `${HURUF[j]}. ${teks}`))),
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

    return h("form", { onsubmit: periksa }, daftar, h("div", { class: "baris" }, kirim, ulang), ringkasan);
  };
})(window.TOEFL);
