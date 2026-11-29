---
"@craftlions/pdfium-rs": patch
---

Builds the addon with only the PNG encoder of the image crate instead of every image format, so each platform package links about 50 fewer Rust crates (among them the unused AVIF, TIFF, EXR, GIF and WebP codecs) and lists fewer entries in `THIRD_PARTY_NOTICES.md` and the SBOM. Rendered PNGs are byte-for-byte unchanged.
