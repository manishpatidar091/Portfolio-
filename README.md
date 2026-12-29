# Manish Patidar — Personal Portfolio

A fast, responsive personal portfolio built with vanilla **HTML**, **CSS**, and **JavaScript**.

## Upgrades Included

- **Infinity-Trace Loading Screen:** Seamless SVG infinity loop animation (`pathLength="100"`) with automatic dismissal and `prefers-reduced-motion` support.
- **Optimistic UI:** Instant zero-latency updates for the **Say Hello** greeting counter, **Project Stars**, and **Quick Note** contact form — complete with async sync indicators, local persistence, and safe rollback/retry if offline.
- **Layout Shift Prevention (CLS = 0):** Explicit `width`/`height` attributes and `aspect-ratio` on all images, `scrollbar-gutter: stable`, reserved height for the typing headline, fixed-position loader/toasts, and shimmer skeletons.
- **Responsive Layout:** Fluid `clamp()` typography, adaptive CSS grids across mobile/tablet/desktop, and an accessible slide-down mobile drawer menu.
- **Smooth Page Transitions:** Uses the native **View Transitions API** (with graceful CSS fallback) for section navigation, project category filters, and light/dark theme switching.
- **Lazy Loading & WebP Media:** Below-the-fold project thumbnails use `loading="lazy"` + `decoding="async"` with smooth decode fade-in. All images are converted to optimized WebP (96.2% smaller total size).

## Project Structure

```text
.
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── app.js
├── assets/
│   ├── favicon.svg
│   ├── hero-visual.webp
│   ├── hero-visual-sm.webp
│   ├── project-payguard.webp
│   ├── project-portfolio.webp
│   ├── project-webtech.webp
│   ├── project-cpp.webp
│   ├── cert-google-2026.webp
│   ├── cert-campuscrew.webp
│   ├── cert-aws.webp
│   └── cert-anant.webp
└── scripts/
    └── convert_to_webp.py
```

## Swap in Your Own Photo as WebP

To replace the hero visual with your own portrait photo:

```bash
python3 scripts/convert_to_webp.py your-photo.jpg -o assets/hero-visual.webp --max-width 800 --quality 84
python3 scripts/convert_to_webp.py your-photo.jpg -o assets/hero-visual-sm.webp --max-width 480 --quality 82
```

(Requires Pillow: `pip install pillow`.)
