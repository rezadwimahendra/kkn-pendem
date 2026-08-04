# 🚀 Panduan Publish / Deploy Website KKN Pendem ke Vercel

Ada 2 Cara Mudah untuk Mempublikasikan Website Ini ke Vercel:

---

## 🟢 Cara 1: Menggunakan Terminal (Paling Cepat)

1. Buka **Terminal / PowerShell** di komputer Anda (pada folder proyek `e:\KKN\kkn-pendem`).
2. Ketik perintah berikut lalu tekan **Enter**:
   ```bash
   npx vercel
   ```
3. Tekan **Enter** pada semua pertanyaan default (Set up and deploy? `Y`, Which scope? `Default`, Link to existing project? `N`, Project name? `kkn-pendem`).
4. Setelah selesai, website Anda langsung **LIVE** dan memiliki domain Vercel gratis (contoh: `kkn-pendem.vercel.app`).
5. **Tambahkan Environment Variable Supabase**:
   * Buka dashboard Vercel Anda di browser.
   * Pilih proyek `kkn-pendem` > **Settings** > **Environment Variables**.
   * Tambahkan:
     - `VITE_SUPABASE_URL` = `https://loyzpcwoysyrrvzlrsvg.supabase.co`
     - `VITE_SUPABASE_ANON_KEY` = `sb_publishable_JYDblpNeImqRaLOXtOP3Og_DiGr20yF`
   * Klik **Save** dan lakukan Redeploy!

---

## 🌐 Cara 2: Melalui GitHub & Website Vercel (Rekomendasi Utama)

1. Upload / Push kode proyek ini ke repository GitHub Anda.
2. Buka [https://vercel.com/new](https://vercel.com/new) dan login dengan akun GitHub.
3. Pilih repository `kkn-pendem` lalu klik **Import**.
4. Di bagian **Environment Variables**, masukkan 2 variabel berikut:

| Name | Value |
|---|---|
| `VITE_SUPABASE_URL` | `https://loyzpcwoysyrrvzlrsvg.supabase.co` |
| `VITE_SUPABASE_ANON_KEY` | `sb_publishable_JYDblpNeImqRaLOXtOP3Og_DiGr20yF` |

5. Klik tombol **Deploy**!
6. Dalam 1 menit, website Anda sudah aktif secara publik dengan domain SSL HTTPS aman.
