# OBS-01 — Data katalog tidak tampil pada konfigurasi lokal

- Dampak: calon penyewa tidak dapat mencari produk atau mengecek harga pada lingkungan ini.
- Langkah: jalankan Next.js menggunakan konfigurasi lokal yang tersedia dan buka `/katalog`.
- Harapan: katalog dan filter tampil ketika backend uji dapat diakses.
- Aktual: HTTP 200 dan pesan “Katalog sementara belum bisa dimuat”.
- Status: investigasi lingkungan. Verifikasi konektivitas ke Supabase dari jaringan yang diizinkan dan jalankan ulang. Penyebab belum dipastikan.

