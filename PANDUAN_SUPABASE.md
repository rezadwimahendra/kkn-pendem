# ⚡ Panduan Menghubungkan Supabase Cloud Database

Integrasi Supabase telah terpasang secara **otomatis & seamless** di dalam kode website ini. Apabila Anda belum mengisi URL Supabase, website akan secara otomatis menggunakan `localStorage` sebagai cadangan (*fallback*).

---

## 🛠️ Langkah 1: Buat Tabel di Supabase (2 Menit)

1. Buka [https://supabase.com](https://supabase.com) dan login/daftar gratis.
2. Buat proyek baru (*Create New Project*), beri nama misalnya `kkn-pendem`.
3. Buka menu **SQL Editor** di panel kiri Supabase, paste perintah SQL berikut lalu klik **Run**:

```sql
-- Membuat tabel galeri untuk simpan foto realtime all-device
CREATE TABLE IF NOT EXISTS galeri (
  id BIGINT PRIMARY KEY,
  title TEXT NOT NULL,
  tag TEXT NOT NULL,
  path TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Mengaktifkan akses publik untuk pembacaan & pengunggahan
ALTER TABLE galeri ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Akses Publik Galeri" ON galeri 
  FOR ALL USING (true) WITH CHECK (true);
```

---

## 🔑 Langkah 2: Ambil API Keys

1. Di Supabase Dashboard, buka **Project Settings > API**.
2. Salin **Project URL** dan **anon / public key**.

---

## 🚀 Langkah 3: Masukkan Key ke Vercel (Saat Deployment)

Di dashboard **Vercel** pada bagian **Environment Variables**, tambahkan 2 variabel berikut:

| Name | Value |
|---|---|
| `VITE_SUPABASE_URL` | `https://xxxxxxxx.supabase.co` |
| `VITE_SUPABASE_ANON_KEY` | `eyJhbGciOiJIUzI1Ni...` |

> 🌟 **Selesai!** Setelah environment variable diisi di Vercel, setiap foto yang diunggah Admin akan **otomatis tersimpan di Cloud Supabase** dan **langsung sinkron di seluruh HP pengunjung di seluruh Indonesia!**
