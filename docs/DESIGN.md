# DESIGN.md: Jelajah Jogja

Dokumen desain untuk AI coding. Baca bersama `ALUR_STRUKTUR_TEKNOLOGI.md`. Referensi GitHub dan Pinterest ada di `REFERENSI_TAMPILAN_JELAJAH_JOGJA.md` dan hanya untuk pola komposisi, bukan untuk disalin.

## 1. Gagasan visual

Konsepnya **papan rute angkringan malam Jogja**: kertas kehijauan pucat, tinta hijau sangat tua, aksen kunyit dan bata yang dipakai hemat, garis rute putus-putus dengan penanda titik yang benar-benar menunjukkan perjalanan memilih tempat, dan tipografi Poppins yang tegas.

Kesan yang dicari: hangat, lokal, berani, dan rapi. Bukan landing page travel generik, bukan dasbor perusahaan, dan bukan template AI.

Dial desain: ENERGY 2, RHYTHM 3, MOTION 1. Tenang dan terarah, ritme editorial kuat, gerak halus secukupnya.

## 2. Warna

```css
:root {
  --paper: #F2F5E9;      /* latar utama, kertas kehijauan pucat */
  --paper-soft: #E7EDD8; /* panel lembut */
  --ink: #123524;        /* tinta hijau sangat tua, teks dan garis */
  --ink-soft: #33523F;   /* teks pendukung */
  --turmeric: #D9A441;   /* aksen kunyit, pilihan terpilih dan penanda */
  --brick: #B5502F;      /* aksen bata, tombol utama dan rute */
  --line: #C9D2B4;       /* garis pemisah */
  --white: #FFFFFF;      /* kartu dan teks di atas tinta */
}
```

Aturan warna:

- Latar utama `--paper`, teks utama `--ink`.
- `--brick` hanya untuk tombol utama, garis rute, dan penanda penting.
- `--turmeric` hanya untuk keadaan terpilih, sorotan kecil, dan penanda titik.
- Panel gelap memakai `--ink` dengan teks `--paper` atau putih.
- Kontras teks isi minimal setara AA. Jangan memakai teks abu muda di atas kertas.
- Tanpa gradasi ungu biru, tanpa gradasi dekoratif, tanpa efek kaca atau glassmorphism.

## 3. Tipografi

- Font utama **Poppins**, bobot 400, 600, 700, dan 800. Sediakan fallback system font agar tetap rapi saat offline.
- Judul hero sangat besar dan tegas, sekitar 56 sampai 76 piksel di desktop dan 38 sampai 44 piksel di HP.
- Judul bagian 32 sampai 44 piksel, judul kartu 20 sampai 24 piksel, teks isi 16 sampai 18 piksel.
- Label kecil boleh huruf kapital dengan jarak antarhuruf, dipakai hemat untuk kategori dan langkah kuis.
- Teks rata kiri. Jangan memakai em dash di teks antarmuka, gunakan koma atau titik dua.
- Tanpa emoji sebagai ikon. Ikon memakai SVG inline sederhana bergaris tinta.

## 4. Motif identitas

- **Garis rute putus-putus** menghubungkan langkah kuis, panel rute, dan rekomendasi. Garis ini harus berfungsi menunjukkan alur, bukan hiasan acak.
- **Penanda titik** berupa lingkaran kecil beroutline tinta dengan isi kunyit atau bata menandai pemberhentian rute.
- **Panel rute** di hero dan bagian daftar tempat menyerupai papan rute, berlabel jujur bila bukan peta asli, misalnya "[ panel rute, bukan peta asli ]".
- Nomor langkah dan nomor rekomendasi besar bergaya editorial.
- Sudut kartu membulat sedang, sekitar 16 sampai 20 piksel, dengan garis outline tinta tipis. Bayangan sangat hemat atau tanpa bayangan.

## 5. Tata letak desktop

Lebar isi maksimum sekitar 1200 piksel dengan margin samping lega.

