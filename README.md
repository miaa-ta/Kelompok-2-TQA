# QA Pisangan Outdoor

Proyek Testing dan QA Perangkat Lunak, Universitas Pamulang. Objeknya website penyewaan perlengkapan camping dengan katalog Next.js, data Supabase dan alur permintaan sewa lewat WhatsApp. Identitas pengembang dan angka pengunjung masih menunggu konfirmasi untuk penilaian kelayakan objek.

## Menjalankan pengujian

Gunakan Node.js 26 dan checkout Pisangan Outdoor dengan dependensi terpasang. Hentikan server dev aplikasi sebelum menjalankan suite agar Next.js dapat mengambil lock. Jalankan dari repo QA:

```powershell
node .\uji-katalog.mjs "C:\path\ke\pisangan-outdoor"
```

Runner menjalankan website pada loopback port 3188 dan menyediakan data katalog sintetis melalui stub HTTP lokal. Pesan WhatsApp diverifikasi dari tautan yang dirender. Catat hasil setiap eksekusi di [jurnal](progres.md) dan simpan hasil runner yang telah diperiksa untuk publikasi.

Satu pemilik mengelola repo privat dan mengundang tiga anggota. Pembagian awal meliputi koordinasi dan laporan, pengujian katalog, otomatisasi dan integrasi, serta UAT dan wawancara. Tautkan PR, issue, dan bukti ke milestone mingguan.

## Dasar metode dan standar

Gunakan [ISO/IEC/IEEE 29119-1:2022](https://standards.ieee.org/ieee/29119-1/10779/) untuk ketertelusuran risiko, kasus dan bukti. Gunakan [ISO/IEC 25010:2023](https://www.iso.org/standard/78176.html) untuk memilih fungsi katalog, kemampuan interaksi dan waktu respons yang diukur. Gunakan [ISO/IEC/IEEE 23612:2026](https://www.iso.org/standard/87495.html) sebagai acuan adaptasi pencatatan dan triase anomali.

“Testing is the process of executing a program with the intent of finding errors.” — Glenford J. Myers dkk., [The Art of Software Testing, bab 1](https://www.oreilly.com/library/view/the-art-of/9780471469124/9780471469124_the_psychology_of_testing.html). Batas Rp49.999, Rp50.000, dan Rp50.001 memeriksa apakah item Rp50.000 disertakan tepat pada batas harga, perilaku yang menentukan apakah calon penyewa melihat item sesuai anggarannya. [ISTQB CTFL v4.0.1](https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf)


## Selenium dengan Microsoft Edge

Pasang Edge dan jalankan perintah berikut dari direktori QA. Selenium Manager memerlukan akses jaringan untuk mengunduh driver jika belum tersedia.

```powershell
npm.cmd install
node .\uji-katalog.mjs "C:\path\ke\pisangan-outdoor" --selenium
```

Opsi ini menambahkan lima uji browser ke suite awal. BB-01 hingga BB-03 memeriksa batas harga, BB-04 memeriksa pencarian dan INT-01 memeriksa kategori serta isi tautan WhatsApp tanpa mengirim pesan.
