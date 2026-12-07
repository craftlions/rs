---
"@craftlions/pdfium-rs": patch
---

Uses upstream PDFium version [PDFium 160.0.8193.0](https://github.com/bblanchon/pdfium-binaries/releases/tag/chromium%2F8193).

- Improved rendering performance for pages with transparency and alpha masks using SIMD-accelerated bitmap blending (8a07c5de59ae)
