/* Pemutar audio hybrid: mendukung file MP3 eksternal + Web Speech API natural
   (prioritas suara en-US Neural/Natural, kecepatan 0.94, pemisahan suara pria/wanita). */
(function (T) {
  const { h } = T;
  const didukungTTS = typeof window !== "undefined" && "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
  const DEFAULT_RATE = 0.94;

  const POLA_WANITA = /^(woman|female|girl|lady|mother|mom|sister|ms\.?|mrs\.?|miss|she|sara|sarah|anna|emily|lisa|maria|claire|rachel|elena|maya|julia|sophia|kate|amy|nina|linda|hannah|grace|olivia|chloe|jenny|aria|ava|emma|michelle)\b/i;
  const POLA_PRIA = /^(man|male|boy|gentleman|father|dad|brother|mr\.?|he|john|david|mark|tom|alex|michael|mike|james|daniel|ben|sam|ryan|kevin|chris|peter|paul|robert|brian|andrew|davis|eric|guy|roger|steffan|christopher|jason|lucas|noah)\b/i;
  const POLA_NATURAL = /(natural|neural|online|enhanced|premium|aria|jenny|guy|davis|andrew|ava|brian|emma|michelle|roger|eric|steffan|christopher|sonia|libby)/i;
  const POLA_BAGUS = /(google us english|samantha|allison|nicky|alex|daniel|aaron|tom|karen|moira|tessa|microsoft .* online|microsoft aria|microsoft jenny|microsoft guy)/i;
  const POLA_ROBOT = /(espeak|festival|compact|fred|albert|bad news|bahh|bells|boing|bubbles|cellos|deranged|good news|hysterical|pipe organ|trinoids|whisper|zarvox|jester|superstar|wobble)/i;
  const NAMA_SUARA_WANITA = /(aria|jenny|ava|emma|michelle|sara|sonia|libby|samantha|allison|nicky|victoria|karen|moira|tessa|zira|susan|hazel|eva|catherine|fiona|veena|female|woman|google us english)/i;
  const NAMA_SUARA_PRIA = /(guy|andrew|brian|davis|eric|roger|steffan|christopher|ryan|thomas|david|mark|george|richard|james|daniel|aaron|alex|tom|nathan|lee|oliver|male|man|google uk english male)/i;

  let giliran = 0; // membatalkan antrean suara lama
  let activeAudioEl = null; // elemen <audio> untuk MP3 eksternal
  let activeOnStop = null; // reset state UI tombol ketika audio dihentikan/diganti
  let timerJeda = null;
  let timerPengaman = null;
  let daftarSuaraCache = [];

  function muatSuara() {
    if (!didukungTTS) return [];
    const v = window.speechSynthesis.getVoices() || [];
    if (v.length) daftarSuaraCache = v;
    return daftarSuaraCache;
  }

  if (didukungTTS) {
    muatSuara();
    if ("onvoiceschanged" in window.speechSynthesis) {
      window.speechSynthesis.addEventListener("voiceschanged", muatSuara);
    }
  }

  /** Tunggu sebentar jika browser belum selesai memuat daftar voice. */
  function pastikanSuaraSiap() {
    return new Promise((resolve) => {
      if (!didukungTTS) return resolve([]);
      const sekarang = muatSuara();
      if (sekarang.length > 0) return resolve(sekarang);
      let selesai = false;
      const akhiri = () => {
        if (selesai) return;
        selesai = true;
        window.speechSynthesis.removeEventListener("voiceschanged", akhiri);
        resolve(muatSuara());
      };
      window.speechSynthesis.addEventListener("voiceschanged", akhiri);
      setTimeout(akhiri, 350);
    });
  }

  function skorSuara(voice) {
    const lang = String(voice.lang || "").toLowerCase();
    const nama = String(voice.name || "");
    if (!lang.startsWith("en")) return -999;

    let skor = 0;
    if (lang === "en-us") skor += 100;
    else if (lang === "en-gb" || lang === "en-ca" || lang === "en-au") skor += 40;
    else skor += 20;

    if (POLA_NATURAL.test(nama)) skor += 85;
    if (POLA_BAGUS.test(nama)) skor += 45;
    if (!voice.localService) skor += 15; // suara cloud/online biasanya jauh lebih natural
    if (POLA_ROBOT.test(nama)) skor -= 80;
    return skor;
  }

  function pilihSuaraPasangan(semuaSuara) {
    const en = semuaSuara
      .filter((v) => String(v.lang || "").toLowerCase().startsWith("en"))
      .sort((a, b) => skorSuara(b) - skorSuara(a));

    if (!en.length) return { male: null, female: null };

    const naturalFemale = en.find((v) => NAMA_SUARA_WANITA.test(v.name) && !/uk english male/i.test(v.name));
    const naturalMale = en.find((v) => NAMA_SUARA_PRIA.test(v.name) && !/female/i.test(v.name) && v !== naturalFemale);

    const female = naturalFemale || en[0];
    const male = naturalMale || en.find((v) => v !== female) || en[0];

    return { male, female };
  }

  function deteksiGender(namaPembicara, urutan) {
    if (namaPembicara) {
      if (POLA_WANITA.test(namaPembicara)) return "female";
      if (POLA_PRIA.test(namaPembicara)) return "male";
    }
    // Default bergantian agar dialog tetap terdengar seperti dua orang berbeda
    return urutan % 2 === 0 ? "female" : "male";
  }

  function cekUrlAudio(nilai) {
    if (typeof nilai !== "string") return false;
    const s = nilai.trim();
    if (!s || /\s/.test(s)) return false;
    return /\.(mp3|wav|ogg|m4a|webm)(\?.*)?$/i.test(s) || /^(https?:\/\/|\/|audio\/|\.{1,2}\/)/i.test(s);
  }

  /** Pecah transkrip per pembicara dan per kalimat agar jeda & intonasi natural. */
  function potong(transkrip) {
    const pembicara = [];
    const hasil = [];
    String(transkrip || "").split(/\n+/).forEach((baris) => {
      const bersih = baris.trim();
      if (!bersih) return;
      const cocok = bersih.match(/^([A-Z][A-Za-z.]*(?: [A-Z0-9][A-Za-z0-9.]*)?):\s*(.+)$/);
      const nama = cocok ? cocok[1].trim() : "";
      const isiBaris = cocok ? cocok[2].trim() : bersih;
      if (nama && !pembicara.includes(nama)) pembicara.push(nama);
      const urutan = Math.max(0, pembicara.indexOf(nama));
      const gender = deteksiGender(nama, urutan);
      const kalimatList = isiBaris.match(/[^.!?]+[.!?]*["']?\s*/g) || [isiBaris];
      kalimatList.forEach((kalimat, idx) => {
        const teks = kalimat.trim();
        if (teks) {
          hasil.push({
            teks,
            pembicara: nama,
            gender,
            gantiPembicara: idx === 0 && hasil.length > 0 && hasil[hasil.length - 1].pembicara !== nama
          });
        }
      });
    });
    return hasil;
  }

  /** Hentikan audio MP3 maupun Web Speech API seketika. */
  function stopAudio() {
    giliran += 1;
    clearTimeout(timerJeda);
    clearTimeout(timerPengaman);
    timerJeda = null;
    timerPengaman = null;

    if (activeAudioEl) {
      try {
        activeAudioEl.onended = null;
        activeAudioEl.onerror = null;
        activeAudioEl.ontimeupdate = null;
        activeAudioEl.pause();
        activeAudioEl.currentTime = 0;
      } catch (e) { /* abaikan */ }
      activeAudioEl = null;
    }

    if (didukungTTS) {
      try { window.speechSynthesis.cancel(); } catch (e) { /* abaikan */ }
    }

    if (typeof activeOnStop === "function") {
      const cb = activeOnStop;
      activeOnStop = null;
      cb();
    }
  }

  function putarMP3(url, milikku, { rate, onStatus, onEnded, onProgress, fallback }) {
    const audio = new Audio(url);
    audio.preload = "auto";
    audio.playbackRate = rate;
    activeAudioEl = audio;
    onStatus("Memuat audio MP3...");

    audio.oncanplay = () => {
      if (milikku !== giliran) return;
      onStatus("Memutar audio MP3...");
    };
    audio.ontimeupdate = () => {
      if (milikku !== giliran) return;
      if (audio.duration && Number.isFinite(audio.duration)) {
        onProgress(Math.min(100, (audio.currentTime / audio.duration) * 100), audio.currentTime, audio.duration);
      }
    };
    audio.onended = () => {
      if (milikku !== giliran) return;
      activeAudioEl = null;
      onProgress(100, audio.duration || 0, audio.duration || 0);
      onStatus("Selesai diputar.");
      onEnded();
    };
    audio.onerror = () => {
      if (milikku !== giliran) return;
      activeAudioEl = null;
      fallback();
    };

    const janji = audio.play();
    if (janji && typeof janji.catch === "function") {
      janji.catch(() => {
        if (milikku !== giliran) return;
        activeAudioEl = null;
        fallback();
      });
    }
  }

  async function putarTTS(transkrip, milikku, { rate, onStatus, onEnded, onProgress, onVoiceInfo }) {
    if (!didukungTTS) {
      onStatus("Browser tidak mendukung audio TTS. Silakan buka transkrip.");
      onEnded();
      return;
    }

    const bagian = potong(transkrip);
    if (!bagian.length) {
      onStatus("Tidak ada teks audio.");
      onEnded();
      return;
    }

    const semuaSuara = await pastikanSuaraSiap();
    if (milikku !== giliran) return;

    const pasangan = pilihSuaraPasangan(semuaSuara);
    const suaraSama = pasangan.male && pasangan.female && pasangan.male.name === pasangan.female.name;
    const adaDialog = new Set(bagian.map((b) => b.gender)).size > 1;

    if (onVoiceInfo) {
      if (adaDialog && !suaraSama && pasangan.female && pasangan.male) {
        onVoiceInfo(`Suara natural: ${pasangan.female.name} & ${pasangan.male.name}`);
      } else if (pasangan.female) {
        onVoiceInfo(`Suara: ${pasangan.female.name}`);
      } else {
        onVoiceInfo("Suara default browser");
      }
    }

    const lanjut = (i) => {
      if (milikku !== giliran) return;
      if (i >= bagian.length) {
        onProgress(100);
        onStatus("Selesai diputar.");
        onEnded();
        return;
      }

      const item = bagian[i];
      const u = new SpeechSynthesisUtterance(item.teks);
      u.lang = "en-US";
      u.rate = rate;

      const suaraDipilih = item.gender === "male" ? pasangan.male : pasangan.female;
      if (suaraDipilih) {
        u.voice = suaraDipilih;
        u.lang = suaraDipilih.lang || "en-US";
      }

      // Gunakan pitch natural; geser sangat halus hanya jika browser hanya punya 1 suara
      if (adaDialog && suaraSama) {
        u.pitch = item.gender === "female" ? 1.07 : 0.9;
      } else {
        u.pitch = 1.0;
      }

      let sudah = false;
      const berikut = () => {
        if (sudah || milikku !== giliran) return;
        sudah = true;
        clearTimeout(timerPengaman);
        const berikutnya = bagian[i + 1];
        const jedaMs = berikutnya ? (berikutnya.gantiPembicara ? 380 : 180) : 0;
        timerJeda = setTimeout(() => lanjut(i + 1), jedaMs);
      };

      const perkiraanMs = Math.max(2500, (item.teks.split(/\s+/).length * 700) / Math.max(0.5, rate) + 4000);
      timerPengaman = setTimeout(berikut, perkiraanMs);

      u.onend = berikut;
      u.onerror = (ev) => {
        if (milikku !== giliran) return;
        if (ev && (ev.error === "canceled" || ev.error === "interrupted")) return;
        onStatus("Gagal memutar suara. Coba ulangi atau gunakan Chrome/Edge.");
        berikut();
      };

      const labelPembicara = item.pembicara ? `${item.pembicara} · ` : "";
      onProgress(Math.round(((i + 0.35) / bagian.length) * 100));
      onStatus(`${labelPembicara}Memutar (${i + 1}/${bagian.length})...`);
      window.speechSynthesis.speak(u);
    };

    lanjut(0);
  }

  /**
   * Putar audio hybrid (MP3 eksternal jika tersedia, otomatis fallback ke TTS natural).
   * Mendukung pemanggilan:
   * - playAudio(transkripAtauUrl, { rate, audioUrl, onStatus, onEnded, onProgress, onVoiceInfo })
   * - playAudio({ audioUrl, transkrip }, opts)
   */
  function playAudio(sumber, opts = {}) {
    stopAudio();
    const milikku = giliran;

    let audioUrl = opts.audioUrl || "";
    let transkrip = "";
    if (sumber && typeof sumber === "object") {
      audioUrl = sumber.audioUrl || sumber.audio || audioUrl;
      transkrip = sumber.transkrip || sumber.ucapan || sumber.teks || "";
    } else if (cekUrlAudio(sumber)) {
      audioUrl = sumber;
    } else {
      transkrip = String(sumber || "");
    }

    const rate = Number(opts.rate) || DEFAULT_RATE;
    const onStatus = typeof opts.onStatus === "function" ? opts.onStatus : () => {};
    const onStopCb = typeof opts.onStop === "function" ? opts.onStop : null;
    const onEnded = () => {
      if (milikku === giliran) activeOnStop = null;
      if (typeof opts.onEnded === "function") opts.onEnded();
    };
    const onProgress = typeof opts.onProgress === "function" ? opts.onProgress : () => {};
    const onVoiceInfo = typeof opts.onVoiceInfo === "function" ? opts.onVoiceInfo : null;
    activeOnStop = onStopCb;

    if (audioUrl) {
      if (onVoiceInfo) onVoiceInfo("Sumber: File audio MP3");
      putarMP3(audioUrl, milikku, {
        rate,
        onStatus,
        onEnded,
        onProgress,
        fallback: () => {
          if (transkrip) {
            onStatus("File MP3 tidak tersedia, beralih ke suara natural...");
            putarTTS(transkrip, milikku, { rate, onStatus, onEnded, onProgress, onVoiceInfo });
          } else {
            onStatus("Audio MP3 gagal dimuat.");
            onEnded();
          }
        }
      });
      return;
    }

    putarTTS(transkrip, milikku, { rate, onStatus, onEnded, onProgress, onVoiceInfo });
  }

  /** Alias kompatibilitas untuk modul lama. */
  function ucapkan(teks, onStatus, onSelesai) {
    playAudio(teks, {
      rate: DEFAULT_RATE,
      onStatus,
      onEnded: onSelesai
    });
  }

  /** Komponen pemutar audio bergaya ETS dengan tombol Play/Stop, bar progres, kecepatan, dan transkrip. */
  function pemutar(transkrip, options = {}) {
    const audioUrl = options.audioUrl || options.audio || "";
    const tersedia = Boolean(audioUrl) || didukungTTS;
    const status = h("span", { class: "audio-status", role: "status" },
      tersedia ? "Siap diputar" : "Browser ini tidak mendukung Text-to-Speech. Buka transkrip.");
    const infoSuara = h("span", { class: "audio-voice redup" },
      audioUrl ? "MP3 eksternal (dengan cadangan TTS natural)" : "Web Speech Natural (en-US, 0.94×)");
    const isiBar = h("div", { class: "audio-progress-fill" });
    const bar = h("div", { class: "audio-progress", "aria-hidden": "true" }, isiBar);

    const kecepatan = h("select", { "aria-label": "Kecepatan audio", class: "audio-rate" },
      [["0.82", "0.82× Lambat"], ["0.94", "0.94× Normal"], ["1.08", "1.08× Cepat"]].map(([v, l]) =>
        h("option", { value: v, selected: v === "0.94" }, l)));

    const btnPlay = h("button", {
      class: "btn",
      type: "button",
      disabled: !tersedia,
      onclick: () => {
        btnPlay.disabled = true;
        btnStop.disabled = false;
        isiBar.style.width = "2%";
        playAudio({ audioUrl, transkrip }, {
          rate: Number(kecepatan.value),
          onStatus: (s) => (status.textContent = s),
          onProgress: (persen) => (isiBar.style.width = `${Math.max(0, Math.min(100, persen))}%`),
          onVoiceInfo: (info) => (infoSuara.textContent = info),
          onStop: () => {
            btnPlay.disabled = !tersedia;
            btnStop.disabled = true;
            isiBar.style.width = "0%";
            status.textContent = "Dihentikan.";
          },
          onEnded: () => {
            btnPlay.disabled = !tersedia;
            btnStop.disabled = true;
          }
        });
      }
    }, "▶ Putar Audio");

    const btnStop = h("button", {
      class: "btn sekunder",
      type: "button",
      disabled: true,
      onclick: () => {
        stopAudio();
        btnPlay.disabled = !tersedia;
        btnStop.disabled = true;
        isiBar.style.width = "0%";
        status.textContent = "Dihentikan.";
      }
    }, "■ Stop");

    return h("div", { class: "audio-player" },
      h("div", { class: "audio-controls" }, btnPlay, btnStop, kecepatan, status),
      bar,
      h("div", { class: "audio-meta" }, infoSuara),
      transkrip
        ? h("details", { class: "audio-transcript" },
            h("summary", null, "Tampilkan / sembunyikan transkrip"),
            h("div", { class: "audio-transcript-body" }, T.paragraf(transkrip)))
        : "");
  }

  T.audio = {
    pemutar,
    playAudio,
    stopAudio,
    ucapkan,
    berhenti: stopAudio
  };
})(window.TOEFL);
