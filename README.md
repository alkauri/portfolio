# Portofolio — Al Kauri

Website portofolio statis satu halaman, bertema **Glacio / Suisui** dari *Wuthering Waves*:
palet es biru, kabut, kipas lipat, karakter Suisui, dan partikel salju halus.

## Menjalankan

Cukup buka `index.html` di browser (double-click), atau:

```powershell
Start-Process .\portfolio\index.html
```

Tidak butuh build step atau dependency. Google Fonts dimuat dari CDN;
kalau offline, font otomatis jatuh ke font sistem.

> Catatan: kalau dibuka via `file://`, gambar `assets/suisui.webp` tetap tampil
> (path relatif). Kalau mau dites lewat browse/agent, jalankan server lokal:
> `python -m http.server 4173 --directory portfolio`

## Struktur

```
portfolio/
├── index.html          # seluruh HTML + CSS + JS (self-contained)
├── README.md
└── assets/
    └── suisui.webp     # render resmi Suisui (PNG transparan, 720×1090)
```

## Bagian halaman

| Section | Isi |
|---|---|
| Hero | Nama, role, CTA, portrait Suisui + kipas Glacio di belakangnya + meter "Water Cloud Breath" |
| Tentang | Narasi singkat + fakta cepat (kampus, semester, fokus, lokasi) |
| Keahlian | 4 grup: Languages, Web & Backend, Data & Vision, Tools |
| Project | 3 repository nyata dari GitHub + GitHub stats card (streak & top languages) |
| Riset & Tulisan | Catatan mini eksperimen Computer Vision & AI agentic untuk proposal skripsi |
| Kontak | GitHub, LinkedIn, Email, Instagram + terminal easter egg "Resonance Echo" |

## Fitur teknis

- **Tanpa dependency** — CSS & JS inline; gambar karakter satu file WebP transparan.
- **Responsif** — grid adaptif, menu hamburger di bawah 720px.
- **Aksesibel** — label ARIA, navigasi keyboard, `prefers-reduced-motion` dihormati.
- **Animasi ringan** — reveal on scroll (IntersectionObserver), parallax portrait,
  partikel canvas (maks 55, render di resolusi CSS).
- **Scroll-friendly** — tanpa `backdrop-filter` dan tanpa `filter: blur()` yang dianimasikan,
  jadi compositing tetap murah saat scroll.
- **Tema** — CSS variables di `:root` (Glacio) dengan varian `[data-theme="fusion"]` (merah-orange);
  toggle via tombol di nav, disimpan di `localStorage`.
- **Easter egg** — terminal interaktif "Resonance Echo" di section Kontak
  (perintah: `help`, `skills`, `waifu`, `contact`, `clear`).
- **GitHub stats** — kartu `github-readme-stats` (streak & top languages) di section Project,
  dengan fallback `onerror` jika service gagal load.
- **Sound** — toggle efek suara (placeholder blip WebAudio) di nav; aktif/nonaktif via `#soundToggle`.

## Kustomisasi cepat

- Warna: ubah variabel `--ice`, `--ice-2`, `--ice-3`, `--glow`, `--bg-*`, `--text`, `--muted`, `--line`, `--card` di `:root`,
  atau set tema Fusion lewat toggle (atribut `[data-theme="fusion"]`).
- Nama/role: cari `Al Kauri` dan `Informatics Student`.
- Project: edit blok `<article class="project">`.
- Blog/Riset: edit kartu di section `<section id="research">`.
- Terminal: daftar perintah ada di objek `termCommands` di script.
- Link sosial: ganti `href` pada `.social`.
- Foto karakter: ganti `assets/suisui.webp` (rasio ideal 2:3, latar transparan).
  Label di bawahnya ada di `.portrait-info` (`.p-name`, `.p-role`).

## Kustomisasi cepat

- Warna: ubah variabel `--ice`, `--ice-2`, `--bg-0` di `:root`.
- Nama/role: cari `Al Kauri` dan `Informatics Student`.
- Project: edit blok `<article class="project">`.
- Link sosial: ganti `href` pada `.social`.
- Foto karakter: ganti `assets/suisui.webp` (rasio ideal 2:3, latar transparan).
  Label di bawahnya ada di `.portrait-info` (`.p-name`, `.p-role`).

## Kredit aset

`assets/suisui.webp` adalah render karakter **Suisui** dari *Wuthering Waves*,
hak cipta © KURO GAMES. Dipakai untuk keperluan portofolio pribadi (fan use),
bukan untuk komersial. Sumber: Wuthering Waves Fandom Wiki
(`Suisui_Full_Sprite.png`), di-crop dan dikompres ke WebP.

## Alur multi-agent yang dipakai

1. **Architect** — menentukan struktur, konten, dan identitas visual (Glacio/Suisui).
2. **Coder** — mengimplementasikan seluruh HTML/CSS/JS.
3. **Reviewer** — audit bug, responsivitas, a11y, dan performa; temuan diperbaiki.
