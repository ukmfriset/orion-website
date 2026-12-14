# ORION — On Birthday RISET Goes On

**Let's Collaborate and Shine Brighter.**

ORION merupakan acara tahunan peringatan hari ulang tahun UKM-F RISET FISIB Universitas Trunojoyo Madura yang menjadi ruang kolaborasi, inovasi, dan pengembangan potensi generasi muda melalui berbagai kegiatan akademik dan nonakademik.

Website ini dikembangkan sebagai pusat informasi, pendaftaran, publikasi kegiatan, dan dokumentasi perjalanan ORION.

[![Website](https://img.shields.io/badge/Website-ORION-6366F1)](https://orion.ukmfriset.or.id) ![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white) ![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white) ![Sanity](https://img.shields.io/badge/Sanity-CMS-F03E2F?logo=sanity&logoColor=white) [![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)

## Program Utama

| Program | Deskripsi |
| --- | --- |
| Essay Competition | Kompetisi esai dengan informasi ketentuan peserta, jadwal, dewan juri, penghargaan, pendaftaran, dan pengumpulan karya. |
| Webinar Nasional | Ruang berbagi pengetahuan bersama narasumber melalui kegiatan webinar, diskusi, dan pengembangan wawasan. |
| Riset Pulang Kampus | Ruang silaturahmi, berbagi pengalaman, dan mempererat hubungan keluarga besar UKM-F RISET. |

## Fitur Website

- Landing page dengan informasi lengkap mengenai ORION.
- Halaman khusus untuk setiap program kegiatan.
- Informasi pendaftaran, pembayaran, panduan, dan pengumpulan karya.
- Profil dewan juri, narasumber, dan moderator.
- Timeline kegiatan dan informasi penghargaan.
- Galeri dokumentasi dan publikasi pemenang.
- Informasi sponsor dan pendukung kegiatan.
- Pengelolaan konten melalui Sanity Studio.

## Apa yang Menarik?

- **Playful Academic Design** — perpaduan desain festival akademik yang modern, kreatif, dan responsif.
- **Identitas visual setiap program** — biru untuk Essay Competition, terakota untuk Webinar Nasional, dan hijau untuk Riset Pulang Kampus.
- **Dynamic Event Management** — informasi edisi, program, pendaftaran, narasumber, dan berbagai konten kegiatan dapat diperbarui melalui CMS.
- **Reusable Architecture** — komponen modular yang mempermudah pengembangan ORION pada edisi berikutnya.
- **Responsive & Accessible** — navigasi mobile, fokus keyboard, dan dukungan reduced motion.
- **SEO Terstruktur** — metadata, canonical URL, Open Graph, sitemap, robots.txt, dan JSON-LD.
- **Quality Assurance** — TypeScript, ESLint, automated testing, production build, dan dependency security audit.

## Teknologi

| Teknologi | Kegunaan |
| --- | --- |
| Next.js | Framework dan App Router |
| React | Komponen antarmuka |
| TypeScript | Type safety |
| Tailwind CSS | Styling dan responsive design |
| Sanity CMS | Pengelolaan konten |
| Noto Sans | Tipografi website |
| Lucide & React Icons | Ikon antarmuka |
| GitHub Actions | Continuous Integration |
| Vercel | Hosting dan deployment |

## Ekosistem Digital UKM-F RISET

ORION merupakan bagian dari ekosistem digital UKM-F RISET yang dikembangkan untuk mendukung publikasi, kegiatan, dan pengembangan organisasi.

- [UKM-F RISET — Official Website](https://ukmfriset.or.id)
- [ORION — Official Event Website](https://orion.ukmfriset.or.id)

## Pengembangan Lokal

Gunakan Node.js dan npm sesuai versi yang ditentukan dalam konfigurasi project.

Instal dependency:

```bash
npm ci
```

Buat file `.env.local` dan sesuaikan konfigurasi Sanity:

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2026-06-09
```

Jalankan development server:

```bash
npm run dev
```

- Website: http://localhost:3000
- Sanity Studio: http://localhost:3000/admin

Jangan menyertakan kredensial atau token rahasia dalam repository.

## Quality Assurance

```bash
npm run check
npm run audit:deps
```

Pengembangan dilakukan melalui feature branch dan Pull Request dengan pemeriksaan Website Quality, Dependency Security, serta Vercel Preview sebelum digabungkan ke branch `main`.

## Lisensi

Source code website ini dilisensikan di bawah [MIT License](./LICENSE).

Sebagai bagian dari semangat berbagi ilmu, siapa pun dipersilakan mempelajari, menggunakan, dan mengembangkan source code ini sebagai referensi, inspirasi, dan benchmark pengembangan website.

Lisensi ini tidak mencakup logo, identitas organisasi, foto dokumentasi, materi perlombaan, karya peserta, konten publikasi, maupun aset milik pihak ketiga.

Copyright © 2026 UKM-F RISET FISIB UTM.

Semoga setiap baris kode yang kami bagikan dapat memberikan manfaat dan menginspirasi lebih banyak karya.

---

Dikembangkan untuk UKM-F RISET FISIB Universitas Trunojoyo Madura.

**Departemen Komunikasi dan Informasi**

**Made with Love — #SemangatBerkarya**
