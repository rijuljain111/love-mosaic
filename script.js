const canvas = document.getElementById("mosaicCanvas");
const ctx = canvas.getContext("2d", { alpha: false });

const els = {
  dropOverlay: document.getElementById("dropOverlay"),
  heroUploadBtn: document.getElementById("heroUploadBtn"),
  uploadBtn: document.getElementById("uploadBtn"),
  fileInput: document.getElementById("fileInput"),
  downloadBtn: document.getElementById("downloadBtn"),
  densitySlider: document.getElementById("densitySlider"),
  densityVal: document.getElementById("densityVal"),
  zoomSlider: document.getElementById("zoomSlider"),
  zoomVal: document.getElementById("zoomVal"),
  brightnessSlider: document.getElementById("brightnessSlider"),
  brightnessVal: document.getElementById("brightnessVal"),
  modeCameraBtn: document.getElementById("modeCameraBtn"),
  modeLensBtn: document.getElementById("modeLensBtn"),
  reelBtn: document.getElementById("reelBtn"),
  cinemaBtn: document.getElementById("cinemaBtn"),
  toast: document.getElementById("toast"),
  renderPill: document.getElementById("renderPill"),
  langCount: document.getElementById("langCount"),
};

const LOVE_STREAM = LOVE_TRANSLATIONS.join(" • ") + " • ";
els.langCount.textContent = `${LOVE_TRANSLATIONS.length} Languages`;

const offscreen = document.createElement("canvas");
const offCtx = offscreen.getContext("2d", { alpha: false });
const sampleCanvas = document.createElement("canvas");
const sampleCtx = sampleCanvas.getContext("2d", { willReadFrequently: true });

let loadedImage = null;
let zoomMode = "camera"; // "camera" | "lens"
let cinemaMode = false;
let reelAutoZoom = false;
let reelStartTime = 0;
let toastTimer = null;

// Camera & pointer state for 60fps lerp
const state = {
  pointerActive: false,
  mouseX: 0,
  mouseY: 0,
  targetZoom: 1,
  currentZoom: 1,
  targetFocusX: 0.5,
  targetFocusY: 0.5,
  currentFocusX: 0.5,
  currentFocusY: 0.5,
};

