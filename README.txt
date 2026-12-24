MITCHA STORE — REVISI WEB ORDER
Identitas visual: matcha lembut, strawberry cream, maskot asli Mitcha Store.
Desain responsif dibuat dengan identitas sendiri, tanpa menyalin tampilan referensi.

Perubahan:
- Sidebar dengan navigasi, bantuan WhatsApp/X, pengaturan mode gelap dan animasi; tanpa jam operasional.
- Navigasi bawah: Homepage, Cart, Contact Admin, Testimoni. Riwayat Pesanan tetap dapat diakses dari sidebar.
- Banner homepage tanpa tombol Pricelist/Customer Service dan tanpa tombol headset melayang.
- Pricelist tersedia melalui shortcut terpisah di homepage, sidebar, dan kategori.
- Pilihan plan dan durasi tetap menggunakan data asli dari Supabase.
- Checkout hanya melalui tombol Pesan di WhatsApp, tanpa QRIS atau tombol Pesan Sekarang.
- Form tetap memuat Nama, Device Login + merek, Kota, ditambah No. WhatsApp opsional.
- Testimoni Telegram dan Padlet, X/Twitter, serta Regulasi & Garansi tetap tersedia.

Isi:
- index.html: homepage.
- produk.html: katalog, pencarian, detail paket.
- cart.html: keranjang dan checkout WhatsApp.
- pesanan.html: riwayat order lokal.
- admin-katalog-plan-form-1.html: halaman admin katalog (tidak diubah).
- style.css: stylesheet bersama.
- appearance.js: pengaturan tema dan animasi sebelum halaman tampil.
- app.js: fungsi pelanggan dan pengaturan sidebar.
- config.js: konfigurasi Supabase asli (tidak diubah).
- assets/mascot.png: maskot asli.

Pemasangan:
1. Ekstrak ZIP.
2. Cadangkan repository lama terlebih dahulu.
3. Upload/replace isi folder mitcha-store-main di repository GitHub yang sama. Sertakan appearance.js dan assets.
4. Jangan mengganti config.js dengan service_role key. Gunakan publishable/anon key dan kebijakan akses yang sesuai.
5. Tunggu GitHub Pages melakukan deploy, lalu refresh situs.

Catatan:
- Produk dibaca dari tabel Supabase products sebagaimana sebelumnya. Database tidak diubah.
- Pengaturan dan riwayat pesanan disimpan melalui localStorage pada perangkat, bukan sinkron antarperangkat.
- WhatsApp membuka draft pesan; pelanggan masih harus mengirimkannya di aplikasi WhatsApp.
- Pernyataan stok dan harga akhir tetap dikonfirmasi admin.
- Pengujian logika dilakukan dengan data uji lokal; koneksi Supabase dan WhatsApp produksi serta tampilan di browser aktual belum diuji.
