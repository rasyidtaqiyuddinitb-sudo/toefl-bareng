/* Section LISTENING: Choose a Response, Conversation, Announcement, Academic Talk */
(function (T) {
  const { h } = T;

  T.daftarkanSection({
    key: "listening",
    nama: "Listening",
    deskripsi: "Choose a Response, percakapan, pengumuman, dan academic talk.",

    render(wadah, q, saatKeluar) {
      wadah.append(
        h("div", { class: "kartu" },
          h("p", null, q.tipe === "choose-response"
            ? "Dengarkan ucapannya, lalu pilih respons yang paling tepat."
            : "Dengarkan dulu, lalu jawab pertanyaannya. Coba tanpa membuka transkrip."),
          q.transkrip ? T.audio.pemutar(q.transkrip) : ""),
        T.kuis("listening", q));
      saatKeluar(T.audio.berhenti);
    }
  });
})(window.TOEFL);
