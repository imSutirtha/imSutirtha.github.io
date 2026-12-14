/**
 * ============================================================================
 * DOM, SPRING PHYSICS & CONTENT PROTECTION HELPERS
 * ============================================================================
 */

export const qs = (sel, scope = document) => scope.querySelector(sel);
export const qsa = (sel, scope = document) => Array.from(scope.querySelectorAll(sel));

/**
 * Hydrate every image marked with [data-avatar] from a single source URL.
 * Works seamlessly with .jpg / .jpeg / .png files of any resolution because CSS
 * object-fit: cover crops and scales each target proportionally.
 */
export function applySingleProfileAvatar(avatarSrc) {
  qsa("img[data-avatar]").forEach(img => {
    img.src = avatarSrc;
  });
}

/**
 * Hydrate every CV link/button marked with [data-cv] from a single file path.
 * Drop an updated PDF into assets/cv/ and update SITE_CONFIG.cvSrc once.
 */
export function applySingleCvDocument(cvSrc) {
  if (!cvSrc) return;
  qsa("a[data-cv]").forEach(link => {
    link.setAttribute("href", cvSrc);
    const fileName = cvSrc.split("/").pop() || "Resume.pdf";
    link.setAttribute("download", fileName);
  });
}

/**
 * Prevents casual right-click inspect menus, image dragging, and common browser
 * DevTools shortcut combinations across the document.
 */
export function initContentProtection() {
  document.addEventListener("contextmenu", e => e.preventDefault());
  document.addEventListener("dragstart", e => {
    if (e.target && e.target.tagName === "IMG") e.preventDefault();
  });
  document.addEventListener("keydown", e => {
    const key = (e.key || "").toUpperCase();
    if (
      e.key === "F12" ||
      ((e.ctrlKey || e.metaKey) && e.shiftKey && (key === "I" || key === "C" || key === "J")) ||
      ((e.ctrlKey || e.metaKey) && (key === "U" || key === "S"))
    ) {
      e.preventDefault();
      return false;
    }
    return undefined;
  });
}

/**
 * Integrates one step of a damped harmonic spring for delta-time `dt`.
 * Used by both the desktop navigation pill and mobile camera dock springs.
 */
export function stepHarmonicSpring(current, velocity, target, dt, stiffness = 240, damping = 28) {
  const accel = (target - current) * stiffness - velocity * damping;
  const nextVel = velocity + accel * dt;
  const nextPos = current + nextVel * dt;
  const settled = Math.abs(target - nextPos) <= 0.25 && Math.abs(nextVel) <= 0.5;
  return settled
    ? { value: target, velocity: 0, settled: true }
    : { value: nextPos, velocity: nextVel, settled: false };
}
