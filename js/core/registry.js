/* Tempat section dan halaman mendaftarkan diri.
   Harus dimuat sebelum file di js/sections dan js/pages. */
(function (T) {
  T.sections = [];
  T.halaman = {};
  T.daftarkanSection = (section) => T.sections.push(section);
})(window.TOEFL);
