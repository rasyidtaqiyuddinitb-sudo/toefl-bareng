/* Section LISTENING: Choose a Response, Conversation, Announcement, Academic Talk */
(function (T) {
  const { h } = T;

  T.daftarkanSection({
    key: "listening",
    nama: "Listening",
    deskripsi: "Choose a Response, percakapan, pengumuman, dan academic talk.",

    render(wadah, q, saatKeluar) {
      const audioUrl = q.audioUrl || q.audio || "";
      wadah.append(
        h("div", { class: "kartu listening-panel" },
          h("p", { class: "listening-instruksi" }, q.tipe === "choose-response"
            ? "Dengarkan setiap ucapan, lalu pilih respons yang paling tepat."
            : "Dengarkan rekaman terlebih dahulu, lalu jawab pertanyaan di bawah. Coba tanpa membuka transkrip."),
          (q.transkrip || audioUrl) ? T.audio.pemutar(q.transkrip, { audioUrl }) : ""),
        T.kuis("listening", q));
      saatKeluar(() => T.audio.stopAudio());
    }
  });
})(window.TOEFL);
