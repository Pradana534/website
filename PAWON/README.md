# PAWON - Website Restoran/Cafe

Website restoran responsif dengan tema coklat dan hitam yang dapat digunakan di semua perangkat (HP, Tablet, Laptop, PC).

## 📋 Fitur Utama

✅ **Desain Responsif** - Sempurna di mobile, tablet, laptop, dan desktop
✅ **3 Halaman** - Home, About, Menu
✅ **Logo Besar** - Logo menarik di pojok navbar
✅ **Sistem Keranjang** - Tambah/kurangi item dengan tombol +/-
✅ **Manajemen Harga** - Harga untuk setiap menu
✅ **Checkout & Pembayaran** - Integrasi Bank Mandiri
✅ **Penyimpanan Data** - Cart dan orders tersimpan di browser
✅ **Warna Tema** - Kombinasi hitam dan coklat yang elegan

## 🎨 Struktur File

```
PAWON/
├── index.html          # Halaman utama (Home)
├── about.html          # Halaman tentang (About)
├── menu.html           # Halaman menu dengan keranjang
├── styles.css          # Stylesheet lengkap
├── script.js           # JavaScript untuk fungsionalitas
├── logo.png            # Logo website (ganti dengan logo Anda)
├── hero.png            # Gambar hero di halaman home
├── about.png           # Gambar di halaman about
├── team-1.png          # Foto tim member 1
├── team-2.png          # Foto tim member 2
├── team-3.png          # Foto tim member 3
├── menu-item-1.png     # Gambar menu item 1 (Nasi Kuning)
├── menu-item-2.png     # Gambar menu item 2 (Ayam Bakar)
├── menu-item-3.png     # Gambar menu item 3 (Soto Ayam)
├── menu-item-4.png     # Gambar menu item 4 (Gado-gado)
├── menu-item-5.png     # Gambar menu item 5 (Bakso Sapi)
├── menu-item-6.png     # Gambar menu item 6 (Lumpia Goreng)
├── menu-item-7.png     # Gambar menu item 7 (Perkedel)
├── menu-item-8.png     # Gambar menu item 8 (Tahu Goreng)
├── menu-item-9.png     # Gambar menu item 9 (Es Teh Manis)
└── README.md           # File ini
```

## 🚀 Cara Menggunakan

### 1. Persiapan File Gambar

Anda perlu menyiapkan gambar berikut dengan ekstensi `.png` atau `.jpg`:

- **logo.png** (ukuran: 60x60px direkomendasikan)
- **hero.png** (gambar di halaman home)
- **about.png** (gambar tentang usaha)
- **team-1.png, team-2.png, team-3.png** (foto tim)
- **menu-item-1.png hingga menu-item-9.png** (gambar menu items)

Simpan semua gambar di folder yang sama dengan file HTML.

### 2. Mengganti Logo

Buka file `index.html`, `about.html`, atau `menu.html` dan ubah:

```html
<img src="logo.png" alt="PAWON Logo" class="logo-img" />
```

Ganti `logo.png` dengan nama file logo Anda.

### 3. Mengedit Menu Items

Buka file `script.js` dan temukan bagian `const menuData = [...]`

Ubah/tambahkan item seperti contoh:

```javascript
{
    id: 1,
    name: 'Nama Menu',
    price: 15000,
    description: 'Deskripsi menu',
    image: 'menu-item-1.png'
}
```

### 4. Mengubah Informasi Toko

**Halaman Home (index.html):**

- Ubah judul, deskripsi di section hero
- Ubah info jam buka, lokasi, dan kontak di section info

**Halaman About (about.html):**

- Ubah visi, misi, keunggulan
- Ubah info tim di bagian Team Section

**Pembayaran Bank:**
Buka `menu.html` dan cari bagian `Bank Mandiri`:

```html
Rekening: 1230005647890 A/n: PT PAWON Jaya
```

Ganti dengan rekening Anda.

## 🎯 Warna Tema

Website menggunakan palet warna:

- **Primary Dark**: #1a1410 (Hitam gelap)
- **Primary Brown**: #6b4423 (Coklat gelap)
- **Light Brown**: #8b5a2b (Coklat terang)
- **Accent Brown**: #d2691e (Coklat terang untuk highlight)

Untuk mengubah warna, edit file `styles.css` di bagian `:root`:

```css
:root {
  --primary-dark: #1a1410;
  --primary-brown: #6b4423;
  --light-brown: #8b5a2b;
  --accent-brown: #d2691e;
  /* ... */
}
```

## 🛒 Fitur Keranjang

### Menambah Item

1. Klik pada halaman Menu
2. Tentukan jumlah dengan tombol `+` dan `-`
3. Klik tombol "Tambah ke Keranjang"
4. Item akan muncul di sidebar keranjang

### Checkout

1. Klik tombol "Checkout" di sidebar
2. Isi data pelanggan (nama, telepon, alamat)
3. Pilih metode pembayaran:
   - Bank Mandiri: Tampilkan nomor rekening
   - COD (Bayar di Tempat)
4. Klik "Konfirmasi Pesanan"
5. Order berhasil dibuat!

## 💾 Penyimpanan Data

Website menggunakan **localStorage** untuk menyimpan:

- **Keranjang belanja** - Data disimpan saat customer menambah item
- **Riwayat pesanan** - Data pesanan setelah checkout

Data tersimpan di browser dan tidak akan hilang meski halaman ditutup.

**Catatan**: Data akan hilang jika cache/cookies browser dihapus.

## 📱 Responsive Design

Website sudah dioptimalkan untuk:

- **Smartphone** (320px keatas)
- **Tablet** (768px keatas)
- **Laptop** (1024px keatas)
- **Desktop** (1200px keatas)

Navigation otomatis berubah ke hamburger menu di perangkat mobile.

## 🔧 Kustomisasi Lanjutan

### Mengubah Font

Edit di `styles.css`:

```css
body {
  font-family: "Font Name", sans-serif;
}
```

### Mengubah Padding/Margin

Cari variable di `:root` atau edit langsung di selector CSS.

### Menambah Menu Item Baru

Di `script.js`, tambahkan object baru di array `menuData`:

```javascript
{
    id: 10,
    name: 'Menu Baru',
    price: 20000,
    description: 'Deskripsi menu baru',
    image: 'menu-item-10.png'
}
```

## 📞 Support

Untuk bantuan atau pertanyaan, hubungi melalui:

- Halaman Contact di website
- Nomor telepon yang tertera di halaman Home
- Email: info@pawon.com

## 📄 Lisensi

Website ini gratis untuk digunakan. Silakan kustomisasi sesuai kebutuhan.

---

**Terima kasih telah menggunakan PAWON Website!** 🍜

Dibuat dengan ❤️ untuk bisnis F&B Indonesia
