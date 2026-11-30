# Nusantara Catering System

Sistem manajemen katering berbasis web yang dirancang untuk membantu pengelolaan operasional bisnis katering secara terintegrasi, mulai dari pemesanan pelanggan, manajemen menu, produksi, inventaris bahan baku, transaksi, hingga laporan keuangan.

## Fitur Utama

### Dashboard

* Ringkasan aktivitas sistem secara realtime
* Statistik pesanan
* Informasi produksi
* Ringkasan inventaris

### Manajemen Pesanan

* Tambah pesanan baru
* Edit pesanan
* Kelola status pesanan
* Perhitungan total otomatis

### Katalog Menu

* Kelola menu katering
* Kelola harga menu
* Kelola resep menu
* Hubungkan menu dengan bahan baku

### Manajemen Pelanggan

* Tambah pelanggan
* Edit data pelanggan
* Riwayat pelanggan

### Produksi

* Perencanaan produksi
* Penugasan staf dapur
* Monitoring status produksi
* Kebutuhan bahan baku otomatis

### Inventaris

* Manajemen stok bahan baku
* Manajemen kemasan
* Monitoring stok minimum
* Riwayat pergerakan stok

### Transaksi

* Pencatatan pemasukan
* Pencatatan pengeluaran
* Saldo bisnis realtime

### Laporan Keuangan

* Analisis pendapatan
* Analisis pengeluaran
* Saldo bersih
* Riwayat laporan bulanan

### Profil Perusahaan

* Informasi perusahaan
* Kontak perusahaan
* Lokasi operasional
* Jam operasional
* Panduan penggunaan sistem

### Pengaturan

* Pengelolaan informasi perusahaan
* Pengelolaan jam operasional
* Kontak bantuan sistem
* Informasi sistem

---

## Teknologi yang Digunakan

Frontend:

* React.js
* TypeScript
* Tailwind CSS
* React Router

Backend & Database:

* Firebase Authentication
* Firebase Firestore

Tools:

* Vite
* Lucide React

---

## Instalasi

Clone repository:

```bash
git clone <repository-url>
```

Masuk ke folder project:

```bash
cd nusantara-catering
```

Install dependency:

```bash
npm install
```

Jalankan aplikasi:

```bash
npm run dev
```

Build production:

```bash
npm run build
```

---

## Akun Administrator

Sistem menggunakan Firebase Authentication untuk proses login dan pengelolaan akses pengguna.

---

## Panduan Penggunaan

Manual Book Sistem:

https://drive.google.com/drive/folders/1emxccodawr_G9eMOor_OphULFFykFPJA

---

## Developer

Project MPPL - Sistem Informasi Nusantara Catering

Developer:
CIM

Universitas Muhammadiyah Malang
Program Studi Informatika

## Autentikasi: Login, Registrasi, Lupa Kata Sandi, dan Superadmin

| Fitur | Halaman | Cara kerja |
|---|---|---|
| Login | `/login` | Firebase Auth (email + kata sandi), pesan error Bahasa Indonesia |
| Registrasi | `/register` | Membuat akun Firebase Auth + dokumen `user_roles/{uid}` berstatus `pending` |
| Lupa kata sandi | `/forgot-password` | `sendPasswordResetEmail` — tautan reset dikirim Firebase ke email |
| Persetujuan akun | `/admin-management` (khusus Superadmin) | Superadmin menyetujui / menolak pendaftar |
| Kelola Admin | `/admin-management` (khusus Superadmin) | Tambah / ubah / hapus Admin lewat Cloud Functions (opsional, perlu Blaze) |

### Alur
1. Pengguna mendaftar di `/register` -> status **pending**.
2. Saat login, akun pending hanya melihat layar *Menunggu Persetujuan* (tidak bisa membuka dashboard maupun membaca data).
3. Superadmin membuka **Manajemen Admin** -> **Setujui** atau **Tolak**.
4. Setelah disetujui, pengguna menekan *Periksa Status* (atau login ulang) dan masuk ke dashboard.

Hak akses dijaga di dua lapis: UI (`PrivateRoute`, `SuperadminRoute`) **dan** `firestore.rules` (hanya akun `active` yang dapat membaca/menulis data bisnis; pengguna tidak dapat memberi dirinya role `superadmin`/status `active`).

### Menetapkan Superadmin pertama (sekali saja, manual)
1. Daftar lewat `/register` (atau buat user di Firebase Console -> Authentication).
2. Salin UID akun di Authentication -> Users.
3. Firestore -> koleksi `user_roles` -> dokumen ber-ID **persis UID**, isi: `uid`, `displayName`, `email`, `role: "superadmin"`, `status: "active"`.
4. Logout, login lagi. Menu **Manajemen Admin** muncul.

### Deploy
```bash
firebase deploy --only firestore:rules          # wajib: rules baru untuk registrasi & persetujuan
firebase deploy --only functions                # opsional: tombol "Tambah Admin" (perlu paket Blaze)
```
Persetujuan pendaftar, registrasi, dan lupa kata sandi **tidak** memerlukan Cloud Functions/Blaze. Detail functions: `functions/README.md`.

Catatan: akun lama `admin@cateringnusantara.com` tetap bisa masuk seperti sebelumnya. Akses data kini ditentukan oleh `user_roles`, bukan lagi oleh `email_verified`.
