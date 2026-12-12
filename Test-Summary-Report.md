# Test Summary Report - QA Pisangan Outdoor

## 1. Informasi Umum

| Atribut | Keterangan |
|---------|------------|
| Proyek | QA Pisangan Outdoor (Testing dan QA Perangkat Lunak, Universitas Pamulang) |
| Objek uji | Website penyewaan perlengkapan camping (Next.js, data Supabase, permintaan sewa via WhatsApp) |
| Tim | Kelompok 2 TQA |
| Tanggal baseline | 4 Desember 2026 |
| Versi aplikasi | 0.1.0 (HEAD `64f4362`, ada perubahan lokal milik pengguna) |
| Lingkungan | Windows, Node.js 26.13.0, Next.js 16.4.6 |
| Cara menjalankan | `node .\uji-katalog.mjs "<path ke pisangan-outdoor>"` |
| Data uji | Fixture sintetis melalui stub HTTP lokal (port 3188), bukan data Supabase asli |

## 2. Ringkasan Eksekusi

| Keterangan | Jumlah |
|------------|--------|
| Total pemeriksaan terencana | 14 |
| Dieksekusi | 9 |
| PASS | 8 |
| FAIL | 0 |
| BLOCKED | 1 (SYS-01) |
| Belum dieksekusi | 5 (uji Selenium) |
| Persentase PASS dari yang dieksekusi | 88,9% (8 dari 9) |

Rincian suite runner (`hasil-awal.txt`): 7 uji, 7 lulus, 0 gagal, 0 dibatalkan, 0 dilewati. Durasi total 2.967 ms.

## 3. Hasil per Test Case

| ID | Deskripsi | Hasil | Durasi |
|----|-----------|-------|--------|
| UT-01 | Normalisasi tiga format nomor | PASS | 830,84 ms |
| UT-02 | Parameter pesan WhatsApp terurai utuh | PASS | 0,19 ms |
| BB-01 | Batas harga Rp49.999 | PASS | 1.172,48 ms |
| BB-02 | Batas harga Rp50.000 | PASS | 72,50 ms |
| BB-03 | Batas harga Rp50.001 | PASS | 61,81 ms |
| BB-04 | Pencarian abaikan kapitalisasi dan spasi tepi | PASS | 55,85 ms |
| INT-01 | Kategori dan tautan pesan produk | PASS | 53,73 ms |
| LINT-01 | `npm run lint` | PASS | - |
| SYS-01 | GET `/katalog` dengan konfigurasi Supabase yang ada | BLOCKED | 9,35 detik (satu sampel startup dev) |
| BB-01 sampai BB-04, INT-01 (Selenium) | Uji ulang lewat Microsoft Edge | Belum dieksekusi | - |

Catatan: BB-01 lebih lambat dari uji lain karena mencakup kompilasi awal Next.js dev.

## 4. Ringkasan Temuan

| ID | Judul | Status | Tingkat keparahan |
|----|-------|--------|-------------------|
| OBS-01 | Data katalog tidak tampil pada konfigurasi lokal | Investigasi lingkungan | Belum ditetapkan |

Ringkasan OBS-01: GET `/katalog` merespons HTTP 200 tetapi menampilkan pesan "Katalog sementara belum bisa dimuat". Calon penyewa tidak dapat mencari produk atau mengecek harga di lingkungan ini. Penyebab belum dipastikan. Perlu verifikasi konektivitas ke Supabase dari jaringan yang diizinkan, lalu jalankan ulang SYS-01. Detail di `temuan.md`.

## 5. Hasil per Karakteristik Kualitas (ISO/IEC 25010:2023)

| Karakteristik | Hasil | Catatan |
|---------------|-------|---------|
| Kesesuaian fungsional | Baik pada fixture | Batas harga, pencarian, kategori, format kontak, dan tautan WhatsApp lulus. Belum diuji dengan data asli. |
| Efisiensi kinerja | Belum terukur | Baru satu sampel (9,35 detik) pada startup dev. Belum bisa dijadikan kesimpulan. |
| Kemampuan interaksi | Belum diuji | Menunggu UAT calon penyewa. |
| Keandalan | Ada kekhawatiran | Katalog gagal dimuat pada konfigurasi lokal (OBS-01). |
| Keamanan | Belum diuji | Tinjauan konfigurasi dan kontrol dijadwalkan minggu 4. |

## 6. Batasan Pengujian

- Hasil lulus berasal dari data sintetis, sehingga belum membuktikan perilaku dengan data Supabase sebenarnya.
- Uji Selenium belum dijalankan. Prasyaratnya Microsoft Edge dan akses jaringan agar Selenium Manager dapat mengunduh driver.
- UAT, performa terukur, pengujian API, dan wawancara belum dilaksanakan.

## 7. Risiko yang Tersisa

- Katalog tidak dapat dimuat pada konfigurasi lokal. Ini fitur inti bagi calon penyewa.
- Data asli belum tervalidasi terhadap logika filter harga.
- Belum ada baseline performa dan keamanan.

## 8. Kesimpulan dan Rekomendasi

Logika inti katalog (filter harga, pencarian, kategori, tautan WhatsApp) berjalan benar pada data uji, dan tidak ada kegagalan fungsional yang ditemukan. Namun, objek belum dapat dinyatakan layak karena alur sistem (SYS-01) terblokir dan sebagian besar cakupan nonfungsional belum diuji.

Langkah berikutnya:
1. Selesaikan investigasi OBS-01 dan jalankan ulang SYS-01.
2. Jalankan suite Selenium dan catat hasilnya.
3. Lakukan pengukuran performa dan tinjauan keamanan (minggu 4).
4. Laksanakan UAT dan wawancara, lalu perbarui laporan ini (minggu 5).
