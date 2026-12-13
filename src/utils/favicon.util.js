/**
 * ============================================================================
 * DYNAMIC FAVICON GENERATOR (AUTO-CROPPED FROM PROFILE AVATAR)
 * ============================================================================
 * Loads the single configured avatar photo (any size or aspect ratio), applies
 * a clean square center-crop inside an offscreen 64x64 Canvas, and renders:
 *   1. Active tab favicon: Clean circular portrait with subtle white rim.
 *   2. Away tab favicon: Subtle dimmed portrait with a warm amber notification dot.
 */

function renderCircularAvatarIcon(img, isAway) {
  const size = 64;
  const cv = document.createElement("canvas");
  cv.width = size;
  cv.height = size;
  const ctx = cv.getContext("2d");

  const sw = img.naturalWidth || img.width;
  const sh = img.naturalHeight || img.height;
  const cropSide = Math.min(sw, sh);
  const sx = Math.max(0, (sw - cropSide) / 2);
  // Favor upper third slightly on tall portrait images so head stays centered
  const sy = Math.max(0, (sh - cropSide) * 0.28);

  ctx.save();
  ctx.beginPath();
  ctx.arc(32, 32, 30, 0, Math.PI * 2);
  ctx.clip();
  ctx.drawImage(img, sx, sy, cropSide, cropSide, 2, 2, 60, 60);
  if (isAway) {
    ctx.fillStyle = "rgba(15, 23, 42, 0.28)";
    ctx.fillRect(0, 0, size, size);
  }
  ctx.restore();

  // Outer crisp ring
  ctx.beginPath();
  ctx.arc(32, 32, 30, 0, Math.PI * 2);
  ctx.lineWidth = 3;
  ctx.strokeStyle = isAway ? "#fb7185" : "rgba(255, 255, 255, 0.92)";
  ctx.stroke();

  if (isAway) {
    ctx.beginPath();
    ctx.arc(51, 14, 10, 0, Math.PI * 2);
    ctx.fillStyle = "#f43f5e";
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = "#ffffff";
    ctx.stroke();
  }

  return cv.toDataURL("image/png");
}

function buildFallbackMonogram(isAway) {
  const cv = document.createElement("canvas");
  cv.width = 64;
  cv.height = 64;
  const ctx = cv.getContext("2d");
  const grad = ctx.createLinearGradient(0, 0, 64, 64);
  grad.addColorStop(0, isAway ? "#e11d48" : "#4f46e5");
  grad.addColorStop(1, isAway ? "#f59e0b" : "#7c3aed");
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(32, 32, 30, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 30px Manrope, Inter, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(isAway ? "↩" : "S", 32, 33);
  return cv.toDataURL("image/png");
}

/**
 * Loads `avatarSrc`, crops it to circular active/away favicons, and calls
 * `onReady({ activeIcon, awayIcon })` immediately once decoded.
 */
export function createAvatarFavicons(avatarSrc, onReady) {
  let currentIcons = {
    activeIcon: buildFallbackMonogram(false),
    awayIcon: buildFallbackMonogram(true)
  };
  onReady(currentIcons);

  const probe = new Image();
  probe.crossOrigin = "anonymous";
  probe.onload = () => {
    try {
      currentIcons = {
        activeIcon: renderCircularAvatarIcon(probe, false),
        awayIcon: renderCircularAvatarIcon(probe, true)
      };
      onReady(currentIcons);
    } catch {
      // Keep clean monogram fallback if tainted canvas occurs under custom host
    }
  };
  probe.src = avatarSrc;
}
