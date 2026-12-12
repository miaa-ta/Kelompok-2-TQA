# Requirements Traceability Matrix (RTM)

Matriks ini menghubungkan fitur, risiko, test case, bukti, dan temuan pada proyek QA Pisangan Outdoor.
Acuan: ISO/IEC/IEEE 29119-1:2022 (ketertelusuran), ISO/IEC 25010:2023 (karakteristik kualitas), ISO/IEC/IEEE 23612:2026 (pencatatan anomali).

## 1. Matriks Ketertelusuran

| ID Fitur | Fitur | Karakteristik ISO 25010 | ID Test Case | Level / Teknik | Bukti | Status | ID Temuan |
|----------|-------|-------------------------|--------------|----------------|-------|--------|-----------|
| F-01 | Normalisasi nomor WhatsApp (3 format: `0812...`, `+62 812...`, `812...`) | Kesesuaian fungsional | UT-01 | Unit | `hasil-awal.txt` | PASS | - |
| F-02 | Pembuatan tautan pesan WhatsApp (parameter pesan terurai utuh) | Kesesuaian fungsional | UT-02 | Unit | `hasil-awal.txt` | PASS | - |
| F-03 | Filter harga maksimum (batas Rp49.999, Rp50.000, Rp50.001) | Kesesuaian fungsional | BB-01, BB-02, BB-03 | Black-box, analisis nilai batas | `hasil-awal.txt` | PASS | - |
| F-04 | Pencarian produk (abaikan kapitalisasi dan spasi tepi) | Kesesuaian fungsional | BB-04 | Black-box | `hasil-awal.txt` | PASS | - |
| F-05 | Filter kategori dan tautan pesan produk | Kesesuaian fungsional | INT-01 | Integrasi | `hasil-awal.txt` | PASS | - |
| F-06 | Muat katalog dari backend Supabase | Keandalan, Efisiensi kinerja | SYS-01 | Sistem | `progres.md`, `temuan.md` | BLOCKED | OBS-01 |
| F-07 | Kualitas kode (lint) | Pemeliharaan | LINT-01 | Statis | `progres.md` | PASS | - |

## 2. Pengujian Browser (Selenium, Microsoft Edge)

Uji ulang BB-01 sampai BB-04 dan INT-01 melalui browser nyata.

| ID Fitur | ID Test Case | Perintah | Status |
|----------|--------------|----------|--------|
| F-03 | BB-01, BB-02, BB-03 (Selenium) | `node .\uji-katalog.mjs "<path>" --selenium` | Belum dieksekusi |
| F-04 | BB-04 (Selenium) | idem | Belum dieksekusi |
| F-05 | INT-01 (Selenium) | idem | Belum dieksekusi |

## 3. Cakupan yang Belum Dilaksanakan

| Area | Rencana (dari `progres.md`) | Status |
|------|------------------------------|--------|
| UAT calon penyewa | Minggu 5 | Belum dilaksanakan |
| Performa terukur | Minggu 4 | Belum dilaksanakan |
| Pengujian API Supabase di lingkungan uji | Minggu 3 | Belum dilaksanakan |
| Tinjauan keamanan konfigurasi | Minggu 4 | Belum dilaksanakan |
| Wawancara | Minggu 3 | Belum dijadwalkan |

## 4. Ringkasan Cakupan

| Keterangan | Jumlah |
|------------|--------|
| Fitur terdaftar | 7 |
| Fitur dengan test case | 7 |
| Fitur berstatus PASS | 6 |
| Fitur berstatus BLOCKED | 1 (F-06) |
| Fitur berstatus FAIL | 0 |
