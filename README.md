# Love Mosaic — 200+ Languages Typographic Portrait Generator

[![Live App](https://img.shields.io/badge/Live%20Demo-love--mosaic--phi.vercel.app-f43f5e?style=for-the-badge&logo=vercel&logoColor=white)](https://love-mosaic-phi.vercel.app)

> **Live App:** [https://love-mosaic-phi.vercel.app](https://love-mosaic-phi.vercel.app)
>
> *Access note: Vercel Authentication (`Require Log In`) is currently enabled on this deployment. If you are viewing this outside the owner's Vercel team, the link will ask to sign in until Deployment Protection is turned off in Vercel Settings.*

**Love Mosaic** is a zero-backend, 100% client-side web app that converts any uploaded portrait into a high-resolution colored typographic mosaic composed exclusively of the phrase *"I love you"* across world languages and writing systems—complete with smooth cursor zoom, a circular magnifier lens, an automated reel zoom mode, cinema recording mode, and full-resolution PNG export.

---

## Theory & How It Works

### 1. Multilingual Text Stream Construction
The dataset in [`languages.js`](./languages.js) stores **219 entries (218 unique phrases)** across scripts including Latin, Devanagari, Gujarati, Bengali, Gurmukhi, Tamil, Telugu, Kannada, Malayalam, Odia, Assamese, Arabic, Hebrew, Cyrillic, CJK, Korean Hangul, Thai, Lao, Khmer, Burmese, Ge'ez, Georgian, Armenian, and Sinhala (`"Es mīlu tevi"` appears twice—once as Latvian alt and once as formal). At runtime the phrases are concatenated into a continuous glyph stream:

```text
LOVE_STREAM = LOVE_TRANSLATIONS.join(" • ") + " • "
```

Characters cycle modulo the stream length across every grid cell, so zooming in anywhere reveals readable multilingual phrases forming the image.

### 2. Image Sampling & Grid Geometry
Uploaded images are read entirely in memory via `FileReader.readAsDataURL` (nothing ever leaves the browser) and downsampled onto an offscreen canvas (`willReadFrequently: true`) matching the target character grid:

- **Columns (`cols`):** user-adjustable from `100` to `300` (step `10`, default `200`).
- **Character Aspect Ratio (`charAspect`):** fixed at `0.62` because monospace glyphs are taller than they are wide, preventing vertical stretching.
- **Rows:**
  $$\text{rows} = \max\!\left(40,\; \operatorname{round}\!\left(\frac{\text{cols}}{\text{imgAspect}} \times 0.62\right)\right)$$

### 3. Luminance Thresholding & Color Enhancement
For each sampled cell $(R, G, B)$, the renderer computes **ITU-R BT.601 perceived luminance**:

$$Y = 0.299R + 0.587G + 0.114B$$

- Cells with $Y < 15$ are skipped (left pure `#050505` black) to preserve dramatic silhouette contrast and clean dark backgrounds.
- Visible cells undergo a fixed contrast boost (`1.12` around midpoint `128`) multiplied by a user-controlled brightness slider (`boost` ∈ `[1.0, 2.0]`, default `1.35`):
  $$C' = \operatorname{clamp}_{0..255}\!\left(\operatorname{round}\!\left(((C - 128) \times 1.12 + 128) \times \text{boost}\right)\right)$$

### 4. High-Resolution Offscreen Canvas & Export
To keep typography razor-sharp even under deep zoom:
- Base cell width is `10 px`, scaled by `desiredScale = 3.5`.
- Maximum canvas side length is clamped to `6400 px` (`clampScale = min(1, 6400 / max(rawW, rawH))`) so large portraits stay crisp without exhausting browser GPU memory.
- Bold monospace glyphs render at `max(8, cellH × 0.92)` px.
- **Export PNG** calls `offscreen.toDataURL("image/png")` and downloads `200-languages-love-mosaic.png` directly.

### 5. Interactive Viewport & Animation Math
A `requestAnimationFrame` loop renders to a DPR-clamped viewport canvas (`dpr = min(devicePixelRatio, 2)`):
- **Full Camera Mode (default):** exponentially damped linear interpolation (`lerp(current, target, 0.1)`) zooms smoothly between `2×` and `10×` (default `5.0×`) anchored on normalized cursor coordinates.
- **Reel Auto-Zoom (`R`):** drives zoom using an 8-second cosine wave:
  $$t(s) = 0.5 - 0.5\cos\!\left(\frac{2\pi s}{8}\right)$$
  smoothly breathing toward focal point `(0.5, 0.36)`.
- **Magnifier Lens Mode:** clips a circular lens of radius `0.18 × min(viewportW, viewportH)` with a rose glow rim (`rgba(244, 63, 94, 0.85)`).
- **Cinema / Record Mode (`H` / `Esc`):** hides UI controls and cursor for clean screen recordings. `Space` resets zoom.

---

## Features & Controls

| Control / Shortcut | Purpose |
| --- | --- |
| Upload Photo | Client-side portrait import (zero server upload) |
| Density Slider (`100`–`300`) | Controls grid column count and mosaic detail |
| Brightness Slider (`1.0`–`2.0`) | Tunes color gain after contrast expansion |
| Zoom Slider (`2×`–`10×`) | Adjusts magnification for camera or lens mode |
| Lens / Full Camera Toggle | Switch between circular loupe and smooth camera pan |
| `R` | Toggle 8-second cosine Reel Auto-Zoom |
| `H` / `Esc` | Toggle Cinema Mode (hide controls) |
| `Space` | Reset zoom to fit viewport |
| Download PNG | Export full-resolution mosaic image |

---

## Architecture & Files

| File | Role |
| --- | --- |
| `index.html` | App layout, control bar, and canvas elements |
| `languages.js` | 219-entry `LOVE_TRANSLATIONS` multilingual dataset |
| `script.js` | BT.601 sampling, offscreen renderer, zoom/lens/reel loop, PNG export |
| `style.css` | Dark gallery theme, responsive controls, cinema-mode transitions |

---

## Tech Stack & Privacy

- **Stack:** Vanilla HTML5 Canvas, CSS3, ES6+ JavaScript — zero npm packages, zero build step, zero CDN scripts, zero external fonts.
- **Privacy:** 100% client-side. Uploaded photos are never transmitted to any server, database, or third-party API.

---

## Run Locally

No dependencies or build step required. Open `index.html` directly, or serve locally:

```bash
python -m http.server 8080
# or
npx serve .
```

**Environment Variables:** None required.

---

## Author

Built by **Rijul Jain** · Computer Science & Bioscience, Uka Tarsadia University, Bardoli  
Portfolio: [https://rijul-jain.vercel.app](https://rijul-jain.vercel.app)
