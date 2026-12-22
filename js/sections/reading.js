/* Section READING: Complete the Words, Daily Life, Academic Passage */
(function (T) {
  const { h } = T;

  /** "impor[tant]" menjadi "impor" + kotak isian untuk "tant". */
  function lengkapiKata(q) {
    const kunci = [];
    const kotak = [];
    const paragraf = h("p", { class: "reading-cloze-text" }, q.teks.split(/\[([A-Za-z]+)\]/).map((bagian, i) => {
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

    return h("form", { class: "kartu bacaan reading-cloze", onsubmit: periksa },
      h("div", { class: "panel-header" }, h("span", null, "Complete the Words")),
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
      const labelBacaan = q.tipe === "daily-life" ? "Reading Text" : "Reading Passage";
      wadah.append(
        h("div", { class: "reading-split" },
          h("article", { class: "kartu bacaan reading-passage", "aria-label": labelBacaan },
            h("div", { class: "panel-header" },
              h("span", null, labelBacaan),
              h("span", { class: "panel-header-sub" }, q.judul)),
            h("div", { class: "reading-passage-body" }, T.paragraf(q.bacaan))),
          h("div", { class: "reading-questions", "aria-label": "Pertanyaan Reading" },
            T.kuis("reading", q))));
    }
  });
})(window.TOEFL);
