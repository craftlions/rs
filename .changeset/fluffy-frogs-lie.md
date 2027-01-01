---
"@craftlions/pdfium-rs": patch
---

Uses upstream PDFium version [PDFium 162.0.8244.0](https://github.com/bblanchon/pdfium-binaries/releases/tag/chromium%2F8244).

- Fixed numeric overflows when drawing glyphs, strokes and transformed images at extreme sizes (60085d8ad65d, 5e93445b6cdb, f49e2ed65c85)
- Limited the size of glyph outlines, JPEG 2000 images and embedded fonts to prevent overflows and excessive memory use (2a42d28da20e, 7621defffc17, 10e3099ec632)
- Fixed JPEG 2000 image masks (fb13be4abf30) and streams with several filters that start with `/Crypt` (589fed6554c7)
- Selecting a color space now resets the current color, as the PDF specification requires (862a01059947)
- More than doubled the decoding speed of JBIG2 scans stored as generic regions (c74b422056ff)
- Updated the bundled FreeType font library with 56 upstream commits (a8b6c9b32994, 7febbd6a8148, 91c2bce9a4ec)
- Each platform package is about 2.6 MB larger when unpacked, because PDFium now ships the license texts of the Rust standard library
