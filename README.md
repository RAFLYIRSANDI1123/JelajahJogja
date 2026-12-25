# Jelajah Jogja

Website panduan 100 tempat belajar, kuliner, wisata, dan nongkrong di Yogyakarta untuk mahasiswa dan penjelajah. Dilengkapi kuis rekomendasi 3 langkah (suasana, bujet, kebutuhan), pencarian dan filter kategori, halaman detail tempat, daftar favorit tersimpan, serta tautan rute Google Maps.

## Struktur Folder

```text
Jelajah-Jogja/
├── index.html              # Struktur utama halaman (beranda, kuis, rekomendasi, jelajah, detail)
├── styles.css              # Sistem desain Stitch (warna, tipografi Playfair + Alata, responsif)
├── app.js                  # Logika kuis 3 langkah, filter, pencarian, detail, dan favorit
├── data-tempat-100.json    # Dataset 100 tempat (25 Belajar, 25 Kuliner, 25 Wisata, 25 Nongkrong)
├── assets/
│   └── images/             # 100 foto tempat lokal sesuai field image di dataset
├── docs/
│   ├── DESIGN.md           # Catatan arah desain awal
│   ├── REFERENSI_TAMPILAN_JELAJAH_JOGJA.md
│   ├── prompts/            # Dokumentasi prompt & daftar sumber foto
│   └── referensi-stitch/   # Referensi HTML & screenshot desain Stitch
├── .gitignore
└── README.md
```

## Teknologi

- HTML5, CSS3, dan JavaScript vanilla (ES6+).
- Tanpa framework, tanpa backend, tanpa proses build.
- Data tempat menggunakan `data-tempat-100.json` lokal.
- Favorit disimpan di browser menggunakan `localStorage` (`jelajah_jogja_favs`).
- Tautan rute mengarah langsung ke Google Maps (`mapsUrl`).

## Cara Menjalankan Secara Lokal

Karena data tempat dimuat melalui `fetch()` (`data-tempat-100.json`), jalankan melalui server HTTP lokal:

1. **Menggunakan Node.js:**
   ```bash
   npx serve .
   ```

2. **Menggunakan Python:**
   ```bash
   python -m http.server 8000
   ```
   Lalu buka `http://localhost:8000` di browser.

3. **Menggunakan VS Code Live Server:**
   Klik kanan `index.html`, lalu pilih **Open with Live Server**.

## Catatan Data

- Harga dan jam buka adalah perkiraan estimasi. Cek kembali sebelum berangkat melalui Google Maps.
