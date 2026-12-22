/* Pemutar audio hybrid:
   1. File MP3 eksternal (jika soal menyertakan audioUrl/audio)
   2. Server-side Native TTS (/api/tts -> audio WAV 24kHz asli pria/wanita)
   3. Cadangan Web Speech API natural (untuk hosting statis seperti GitHub Pages) */
(function (T) {
  const { h } = T;
  const didukungTTS = typeof window !== "undefined" && "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
  const DEFAULT_NATIVE_RATE = 1.0;
  const DEFAULT_TTS_RATE = 0.94;
  const IS_FILE_PROTOCOL = typeof location !== "undefined" && location.protocol === "file:";

  const POLA_WANITA = /^(woman|female|girl|lady|mother|mom|sister|ms\.?|mrs\.?|miss|she|sara|sarah|anna|emily|lisa|maria|claire|rachel|elena|maya|julia|sophia|kate|amy|nina|linda|hannah|grace|olivia|chloe|jenny|aria|ava|emma|michelle|student\s*b|receptionist|librarian|advisor)\b/i;
  const POLA_PRIA = /^(man|male|boy|gentleman|father|dad|brother|mr\.?|he|john|david|mark|tom|alex|michael|mike|james|daniel|ben|sam|ryan|kevin|chris|peter|paul|robert|brian|andrew|davis|eric|guy|roger|steffan|christopher|jason|lucas|noah|student\s*a|professor|officer)\b/i;
  const POLA_NATURAL = /(natural|neural|online|enhanced|premium|aria|jenny|guy|davis|andrew|ava|brian|emma|michelle|roger|eric|steffan|christopher|sonia|libby)/i;
  const POLA_BAGUS = /(google us english|samantha|allison|nicky|alex|daniel|aaron|tom|karen|moira|tessa|microsoft .* online|microsoft aria|microsoft jenny|microsoft guy)/i;
  const POLA_ROBOT = /(espeak|festival|compact|fred|albert|bad news|bahh|bells|boing|bubbles|cellos|deranged|good news|hysterical|pipe organ|trinoids|whisper|zarvox|jester|superstar|wobble)/i;
  const NAMA_SUARA_WANITA = /(aria|jenny|ava|emma|michelle|sara|sonia|libby|samantha|allison|nicky|victoria|karen|moira|tessa|zira|susan|hazel|eva|catherine|fiona|veena|female|woman|google us english)/i;
  const NAMA_SUARA_PRIA = /(guy|andrew|brian|davis|eric|roger|steffan|christopher|ryan|thomas|david|mark|george|richard|james|daniel|aaron|alex|tom|nathan|lee|oliver|male|man|google uk english male)/i;

  let giliran = 0; // membatalkan antrean suara lama
  let activeAudioEl = null; // elemen <audio> aktif (MP3 atau WAV native)
  let activeAbort = null; // membatalkan fetch /api/tts saat Stop/pindah soal
  let activeOnStop = null; // reset state UI tombol ketika audio dihentikan/diganti
  let timerJeda = null;
  let timerPengaman = null;
  let daftarSuaraCache = [];

  // Cache client-side Blob URL untuk replay instan dalam sesi yang sama
  const nativeBlobCache = new Map();
  let nativeStatusPromise = null;

  function cekStatusNative() {
    if (IS_FILE_PROTOCOL) return Promise.resolve({ available: false, reason: "file" });
    if (!nativeStatusPromise) {
      nativeStatusPromise = fetch("/api/tts/status")
        .then((r) => (r.ok ? r.json() : { available: false, reason: "static" }))
        .catch(() => ({ available: false, reason: "offline" }));
    }
    return nativeStatusPromise;
  }

  function formatDetik(detik) {
    if (!Number.isFinite(detik) || detik < 0) return "0:00";
    const s = Math.floor(detik);
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  }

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
    if (!voice.localService) skor += 15;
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
    return urutan % 2 === 0 ? "female" : "male";
  }

  function cekUrlAudio(nilai) {
    if (typeof nilai !== "string") return false;
    const s = nilai.trim();
    if (!s || /\s/.test(s)) return false;
    return /\.(mp3|wav|ogg|m4a|webm)(\?.*)?$/i.test(s) || /^(https?:\/\/|\/|audio\/|\.{1,2}\/)/i.test(s);
  }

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

  /** Hentikan audio aktif (WAV/MP3), batalkan fetch TTS, dan hentikan Web Speech API. */
  function stopAudio() {
    giliran += 1;
    clearTimeout(timerJeda);
    clearTimeout(timerPengaman);
    timerJeda = null;
    timerPengaman = null;

    if (activeAbort) {
      try { activeAbort.abort(); } catch (e) { /* abaikan */ }
      activeAbort = null;
    }

    if (activeAudioEl) {
      try {
        activeAudioEl.onended = null;
        activeAudioEl.onerror = null;
        activeAudioEl.ontimeupdate = null;
        activeAudioEl.oncanplay = null;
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

  function putarElemenAudio(url, milikku, { rate, label, onStatus, onEnded, onProgress, onError }) {
    const audio = new Audio(url);
    audio.preload = "auto";
    audio.playbackRate = rate;
    activeAudioEl = audio;

    audio.oncanplay = () => {
      if (milikku !== giliran) return;
      onStatus(label || "Memutar audio...");
    };
    audio.ontimeupdate = () => {
      if (milikku !== giliran) return;
      if (audio.duration && Number.isFinite(audio.duration)) {
        const persen = Math.min(100, (audio.currentTime / audio.duration) * 100);
        onProgress(persen, audio.currentTime, audio.duration);
        onStatus(`${label || "Memutar"} (${formatDetik(audio.currentTime)} / ${formatDetik(audio.duration)})`);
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
      onError();
    };

    const janji = audio.play();
    if (janji && typeof janji.catch === "function") {
      janji.catch(() => {
        if (milikku !== giliran) return;
        activeAudioEl = null;
        onError();
      });
    }
  }

  async function putarNativeAPI(transkrip, mode, milikku, { rate, onStatus, onEnded, onProgress, onVoiceInfo, onFallback }) {
    const cacheKey = `${mode}|${transkrip}`;
    if (nativeBlobCache.has(cacheKey)) {
      const url = nativeBlobCache.get(cacheKey);
      if (onVoiceInfo) onVoiceInfo("Audio Native (en-US · cache siap putar)");
      putarElemenAudio(url, milikku, {
        rate,
        label: "Memutar audio native",
        onStatus,
        onEnded,
        onProgress,
        onError: () => {
          onStatus("Gagal memutar audio dari cache.");
          onEnded();
        }
      });
      return;
    }

    const controller = new AbortController();
    activeAbort = controller;
    onStatus("Menyiapkan suara native…");
    if (onVoiceInfo) onVoiceInfo("Menghasilkan audio native en-US…");

    try {
      const resp = await fetch("/api/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: transkrip, mode }),
        signal: controller.signal
      });

      if (milikku !== giliran) return;
      activeAbort = null;

      // Hosting statis (mis. GitHub Pages) tidak memiliki endpoint /api/tts
      if (resp.status === 404 || resp.status === 405) {
        onFallback();
        return;
      }

      if (!resp.ok) {
        let pesanError = `Gagal menghasilkan audio (${resp.status})`;
        try {
          const data = await resp.json();
          if (data && data.error) pesanError = data.error;
        } catch (e) { /* abaikan */ }
        if (onVoiceInfo) onVoiceInfo("Audio native tidak tersedia");
        onStatus(pesanError);
        onEnded();
        return;
      }

      const contentType = resp.headers.get("Content-Type") || "";
      if (contentType.includes("application/json")) {
        const data = await resp.json();
        if (data && data.fallback === "browser-tts") {
          nativeStatusPromise = Promise.resolve({ available: false, reason: "no-key" });
          onFallback("no-key");
          return;
        }
        onStatus((data && data.error) || "Audio native tidak tersedia.");
        onEnded();
        return;
      }

      const engine = resp.headers.get("X-TTS-Engine") || "Audio Native";
      const blob = await resp.blob();
      if (milikku !== giliran) return;

      const blobUrl = URL.createObjectURL(blob);
      nativeBlobCache.set(cacheKey, blobUrl);

      if (onVoiceInfo) {
        onVoiceInfo(engine.includes("flash-tts") && !engine.includes("lite")
          ? "Audio Native Studio Dual-Speaker (en-US)"
          : "Audio Native Studio (en-US)");
      }

      putarElemenAudio(blobUrl, milikku, {
        rate,
        label: "Memutar audio native",
        onStatus,
        onEnded,
        onProgress,
        onError: () => {
          onStatus("Gagal memutar audio WAV di browser ini.");
          onEnded();
        }
      });
    } catch (err) {
      if (milikku !== giliran || (err && err.name === "AbortError")) return;
      activeAbort = null;
      // Offline / tidak ada backend Node.js
      onFallback("offline");
    }
  }

  async function putarTTS(transkrip, milikku, { rate, reason, onStatus, onEnded, onProgress, onVoiceInfo }) {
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
    const ttsRate = rate === DEFAULT_NATIVE_RATE ? DEFAULT_TTS_RATE : rate;

    if (onVoiceInfo) {
      const catatanKey = reason === "no-key"
        ? " · atur GEMINI_API_KEY di Settings > Secrets untuk suara native studio"
        : "";
      if (adaDialog && !suaraSama && pasangan.female && pasangan.male) {
        onVoiceInfo(`Suara browser (en-US): ${pasangan.female.name} & ${pasangan.male.name}${catatanKey}`);
      } else if (pasangan.female) {
        onVoiceInfo(`Suara browser (en-US): ${pasangan.female.name}${catatanKey}`);
      } else {
        onVoiceInfo(`Suara default browser${catatanKey}`);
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
      u.rate = ttsRate;

      const suaraDipilih = item.gender === "male" ? pasangan.male : pasangan.female;
      if (suaraDipilih) {
        u.voice = suaraDipilih;
        u.lang = suaraDipilih.lang || "en-US";
      }
      u.pitch = (adaDialog && suaraSama) ? (item.gender === "female" ? 1.07 : 0.9) : 1.0;

      let sudah = false;
      const berikut = () => {
        if (sudah || milikku !== giliran) return;
        sudah = true;
        clearTimeout(timerPengaman);
        const berikutnya = bagian[i + 1];
        const jedaMs = berikutnya ? (berikutnya.gantiPembicara ? 380 : 180) : 0;
        timerJeda = setTimeout(() => lanjut(i + 1), jedaMs);
      };

      const perkiraanMs = Math.max(2500, (item.teks.split(/\s+/).length * 700) / Math.max(0.5, ttsRate) + 4000);
      timerPengaman = setTimeout(berikut, perkiraanMs);

      u.onend = berikut;
      u.onerror = (ev) => {
        if (milikku !== giliran) return;
        if (ev && (ev.error === "canceled" || ev.error === "interrupted")) return;
        onStatus("Gagal memutar suara browser. Coba ulangi.");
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
   * Putar audio hybrid (MP3 -> Native Server TTS /api/tts -> Cadangan Web Speech).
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

    const mode = opts.mode || "auto";
    const rate = Number(opts.rate) || DEFAULT_NATIVE_RATE;
    const onStatus = typeof opts.onStatus === "function" ? opts.onStatus : () => {};
    const onStopCb = typeof opts.onStop === "function" ? opts.onStop : null;
    const onEnded = () => {
      if (milikku === giliran) activeOnStop = null;
      if (typeof opts.onEnded === "function") opts.onEnded();
    };
    const onProgress = typeof opts.onProgress === "function" ? opts.onProgress : () => {};
    const onVoiceInfo = typeof opts.onVoiceInfo === "function" ? opts.onVoiceInfo : null;
    activeOnStop = onStopCb;

    const lanjutKeNativeAtauTTS = async () => {
      if (!transkrip) {
        onStatus("Audio tidak tersedia.");
        onEnded();
        return;
      }
      if (IS_FILE_PROTOCOL) {
        putarTTS(transkrip, milikku, { rate, reason: "file", onStatus, onEnded, onProgress, onVoiceInfo });
        return;
      }
      const st = await cekStatusNative();
      if (milikku !== giliran) return;
      if (!st || !st.available) {
        const reason = st && st.reason ? st.reason : "no-key";
        putarTTS(transkrip, milikku, { rate, reason, onStatus, onEnded, onProgress, onVoiceInfo });
        return;
      }
      putarNativeAPI(transkrip, mode, milikku, {
        rate,
        onStatus,
        onEnded,
        onProgress,
        onVoiceInfo,
        onFallback: (fbReason) => putarTTS(transkrip, milikku, { rate, reason: fbReason || "static", onStatus, onEnded, onProgress, onVoiceInfo })
      });
    };

    const aksen = opts.aksen || "";
    if (audioUrl) {
      if (onVoiceInfo) onVoiceInfo(`Audio Native (${aksen || "en-US"} · MP3 Studio)`);
      putarElemenAudio(audioUrl, milikku, {
        rate,
        label: "Memutar audio native",
        onStatus,
        onEnded,
        onProgress,
        onError: lanjutKeNativeAtauTTS
      });
      return;
    }

    lanjutKeNativeAtauTTS();
  }

  /** Alias kompatibilitas untuk modul lama. */
  function ucapkan(teks, onStatus, onSelesai) {
    playAudio(teks, {
      rate: DEFAULT_NATIVE_RATE,
      mode: "speaking",
      onStatus,
      onEnded: onSelesai
    });
  }

  /** Komponen pemutar audio bergaya ETS. */
  function pemutar(transkrip, options = {}) {
    const audioUrl = options.audioUrl || options.audio || "";
    const mode = options.mode || "auto";
    const aksen = options.aksen || "";
    const tersedia = Boolean(audioUrl) || !IS_FILE_PROTOCOL || didukungTTS;
    const status = h("span", { class: "audio-status", role: "status" },
      tersedia ? "Siap diputar" : "Browser ini tidak mendukung audio. Buka transkrip.");
    const infoSuara = h("span", { class: "audio-voice redup" },
      audioUrl
        ? `Audio Native (${aksen || "en-US"} · MP3 Studio)`
        : `Audio ${aksen || "en-US"} (otomatis menyesuaikan pembicara)`);
    const isiBar = h("div", { class: "audio-progress-fill" });
    const bar = h("div", { class: "audio-progress", "aria-hidden": "true" }, isiBar);

    const kecepatan = h("select", { "aria-label": "Kecepatan audio", class: "audio-rate" },
      [["0.85", "0.85× Lambat"], ["0.94", "0.94× Sedang"], ["1.0", "1.0× Normal"], ["1.1", "1.1× Cepat"]].map(([v, l]) =>
        h("option", { value: v, selected: v === "1.0" }, l)));

    const btnPlay = h("button", {
      class: "btn",
      type: "button",
      disabled: !tersedia,
      onclick: () => {
        btnPlay.disabled = true;
        btnStop.disabled = false;
        isiBar.style.width = "3%";
        playAudio({ audioUrl, transkrip }, {
          mode,
          aksen,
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
      h("div", { class: "audio-meta" },
        infoSuara,
        aksen ? h("span", { class: "aksen-badge aksen-badge-kecil" }, aksen) : ""),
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
