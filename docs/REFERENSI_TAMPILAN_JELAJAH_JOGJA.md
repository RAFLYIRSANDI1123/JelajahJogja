# Referensi Tampilan Website Jelajah Jogja

Dicari dari GitHub dan Pinterest lewat server Muse pada 23 Desember 2026.
Referensi ini untuk gaya, komposisi, dan pola interaksi saja. Warna dan identitas tetap mengikuti Jelajah Jogja: tinta hijau tua, kunyit, bata, garis rute putus-putus, dan tipografi Poppins tegas. Jangan menyalin layout, logo, foto, atau teks dari referensi mana pun.

## GitHub

### 1. pinFarer
- Tautan: https://github.com/sarahwangy/pinfarer
- Demo yang disebut di README: pin-farer.vercel.app
- Yang bisa diambil: peta interaktif sebagai pusat pengalaman, pin tempat yang bisa diklik, daftar tempat di sisi peta, filter status dan label, detail tempat dengan foto besar.
- Untuk Jelajah Jogja: pola "peta di satu sisi, daftar tempat di sisi lain" cocok untuk frame Jelajah. Karena data kita lokal dan tanpa API key, peta bisa berupa panel rute bergaya peta dengan penanda titik, dan tombol Buka Rute meneruskan ke Google Maps di HP pengunjung.
- Yang dihindari: ketergantungan AI dan database untuk versi pertama kita.

### 2. Wanderly
- Tautan: https://github.com/Amr-Alkhatib/wanderly
- Demo yang disebut di README: https://wanderly.pythonanywhere.com
- Yang bisa diambil: rekomendasi dengan skor transparan per faktor dan penjelasan kenapa sebuah tempat cocok, bukan sekadar urutan misterius. Ada juga perbandingan tempat dan penyimpanan rencana.
- Untuk Jelajah Jogja: tampilkan alasan rekomendasi dari jawaban kuis, misalnya "Tenang, cocok nugas, anggaran sedang". Ini membuat logika skor kita terasa pintar dan bisa dijelaskan saat wawancara.
- Yang dihindari: efek gerak berlebihan yang tidak membantu memilih tempat.

### 3. Cityflaneur
- Tautan: https://github.com/prabakaranc98/cityflaneur
- Yang bisa diambil: rekomendasi berdasarkan suasana hati, anggaran, waktu yang tersedia, dan minat, lalu hasilnya berupa rute beberapa pemberhentian yang bisa dijelajahi.
- Untuk Jelajah Jogja: ini yang paling dekat dengan konsep kita. Kuis suasana, anggaran, dan kebutuhan adalah versi sederhana dan jujurnya. Hasilnya bisa berkembang menjadi rute contoh tiga pemberhentian.
- Yang dihindari: kompleksitas backend dan data langsung untuk versi portofolio pertama.

### 4. Travel Advisor
- Tautan: https://github.com/audrbar/travel-advisor
- Yang bisa diambil: pola klasik yang mudah dipahami, yaitu pencarian, peta interaktif, filter kategori restoran/hotel/atraksi, dan kartu detail tempat dengan foto, penilaian, dan harga.
- Untuk Jelajah Jogja: struktur kartu tempat dan filternya. Kategori kita belajar, kuliner, wisata, dan nongkrong.
- Yang dihindari: tampilan Material UI generik yang terasa seperti template.

### 5. LokaLaku Trip
- Tautan: https://github.com/LokaLaku
- Demo yang disebut di README: https://lokalaku.vercel.app/
- Yang bisa diambil: contoh website perjalanan Indonesia dengan fokus Yogyakarta, galeri destinasi berbentuk grid dengan efek hover, detail paket dalam modal dengan slideshow foto, dan navigasi satu halaman yang halus.
- Untuk Jelajah Jogja: modal detail tempat dan galeri foto besar. Bahasa dan konteks lokalnya relevan.
- Yang dihindari: gaya landing page paket tur yang menjual, karena Jelajah Jogja adalah alat bantu memilih tempat untuk mahasiswa.

### 6. WanderScout Yogyakarta
- Tautan: https://github.com/Wander-Scout/WanderScoutProject-Mobile
- Yang bisa diambil: panduan kota Yogyakarta dengan restoran rekomendasi, atraksi wisata, berita lokal, dan halaman detail tiap tempat.
- Untuk Jelajah Jogja: pembagian konten kuliner dan wisata khas Jogja serta halaman detailnya.
- Yang dihindari: fitur akun, keranjang, dan pemesanan yang tidak kita butuhkan.

### 7. Teman Wisata
- Tautan: https://github.com/TemanWisata
- Yang bisa diambil: rekomendasi wisata Indonesia yang dipersonalisasi dari preferensi pengguna, termasuk Yogyakarta, dengan daftar tempat teratas per daerah.
- Untuk Jelajah Jogja: gagasan rekomendasi personal dari preferensi, yang kita sederhanakan menjadi kuis tiga pertanyaan dan skor yang bisa dijelaskan.
- Yang dihindari: machine learning dan arsitektur microservices untuk versi pertama.

