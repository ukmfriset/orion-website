# ORION — Playful Academic Redesign

Basis: `orion-website-main.zip`, commit `1b8558828cf05af8285864734ca91a4ca3a711bf`.

## Desain
- Festival akademik: navy, cream, violet, gold, dengan foto dokumentasi asli dari source.
- Noto Sans digunakan pada layout, heading dan teks public melalui `next/font/google`.
- Warna program: biru (Essay), terakota (Webinar), hijau (Riset Pulang Kampus).
- Hero dua kolom, navigasi mobile, tombol yang jelas, kartu program bergambar, statistik ringkas, poster utuh, fokus keyboard, reduced motion.
- Empat halaman publik ditingkatkan. Rute `/studio` dan schema Sanity tidak diganti.
- Foto WebP turunan baru, foto asli tetap disimpan. Preview statis menggambarkan bagian atas homepage dan kartu program, bukan aplikasi Next.js yang sedang berjalan.

## Integrasi CMS dan tautan
Query lama meminta dokumen `essay`, `webinar`, dan `rpk`, sedangkan Studio mendefinisikan dokumen terpisah seperti `essayHero` dan `essayInfo`. Redesign mengutamakan dokumen bagian yang sesuai dengan Studio dan mempertahankan fallback dokumen lama. Homepage kini membaca `homeAbout`, `stats`, `timeline`, `winners`, `sponsors` yang sudah ada dalam schema. Tidak ada migrasi, penghapusan atau penulisan ke database Sanity. Pendaftaran/unggah/panduan memakai tautan yang valid dari CMS; tautan kosong ditandai belum tersedia. Rekening pembayaran tidak ditampilkan apabila detail CMS tidak lengkap; hubungi panitia dahulu. Nomor kontak umum fallback RPK memakai nomor resmi organisasi yang sudah ada pada footer. Informasi tanggal, kategori, hadiah, pemenang dan statistik fallback berasal dari source lama; verifikasi relevansinya untuk edisi baru di Studio. Jadwal ORION 6.0 dalam source adalah 2026, bukan jadwal 2027 baru.

## Pemasangan aman (Windows PowerShell)
1. Bekerja pada branch terpisah dari repository ORION yang sudah di-fetch. Pastikan perubahan lokal dicadangkan.
2. Ekstrak PATCH ke folder repository yang sudah ada (jangan salin FULL di atas repository yang lebih baru). `.env.local` tetap lokal dan jangan commit kredensial.
3. Baseline memiliki konflik peer dependency: TypeScript 7.0.2 tidak cocok dengan `eslint-config-next@16.5.0` (>=4.8.4 dan <6.1.0); ESLint 10.16.0 tidak cocok dengan `eslint-plugin-import@2.32.0` (maksimal ESLint 9). Manifest dan lockfile sengaja tidak diubah di dalam ZIP karena registry npm tidak dapat diakses di lingkungan pengerjaan.
4. Cadangkan package.json dan package-lock.json di luar repository, matikan server Next.js, lalu uji pemulihan dependency yang kompatibel:

```powershell
Copy-Item .\package.json ..\orion-package-before-repair.json
Copy-Item .\package-lock.json ..\orion-lock-before-repair.json
npm install --save-dev --save-exact eslint@9.39.5 typescript@6.0.3 --package-lock-only --strict-peer-deps --no-audit
```

Jika berhasil, lanjutkan:

```powershell
npm ci --strict-peer-deps --no-audit
node --test .\tests\orion-redesign.test.mjs
npx tsc --noEmit
npm run lint
npm run build
npm audit --audit-level=high
npm run dev
```

Berhenti jika salah satu perintah gagal. Jangan pakai `--force` atau `--legacy-peer-deps`. ESLint 9 bersifat pemulihan sementara; migrasi ESLint 10 perlu audit plugin terpisah. Gunakan runtime Node yang kompatibel dengan dependency project (disarankan menyelaraskan Node 26 dengan Vercel setelah diverifikasi), dan pertahankan konfigurasi Sanity yang sudah ada. Untuk aplikasi Next.js, isi variabel publik Sanity yang sama dengan konfigurasi deployment asli; jangan memasukkan token ke ZIP atau Git. `next/font/google` memerlukan akses untuk mengambil font saat build.

## CI/CD sebelum deployment
Auto-merge Dependabot masih terdapat pada baseline. Nonaktifkan workflow lama pada GitHub terlebih dahulu. Pisahkan grup major/minor/patch, buat CI quality + audit, dan ruleset required checks secara terpisah; jangan langsung push ke main. Tidak ada perubahan workflow otomatis di patch desain ini.

## Hasil QA saat pembuatan
- Parser TypeScript/TSX: seluruh 95 file sumber TS/TSX lolos pemeriksaan sintaks.
- Pengujian `tests/orion-redesign.test.mjs`: 13 pemeriksaan.
- Parser CSS: lolos.
- Preview HTML: 1440px dan 390px tidak overflow horizontal; menu mobile preview dapat dibuka.
- Instalasi npm/build Next.js, ESLint, typecheck penuh, live Sanity dan audit keamanan belum terverifikasi: npm registry tidak tersedia (EAI_AGAIN / ENOTCACHED), dan baseline konflik dependency. Pengujian sintaks tidak sama dengan build production. Validasi di localhost dan Vercel Preview wajib sebelum merge.
