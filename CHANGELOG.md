# Changelog — Polish Portfolio

Semua perubahan dikerjakan di branch `polish/portfolio` dari baseline `main` (`db887cb`).

## Fase 0 — Baseline & Infrastruktur QA
- Menyimpan `index.original.html` sebagai pembanding awal.
- Menambahkan skrip QA (`qa/shot.mjs`, `qa/check-links.mjs`, `qa/lh-summary.mjs`) dan baseline `qa/baseline.md`.

## Fase 1 — Fondasi Teknis & Aksesibilitas Dasar
- Memisahkan CSS ke `css/style.css` dan JS ke `js/main.js` (`defer`).
- Menambahkan skrip pre-paint tema, `color-scheme: dark`, dan `theme-color` dinamis.
- Mengubah default efek suara ke OFF dan memindahkan toggle ke footer.
- Memperbaiki klik padding modal (`.modal-inner`), font minimum `>= 11px`, `prefers-reduced-motion` (`translate: none`), dan typo copy.

## Fase 2 — Hierarki Hero & Mobile
- Mengubah urutan mobile (`order: 0`) agar teks dan CTA tampil di layar pertama.
- Mengganti pill status menjadi `Terbuka untuk magang & kolaborasi · Bengkulu` dan menyederhanakan potret Suisui dengan `<figure>` + `<figcaption>` atribusi.
- Mengganti toggle tema menjadi tombol ikon (`aria-pressed`) dan mengurangi dekorasi ring/kipas.

## Fase 3 — Konten, Bukti Kerja & CV
- Menggabungkan section Riset ke Project (4 kartu dengan thumbnail WebP, metadata, studi kasus modal, dan filter kategori progressive enhancement).
- Mengganti `github-readme-stats.vercel.app` dengan panel statistik native dari `data/github.json` (`scripts/gh-stats.mjs`).
- Menambahkan monogram `AK` di About, menyembunyikan Instagram, menambahkan atribusi footer, draf CV 1 halaman (`cv.html` -> `assets/cv-alkauri.pdf`), `qa/claims.md`, dan draf eksternal di `drafts/`.

## Fase 4 — Tema Fusion & Token Desain
- Menambahkan token spasi, radius, fan gradient, dan teks di `:root` serta `[data-theme="fusion"]`.
- Mengubah warna SVG kipas & brand agar mengikuti CSS variable tema, serta menambahkan `qa/fusion-hue-check.mjs`.

## Fase 5 — SEO, Share, Aset & Deploy
- Self-host font WOFF2 (`Cormorant Garamond`, `Inter`, `JetBrains Mono` + lisensi OFL) dan menghapus request Google Fonts.
- Membuat varian responsif `assets/suisui-{360,540,720}.webp` (`<= 150 KB`) dengan `srcset`/`sizes`.
- Membuat `tools/og.html` -> `assets/og-cover.png` (1200×630), `favicon.ico`, `404.html`, `robots.txt`, `sitemap.xml`, `site.webmanifest`, JSON-LD `Person`, dan workflow `.github/workflows/deploy.yml`.

## Fase 6 — Performa & Aksesibilitas
- Menjeda animasi hero saat keluar viewport (`.hero-off`), membatasi partikel salju ke 30 fps, dan menghentikan loop saat tab tersembunyi.
- Memperbesar target sentuh `.burger`, `.term-min`, `.modal-close` ke `>= 44 px`, mengganti `aria-current="location"`, dan menambahkan perintah terminal `about`, `projects`, `theme`, `sound`.