## Pinterest

Catatan: Pinterest membatasi akses tanpa login, jadi tautan di bawah adalah halaman ide, board, dan pin publik yang ditemukan lewat pencarian gambar di server Muse. Buka untuk melihat gambarnya, lalu ambil pola komposisinya saja.

### 1. Travel Website Dashboard
- Tautan: https://www.pinterest.pe/ideas/travel-website-dashboard/935871142857/
- Yang bisa diambil: dasbor penemuan perjalanan dengan pencarian dan kartu destinasi yang rapi.
- Untuk Jelajah Jogja: susunan area pencarian, filter, dan kartu tempat pada frame Jelajah.

### 2. Travel Agency Website UI UX Design
- Tautan: https://in.pinterest.com/pin/1005428685581724875/
- Yang bisa diambil: landing page perjalanan bersih dengan judul besar dan foto destinasi sebagai pusat perhatian.
- Untuk Jelajah Jogja: keberanian judul besar "Hari ini mau ke mana?" dengan satu panel visual kuat di sampingnya.
- Yang dihindari: judul generik ala "Explore World" dan susunan hero template.

### 3. Board UI/UX Cafe Finder
- Tautan: https://www.pinterest.co.uk/kangjieun0121/ui-ux-%EB%94%94%EC%9E%90%EC%9D%B8/
- Yang bisa diambil: aplikasi pencari kafe versi HP dengan peta dan daftar tempat berdampingan.
- Untuk Jelajah Jogja: frame mobile, terutama cara daftar tempat dan penanda peta bekerja di layar kecil.

### 4. Portfolio Travel Blog Website
- Tautan: https://www.pinterest.info/hirocodeweb/portfolio/
- Yang bisa diambil: website blog perjalanan editorial dengan bagian destinasi dan artikel unggulan berfoto besar.
- Untuk Jelajah Jogja: ritme editorial, foto besar, dan judul yang berani.
- Yang dihindari: susunan blog yang membuat alat rekomendasi kita terasa seperti artikel.

## Kesimpulan arah tampilan

Gabungan yang paling kuat untuk Jelajah Jogja:

1. Dari Cityflaneur dan Wanderly: kuis suasana, anggaran, dan kebutuhan, lalu rekomendasi dengan alasan yang transparan.
2. Dari pinFarer dan Travel Advisor: panel rute atau peta di satu sisi, daftar dan filter tempat di sisi lain, tombol Buka Rute ke Google Maps.
3. Dari LokaLaku dan referensi Pinterest editorial: foto besar, modal detail, dan judul berani.
4. Identitas tetap milik kita: papan rute angkringan malam Jogja, tinta hijau tua, kunyit, bata, garis rute putus-putus, penanda titik, dan Poppins tegas. Tanpa gradasi generik, glass, badge kapsul, statistik karangan, atau testimoni palsu.

## Tambahan referensi website GitHub

### 8. Travelies
- Repositori: https://github.com/Meghana1125-ui/travelies-travel-booking-website
- Demo: https://meghana1125-ui.github.io/travelies-travel-booking-website/
- Teknologi: HTML, CSS, JavaScript, localStorage, dan integrasi Google Maps.
- Yang bisa diambil: kartu destinasi, modal detail, pencarian destinasi, wishlist, dan struktur website statis yang dekat dengan teknologi Jelajah Jogja.
- Yang dihindari: pemesanan paket, testimoni, dan gaya booking travel generik.

### 9. TravelNest
- Repositori: https://github.com/itxzakhil/travelnest
- Teknologi: HTML, CSS, JavaScript vanilla, dengan contoh backend Python dan SQLite.
- Yang bisa diambil: pencarian destinasi, filter anggaran, pengurutan harga, galeri yang bisa difilter, dan lightbox yang ramah keyboard.
- Yang dihindari: backend, formulir pemesanan, dan pembayaran untuk versi pertama Jelajah Jogja.

### 10. Manual, Chiang Mai Life Guide
- Repositori: https://github.com/zixiang2008/manual
- Demo publik: https://zixiang2008.github.io/favoriteManual/demo/
- Yang bisa diambil: panduan tempat satu kota yang mobile-first, pencarian dan filter kategori, tampilan daftar dan peta, kartu tempat dengan alamat dan jam buka, serta tautan Google Maps. Ini pola yang sangat dekat dengan Jelajah Jogja.
- Yang dihindari: login, PIN, kontribusi komunitas, dan sinkronisasi Notion.

### 11. FakeMaps
- Repositori: https://github.com/lorenzomp7/FakeMaps
- Demo: https://lorenzomp7.github.io/FakeMaps/
- Yang bisa diambil: filter kategori cepat, kartu tempat, panel samping di desktop, bottom sheet di HP, tempat tersimpan di browser, dan aksi rute.
- Yang dihindari: membangun peta sendiri. Jelajah Jogja cukup memakai panel rute dan tombol ke Google Maps.
