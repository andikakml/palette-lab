<div align="center">

<img src="./public/favicon.svg" alt="Palette Lab Logo" width="68" height="68" />

# Palette Lab

**Studio Palet Warna & Design Tokens Modern**

Buat palet warna harmonis, uji kontras aksesibilitas WCAG 2.1, tinjau tampilan komponen UI secara langsung, dan ekspor design tokens siap pakai — 100% langsung di browser tanpa backend.

[![Live Demo](https://img.shields.io/badge/Live_Demo-dk--palette--lab.vercel.app-09090B?style=for-the-badge&logo=vercel&logoColor=white)](https://dk-palette-lab.vercel.app)
[![React](https://img.shields.io/badge/React-19-2563EB?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-0D9488?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

[**Coba Langsung → https://dk-palette-lab.vercel.app**](https://dk-palette-lab.vercel.app)

</div>

---

## Tentang Aplikasi

**Palette Lab** adalah aplikasi web *design tooling* untuk membantu desainer UI/UX dan developer frontend merancang sistem warna yang rapi, konsisten, dan aksesibel. Terinspirasi dari tool desain modern, seluruh proses pengolahan warna — mulai dari generator harmoni, skala gradasi perseptual **OKLCH (50–950)**, pengujian kontras **WCAG 2.1**, hingga ekspor kartu PNG — berjalan sepenuhnya di sisi klien (*client-side*).

---

## Fitur Utama

### 1. Palette Generator
- **Generate 5 Warna Harmonis Instan** menggunakan tombol atau shortcut `Spacebar`, lengkap dengan riwayat **Undo / Redo**.
- **5 Mode Harmoni Warna**: `Random`, `Analogous`, `Complementary`, `Triadic`, dan `Monochromatic`.
- **Kontrol Penuh per Warna**: kunci/buka kunci warna (warna terkunci menjadi acuan *hue*), ubah urutan dengan *drag-and-drop*, edit nama token, serta atur warna manual melalui kode **HEX** dan slider **HSL**.
- **Skala Shade Perseptual (50–950)**: setiap warna otomatis menghasilkan 11 tingkat gradasi merata di ruang warna **OKLCH**.
- **Salin Cepat Multi-Format**: klik kode warna untuk menyalin dalam format `HEX`, `RGB`, `HSL`, atau `OKLCH` dengan notifikasi toast.

### 2. Penguji Kontras (WCAG 2.1)
- **Rasio Kontras Real-Time** beserta status **LULUS / GAGAL** untuk standar **WCAG AA** dan **WCAG AAA** (Teks Normal & Teks Besar).
- **Auto-Fix WCAG**: otomatis menyarankan warna terdekat secara perseptual yang memenuhi standar kontras AA (`4.5:1`) atau AAA (`7.0:1`), serta dapat langsung diterapkan ke palet.
- **Matriks Kontras Palet (5×5)**: menampilkan kecocokan kontras seluruh kombinasi pasangan teks dan latar belakang dari 5 warna aktif.

### 3. Live UI Preview
- **Preview Komponen UI Nyata**: melihat langsung penerapan palet pada Navbar, Hero Card, tombol Utama/Sekunder, Form Input, Badges, dan Mini Dashboard Card.
- **Mode Terang & Mode Gelap**: beralih instan antara tema terang dan gelap untuk memastikan palet nyaman digunakan pada aplikasi nyata.

### 4. Export Design Tokens, Koleksi & Bagikan
- **Format Siap Pakai**: ekspor palet beserta skala 50–950 ke **CSS Variables**, **Tailwind v4 (`@theme`)**, **Tailwind v3 (`tailwind.config.js`)**, dan **JSON Design Tokens** (format `HEX` atau `OKLCH`).
- **Kartu Palet PNG**: unduh kartu palet resolusi tinggi (`HTML5 Canvas`) lengkap dengan kode warna dan skala gradasi untuk dibagikan.
- **Koleksi Favorit & Share Link**: simpan palet favorit di `localStorage` browser dan bagikan palet ke orang lain melalui tautan URL.

---

## Teknologi

Dibangun dengan **React 19**, **TypeScript**, **Vite**, dan **Tailwind CSS v4**, serta di-hosting di **Vercel** di [dk-palette-lab.vercel.app](https://dk-palette-lab.vercel.app).