1. **Header**: nama Jelajah Jogja di kiri, menu Rekomendasi, Tempat, Favorit, tombol Cari Tempatku di kanan. Header sederhana di atas kertas, tanpa efek kaca.
2. **Hero dan kuis**: dua kolom. Kiri judul "Hari ini mau ke mana?", penjelasan singkat, dan kuis. Kanan panel rute dengan penanda pemberhentian dan panel visual tempat.
3. **Kuis**: indikator Langkah 1 dari 3, pertanyaan besar, pilihan berbentuk kartu tombol besar dua kolom, keadaan terpilih beraksen kunyit dan outline tinta, tombol Kembali dan Lanjut.
4. **Hasil rekomendasi**: rekomendasi utama lebar penuh dengan panel visual besar, nama tempat besar, alasan kecocokan, harga, dan tombol Buka Rute di Google Maps. Dua alternatif berdampingan di bawahnya.
5. **Jelajah 32 Tempat**: judul bagian, filter kategori, kolom pencarian, lalu grid kartu tiga atau empat kolom. Pola daftar dan panel rute mengambil inspirasi pinFarer dan Travel Advisor tanpa menyalin tata letaknya.
6. **Kartu tempat**: panel visual di atas, kategori dan kawasan, nama, harga perkiraan, jam buka, lalu tombol Detail, Maps, dan favorit.
7. **Favorit**: grid yang sama dengan kartu tempat, atau keadaan kosong yang jelas.
8. **Footer**: catatan harga dan jam perkiraan, keterangan Google Maps, dan nama Jelajah Jogja.
9. **Modal detail**: panel tengah lebar maksimum sekitar 760 piksel, panel visual di atas, rincian dua kolom, tombol rute menonjol.

## 6. Tata letak HP

- Satu kolom, judul tetap besar tetapi tidak meluap.
- Pilihan kuis dua kolom untuk pilihan pendek atau satu kolom bila teks panjang, target sentuh minimal 48 piksel.
- Kartu rekomendasi dan kartu tempat satu kolom.
- Filter kategori bisa digulir menyamping di dalam wadahnya sendiri, halaman tidak boleh bergulir menyamping.
- Tombol Buka Rute dan Detail mudah dijangkau jempol.
- Modal detail hampir selebar layar dengan tombol tutup yang jelas.

## 7. Komponen dan keadaan

- **Tombol utama**: latar bata, teks putih, Poppins 700, sudut membulat sedang.
- **Tombol kedua**: latar transparan atau putih, outline tinta, teks tinta.
- **Pilihan kuis**: kartu putih outline tinta, saat terpilih latar kunyit lembut atau outline tinta tebal dengan penanda titik.
- **Filter kategori**: tombol teks dengan garis bawah atau blok tinta saat aktif. Hindari badge kapsul generik berderet.
- **Label kategori**: teks kecil kapital berwarna bata atau tinta, bukan pil berwarna warni.
- **Keadaan kosong**: panel kertas lembut bergaris putus-putus, pesan singkat, dan satu tombol tindakan.
- **Fokus keyboard**: outline kunyit atau bata yang jelas terlihat.
- **Hover**: perubahan kecil pada outline, posisi kartu naik sedikit, atau garis rute bergerak. Jangan memakai efek membesar berlebihan.

## 8. Foto dan panel visual

Foto asli 32 tempat belum tersedia. Untuk versi pertama:

- Pakai panel visual CSS per kategori dengan pola garis rute dan penanda titik.
- Tulis label jujur "[ foto tempat ]" dan nama tempat pada panel.
- Jangan memakai foto stok acak, gambar AI yang diklaim foto asli, atau foto dari referensi Pinterest dan GitHub.
- Siapkan struktur agar panel mudah diganti `<img>` dari `assets/images/` dengan nama file dari field `image` di data.
- Teks alternatif gambar nanti memakai nama tempat dan kawasan.

## 9. Gerak

- Garis rute boleh tergambar perlahan saat bagian rekomendasi muncul.
- Kartu masuk dengan geser dan pudar yang halus dan singkat.
- Perpindahan langkah kuis terasa jelas tanpa animasi lama.
- Hormati `prefers-reduced-motion` dengan mematikan animasi nonesensial.
- Tanpa parallax berat, tanpa elemen melayang acak, dan tanpa animasi yang mengganggu membaca.

## 10. Bahasa antarmuka

Bahasa Indonesia yang sopan, singkat, dan mudah dimengerti.

Contoh teks:

- Judul: "Hari ini mau ke mana?"
- Penjelasan: "Jawab tiga pertanyaan singkat. Jelajah Jogja memilihkan tempat belajar, kuliner, wisata, dan nongkrong yang paling cocok untukmu."
- Langkah 1: "Suasana apa yang kamu cari?"
- Langkah 2: "Anggaranmu berapa?"
- Langkah 3: "Kamu mau apa hari ini?"
- Tombol hasil: "Lihat rekomendasiku"
- Tombol rute: "Buka Rute di Google Maps"
- Catatan: "Harga dan jam buka adalah perkiraan. Cek lagi sebelum berangkat."

Jangan memakai klaim seperti "terbaik nomor satu", rating karangan, jumlah pengguna, atau testimoni palsu.

## 11. Larangan anti AI slop

- Tanpa gradasi ungu biru dan tanpa latar gradasi generik.
- Tanpa glassmorphism dan kartu kaca.
- Tanpa badge kapsul generik, statistik karangan, logo perusahaan palsu, dan testimoni palsu.
- Tanpa ikon emoji dan tanpa ilustrasi stok yang tidak berhubungan dengan Jogja.
- Tanpa susunan hero template berisi lencana kecil, judul dua baris generik, dua tombol, dan deretan logo.
- Tanpa menyalin layout, warna, foto, atau teks dari referensi GitHub dan Pinterest.
- Setiap elemen visual harus punya fungsi: rute menunjukkan alur, penanda menunjukkan pemberhentian, warna menunjukkan keadaan terpilih atau tindakan utama.

## 12. Pemeriksaan akhir desain

- Judul hero terbaca sebagai pusat perhatian dalam tiga detik pertama.
- Pilihan kuis dan tombol utama jelas tanpa harus membaca seluruh halaman.
- Rekomendasi utama terasa lebih penting daripada dua alternatif.
- 32 tempat mudah dipindai berdasarkan kategori, kawasan, dan harga.
- Tombol Maps terlihat di kartu dan detail.
- Desktop dan HP bebas tumpang tindih, teks terpotong, dan gulir horizontal.
- Kontras teks lolos AA dan fokus keyboard terlihat.

## 13. Referensi website GitHub

AI coding boleh membuka referensi ini untuk mempelajari pola tampilan dan interaksi, tetapi tidak boleh menyalin layout, warna, foto, logo, atau teksnya. Identitas Jelajah Jogja pada dokumen ini tetap yang berlaku.

- Cityflaneur, rekomendasi berdasarkan suasana dan anggaran: https://github.com/prabakaranc98/cityflaneur
- Wanderly, skor rekomendasi transparan dan alasan kecocokan, demo https://wanderly.pythonanywhere.com : https://github.com/Amr-Alkhatib/wanderly
- pinFarer, peta dan daftar tempat berdampingan, demo pin-farer.vercel.app: https://github.com/sarahwangy/pinfarer
- Travel Advisor, pencarian, filter kategori, dan kartu tempat: https://github.com/audrbar/travel-advisor
- LokaLaku Trip, website perjalanan Indonesia fokus Yogyakarta, demo https://lokalaku.vercel.app/ : https://github.com/LokaLaku
- WanderScout Yogyakarta, kuliner dan wisata Jogja: https://github.com/Wander-Scout/WanderScoutProject-Mobile
- Teman Wisata, rekomendasi wisata Indonesia termasuk Yogyakarta: https://github.com/TemanWisata
- Travelies, kartu destinasi, modal, wishlist, dan Google Maps dengan HTML CSS JavaScript, demo https://meghana1125-ui.github.io/travelies-travel-booking-website/ : https://github.com/Meghana1125-ui/travelies-travel-booking-website
- TravelNest, filter anggaran dan galeri: https://github.com/itxzakhil/travelnest
- Manual Chiang Mai Life Guide, panduan tempat satu kota mobile-first dengan pencarian, filter, daftar, peta, dan Google Maps, demo https://zixiang2008.github.io/favoriteManual/demo/ : https://github.com/zixiang2008/manual
- FakeMaps, filter kategori, kartu tempat, panel samping, dan bottom sheet HP, demo https://lorenzomp7.github.io/FakeMaps/ : https://github.com/lorenzomp7/FakeMaps

Penjelasan lengkap bagian yang diambil dan dihindari dari tiap referensi ada di `REFERENSI_TAMPILAN_JELAJAH_JOGJA.md`.
