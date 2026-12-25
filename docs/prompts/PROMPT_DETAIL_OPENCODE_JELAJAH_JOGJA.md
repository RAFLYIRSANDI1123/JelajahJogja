# Prompt Detail OpenCode: Jelajah Jogja + Skill Anti-Slop GitHub

Folder proyek saat ini hanya berisi `DESIGN (1).md` dan `REFERENSI_TAMPILAN_JELAJAH_JOGJA.md`.
Salin seluruh blok di bawah ini sebagai pesan pertama di OpenCode dari folder `Jelajah-Jogja`, atau masukkan file ini ke folder proyek lalu perintahkan OpenCode membacanya.

```text
Kamu adalah AI coding yang akan membangun website Jelajah Jogja di folder ini. Kerjakan sampai selesai dan teruji, jangan berhenti di rencana.

==================================================
1. KONDISI FOLDER SAAT INI
==================================================
Folder proyek ini hanya berisi dua file:
1. DESIGN (1).md
2. REFERENSI_TAMPILAN_JELAJAH_JOGJA.md

File lain seperti data tempat, kode website, dan folder skill BELUM ada. Kamu yang membuatnya mengikuti instruksi di bawah ini.

==================================================
2. TAMBAHKAN FOLDER SKILL ANTI-SLOP DARI GITHUB
==================================================
Saya mau kamu menggunakan skill anti-slop dari repository GitHub ini:
https://github.com/miqdadbadjuber/anti-slop

Lakukan langkah ini terlebih dahulu:
1. Buat folder skills di dalam folder proyek ini.
2. Unduh repository tersebut ke folder skills/anti-slop.
   Cara yang diutamakan, jalankan dari folder proyek:
   git clone https://github.com/miqdadbadjuber/anti-slop.git skills/anti-slop
3. Bila folder skills/anti-slop sudah ada, jangan menimpanya. Periksa isinya, lalu pakai yang sudah ada.
4. Bila git tidak tersedia atau clone gagal, unduh ZIP repository dari GitHub, ekstrak, lalu letakkan isinya di skills/anti-slop.
5. Setelah terunduh, periksa struktur folder skills/anti-slop dan cari file SKILL.md utama anti-slop di dalamnya. Bila SKILL.md berada di subfolder, catat path persisnya dan baca file itu.
6. Baca SKILL.md anti-slop sampai selesai sebelum mendesain atau menulis kode tampilan apa pun.
7. Jangan menjalankan skrip installer, file .exe, .bat, .ps1, atau perintah npx dari repository itu tanpa izin saya. Cukup clone atau unduh, lalu baca dan terapkan aturan skill-nya.
8. Bila kamu sama sekali tidak bisa mengakses GitHub, laporkan kegagalannya dengan jujur, buat folder skills/anti-slop, tulis file CATATAN_GAGAL_UNDUH.md berisi tanggal, perintah yang dicoba, dan pesan error-nya, lalu lanjutkan pekerjaan memakai aturan anti AI slop yang tertulis di DESIGN.md bagian Larangan anti AI slop dan Pemeriksaan akhir desain. Jangan mengklaim skill berhasil dipasang bila sebenarnya gagal.

Mode skill:
- Mode antislop: during.
- Pakai aturan anti-slop selama kamu mendesain dan menulis kode tampilan, bukan hanya memeriksa di akhir.
- Di awal jawabanmu, umumkan persis: Antislop aktif: during (pilihan sesi saya).
- Sebelum menyatakan selesai, jalankan Delivery Gate atau pemeriksaan akhir dari skill anti-slop dan laporkan hasilnya dengan jujur, termasuk bagian yang belum lolos.

==================================================
3. BACA FILE DESAIN DAN REFERENSI
==================================================
Setelah skill siap, baca sampai selesai:
1. DESIGN (1).md
2. REFERENSI_TAMPILAN_JELAJAH_JOGJA.md

Lalu:
- Ubah nama DESIGN (1).md menjadi DESIGN.md agar rapi. Isi file jangan diubah.
- DESIGN.md adalah patokan utama desain: konsep papan rute angkringan malam Jogja, warna, font Poppins, motif garis rute putus-putus, penanda titik, tata letak desktop dan HP, komponen, keadaan kosong, gerak, bahasa antarmuka, dan larangan anti AI slop.
- Referensi website GitHub dan Pinterest di REFERENSI_TAMPILAN_JELAJAH_JOGJA.md hanya untuk pola tampilan dan interaksi.
- Jangan menyalin layout, warna, foto, logo, atau teks dari referensi mana pun.
- Bila aturan skill anti-slop dan DESIGN.md berbeda, ikuti yang lebih ketat dan laporkan perbedaannya.

==================================================
4. TEKNOLOGI DAN STRUKTUR HASIL
==================================================
Teknologi:
- HTML5, CSS3, dan JavaScript vanilla ES6+.
- Tanpa framework, tanpa backend, tanpa database, tanpa login, tanpa API key, tanpa proses build.
- Data tempat memakai JSON lokal.
- Favorit memakai localStorage.
- Rute memakai tautan Google Maps, bukan Google Maps API.

Struktur folder hasil yang harus ada:
Jelajah-Jogja/
  index.html
  styles.css
  app.js
  data-tempat.json
  DESIGN.md
  REFERENSI_TAMPILAN_JELAJAH_JOGJA.md
  README.md
  assets/
    images/
  skills/
    anti-slop/
      SKILL.md

Catatan data:
- Bila data-tempat.json dibaca dengan fetch, website perlu server lokal atau hosting. Jelaskan cara menjalankannya di README.md, misalnya dengan Live Server atau python -m http.server.
- Jangan menulis ulang data 32 tempat di HTML. Satu-satunya sumber data adalah data-tempat.json.

==================================================
5. DATA 32 TEMPAT
==================================================
Buat data-tempat.json berisi 32 tempat rekomended di Yogyakarta berikut, 8 per kategori.

Belajar:
Peacock Coffee Palagan, Ekologi Desk & Coffee, Blanco Coffee & Books, Silol Kopi & Eatery, Bento Kopi Seturan, Le Travail Coffee, Loko Cafe Stasiun Tugu, Nuju Coffee Seturan.

Kuliner:
Angkringan Kopi Joss Lik Man, Gudeg Yu Djum Wijilan, Mie Gacoan Seturan, Gudeg Pawon, Sate Klathak Pak Bari, Bakmi Jawa Mbah Mo, Raminten's Kitchen, Warung Respati.

Wisata:
Malioboro dan Titik Nol Kilometer, Taman Sari, Keraton Yogyakarta, Candi Prambanan, Museum Sonobudoyo, Museum Benteng Vredeburg, Taman Pintar Yogyakarta, Gembira Loka Zoo.

Nongkrong:
Alun-Alun Kidul, HeHa Sky View, Bukit Bintang Patuk, Tugu Yogyakarta, Kawasan Prawirotaman, Taman Pelangi Monjali, Sindu Kusuma Edupark, Hutan Pinus Pengger.

Skema tiap tempat:
{
  "id": "slug-nama-tempat",
  "name": "Nama Tempat",
  "category": "Kafe Belajar",
  "area": "Kawasan, Kota atau Kabupaten",
  "address": "Alamat singkat",
  "description": "Deskripsi 2 sampai 3 kalimat dalam Bahasa Indonesia.",
  "priceMin": 18000,
  "priceMax": 32000,
  "priceLabel": "Rp18-32 ribu",
  "budgetLevel": 2,
  "hours": "24 jam",
  "bestTime": "Waktu terbaik berkunjung",
  "mood": ["tenang", "estetik"],
  "needs": ["nugas"],
  "facilities": ["Wi-Fi", "Colokan"],
  "image": "slug-nama-tempat.jpg",
  "mapsQuery": "Nama Tempat Yogyakarta",
  "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Nama%20Tempat%20Yogyakarta"
}

Aturan data:
- category hanya boleh: Kafe Belajar, Kuliner, Wisata, Santai.
- Di tampilan, Kafe Belajar dilabeli Belajar dan Santai dilabeli Nongkrong.
- mood hanya memakai: tenang, ramai, estetik, khas-jogja.
- needs hanya memakai: nugas, makan, jalan-jalan, santai.
- budgetLevel: 1 hemat, 2 sedang, 3 longgar.
- mapsUrl dibuat dari format https://www.google.com/maps/search/?api=1&query= ditambah nama tempat dan Yogyakarta yang sudah di-encode.
- Harga dan jam buka adalah perkiraan. Tampilkan catatan cek lagi sebelum berangkat.
- Jangan mengarang rating, jumlah ulasan, testimoni, statistik pengunjung, dan jarak.

==================================================
6. ALUR DAN FITUR WEBSITE
==================================================
Header:
- Nama Jelajah Jogja, menu Rekomendasi, Tempat, Favorit, dan tombol Cari Tempatku yang menggulir ke kuis.

Hero dan kuis:
- Judul besar: Hari ini mau ke mana?
- Penjelasan singkat untuk mahasiswa di Yogyakarta.
- Panel rute bergaya papan rute sesuai DESIGN.md, berlabel jujur bila bukan peta asli.
- Kuis 3 langkah yang benar-benar berfungsi:
  Langkah 1 suasana: Tenang, Ramai, Estetik, Khas Jogja.
  Langkah 2 anggaran: Hemat, Sedang, Longgar.
  Langkah 3 kebutuhan: Nugas, Makan, Jalan-jalan, Santai.
- Indikator Langkah 1 dari 3 dan seterusnya, pilihan terpilih jelas, tombol Kembali dan Lanjut, target sentuh minimal 48 piksel.
- Tombol lanjut tidak boleh membiarkan pengguna melewati langkah tanpa memilih.

Hasil rekomendasi:
- Satu rekomendasi utama dan dua alternatif dari 32 tempat.
- Alasan kecocokan transparan berdasarkan faktor yang benar-benar cocok.
- Logika skor: kebutuhan cocok tambah 40, suasana cocok tambah 30, anggaran sama tambah 30, anggaran beda satu tingkat tambah 15, beda dua tingkat tambah 0.
- Urutkan skor tertinggi. Bila skor sama, urutkan harga terendah lalu nama tempat.
- Jangan menampilkan persen kecocokan karangan dan jangan mengklaim memakai AI atau machine learning.
- Ada tombol ulangi kuis.

Jelajah 32 tempat:
- Filter Semua, Belajar, Kuliner, Wisata, Nongkrong.
- Pencarian nama tempat atau kawasan.
- Grid kartu tempat. Tiap kartu berisi panel visual, kategori, kawasan, nama, harga perkiraan, jam buka, tombol Detail, tombol Maps, dan tombol favorit.
- Pencarian kosong menampilkan pesan jelas dan tombol reset filter.

Detail tempat:
- Modal berisi panel visual, alamat, deskripsi, harga, jam buka, waktu terbaik, fasilitas, tombol Buka Rute di Google Maps, dan tombol Simpan Favorit.
- Modal bisa ditutup dengan tombol tutup, klik latar, dan tombol Escape.
- Fokus keyboard terlihat dan urutan Tab masuk akal.

Favorit:
- Tersimpan di localStorage dan tetap ada setelah halaman dimuat ulang.
- Bagian Favorit menampilkan tempat tersimpan atau keadaan kosong yang mengajak menjelajah.

Google Maps:
- Setiap tombol Maps dan Buka Rute memakai mapsUrl tempat tersebut.
- Membuka tab baru dengan target _blank dan rel noopener, sehingga di HP membuka aplikasi Google Maps pengunjung.

Foto:
- Foto asli tempat belum ada. Pakai panel visual CSS per kategori berlabel jujur [ foto tempat ] dan nama tempat.
- Jangan memakai foto stok acak, gambar AI yang diklaim foto asli, atau foto dari referensi.
- Siapkan struktur agar panel mudah diganti img dari assets/images mengikuti field image.

Footer:
- Catatan harga dan jam buka perkiraan, cek lagi sebelum berangkat.
- Keterangan tombol rute membuka Google Maps.

==================================================
7. DESAIN DAN ANTI-SLOP
==================================================
Ikuti DESIGN.md secara persis, terutama:
- Kertas kehijauan pucat #F2F5E9, tinta hijau tua #123524, aksen kunyit #D9A441 dan bata #B5502F yang dipakai hemat.
- Font Poppins tegas dengan kontras ukuran besar, fallback system font bila offline.
- Garis rute putus-putus dan penanda titik yang berfungsi menunjukkan alur memilih tempat.
- Bahasa Indonesia sopan, singkat, mudah dimengerti. Tanpa em dash di teks antarmuka. Tanpa emoji sebagai ikon, pakai SVG inline sederhana bila perlu.
- Tanpa gradasi ungu biru, tanpa glassmorphism, tanpa badge kapsul generik, tanpa statistik karangan, tanpa testimoni palsu, tanpa hero template.
- Responsif desktop dan HP, satu kolom di HP, tanpa gulir horizontal, kontras teks setara AA, hormati prefers-reduced-motion.
- Animasi halus secukupnya: garis rute, perpindahan langkah kuis, kartu masuk. Tanpa parallax berat dan elemen melayang acak.

==================================================
8. CARA KERJA DAN LAPORAN AKHIR
==================================================
1. Tambahkan folder skills/anti-slop dari GitHub dan baca SKILL.md-nya.
2. Baca DESIGN (1).md dan REFERENSI_TAMPILAN_JELAJAH_JOGJA.md, lalu ubah nama DESIGN (1).md menjadi DESIGN.md.
3. Buat rencana singkat file yang akan dibuat, lalu langsung kerjakan sampai website berfungsi.
4. Uji sendiri: kuis sampai hasil, rekomendasi berubah mengikuti jawaban, filter kategori, pencarian dan pencarian kosong, modal detail dan Escape, favorit setelah muat ulang, dan tautan Maps tiap kategori.
5. Ambil screenshot desktop dan HP, periksa sendiri tumpang tindih, teks terpotong, dan gulir horizontal, lalu perbaiki.
6. Jalankan Delivery Gate atau pemeriksaan akhir skill anti-slop.
7. Tulis README.md berisi cara menjalankan website, struktur folder, sumber skill anti-slop, dan catatan foto placeholder serta harga perkiraan.
8. Laporkan: path folder skill dan apakah clone GitHub berhasil, file yang dibuat, fitur yang sudah diuji, hasil pemeriksaan anti-slop, dan keterbatasan yang tersisa.
9. Jangan deploy, jangan menghapus dua file awal, dan jangan mengubah isi DESIGN.md tanpa izin saya.
```
