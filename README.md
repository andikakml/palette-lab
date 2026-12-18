<div align="center">

<img src="./public/favicon.svg" alt="Palette Lab Logo" width="68" height="68" />

# Palette Lab

**Studio Palet Warna & Design Tokens Modern — 100% Client-Side**

Buat palet warna harmonis, uji kontras aksesibilitas WCAG 2.1, lihat preview komponen UI secara langsung, dan ekspor design tokens siap pakai ke CSS, Tailwind v4/v3, JSON, hingga kartu gambar PNG.

[![Live Demo](https://img.shields.io/badge/Live_Demo-dk--palette--lab.vercel.app-09090B?style=for-the-badge&logo=vercel&logoColor=white)](https://dk-palette-lab.vercel.app)
[![React](https://img.shields.io/badge/React-19-2563EB?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-0D9488?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-6-7C3AED?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)

[**Buka Aplikasi Live → https://dk-palette-lab.vercel.app**](https://dk-palette-lab.vercel.app)

</div>

---

## Ringkasan

**Palette Lab** dirancang sebagai design tooling app yang cepat, ringan, dan bebas backend untuk membantu desainer UI/UX serta frontend engineer menyusun sistem warna yang konsisten dan aksesibel. Seluruh kalkulasi warna (konversi **OKLab/OKLCH**, kurva gradasi perseptual **50–950**, hingga solver kontras **WCAG 2.1**) berjalan langsung di browser tanpa ketergantungan API eksternal.

---

## Fitur Utama

### 1. Palette Generator
- **Generate Instan 5 Warna Harmonis** — mendukung shortcut keyboard `Spacebar` serta riwayat **Undo / Redo** (hingga 30 langkah).
- **5 Mode Harmoni Warna** — `Random`, `Analogous`, `Complementary`, `Triadic`, dan `Monochromatic`.
- **Kontrol Swatch Lengkap** — kunci/buka kunci per warna (warna terkunci otomatis menjadi acuan *hue*), *drag-and-drop* & tombol geser urutan warna, penamaan token kustom, serta editor manual **HEX + slider HSL**.
- **Skala Shade Perseptual (50–950)** — menghasilkan 11 tingkat gradasi merata di ruang warna **OKLCH** untuk setiap warna.
- **Salin Multi-Format** — klik kode warna untuk menyalin dalam format `HEX`, `RGB`, `HSL`, atau `OKLCH` lengkap dengan notifikasi toast.

### 2. Penguji Kontras (WCAG 2.1)
- **Evaluasi Real-Time** — menampilkan rasio kontras presisi (mis. `7.42:1`) beserta status **LULUS / GAGAL** untuk:
  - WCAG **AA** — Teks Normal (`≥ 4.5:1`) & Teks Besar (`≥ 3.0:1`)
  - WCAG **AAA** — Teks Normal (`≥ 7.0:1`) & Teks Besar (`≥ 4.5:1`)
- **Auto-Fix Cerdas** — menghitung warna terdekat secara perseptual (menjaga *hue* di ruang OKLCH) yang lulus target **AA (4.5:1)** atau **AAA (7.0:1)**, dengan opsi menerapkan langsung ke swatch palet.
- **Matriks Kontras Palet (5×5)** — pratinjau seluruh kombinasi pasangan teks dan latar belakang dari palet aktif dalam satu tabel interaktif.

### 3. Live UI Preview
- **Komponen Produk Nyata** — pratinjau langsung pada Navbar, Hero Card, tombol Utama/Sekunder/Outline, Form Pengaturan Workspace, Badges, dan Mini Dashboard Card (KPI + grafik batang).
- **Switch Mode Terang & Mode Gelap** — menguji keterbacaan dan keseimbangan permukaan warna secara instan di kedua tema.

### 4. Export Design Tokens, Koleksi & Bagikan
- **CSS Variables** — `:root { --color-... }` (opsi token dasar atau lengkap dengan skala 50–950, format `HEX` atau `OKLCH`).
- **Tailwind CSS** — dukungan langsung **Tailwind v4 (`@theme`)** dan **Tailwind v3 (`tailwind.config.js`)**.
- **JSON Design Tokens** — struktur token rapi berformat W3C Design Tokens siap integrasi lintas platform.
- **Kartu Palet PNG (HTML5 Canvas)** — ekspor gambar kartu palet resolusi Retina (`2400 × 1480`) langsung di browser untuk dibagikan ke tim atau media sosial.
- **Koleksi Favorit & Share URL** — simpan palet favorit di `localStorage` dan bagikan palet lewat parameter URL (`?p=...&m=...&n=...`).

---

## Tech Stack

| Kategori | Teknologi |
| --- | --- |
| **Framework** | React 19 + TypeScript 5.8 |
| **Build Tool** | Vite 6 |
| **Styling** | Tailwind CSS v4 (`@tailwindcss/vite`) |
| **Icons** | Lucide React |
| **Color Engine** | Pure TypeScript (sRGB, Linear RGB, HSL, OKLab/OKLCH, WCAG 2.1) |
| **Canvas Export** | Native HTML5 Canvas API (2× HiDPI) |
| **Testing** | Vitest |
| **Hosting** | Vercel |

---

## Struktur Proyek

```text
palette-lab/
├── public/
│   └── favicon.svg                  # Logo & favicon SVG Palette Lab
├── src/
│   ├── components/
│   │   ├── BrandLogo.tsx            # Komponen logo kipas swatch dinamis
│   │   ├── Header.tsx               # Navigasi utama & kontrol cepat
│   │   ├── SavedPalettesDrawer.tsx  # Drawer koleksi favorit (localStorage)
│   │   ├── Toast.tsx                # Notifikasi salin, simpan & bagikan
│   │   ├── generator/               # Modul 1: Palette Generator & Shade Scale
│   │   ├── contrast/                # Modul 2: WCAG Contrast Checker & Matrix
│   │   ├── preview/                 # Modul 3: Live UI Preview (Terang/Gelap)
│   │   └── export/                  # Modul 4: Token Export & Canvas PNG Card
│   ├── types/
│   │   └── palette.ts               # Definisi tipe TypeScript
│   ├── utils/
│   │   ├── colorMath.ts             # Konversi HEX/RGB/HSL/OKLab/OKLCH & luminansi
│   │   ├── harmony.ts               # Algoritma 5 mode harmoni warna
│   │   ├── shades.ts                # Generator skala shade 50–950 (OKLCH)
│   │   ├── contrast.ts              # Evaluasi WCAG 2.1 & solver Auto-fix
│   │   ├── exporters.ts             # Generator CSS, Tailwind v4/v3, JSON
│   │   ├── pngExport.ts             # Renderer kartu palet PNG (HTML5 Canvas)
│   │   ├── storage.ts               # Persistence localStorage & URL query codec
│   │   └── colorMath.test.ts        # Unit test color engine & exporters
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── vercel.json
└── vite.config.ts
```

---

## Menjalankan Secara Lokal

### Prasyarat
- Node.js `v18+` (disarankan `v20+`)
- npm `v9+`

### Instalasi & Development

```bash
# 1. Clone repository
git clone https://github.com/USERNAME_KAMU/palette-lab.git
cd palette-lab

# 2. Install dependensi
npm install

# 3. Jalankan dev server
npm run dev
```

Aplikasi akan berjalan di `http://localhost:5173`.

### Pengujian & Build Produksi

```bash
# Jalankan unit test (Vitest)
npm run test

# Cek tipe TypeScript tanpa emit
npm run typecheck

# Build bundle produksi siap deploy
npm run build

# Pratinjau hasil build produksi secara lokal
npm run preview
```

---

## Berbagi Palet via URL

Palette Lab mendukung pemuatan palet langsung melalui parameter query URL:

```text
https://dk-palette-lab.vercel.app/?p=2563eb-7c3aed-0d9488-f4f5f7-0f172a&m=analogous&n=Studio+Kobalt
```

- `p` — 5 kode warna HEX (dipisahkan tanda `-`)
- `m` — Mode harmoni (`random`, `analogous`, `complementary`, `triadic`, `monochromatic`)
- `n` — Nama palet *(opsional)*
- `t` — Nama token kustom dipisahkan koma *(opsional)*

---

## Deployment

Proyek ini sudah dilengkapi [vercel.json](./vercel.json) untuk deployment statis tanpa konfigurasi tambahan di **Vercel** dan dapat diakses secara live di:

👉 **[https://dk-palette-lab.vercel.app](https://dk-palette-lab.vercel.app)**
