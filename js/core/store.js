/* Penyimpanan progres peserta (tersimpan di browser masing-masing). */
(function (T) {
  const KUNCI = "toefl-belajar-2026";
  const kosong = () => ({ peserta: "", hasil: {}, teks: {} });
  let state = kosong();

  try {
    state = Object.assign(kosong(), JSON.parse(localStorage.getItem(KUNCI)));
  } catch (e) { /* penyimpanan tidak tersedia: pakai memori saja */ }

  function simpan() {
    try { localStorage.setItem(KUNCI, JSON.stringify(state)); } catch (e) { /* abaikan */ }
  }

  T.store = {
    get peserta() { return state.peserta; },

    /** Ganti peserta = mulai dari nol. */
    setPeserta(nama) {
      if (nama !== state.peserta) state = kosong();
      state.peserta = nama;
      simpan();
    },

    /** Semua hasil pada satu section: { idSoal: data } */
    hasil(section) { return state.hasil[section] || {}; },

    simpanHasil(section, id, data) {
      state.hasil[section] = Object.assign({}, state.hasil[section], { [id]: data });
      simpan();
    },

    /** Catatan speaking dan draf writing. */
    teks(id) { return state.teks[id] || ""; },
    simpanTeks(id, isi) { state.teks[id] = isi; simpan(); },

    reset() { state = kosong(); simpan(); }
  };
})(window.TOEFL);
