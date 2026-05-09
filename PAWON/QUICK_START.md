# QUICK START - Panduan Cepat PAWON Website

## 🚀 Mulai Sekarang!

Ikuti langkah-langkah sederhana ini untuk membuat website PAWON Anda berfungsi:

---

## ⚡ Step 1: Persiapkan File Gambar (5 menit)

### Gambar Minimal yang Dibutuhkan:

1. **logo.png** - Logo toko Anda
2. **menu-item-1.png s/d menu-item-9.png** - Gambar 9 menu

### Cara Cepat:

- Buka **GAMBAR_GUIDE.html** di browser untuk panduan detail
- Atau download gambar dari Unsplash.com, Pexels.com, Pixabay.com
- Rename gambar sesuai nama yang diminta
- Copy semua gambar ke folder PAWON

---

## ⚡ Step 2: Edit Konten Website (10 menit)

### Edit Menu (Paling Penting)

Buka file `script.js` → cari `const menuData = [`

Ubah data menu sesuai produk Anda:

```javascript
{
    id: 1,
    name: 'Nama Menu Anda',
    price: 15000,  // Harga dalam Rp
    description: 'Deskripsi singkat menu',
    image: 'menu-item-1.png'
}
```

### Edit Informasi Toko

**Di index.html:**

- Ubah nama toko (ganti "PAWON")
- Ubah jam buka
- Ubah alamat dan telepon

**Di about.html:**

- Ubah visi & misi
- Ubah nama tim member

**Di menu.html:**

- Edit nomor rekening Bank Mandiri

---

## ⚡ Step 3: Buka Website (1 menit)

1. Double-click file **index.html**
2. Atau klik-kanan → Open with → Browser favorit
3. Website siap digunakan! ✓

---

## 📱 Test di Berbagai Perangkat

- **PC/Laptop**: Full website
- **Tablet**: Responsive layout
- **Mobile**: Hamburger menu muncul otomatis

Coba mengecilkan jendela browser untuk melihat responsive design!

---

## 🛒 Fitur Utama untuk Dicoba

### 1. Jelajahi Menu

```
Home → Menu → Lihat semua menu dengan harga
```

### 2. Tambah Keranjang

```
Menu → Tentukan jumlah (+/-) → Klik "Tambah ke Keranjang"
```

### 3. Checkout

```
Menu → Klik Checkout → Isi data → Pilih pembayaran → Konfirmasi
```

### 4. Bank Mandiri Payment

```
Checkout → Pilih "Bank Mandiri" → Lihat rekening → Transfer
```

---

## 🎨 Warna Tema

Tema default: **Coklat & Hitam (Gelap)**

Jika ingin ubah warna, edit `styles.css` bagian `:root`:

```css
:root {
  --primary-dark: #1a1410; /* Hitam gelap */
  --primary-brown: #6b4423; /* Coklat gelap */
  --light-brown: #8b5a2b; /* Coklat terang */
  --accent-brown: #d2691e; /* Orange coklat */
}
```

---

## 💾 Penyimpanan Data

Website secara otomatis menyimpan:

- ✓ Keranjang belanja (di browser)
- ✓ Riwayat pesanan (di browser)

Data TIDAK akan hilang meski halaman ditutup (selama browser tidak di-clear cache).

---

## ❌ Troubleshooting

### Gambar Tidak Tampil?

```
✓ Cek nama file sudah benar
✓ Cek file gambar ada di folder PAWON
✓ Cek format .png atau .jpg
✓ Refresh browser (Ctrl+F5)
```

### Menu Item Tidak Muncul?

```
✓ Edit script.js
✓ Pastikan syntax JavaScript benar (comma, bracket)
✓ Refresh browser
```

### Logo Terlalu Besar/Kecil?

```
Edit styles.css:
.logo-img {
    width: 60px;  /* Ubah ukuran di sini */
    height: 60px;
}
```

---

## 📋 Checklist Peluncuran

- [ ] Semua gambar sudah disiapkan
- [ ] Menu sudah diedit di script.js
- [ ] Info toko sudah diupdate
- [ ] Nomor rekening Bank Mandiri sudah diubah
- [ ] Website dibuka dan semua halaman dicek
- [ ] Fitur keranjang & checkout ditest
- [ ] Responsive design dicek di mobile

---

## 🌐 Pasca Pembuatan - Upload ke Internet

Jika ingin website bisa diakses dari internet:

1. **Pilih hosting** (Netlify, Vercel, GithubPages - gratis!)
2. **Upload file** ke hosting
3. **Dapatkan URL** untuk dibagikan ke customer

Cara upload tergantung hosting yang dipilih.

---

## 📞 Bantuan Lebih Lanjut

- Baca **README.md** untuk panduan lengkap
- Buka **GAMBAR_GUIDE.html** untuk panduan gambar
- Periksa file HTML/CSS/JS untuk referensi kode

---

## 🎉 Selesai!

Anda sudah punya website profesional untuk bisnis F&B Anda!

Silakan kustomisasi sesuai kebutuhan dan sukses untuk bisnisnya! 🍜

---

**Created with ❤️ for Indonesian F&B Business**

Versi 1.0 | Mei 2026
