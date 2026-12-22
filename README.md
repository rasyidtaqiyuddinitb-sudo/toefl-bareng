# TOEFL Bareng — latihan TOEFL iBT 2026 kelompok

Website statis (HTML, CSS, JavaScript biasa). Tanpa instalasi, tanpa build.

## Menjalankan
Klik dua kali `index.html`, atau jalankan server lokal:

    python3 -m http.server 8000     # lalu buka http://localhost:8000

Disarankan Chrome atau Edge agar Text-to-Speech bahasa Inggris tersedia.

## Struktur

    index.html              kerangka halaman dan urutan script
    css/styles.css          tampilan (warna tema di bagian :root)
    data/questionsData.js   BANK SOAL
    data/team.js            nama anggota (footer)
    js/core/types.js        daftar tipe tugas dan kolomnya
    js/core/                helper, penyimpanan, pemeriksa soal
    js/components/          audio (TTS), timer, kuis pilihan ganda
    js/sections/            satu file per section TOEFL
    js/pages/               beranda, hasil, tambah soal
    js/app.js               navigasi
    tools/cek-soal.js       pemeriksa format soal (butuh Node.js)

## Format tes
Mengikuti TOEFL iBT sejak 21 Januari 2026:
Reading (Complete the Words, Read in Daily Life, Academic Passage),
Listening (Choose a Response, Conversation, Announcement, Academic Talk),
Writing (Build a Sentence, Email, Academic Discussion),
Speaking (Listen and Repeat, Take an Interview).
Bagian adaptif tidak disimulasikan dan skor tidak dikonversi ke band 1–6.
Jumlah soal contoh lebih sedikit daripada tes asli.

## Keterbatasan
- Progres tersimpan di browser masing-masing, tidak tersinkron antar anggota.
- Speaking dan Writing tidak dinilai otomatis.
- Suara TTS berbeda-beda tergantung perangkat.
- Ini bukan produk resmi ETS; skor hanya untuk latihan.
