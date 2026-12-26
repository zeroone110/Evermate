# Evermate.id

**Belanja lebih mudah, lebih stylish.**

Evermate.id adalah etalase online berisi produk pilihan untuk melengkapi keseharianmu, mulai dari makeup dan skincare hingga busana wanita dan pria. Semuanya terkumpul dalam satu halaman yang ringan dan nyaman dijelajahi. Saat menemukan yang cocok, satu klik akan membawamu ke Shopee untuk menyelesaikan pembelian.

## Yang bisa kamu temukan

- **Empat kategori dalam satu halaman:** Make Up, Skincare, Outfit Wanita, dan Outfit Pria.
- **Pencarian cepat:** ketik nama produk, hasilnya langsung tersaring.
- **Belanja lewat Shopee:** setiap produk punya tautannya sendiri.
- **Nyaman di berbagai layar:** dari ponsel sampai komputer.
- **Bantuan singkat:** jawaban atas pertanyaan yang sering muncul.

## Cara menggunakan

1. Buka situs Evermate.id.
2. Pilih **Kategori**, atau cari produk lewat kolom pencarian.
3. Tekan **Lihat Produk di Shopee** pada produk yang kamu suka.
4. Pilih varian, lalu selesaikan pesanan di Shopee.

Evermate.id tidak memproses pembayaran. Transaksi dan pengiriman sepenuhnya berlangsung di Shopee.

## Menjalankan di komputer sendiri

1. Unduh atau *clone* repository ini.
2. Buka foldernya di Visual Studio Code.
3. Pasang ekstensi **Live Server**.
4. Klik kanan `index.html`, lalu pilih **Open with Live Server**.

Koneksi internet diperlukan agar font dan ikon tampil sempurna.

## Menayangkan di GitHub Pages

1. Unggah seluruh isi proyek ke repository. Pastikan `index.html` berada di halaman utama repository.
2. Buka **Settings → Pages**.
3. Pilih **Deploy from a branch**, lalu branch `main` dan folder `/ (root)`.
4. Klik **Save** dan tunggu beberapa menit hingga alamat situs muncul.

## Mengelola produk

Data produk ada di `js/products.js`. Simpan foto di folder kategori yang sesuai, lalu tambahkan satu baris di dalam `PRODUCTS`, dipisahkan koma dari produk lain:

```js
item("Nama Produk", 50000, "skincare", "images/skincare/foto.jpeg", "https://s.shopee.co.id/tautanmu"),
```

Urutannya: nama, harga (tanpa titik), kategori, lokasi foto, dan tautan Shopee. Pilihan kategori: `makeup`, `skincare`, `outfit-wanita`, `outfit-pria`.

Perhatikan huruf besar dan kecil pada nama file foto, karena GitHub Pages membedakannya.

Tautan media sosial bisa diubah pada bagian `SOCIAL` di file yang sama.

## Susunan proyek

```
index.html        struktur halaman
css/style.css     tampilan
js/products.js    data produk dan media sosial
js/script.js      interaksi
images/           logo, banner, dan foto produk
```

Dibangun dengan HTML, CSS, dan JavaScript, tanpa backend maupun database.

## Terhubung dengan kami

[Instagram](https://instagram.com/evermate.id) · [TikTok](https://tiktok.com/@evermate.id) · [Shopee](https://shopee.co.id/evermate.id) · [WhatsApp](https://wa.me/message/WYZWSLFT4F7LH1)

---

© 2026 Evermate.id. All Rights Reserved.
