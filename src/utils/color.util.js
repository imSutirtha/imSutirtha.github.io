/**
 * ============================================================================
 * LUMINANCE & DYNAMIC CONTRAST SAMPLING UTILITIES
 * ============================================================================
 * Measures the effective background luminance underneath floating glass bars
 * (using elementsFromPoint + alpha compositing + explicit data-surface tags)
 * so overlapping navigation labels automatically flip between dark and light ink.
 */

export function parseRgba(colorStr) {
  const m = /rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)/i.exec(colorStr || "");
  if (!m) return null;
  return {
    r: Number(m[1]),
    g: Number(m[2]),
    b: Number(m[3]),
    a: m[4] === undefined ? 1 : Number(m[4])
  };
}

export function relativeLuminance(rgb) {
  return (0.2126 * rgb.r + 0.7152 * rgb.g + 0.0722 * rgb.b) / 255;
}

/**
 * Samples the surface luminance at viewport coordinate (x, y), skipping any
 * floating chrome overlays so only underlying page content is measured.
 */
export function sampleSurfaceLuminance(x, y, isDarkTheme) {
  const base = isDarkTheme ? { r: 7, g: 10, b: 18 } : { r: 250, g: 249, b: 247 };
  const clampedX = Math.max(1, Math.min(window.innerWidth - 2, x));
  const clampedY = Math.max(1, Math.min(window.innerHeight - 2, y));
  const hitStack = document.elementsFromPoint(clampedX, clampedY);

  let accR = base.r;
  let accG = base.g;
  let accB = base.b;
  const translucentLayers = [];

  for (const el of hitStack) {
    if (
      el.closest(".top-nav-wrap") ||
      el.closest(".mobile-top-utility") ||
      el.closest(".ios-camera-dock-wrap") ||
      el.closest(".theme-fab-wrap") ||
      el.closest(".go-top-wrap") ||
      el.closest(".world-portal-wrap") ||
      el.closest("#cloudCurtain") ||
      el.closest("#worldTeaserBg") ||
      el.closest("#preloader") ||
      el.closest("#modalBg") ||
      el.classList.contains("tilt-glare") ||
      el.classList.contains("tilt-glare-inner") ||
      el.classList.contains("atmosphere")
    ) {
      continue;
    }

    const explicitSurface = el.dataset && el.dataset.surface;
    if (explicitSurface === "dark") return 0.07;
    if (explicitSurface === "light") return 0.90;

    const parsed = parseRgba(getComputedStyle(el).backgroundColor);
    if (parsed && parsed.a > 0.02) {
      translucentLayers.push(parsed);
    }
    if (el === document.body || el === document.documentElement) break;
  }

  for (let i = translucentLayers.length - 1; i >= 0; i--) {
    const layer = translucentLayers[i];
    accR = layer.r * layer.a + accR * (1 - layer.a);
    accG = layer.g * layer.a + accG * (1 - layer.a);
    accB = layer.b * layer.a + accB * (1 - layer.a);
  }
  return relativeLuminance({ r: accR, g: accG, b: accB });
}
