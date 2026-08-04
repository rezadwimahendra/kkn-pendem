# Panduan Deployment Vercel - Website KKN Desa Pendem 2026

Dokumen ini berisi panduan praktis untuk mengunggah dan mendeploy website KKN Desa Pendem ke hosting Vercel.

---

## Prasyarat
Sebelum memulai, pastikan Anda telah memiliki:
1. Akun **GitHub** ([daftar di github.com](https://github.com/))
2. Akun **Vercel** yang terhubung dengan akun GitHub ([daftar di vercel.com](https://vercel.com/))

---

## Opsi 1: Integrasi GitHub (Sangat Direkomendasikan)
Metode ini adalah cara termudah dan mendukung **auto-deploy** (setiap kali Anda mengubah kode dan melakukan push ke GitHub, Vercel akan otomatis memperbarui website).

### Langkah 1: Buat Repositori Baru di GitHub
1. Buka [github.com](https://github.com/) dan buat repositori baru (misal dengan nama `kkn-pendem`).
2. Jangan centang "Initialize this repository with a README/gitignore". Biarkan kosong.
3. Salin URL repositori Anda, misalnya: `https://github.com/username-anda/kkn-pendem.git`.

### Langkah 2: Hubungkan Git Lokal ke GitHub
Buka powershell/terminal di folder proyek (`e:\KKN\kkn-pendem`) dan jalankan perintah berikut:
```bash
# Tambahkan remot origin GitHub
git remote add origin https://github.com/username-anda/kkn-pendem.git

# Set nama branch utama ke main
git branch -M main

# Unggah perubahan ke GitHub
git push -u origin main
```

### Langkah 3: Sambungkan ke Vercel
1. Masuk ke dashboard [vercel.com](https://vercel.com/).
2. Klik tombol **Add New...** -> **Project**.
3. Hubungkan/pilih akun GitHub Anda pada kolom *Import Git Repository*.
4. Klik **Import** pada repositori `kkn-pendem`.
5. Di bagian **Configure Project**:
   - Vercel akan secara otomatis mendeteksi framework **Vite** dan menyetel perintah build (`npm run build`) serta output directory (`dist`) secara otomatis.
   - Anda tidak perlu mengubah setelan default apa pun.
6. Klik tombol **Deploy**.
7. Tunggu build selama ~1 menit. Website Anda siap diakses melalui domain gratis seperti `kkn-pendem.vercel.app`!

---

## Opsi 2: Menggunakan Vercel CLI (Tanpa GitHub)
Jika Anda ingin mendeploy langsung dari komputer Anda tanpa mengunggah ke GitHub terlebih dahulu:

### Langkah 1: Jalankan Vercel CLI
Jalankan perintah berikut di powershell/terminal Anda pada folder proyek:
```bash
npx vercel
```

### Langkah 2: Ikuti Konfigurasi Interaktif
Vercel CLI akan menanyakan beberapa hal tentang akun dan konfigurasi:
1. *Set up and deploy "e:\KKN\kkn-pendem"?* ketik `Y` lalu **Enter**.
2. *Which scope do you want to deploy to?* pilih akun personal/tim Anda lalu **Enter**.
3. *Link to existing project?* ketik `N` lalu **Enter**.
4. *What's your project's name?* tekan **Enter** untuk menggunakan nama default (`kkn-pendem`).
5. *In which directory is your code located?* tekan **Enter** (`./`).
6. *Want to modify these settings? (Vite default settings)* ketik `N` lalu **Enter** (biarkan default).

Proses deploy akan selesai dalam hitungan detik dan tautan website Anda langsung muncul di layar terminal.

---

> [!TIP]
> **Optimasi Pengunjung:**
> Jika kedepannya Anda ingin menggunakan custom domain (seperti `pendem.desa.id`), Anda dapat langsung menambahkannya lewat menu **Settings > Domains** di dashboard proyek Vercel Anda secara gratis!
