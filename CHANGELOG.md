# @craftlions/pdfium-rs

## 0.1.5

### Patch Changes

- 497dd56: Uses upstream PDFium version [PDFium 162.0.8244.0](https://github.com/bblanchon/pdfium-binaries/releases/tag/chromium%2F8244).
  
  - Fixed numeric overflows when drawing glyphs, strokes and transformed images at extreme sizes (60085d8ad65d, 5e93445b6cdb, f49e2ed65c85)
  - Limited the size of glyph outlines, JPEG 2000 images and embedded fonts to prevent overflows and excessive memory use (2a42d28da20e, 7621defffc17, 10e3099ec632)
  - Fixed JPEG 2000 image masks (fb13be4abf30) and streams with several filters that start with `/Crypt` (589fed6554c7)
  - Selecting a color space now resets the current color, as the PDF specification requires (862a01059947)
  - More than doubled the decoding speed of JBIG2 scans stored as generic regions (c74b422056ff)
  - Updated the bundled FreeType font library with 56 upstream commits (a8b6c9b32994, 7febbd6a8148, 91c2bce9a4ec)
  - Each platform package is about 2.6 MB larger when unpacked, because PDFium now ships the license texts of the Rust standard library
- cf17ef7: Stops listing Rust crates that are not compiled into the addon (`serde`, `serde_core` and `zlib-rs`) in `THIRD_PARTY_NOTICES.md` and the SBOM.
- c7d82da: Updates the pdfium-render crate to 0.9.8, which only adds new APIs, and 31 other Rust dependencies.
- a320bb4: Removes absolute paths of the build machine from the published addons.
- 7344378: Updates the napi-rs runtime to napi 3.18.0 and napi-derive 3.9.0. The generated loader now reads the version of the platform package only when `NAPI_RS_ENFORCE_VERSION_CHECK` is set.

## 0.1.4

### Patch Changes

- 18e7f28: Uses upstream PDFium version [PDFium 160.0.8193.0](https://github.com/bblanchon/pdfium-binaries/releases/tag/chromium%2F8193).
  
  - Improved rendering performance for pages with transparency and alpha masks using SIMD-accelerated bitmap blending (8a07c5de59ae)

## 0.1.3

### Patch Changes

- 45bf0cc: Builds the addon with only the PNG encoder of the image crate instead of every image format, so each platform package links about 50 fewer Rust crates (among them the unused AVIF, TIFF, EXR, GIF and WebP codecs) and lists fewer entries in `THIRD_PARTY_NOTICES.md` and the SBOM. Rendered PNGs are byte-for-byte unchanged.

## 0.1.2

### Patch Changes

- 5f5f9c5: Updates the napi-rs runtime to napi 3.16.3 and napi-derive 3.7.2, which fix how some JavaScript values convert to and from Rust and speed up string conversion and class method calls.
- e57682f: Uses upstream PDFium version [PDFium 160.0.8179.0](https://github.com/bblanchon/pdfium-binaries/releases/tag/chromium%2F8179).
  
  - Sped up mask compositing during page rendering using 16-bit SIMD lanes, processing twice as many pixels per iteration on SSE and AVX2 CPUs (cb73733715a1)
  - Updated the bundled FreeType font rendering library with 16 upstream commits (96cb92b773d8)
- 8536596: Updates the pdfium-render crate to 0.9.6. The release only adds new APIs, so rendering is unchanged.
- 98846ae: Updates the crc32fast crate used for PNG checksums to 1.5.6, along with other Rust dependencies, to their latest patch releases.

## 0.1.1

### Patch Changes

- 378cbf8: Fix the binding version check in `index.js`, which expected 0.0.15 in 0.1.0 and failed to load with `NAPI_RS_ENFORCE_VERSION_CHECK` set.
- 132a20c: License the package under MIT. It previously had no license, so it could not legally be used.
- 9b0c971: Replace the placeholder npm description ("My napi-rs addon") of the main and platform packages.
- 57bc731: Stop bundling every platform's addon and PDFium library (~47 MB) in the main package; installs now download only the platform package they need.
- eb05dc8: Ship the license notices of PDFium, the libraries built into it and the Rust crates linked into the addon in every platform package (`LICENSE`, `THIRD_PARTY_NOTICES.md`, `licenses/pdfium/`).

## 0.1.0

### Minor Changes

- bdab54a: **Breaking:** pdfToPng now renders on the libuv thread pool and returns a `Promise<Buffer>` instead of a `Buffer`, so rendering no longer blocks the JavaScript thread. Add `await` where you use the result.
- 971153c: Add `compression` (`none`, `fast`, `balanced`, `best`; default `fast` as before) and `dpi` (1–1200; default 144) options to pdfToPng.

### Patch Changes

- f91a619: Fix pdfToPng failing with PdfiumLibraryBindingsAlreadyInitialized on every call after the first. PDFium is now bound once per process and shared.
- d8fb83c: Uses upstream PDFium version [PDFium 160.0.8165.0](https://github.com/bblanchon/pdfium-binaries/releases/tag/chromium%2F8165). Also updates pdfium-render to 0.9.5.
  
  - Patched CVE-2026-6192 in OpenJPEG for safer JPEG 2000 image decoding (65c78d0727c6)
  - Fixed an out-of-bounds memory access in the path rasterizer when rendering paths at extreme coordinates (58e11305710a)
  - Fixed crashes when loading malformed PDFs with out-of-range object numbers in the cross-reference table (ae277bf21448)
  - Fixed swapped red and blue channels when rendering PDFs with transfer function arrays (2621636d380f)
  - Fixed color banding in ICC-based gradients by removing quantized color caching (5875ad4c3a6f)
  - Fixed inaccurate CMYK color rendering with blend modes and soft masks to match other PDF viewers (2b52a82ab817)
  - Sped up JBIG2 Huffman decoding, greatly improving render times for JBIG2-compressed scanned PDFs (5f6ecb0cf341)
  - Accelerated image scaling during page rendering with SIMD vectorization (ab5e0a9a5e84)
- d1aea7c: Fix the Windows package (`@craftlions/pdfium-rs-win32-x64-msvc`), which shipped `pdfium.lib` instead of `pdfium.dll`, so PDFium could not be loaded at runtime.

## 0.0.15

### Patch Changes

- c51df5f: Handle PDF page image conversion errors before encoding rendered PNG output.

## 0.0.14

### Patch Changes

- b24a57a: Uses upstream PDFium version [PDFium 150.0.7834.0](https://github.com/bblanchon/pdfium-binaries/releases/tag/chromium%2F7834), which includes changes based on commits between `chromium/7825` and `chromium/7834`
