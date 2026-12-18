# Palette Lab

Aplikasi web design tooling client-side untuk membuat palet warna harmonis, menguji kontras aksesibilitas WCAG, meninjau preview komponen UI secara langsung, dan mengekspor design tokens siap pakai.

## Fitur Utama

- **Palette Generator**
  - Generate 5 warna harmonis secara instan (mendukung shortcut tombol **Spacebar**)
  - Mode harmoni: `Random`, `Analogous`, `Complementary`, `Triadic`, `Monochromatic`
  - Lock/Unlock per warna (warna terkunci menjadi acuan hue), drag-and-drop urutan warna, atur HEX & slider HSL manual, serta ubah nama token
  - Auto-generate skala shade perseptual **50–950** berbasis ruang warna OKLCH
  - Klik kode warna untuk salin cepat dalam format `HEX`, `RGB`, `HSL`, atau `OKLCH` dengan notifikasi toast
- **Penguji Kontras (WCAG 2.1)**
  - Rasio kontras real-time dan status lulus/gagal untuk WCAG AA & AAA (Teks Normal & Teks Besar)
  - Fitur **Auto-fix** untuk mencari warna terdekat yang lulus standar WCAG AA (4.5:1) atau AAA (7.0:1)
  - Matriks kontras 5×5 antar warna palet aktif
- **Live UI Preview**
  - Preview komponen nyata: Navbar, Hero Card, Tombol Utama/Sekunder, Form Input, Badge, dan Mini Dashboard Card
  - Switch instan antara **Mode Terang** dan **Mode Gelap**
- **Export Design Token, Favorit & Bagikan**
  - Ekspor ke **CSS Variables**, **Tailwind v4 (`@theme`)**, **Tailwind v3 (`tailwind.config.js`)**, **JSON Design Tokens**, dan **Kartu Palet PNG** (HTML5 Canvas resolusi tinggi)
  - Simpan palet favorit di `localStorage` & bagikan lewat parameter URL (`?p=...`)

## Menjalankan Lokal

```bash
npm install
npm run dev
```

## Pengujian & Build Produksi

```bash
npm run test
npm run typecheck
npm run build
```

## Deploy ke Vercel

Siap deploy ke Vercel tanpa konfigurasi tambahan melalui `vercel.json`.
