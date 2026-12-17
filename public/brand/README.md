# Kormilo logos

[Download all 16 files](./kormilo-logos.zip) or choose a single file below. Start with the [navy logo on transparent PNG](./png/kormilo-logo-navy.png) for a light background. The wheel alone fits a profile picture or a small space where the name is already visible.

| Background | Full logo | Wheel only |
| --- | --- | --- |
| Light, navy with gold arrow | [PNG](./png/kormilo-logo-navy.png) · [SVG](./svg/kormilo-logo-navy.svg) | [PNG](./png/kormilo-mark-navy.png) · [SVG](./svg/kormilo-mark-navy.svg) |
| Dark, ivory with gold arrow | [PNG](./png/kormilo-logo-ivory.png) · [SVG](./svg/kormilo-logo-ivory.svg) | [PNG](./png/kormilo-mark-ivory.png) · [SVG](./svg/kormilo-mark-ivory.svg) |
| Light, solid black | [PNG](./png/kormilo-logo-black.png) · [SVG](./svg/kormilo-logo-black.svg) | [PNG](./png/kormilo-mark-black.png) · [SVG](./svg/kormilo-mark-black.svg) |
| Dark, solid white | [PNG](./png/kormilo-logo-white.png) · [SVG](./svg/kormilo-logo-white.svg) | [PNG](./png/kormilo-mark-white.png) · [SVG](./svg/kormilo-mark-white.svg) |

PNG files have a transparent background and an sRGB colour profile. Use them in messages, documents and presentations. Full logos are 2320 × 560 pixels and marks are 1024 × 1024 pixels. For a profile that supplies its own white background, use the navy mark. For a solid navy background, use the [existing app icon](./icons/icon-512.png).

SVG files scale with the design. Letters are paths, so the recipient needs no fonts. The artwork follows the [landing logo](../../src/features/landing/constants/hero-wordmark.ts) without the scene shadow, using Liberation Serif Bold outlines for the serif fallback and the [existing wheel](./mark.svg). Preserve the proportions and leave the space around the edges intact.

The colours are navy `#05293B`, ivory `#FFFAE8` and gold `#E0AB45`, `#D39C3C`, `#B07D22`. For one-colour reproduction use solid black or white. The arrow remains visible in both versions.

When updating the artwork, keep the corresponding PNG and SVG together. Rebuild the archive from this directory with `zip -X -FS kormilo-logos.zip png/kormilo-*.png svg/kormilo-*.svg`. The app uses separate icons, shortcuts and a shared wheel.
