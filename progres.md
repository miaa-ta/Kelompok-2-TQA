# Jurnal proyek

## Jadwal lima minggu

| Minggu | Materi | Bukti |
|---|---|---|
| 1 | P1–P2 konsep QA dan proses | Inventaris fitur, kelayakan objek, versi, smoke test, log dan triase |
| 2 | P3–P7 strategi, black/gray-box, unit, integrasi, fungsional dan nonfungsional | Batas harga, pencarian, kategori, format kontak, respons dari fixture |
| 3 | P8 dan P12 sistem dan API | Alur katalog sampai pesan WhatsApp siap, kontrak baca API pada lingkungan uji, wawancara |
| 4 | P10–P11 dan P13–P14 otomatisasi, regresi, performa dan keamanan | Suite berulang, baseline setelah perubahan, profil waktu muat lokal, tinjauan konfigurasi dan kontrol |
| 5 | P9 UAT dan penutupan | Sesi calon penyewa, penilaian penerimaan, uji ulang dan laporan |

## Baseline awal — 4 Desember 2026

- Versi aplikasi 0.1.0, HEAD `64f4362` dengan perubahan lokal milik pengguna. Lingkungan Windows, Node.js 26.13.0, Next.js 16.4.6.
- LINT-01 — PASS. `npm run lint` keluar dengan kode 0.
- SYS-01 — BLOCKED. GET lokal `/katalog` dengan konfigurasi Supabase yang ada merespons HTTP 200 dalam 9,35 detik dan menampilkan “Katalog sementara belum bisa dimuat”. Durasi merupakan satu sampel startup dev. Lihat [temuan awal](temuan.md).
- Suite lokal mencakup UT-01/02, BB-01–04 dan INT-01. Lihat laporan runner di folder ini.
- UAT, performa terukur, pengujian API Supabase pada lingkungan uji yang diizinkan, dan wawancara masih menunggu pelaksanaan.

## Wawancara

Kandidat M Dirga Purnomo Putra, Lead Software Tester yang tercantum pada [ISQA Conference 2026](https://conference.isqa.or.id/2026/). Status belum dijadwalkan. Telusuri cara menentukan prioritas, memilih level uji, mengotomatiskan regresi, menentukan bukti yang cukup, dan menjalankan UAT. Minta masukan atas kasus filter harga serta alur katalog ke WhatsApp. Catat perubahan desain pengujian yang muncul setelah sesi.

