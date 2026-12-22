/* Hitung mundur. Berbasis jam sistem, jadi tetap akurat
   walaupun tab browser berada di latar belakang. */
(function (T) {
  /** @returns fungsi untuk menghentikan timer */
  T.hitungMundur = function (detik, onDetik, onSelesai) {
    const akhir = Date.now() + detik * 1000;
    let id = null;
    const stop = () => clearInterval(id);
    const cek = () => {
      const sisa = Math.max(0, Math.ceil((akhir - Date.now()) / 1000));
      onDetik(sisa);
      if (sisa === 0) {
        stop();
        onSelesai();
      }
    };
    id = setInterval(cek, 200);
    cek();
    return stop;
  };

  /** Bunyi "beep" pendek sebagai tanda pergantian fase. */
  T.beep = function () {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      osc.frequency.value = 880;
      osc.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.25);
      osc.onended = () => ctx.close();
    } catch (e) { /* suara tidak wajib */ }
  };
})(window.TOEFL);
