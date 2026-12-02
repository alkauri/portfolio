# Baseline QA — Fase 0

Tanggal: 2026-12-02  
Branch: `polish/portfolio`  
Commit baseline `main`: `db887cb`

## 1. Lighthouse

| Target | Performance | Accessibility | Best Practices | SEO | LCP | CLS |
|---|---:|---:|---:|---:|---:|---:|
| Mobile | 84 | 100 | 100 | 100 | 3.6 s | 0 |
| Desktop | 98 | 100 | 96 | 100 | 0.9 s | 0.007 |

## 2. axe-core (`1440x900`)

- Tema `glacio`: 0 violations
- Tema `fusion`: 0 violations

## 3. External Links (`href`)

| URL | Status | Catatan |
|---|---:|---|
| `https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600&family=Inter:wght@300;500&family=JetBrains+Mono:wght@400;500&display=swap` | 200 | OK |
| `https://github.com/alkauri` | 200 | OK |
| `https://github.com/alkauri/sentimen-analysis-of-campus-service` | 200 | OK |
| `https://github.com/alkauri/e-sppd-kpu` | 200 | OK |
| `https://github.com/alkauri/belajar-vibe-coding` | 200 | OK |
| `https://linkedin.com/in/alkauri` | 200 | OK |
| `https://instagram.com/alkauri_07` | 200 | OK |

*(Domain `https://fonts.googleapis.com` dan `https://fonts.gstatic.com` hanya `rel="preconnect"`, bukan halaman.)*

## 4. Screenshots

Disimpan di `qa/before/` untuk viewport `390x844`, `768x1024`, `1440x900` × tema `glacio` & `fusion` × tiap section.
