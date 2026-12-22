/* Daftar tipe tugas TOEFL iBT 2026.
   Dipakai oleh pemeriksa soal, form "Tambah Soal", dan label di web.

   Setiap kolom: [kunci, label, jenis, nilaiAwal]
   jenis: teks | panjang | angka | baris (satu item per baris)
          diskusi | susun | pg (pilihan ganda) | pg-audio */
(function (global) {
  const bacaan = ["bacaan", "Teks bacaan (Inggris)", "panjang"];
  const soal = ["soal", "Pertanyaan", "pg"];
  const transkrip = ["transkrip", "Transkrip audio (percakapan: awali baris dengan 'Man:' / 'Woman:')", "panjang"];

  const TIPE = {
    "complete-words": {
      section: "reading", nama: "Complete the Words",
      kolom: [["teks", "Paragraf. Huruf yang dihilangkan diapit kurung siku, contoh: impor[tant]", "panjang"]]
    },
    "daily-life": { section: "reading", nama: "Read in Daily Life", kolom: [bacaan, soal] },
    "academic-passage": { section: "reading", nama: "Read an Academic Passage", kolom: [bacaan, soal] },

    "choose-response": {
      section: "listening", nama: "Listen and Choose a Response",
      kolom: [["soal", "Ucapan dan pilihan respons", "pg-audio"]]
    },
    "conversation": { section: "listening", nama: "Listen to a Conversation", kolom: [transkrip, soal] },
    "announcement": { section: "listening", nama: "Listen to an Announcement", kolom: [transkrip, soal] },
    "academic-talk": { section: "listening", nama: "Listen to an Academic Talk", kolom: [transkrip, soal] },

    "build-sentence": {
      section: "writing", nama: "Build a Sentence",
      kolom: [["kalimat", "Satu soal per baris:  Kalimat pembuka | potongan / potongan / potongan (urutan benar)", "susun"]]
    },
    "email": {
      section: "writing", nama: "Write an Email",
      kolom: [
        ["situasi", "Situasi (Inggris)", "panjang"],
        ["kepada", "To", "teks"],
        ["subjek", "Subject", "teks"],
        ["poin", "Hal yang harus ditulis (satu per baris)", "baris"],
        ["waktuMenit", "Waktu (menit)", "angka", 7]
      ]
    },
    "discussion": {
      section: "writing", nama: "Write for an Academic Discussion",
      kolom: [
        ["pertanyaanDosen", "Pertanyaan dosen", "panjang"],
        ["diskusi", "Pendapat mahasiswa (satu per baris, format  Nama: pendapat)", "diskusi"],
        ["waktuMenit", "Waktu (menit)", "angka", 10],
        ["minKata", "Target minimal kata", "angka", 100]
      ]
    },

    "listen-repeat": {
      section: "speaking", nama: "Listen and Repeat",
      kolom: [["situasi", "Situasi (Inggris)", "panjang"], ["kalimat", "Kalimat (satu per baris, makin lama makin panjang)", "baris"]]
    },
    "interview": {
      section: "speaking", nama: "Take an Interview",
      kolom: [["situasi", "Pengantar wawancara (Inggris)", "panjang"], ["pertanyaan", "Pertanyaan (satu per baris)", "baris"], ["bicara", "Waktu menjawab (detik)", "angka", 45]]
    }
  };

  if (typeof module !== "undefined" && module.exports) module.exports = TIPE;
  else {
    global.TOEFL = global.TOEFL || {};
    global.TOEFL.TIPE = TIPE;
  }
})(typeof window !== "undefined" ? window : globalThis);
