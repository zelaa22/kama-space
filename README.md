# Kama Space

Website pencarian kos berbasis Next.js App Router + Supabase. Disiapkan untuk GitHub dan deployment ke Vercel.

## Fitur
- Beranda dengan pencarian, rekomendasi kos, keunggulan layanan, dan bagian pemilik kos (`#pemilik`).
- Daftar kos dengan pencarian, filter gender, fasilitas, dan rentang harga.
- Detail kos lengkap: deskripsi, fasilitas, alamat, harga, aturan, dan kontak.
- FAQ interaktif.
- Form kontak tersimpan ke tabel `messages` di Supabase.
- Data kos dibaca dari Supabase; jika konfigurasi belum diisi atau data belum tersedia, website menggunakan data demo agar tampilan tetap bisa dicoba.

## 1. Jalankan secara lokal
Persyaratan: Node.js 18.17+.

```bash
npm install
cp .env.example .env.local
```

Isi `.env.local` dengan URL dan anon/publishable key dari Supabase, lalu:

```bash
npm run dev
```

Buka http://localhost:3000.

## 2. Siapkan Supabase
1. Buat project di https://supabase.com.
2. Buka SQL Editor.
3. Jalankan seluruh isi file `supabase/schema.sql`.
4. Buka Project Settings > API, salin Project URL dan anon/public key.
5. Masukkan keduanya ke `.env.local`.

Tabel `kos` dapat dibaca publik. Untuk keamanan, penambahan atau perubahan data kos sebaiknya dilakukan melalui dashboard/admin tepercaya. Kebijakan RLS pada schema membatasi operasi publik pada pembacaan data kos. Form kontak memakai kebijakan insert publik dengan validasi dasar di sisi aplikasi; aktifkan CAPTCHA/rate limit sebelum digunakan secara luas.

## 3. Upload ke GitHub
Buat repository baru di GitHub, lalu dari folder project:

```bash
git init
git add .
git commit -m "Initial Kama Space website"
git branch -M main
git remote add origin https://github.com/USERNAME/kama-space.git
git push -u origin main
```

Jangan upload `.env.local`. File tersebut sudah dikecualikan oleh `.gitignore`. Gunakan `.env.example` sebagai template.

## 4. Deploy ke Vercel
1. Login ke https://vercel.com dan pilih **Add New > Project**.
2. Import repository GitHub `kama-space`.
3. Framework akan terdeteksi sebagai Next.js.
4. Pada **Environment Variables**, tambahkan:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
5. Klik Deploy. Setiap push ke branch yang terhubung akan memicu deployment baru.

## 5. Mengelola data kos
Masukkan data melalui Supabase Table Editor pada tabel `kos`. Field `images` berupa array URL gambar. Field `facilities` dan `rules` berupa array teks. Set `is_published` menjadi `true` agar tampil di website.

Contoh data awal tersedia sebagai fallback di `lib/data.ts`. Data tersebut hanya contoh tampilan, bukan informasi kos sungguhan. Ganti dengan data kos yang telah diverifikasi sebelum website dipublikasikan.

## Catatan keamanan
- Jangan pernah menaruh `service_role` key di browser, GitHub, atau variabel yang diawali `NEXT_PUBLIC_`.
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` adalah key publik yang memang digunakan client-side; keamanan data tetap harus ditegakkan dengan RLS.
- `.env.example` berisi placeholder, bukan kredensial aktif. Anda perlu mengisi kredensial Supabase sendiri.


## Katalog demo lintas kota
- Katalog Daftar Kos sekarang menggabungkan data Supabase yang sudah dipublikasikan dengan data lokal demo.
- Tiga listing awal pada `lib/data.ts` dipertahankan. Sebanyak 27 listing contoh baru ditambahkan sebagai `DEMO` (total lokal 30 contoh).
- Data demo tidak ditulis ke Supabase dan tidak mengubah/menghapus baris database.
- Filter kota dibuat otomatis dari properti `city` pada data demo dan dapat dipilih melalui dropdown "Semua kota".
- Tombol "Lihat kos lainnya" menampilkan 12 listing tambahan per klik.
- Listing demo memiliki `phone` kosong sehingga detail tidak menampilkan nomor pemilik palsu; ganti dengan data terverifikasi sebelum digunakan sebagai listing nyata.
- Foto demo memakai URL foto contoh dari Unsplash dan perlu diganti dengan foto properti yang benar sebelum publikasi komersial.
