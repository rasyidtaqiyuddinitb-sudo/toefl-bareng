# Panduan Kontribusi

## Menyumbang soal (tanpa koding)
Buka menu **Tambah Soal** di web, isi form, tekan **Export JSON**, kirim ke grup WA.

## Menggabungkan soal
1. Tempel kiriman di `data/questionsData.js`, di atas komentar
   `// TAMBAHKAN SOAL BARU DI SINI` untuk section yang sesuai.
2. Jalankan `node tools/cek-soal.js`.
3. Buka web dan coba kerjakan soalnya.

Agar tidak bentrok, tunjuk satu orang sebagai penggabung soal.

## Bekerja bersama dengan Git
    git pull
    git checkout -b fitur/nama-fitur
    # ubah, lalu coba di browser
    git add .
    git commit -m "Tambah fitur ..."
    git push -u origin fitur/nama-fitur

Lalu buat Pull Request dan minta satu teman memeriksa.

## Pembagian kerja yang disarankan
Satu orang satu file: `js/sections/<section>.js` atau `js/pages/<halaman>.js`.

## Menambah tipe tugas baru
1. Daftarkan tipe dan kolomnya di `js/core/types.js` (form dan pemeriksa soal
   otomatis mengikuti).
2. Buat tampilannya di `js/sections/<section>.js`.
3. Tambahkan contoh soal di `data/questionsData.js`.

Gunakan `saatKeluar(fn)` untuk mematikan timer atau audio.

## Aturan kode
- Buat elemen dengan `T.h(...)`; jangan memakai `innerHTML` untuk isi soal.
- Jangan menyalin soal dari buku atau tes resmi.
