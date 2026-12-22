/* Section LISTENING: Choose a Response, Conversation, Announcement, Academic Talk */
(function (T) {
  const { h } = T;

  T.daftarkanSection({
    key: "listening",
    nama: "Listening",
    deskripsi: "Choose a Response, percakapan, pengumuman, dan academic talk.",

    render(wadah, q, saatKeluar) {
      const audioUrl = q.audioUrl || q.audio || "";
      const aksen = q.aksen || "";
      wadah.append(
        h("div", { class: "kartu listening-panel" },
          h("div", { class: "listening-header" },
            h("p", { class: "listening-instruksi" }, q.tipe === "choose-response"
              ? "Dengarkan setiap ucapan, lalu pilih respons yang paling tepat."
              : "Dengarkan rekaman terlebih dahulu, lalu jawab pertanyaan di bawah. Coba tanpa membuka transkrip."),
            aksen ? h("span", { class: "aksen-badge" }, `Aksen: ${aksen}`) : ""),
          (q.transkrip || audioUrl) ? T.audio.pemutar(q.transkrip, { audioUrl, mode: q.tipe, aksen }) : ""),
        T.kuis("listening", q));
      saatKeluar(() => T.audio.stopAudio());
    }
  });
})(window.TOEFL);
