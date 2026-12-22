/* Section READING: Complete the Words, Daily Life, Academic Passage */
(function (T) {
  const { h } = T;

  /** "impor[tant]" menjadi "impor" + kotak isian untuk "tant". */
  function lengkapiKata(q) {
    const kunci = [];
    const kotak = [];
    const paragraf = h("p", null, q.teks.split(/\[([A-Za-z]+)\]/).map((bagian, i) => {
      if (i % 2 === 0) return bagian;
      const input = h("input", {
        type: "text", class: "rumpang", maxlength: bagian.length, style: `width:${bagian.length + 1.2}ch`,
        autocomplete: "off", spellcheck: "false", "aria-label": `Huruf yang hilang nomor ${kunci.length + 1}`
      });
      kunci.push(bagian);
      kotak.push(input);
      return input;
    }));

    const skor = h("p", { class: "skor", role: "status" });
    const jawaban = h("p", { hidden: true });
    function periksa(e) {
      e.preventDefault();
      let benar = 0;
      kotak.forEach((input, i) => {
        const tepat = input.value.trim().toLowerCase() === kunci[i].toLowerCase();
        if (tepat) benar += 1;
        input.className = `rumpang ${tepat ? "benar" : "salah"}`;
        input.readOnly = true;
      });
      skor.textContent = `Skor: ${benar} dari ${kunci.length}`;
      jawaban.textContent = `Kunci huruf yang hilang: ${kunci.map((k, i) => `${i + 1}. ${k}`).join("  ")}`;
      jawaban.hidden = false;
      T.store.simpanHasil("reading", q.id, { benar, total: kunci.length });
    }

    return h("form", { class: "kartu bacaan", onsubmit: periksa },
      h("p", { class: "redup" }, "Fill in the missing letters in the paragraph."),
      paragraf,
      h("div", { class: "baris" },
        h("button", { class: "btn", type: "submit" }, "Periksa jawaban"),
        h("button", { class: "btn sekunder", type: "button", onclick: () => T.render() }, "Kerjakan ulang")),
      skor, jawaban);
  }

  T.daftarkanSection({
    key: "reading",
    nama: "Reading",
    deskripsi: "Complete the Words, Read in Daily Life, dan Academic Passage.",

    render(wadah, q) {
      if (q.tipe === "complete-words") return wadah.append(lengkapiKata(q));
      wadah.append(
        h("div", { class: "dua-kolom" },
          h("article", { class: "kartu bacaan" }, T.paragraf(q.bacaan)),
          h("div", null, T.kuis("reading", q))));
    }
  });
})(window.TOEFL);