function resizeViewport() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.floor(window.innerWidth * dpr);
  canvas.height = Math.floor(window.innerHeight * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function handleImageFile(file) {
  if (!file || !file.type.startsWith("image/")) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    const img = new Image();
    img.onload = () => {
      loadedImage = img;
      els.dropOverlay.classList.add("hidden");
      els.downloadBtn.disabled = false;
      resetZoom();
      buildHighResMosaic();
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

function buildHighResMosaic() {
  if (!loadedImage) return;
  els.renderPill.classList.remove("hidden");

  requestAnimationFrame(() => {
    const cols = parseInt(els.densitySlider.value, 10);
    const boost = parseFloat(els.brightnessSlider.value);

    const imgAspect = loadedImage.width / loadedImage.height;
    // Monospace character cell aspect ratio (~0.60 width/height)
    const charAspect = 0.62;
    const rows = Math.max(40, Math.round((cols / imgAspect) * charAspect));

    sampleCanvas.width = cols;
    sampleCanvas.height = rows;
    sampleCtx.clearRect(0, 0, cols, rows);
    sampleCtx.drawImage(loadedImage, 0, 0, cols, rows);
    const pixels = sampleCtx.getImageData(0, 0, cols, rows).data;

    // 3x–4x high-resolution offscreen render scale, safely capped for browser limits
    const baseCellW = 10;
    const desiredScale = 3.5;
    const maxDim = 6400;
    const rawW = cols * baseCellW * desiredScale;
    const rawH = rows * (baseCellW / charAspect) * desiredScale;
    const clampScale = Math.min(1, maxDim / Math.max(rawW, rawH));

    const cellW = baseCellW * desiredScale * clampScale;
    const cellH = (baseCellW / charAspect) * desiredScale * clampScale;

    offscreen.width = Math.max(1, Math.round(cols * cellW));
    offscreen.height = Math.max(1, Math.round(rows * cellH));

    offCtx.fillStyle = "#050505";
    offCtx.fillRect(0, 0, offscreen.width, offscreen.height);

    const fontSize = Math.max(8, cellH * 0.92);
    offCtx.font = `700 ${fontSize.toFixed(1)}px 'Courier New', monospace, system-ui`;
    offCtx.textAlign = "center";
    offCtx.textBaseline = "middle";

    let charIdx = 0;
    const streamLen = LOVE_STREAM.length;

    for (let y = 0; y < rows; y++) {
      const py = (y + 0.5) * cellH;
      for (let x = 0; x < cols; x++) {
        const idx = (y * cols + x) * 4;
        const rRaw = pixels[idx];
        const gRaw = pixels[idx + 1];
        const bRaw = pixels[idx + 2];

        const brightness = 0.299 * rRaw + 0.587 * gRaw + 0.114 * bRaw;
        const ch = LOVE_STREAM[charIdx % streamLen];
        charIdx++;

        // Pure dark areas (< 15) stay empty black
        if (brightness < 15) continue;

        // Subtle contrast + brightness boost so dark clothing/hair/faces stay crisp in color
        const r = Math.min(255, Math.round(((rRaw - 128) * 1.12 + 128) * boost));
        const g = Math.min(255, Math.round(((gRaw - 128) * 1.12 + 128) * boost));
        const b = Math.min(255, Math.round(((bRaw - 128) * 1.12 + 128) * boost));

        offCtx.fillStyle = `rgb(${Math.max(0, r)},${Math.max(0, g)},${Math.max(0, b)})`;
        offCtx.fillText(ch, (x + 0.5) * cellW, py);
      }
    }

    els.renderPill.classList.add("hidden");
  });
}

function getBaseFitRect() {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  if (!offscreen.width || !offscreen.height) {
    return { x: 0, y: 0, w: vw, h: vh };
  }
  const scale = Math.min(vw / offscreen.width, vh / offscreen.height);
  const w = offscreen.width * scale;
  const h = offscreen.height * scale;
  return {
    x: (vw - w) * 0.5,
    y: (vh - h) * 0.5,
    w,
    h,
  };
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function renderLoop() {
  const vw = window.innerWidth;
  const vh = window.innerHeight;

  ctx.fillStyle = "#050505";
  ctx.fillRect(0, 0, vw, vh);

  if (loadedImage && offscreen.width > 0) {
    const base = getBaseFitRect();
    const maxZoom = parseFloat(els.zoomSlider.value);

    if (zoomMode === "camera") {
      if (reelAutoZoom) {
        const elapsed = (performance.now() - reelStartTime) / 1000;
        // Smooth 8-second cinematic loop: hold full -> zoom in to upper-center -> hold -> zoom out
        const wave = 0.5 - 0.5 * Math.cos((elapsed / 8) * Math.PI * 2);
        state.targetZoom = 1 + (maxZoom - 1) * wave;
        state.targetFocusX = 0.5;
        state.targetFocusY = 0.36;
      } else {
        state.targetZoom = state.pointerActive ? maxZoom : 1;
        if (!state.pointerActive) {
          state.targetFocusX = 0.5;
          state.targetFocusY = 0.5;
        }
      }

      state.currentZoom = lerp(state.currentZoom, state.targetZoom, 0.1);
      state.currentFocusX = lerp(state.currentFocusX, state.targetFocusX, 0.1);
      state.currentFocusY = lerp(state.currentFocusY, state.targetFocusY, 0.1);

      const z = state.currentZoom;
      const drawW = base.w * z;
      const drawH = base.h * z;

      // Anchor cursor focus point smoothly
      const anchorX = base.x + state.currentFocusX * base.w;
      const anchorY = base.y + state.currentFocusY * base.h;
      const drawX = anchorX - state.currentFocusX * drawW;
      const drawY = anchorY - state.currentFocusY * drawH;

      ctx.drawImage(offscreen, drawX, drawY, drawW, drawH);
    } else {
      // Mode B: Magnifying Glass Lens
      state.currentZoom = lerp(state.currentZoom, 1, 0.15);
      ctx.drawImage(offscreen, base.x, base.y, base.w, base.h);

      if (state.pointerActive) {
        const lensRadius = Math.min(vw, vh) * 0.18;
        const relX = (state.mouseX - base.x) / base.w;
        const relY = (state.mouseY - base.y) / base.h;

        if (relX >= 0 && relX <= 1 && relY >= 0 && relY <= 1) {
          ctx.save();
          ctx.beginPath();
          ctx.arc(state.mouseX, state.mouseY, lensRadius, 0, Math.PI * 2);
          ctx.clip();

          ctx.fillStyle = "#050505";
          ctx.fillRect(
            state.mouseX - lensRadius,
            state.mouseY - lensRadius,
            lensRadius * 2,
            lensRadius * 2
          );

          const zoomW = base.w * maxZoom;
          const zoomH = base.h * maxZoom;
          const zoomX = state.mouseX - relX * zoomW;
          const zoomY = state.mouseY - relY * zoomH;
          ctx.drawImage(offscreen, zoomX, zoomY, zoomW, zoomH);
          ctx.restore();

          // Glowing rose-accent lens rim
          ctx.save();
          ctx.beginPath();
          ctx.arc(state.mouseX, state.mouseY, lensRadius, 0, Math.PI * 2);
          ctx.lineWidth = 2.5;
          ctx.strokeStyle = "rgba(244, 63, 94, 0.85)";
          ctx.shadowColor = "rgba(244, 63, 94, 0.65)";
          ctx.shadowBlur = 18;
          ctx.stroke();
          ctx.restore();
        }
      }
    }
  }

  requestAnimationFrame(renderLoop);
}

function resetZoom() {
  reelAutoZoom = false;
  state.pointerActive = false;
  state.targetZoom = 1;
  state.targetFocusX = 0.5;
  state.targetFocusY = 0.5;
}

function toggleReelAutoZoom() {
  reelAutoZoom = !reelAutoZoom;
  if (reelAutoZoom) {
    zoomMode = "camera";
    els.modeCameraBtn.classList.add("active");
    els.modeLensBtn.classList.remove("active");
    reelStartTime = performance.now();
  } else {
    resetZoom();
  }
}

function toggleCinemaMode(forceState) {
  cinemaMode = typeof forceState === "boolean" ? forceState : !cinemaMode;
  document.body.classList.toggle("cinema-mode", cinemaMode);

  if (cinemaMode) {
    els.toast.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.classList.add("hidden");
    }, 3200);
  } else {
    els.toast.classList.add("hidden");
  }
}

// Event Listeners
window.addEventListener("resize", resizeViewport);

canvas.addEventListener("mousemove", (e) => {
  state.pointerActive = true;
  state.mouseX = e.clientX;
  state.mouseY = e.clientY;

  const base = getBaseFitRect();
  const fx = (e.clientX - base.x) / base.w;
  const fy = (e.clientY - base.y) / base.h;
  state.targetFocusX = Math.max(0, Math.min(1, fx));
  state.targetFocusY = Math.max(0, Math.min(1, fy));
});

canvas.addEventListener("mouseleave", resetZoom);

window.addEventListener("keydown", (e) => {
  if (e.code === "Space") {
    e.preventDefault();
    resetZoom();
  } else if (e.key === "r" || e.key === "R") {
    toggleReelAutoZoom();
  } else if (e.key === "h" || e.key === "H") {
    toggleCinemaMode();
  } else if (e.key === "Escape" && cinemaMode) {
    toggleCinemaMode(false);
  }
});

// Upload & Drag-and-Drop
els.heroUploadBtn.addEventListener("click", () => els.fileInput.click());
els.uploadBtn.addEventListener("click", () => els.fileInput.click());
els.fileInput.addEventListener("change", (e) => handleImageFile(e.target.files?.[0]));

window.addEventListener("dragover", (e) => {
  e.preventDefault();
  els.dropOverlay.classList.remove("hidden");
  els.dropOverlay.classList.add("drag-active");
});

window.addEventListener("dragleave", (e) => {
  if (e.relatedTarget === null) {
    els.dropOverlay.classList.remove("drag-active");
    if (loadedImage) els.dropOverlay.classList.add("hidden");
  }
});

window.addEventListener("drop", (e) => {
  e.preventDefault();
  els.dropOverlay.classList.remove("drag-active");
  const file = e.dataTransfer?.files?.[0];
  if (file) handleImageFile(file);
  else if (loadedImage) els.dropOverlay.classList.add("hidden");
});

// Sliders
els.densitySlider.addEventListener("input", () => {
  els.densityVal.textContent = `${els.densitySlider.value} cols`;
});
els.densitySlider.addEventListener("change", buildHighResMosaic);

els.zoomSlider.addEventListener("input", () => {
  els.zoomVal.textContent = `${parseFloat(els.zoomSlider.value).toFixed(1)}x`;
});

els.brightnessSlider.addEventListener("input", () => {
  els.brightnessVal.textContent = `${parseFloat(els.brightnessSlider.value).toFixed(2)}x`;
});
els.brightnessSlider.addEventListener("change", buildHighResMosaic);

// Zoom Mode Toggle
els.modeCameraBtn.addEventListener("click", () => {
  zoomMode = "camera";
  els.modeCameraBtn.classList.add("active");
  els.modeLensBtn.classList.remove("active");
});

els.modeLensBtn.addEventListener("click", () => {
  zoomMode = "lens";
  els.modeLensBtn.classList.add("active");
  els.modeCameraBtn.classList.remove("active");
});

// Cinema, Reel & Download
els.reelBtn.addEventListener("click", toggleReelAutoZoom);
els.cinemaBtn.addEventListener("click", () => toggleCinemaMode());

els.downloadBtn.addEventListener("click", () => {
  if (!offscreen.width) return;
  const link = document.createElement("a");
  link.download = "200-languages-love-mosaic.png";
  link.href = offscreen.toDataURL("image/png");
  link.click();
});

resizeViewport();
requestAnimationFrame(renderLoop);
