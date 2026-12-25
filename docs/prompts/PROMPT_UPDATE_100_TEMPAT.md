# Prompt OpenCode: Perbarui Jelajah Jogja Menjadi 100 Tempat

Masukkan data-tempat-100.json dan folder assets dari paket ini ke folder proyek Jelajah-Jogja, lalu kirim prompt di blok bawah ini ke OpenCode.

```text
Lanjutkan website Jelajah Jogja di folder ini. Sekarang datanya diperluas skala besar menjadi 100 tempat rekomended di Yogyakarta. Perbarui websitenya mengikuti data dan foto baru, tanpa mengubah desain dan isi lain yang sudah berjalan.

FILE BARU:
1. data-tempat-100.json berisi tepat 100 tempat: 25 belajar, 25 kuliner, 25 wisata, dan 25 nongkrong. Setiap tempat punya alamat, deskripsi, harga perkiraan, jam buka, suasana, kebutuhan, fasilitas, field image, mapsQuery, dan mapsUrl Google Maps.
2. Folder assets/images berisi tepat 100 foto dengan nama file sama persis dengan field image tiap tempat.
3. DAFTAR_100_TEMPAT.md berisi daftar nama 100 tempat per kategori untuk pemeriksaan.

TUGAS:
1. Ganti sumber data website dari data 32 tempat menjadi data-tempat-100.json. Bila website memakai data-tempat.json, salin isi data-tempat-100.json ke data-tempat.json atau ubah path datanya, pilih cara yang paling rapi dan jelaskan di laporan.
2. Perbarui semua teks jumlah tempat dari 32 menjadi 100, termasuk judul bagian Jelajah 100 Tempat, teks hero, dan keterangan kategori.
3. Kuis 3 langkah dan logika skor tetap sama, tetapi rekomendasi dihitung dari seluruh 100 tempat. Hasil tetap 1 rekomendasi utama dan 2 alternatif dengan alasan kecocokan transparan.
4. Filter kategori Semua, Belajar, Kuliner, Wisata, Nongkrong dan pencarian nama atau kawasan harus bekerja untuk 100 tempat. Tampilkan jumlah hasil yang ditemukan, misalnya Menampilkan 25 tempat.
5. Karena tempatnya sekarang banyak, grid kartu harus tetap rapi dan ringan:
   - Foto kartu memakai loading lazy dan aspect-ratio tetap agar halaman tidak bergeser.
   - Bila perlu, tampilkan bertahap dengan tombol Tampilkan lebih banyak, misalnya 24 tempat pertama lalu bertambah saat tombol ditekan. Filter dan pencarian tetap mencari ke seluruh 100 tempat.
   - Jangan memuat 100 foto besar sekaligus di awal bila membuat halaman berat.
6. Pasang foto dari assets/images memakai field image di kartu, rekomendasi, modal detail, dan favorit. Teks alternatif memakai nama tempat dan kawasan. Bila foto gagal dimuat, tampilkan panel placeholder [ foto tempat ].
7. Setiap tombol Maps dan Buka Rute di Google Maps memakai mapsUrl tempat tersebut, target _blank dan rel noopener, sehingga membuka Google Maps di HP pengunjung. Periksa seluruh 100 tempat punya mapsUrl valid.
8. Detail tempat, favorit localStorage, keadaan kosong pencarian, dan modal Escape tetap berfungsi.
9. Ikuti DESIGN.md dan skill anti-slop di skills/anti-slop mode during. Jangan mengubah identitas desain, jangan mengarang rating, testimoni, statistik, jarak, dan jangan deploy tanpa izin saya.

PENGUJIAN WAJIB:
1. Data terbaca tepat 100 tempat, 25 per kategori, id dan nama file foto tidak ada yang duplikat.
2. Filter tiap kategori menampilkan 25 tempat. Pencarian menemukan tempat lama dan tempat baru.
3. Kuis menghasilkan rekomendasi dari data 100 tempat dan alasannya benar.
4. Seluruh 100 foto tampil atau placeholder tampil bila gagal, tidak ada gambar rusak.
5. Uji tombol Maps minimal satu tempat lama dan satu tempat baru dari tiap kategori.
6. Ambil screenshot desktop dan HP, periksa tumpang tindih, gulir horizontal, dan kecepatan muat awal.
7. Laporkan file yang diubah, hasil pengujian jumlah tempat dan foto, dan keterbatasan yang tersisa.
```
