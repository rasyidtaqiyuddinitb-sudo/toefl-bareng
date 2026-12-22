/* Pemutar "audio" memakai Web Speech API (Text-to-Speech bawaan browser). */
(function (T) {
  const { h } = T;
  const didukung = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
  let giliran = 0; // dipakai untuk membatalkan antrean lama

  /** Pecah transkrip menjadi potongan pendek per kalimat.
      Teks panjang sekaligus sering terhenti di tengah pada sebagian browser. */
  function potong(transkrip) {
    const pembicara = [];
    const hasil = [];
    String(transkrip).split(/\n+/).forEach((baris) => {
      const cocok = baris.match(/^\s*([A-Z][A-Za-z.]*(?: [A-Z0-9][A-Za-z0-9.]*)?):\s*(.*)$/);
      const nama = cocok ? cocok[1] : "";
      const isiBaris = cocok ? cocok[2] : baris;
      if (nama && !pembicara.includes(nama)) pembicara.push(nama);
      const urutan = Math.max(0, pembicara.indexOf(nama));
      (isiBaris.match(/[^.!?]+[.!?]*["']?\s*/g) || []).forEach((kalimat) => {
        if (kalimat.trim()) hasil.push({ teks: kalimat.trim(), urutan });
      });
    });
    return hasil;
  }

  function berhenti() {
    giliran += 1;
    if (didukung) speechSynthesis.cancel();
  }

  function putar(transkrip, kecepatan, onStatus, onSelesai) {
    berhenti();
    const milikku = giliran;
    const bagian = potong(transkrip);
    const suara = speechSynthesis.getVoices().filter((v) => v.lang.startsWith("en"));

    const lanjut = (i) => {
      if (milikku !== giliran) return;
      if (i >= bagian.length) {
        onStatus("Selesai diputar.");
        if (onSelesai) onSelesai();
        return;
      }
      const { teks, urutan } = bagian[i];
      const u = new SpeechSynthesisUtterance(teks);
      u.lang = "en-US";
      u.rate = kecepatan;
      // Bedakan pembicara lewat suara dan nada
      if (suara.length) u.voice = suara[urutan % suara.length];
      u.pitch = urutan % 2 === 0 ? 1 : 1.25;
      let sudah = false;
      let pengaman = null;
      const berikut = () => {
        if (sudah) return;
        sudah = true;
        clearTimeout(pengaman);
        lanjut(i + 1);
      };
      // Sebagian browser tidak mengirim "selesai", jadi beri batas waktu
      pengaman = setTimeout(berikut, (teks.split(/\s+/).length * 700) / kecepatan + 4000);
      u.onend = berikut;
      u.onerror = () => {
        if (milikku !== giliran) return;
        onStatus("Audio gagal diputar. Coba lagi atau pakai Chrome/Edge.");
        berikut();
      };
      onStatus(`Memutar… ${i + 1}/${bagian.length}`);
      speechSynthesis.speak(u);
    };
    lanjut(0);
  }

  /** Putar satu teks, lalu jalankan onSelesai. Tanpa TTS: teks ditampilkan. */
  function ucapkan(teks, onStatus, onSelesai) {
    if (didukung) return putar(teks, 0.95, onStatus, onSelesai);
    onStatus(`Audio tidak didukung. Teks: ${teks}`);
    onSelesai();
  }

  /** Komponen: tombol putar, kecepatan, dan transkrip tersembunyi. */
  function pemutar(transkrip) {
    const status = h("span", { class: "redup", role: "status" },
      didukung ? "" : "Browser ini tidak mendukung Text-to-Speech. Buka transkrip.");
    const kecepatan = h("select", { "aria-label": "Kecepatan audio" },
      [["0.8", "Lambat"], ["0.95", "Normal"], ["1.1", "Cepat"]].map(([v, l]) =>
        h("option", { value: v, selected: v === "0.95" }, l)));

    return h("div", { class: "audio" },
      h("div", { class: "baris" },
        h("button", {
          class: "btn", disabled: !didukung,
          onclick: () => putar(transkrip, Number(kecepatan.value), (s) => (status.textContent = s))
        }, "▶ Putar audio"),
        h("button", {
          class: "btn sekunder", disabled: !didukung,
          onclick: () => { berhenti(); status.textContent = "Dihentikan."; }
        }, "■ Stop"),
        kecepatan,
        status),
      h("details", null,
        h("summary", null, "Tampilkan / sembunyikan transkrip"),
        T.paragraf(transkrip)));
  }

  T.audio = { pemutar, ucapkan, berhenti };
})(window.TOEFL);
