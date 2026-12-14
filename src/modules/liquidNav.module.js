/**
 * ============================================================================
 * SDF OPTICAL LIQUID-GLASS NAV + SPRING PILL + DYNAMIC CONTRAST MODULE
 * ============================================================================
 * Responsibilities:
 *   1. Generates 2D Rounded-Capsule SDF displacement PNG maps for real optical
 *      rim refraction & chromatic dispersion via SVG <feImage> + <feDisplacementMap>.
 *   2. Attaches viscous cursor micro-tilt & specular flare onto glass docks.
 *   3. Drives buttery 60/120fps damped harmonic springs for both desktop #navPill
 *      and mobile #camPill + #mobileCamScroller (edge-clamped on HOME/CONTACT).
 *   4. Samples underlying surface luminance on scroll & carousel steps to flip
 *      overlapping nav item text dynamically for high readability.
 */

import { sampleSurfaceLuminance } from "../utils/color.util.js";
import { qsa, stepHarmonicSpring } from "../utils/dom.util.js";

function generateSdfCapsuleMaps() {
  function buildMapDataUrl(w, h, bevelPx) {
    const cv = document.createElement("canvas");
    cv.width = w;
    cv.height = h;
    const ctx = cv.getContext("2d");
    const img = ctx.createImageData(w, h);
    const data = img.data;
    const halfW = w * 0.5;
    const halfH = h * 0.5;
    const radius = halfH;
    const coreW = Math.max(0, halfW - radius);

    for (let py = 0; py < h; py++) {
      for (let px = 0; px < w; px++) {
        const x = px + 0.5 - halfW;
        const y = py + 0.5 - halfH;
        const cx = Math.max(-coreW, Math.min(coreW, x));
        const rx = x - cx;
        const ry = y;
        const dist = Math.hypot(rx, ry);
        const inside = radius - dist;
        let dx = 0;
        let dy = 0;

        if (inside >= 0 && inside < bevelPx && dist > 0.0001) {
          const nx = rx / dist;
          const ny = ry / dist;
          const t = 1 - inside / bevelPx;
          const mag = t * t * Math.sqrt(Math.max(0, 1 - (1 - t) * 0.42));
          dx = -nx * mag;
          dy = -ny * mag;
        }
        const i = (py * w + px) * 4;
        data[i] = Math.max(0, Math.min(255, Math.round(128 + dx * 124)));
        data[i + 1] = Math.max(0, Math.min(255, Math.round(128 + dy * 124)));
        data[i + 2] = 128;
        data[i + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    return cv.toDataURL("image/png");
  }

  const XLINK = "http://www.w3.org/1999/xlink";
  [
    ["lgDispTop", 720, 46, 15],
    ["lgDispBot", 286, 42, 14],
    ["lgDispFab", 40, 40, 13]
  ].forEach(([id, w, h, bevel]) => {
    const node = document.getElementById(id);
    if (!node) return;
    const url = buildMapDataUrl(w, h, bevel);
    node.setAttribute("href", url);
    node.setAttributeNS(XLINK, "xlink:href", url);
  });
}

function attachFluidPointerPhysics(barEl) {
  if (!barEl) return;
  let tx = 0.5, ty = 0.5, cx = 0.5, cy = 0.5;
  let hover = 0, curHover = 0;
  let rafId = null;

  function tick() {
    cx += (tx - cx) * 0.16;
    cy += (ty - cy) * 0.16;
    curHover += (hover - curHover) * 0.14;
    const rect = barEl.getBoundingClientRect();
    barEl.style.setProperty("--nav-mx", `${(cx * rect.width).toFixed(1)}px`);
    barEl.style.setProperty("--nav-my", `${(cy * rect.height).toFixed(1)}px`);

    const dx = (cx - 0.5) * curHover;
    const dy = (cy - 0.5) * curHover;
    const sx = 1 + Math.abs(dx) * 0.016 * curHover;
    const sy = 1 + Math.abs(dy) * 0.022 * curHover;

    barEl.style.transform = curHover > 0.004
      ? `perspective(720px) rotateX(${(-dy * 2.2).toFixed(2)}deg) rotateY(${(dx * 2.2).toFixed(2)}deg) scale(${sx.toFixed(4)}, ${sy.toFixed(4)})`
      : "";

    if (Math.abs(tx - cx) > 0.002 || Math.abs(ty - cy) > 0.002 || Math.abs(hover - curHover) > 0.004) {
      rafId = requestAnimationFrame(tick);
    } else {
      rafId = null;
    }
  }

  barEl.addEventListener("pointermove", e => {
    const r = barEl.getBoundingClientRect();
    if (!r.width || !r.height) return;
    tx = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
    ty = Math.max(0, Math.min(1, (e.clientY - r.top) / r.height));
    hover = 1;
    if (!rafId) rafId = requestAnimationFrame(tick);
  });
  barEl.addEventListener("pointerleave", () => {
    hover = 0;
    tx = 0.5;
    ty = 0.5;
    if (!rafId) rafId = requestAnimationFrame(tick);
  });
}

export function initLiquidNavigation() {
  generateSdfCapsuleMaps();

  const rootEl = document.documentElement;
  const topNav = document.getElementById("topNav");
  const navPill = document.getElementById("navPill");
  const navBrandEl = topNav?.querySelector(".nav-brand");
  const navLinks = qsa(".nav-link");
  const mobileCamDock = document.getElementById("mobileCamDock");
  const mobileBrandPill = document.querySelector(".mobile-brand-pill");
  const camModes = qsa(".cam-mode");
  const camScroller = document.getElementById("mobileCamScroller");
  const camPill = document.getElementById("camPill");
  const railDots = qsa(".rail-dot");
  const trackedSections = qsa("[data-track]");
  const themeToggle = document.getElementById("themeToggle");
  const goTopBtn = document.getElementById("goTopBtn");
  const worldPortalBtn = document.getElementById("worldPortalBtn");

  attachFluidPointerPhysics(topNav);
  attachFluidPointerPhysics(mobileCamDock);

  const navSpring = { x: 0, vx: 0, w: 0, vw: 0, tx: 0, tw: 0, init: false };
  const camSpring = { x: 0, vx: 0, w: 90, vw: 0, sl: 0, vsl: 0, tx: 0, tw: 90, tsl: 0, init: false };
  let springRaf = null;
  let lastSpringTs = 0;
  let scrollLockId = "";
  let scrollLockUntil = 0;
  let camManualPauseUntil = 0;
  let lastSyncedId = "";
  let contrastRaf = null;

  function updateDockEdgeMask() {
    if (!mobileCamDock || !camScroller) return;
    const maxScroll = Math.max(0, camScroller.scrollWidth - camScroller.clientWidth);
    const sl = camScroller.scrollLeft;
    const leftRatio = maxScroll > 0 ? Math.min(1, Math.max(0, sl / 36)) : 0;
    const rightRatio = maxScroll > 0 ? Math.min(1, Math.max(0, (maxScroll - sl) / 36)) : 0;
    mobileCamDock.style.setProperty("--dock-fade-l", `${(leftRatio * 13).toFixed(2)}%`);
    mobileCamDock.style.setProperty("--dock-fade-r", `${(100 - rightRatio * 13).toFixed(2)}%`);
  }

  function syncDynamicNavContrast() {
    contrastRaf = null;
    const isDarkTheme = rootEl.getAttribute("data-theme") === "dark";

    if (topNav && topNav.offsetParent !== null) {
      const items = navBrandEl ? [navBrandEl, ...navLinks] : navLinks;
      let sum = 0;
      let cnt = 0;
      items.forEach(item => {
        const r = item.getBoundingClientRect();
        if (r.width <= 0 || r.height <= 0) return;
        const luma = sampleSurfaceLuminance(r.left + r.width * 0.5, r.top + r.height * 0.5, isDarkTheme);
        item.setAttribute("data-item-tone", luma < 0.48 ? "dark" : "light");
        sum += luma;
        cnt++;
      });
      const avg = cnt ? sum / cnt : (isDarkTheme ? 0.1 : 0.9);
      topNav.setAttribute("data-tone", avg < 0.48 ? "dark" : "light");
    }

    if (mobileCamDock && mobileCamDock.offsetParent !== null) {
      const dockRect = mobileCamDock.getBoundingClientRect();
      let sum = 0;
      let cnt = 0;
      camModes.forEach(mode => {
        const r = mode.getBoundingClientRect();
        const cx = r.left + r.width * 0.5;
        if (r.width <= 0 || cx < dockRect.left - 8 || cx > dockRect.right + 8) {
          mode.removeAttribute("data-item-tone");
          return;
        }
        const luma = sampleSurfaceLuminance(cx, dockRect.top + dockRect.height * 0.5, isDarkTheme);
        mode.setAttribute("data-item-tone", luma < 0.48 ? "dark" : "light");
        sum += luma;
        cnt++;
      });
      const dockLuma = cnt
        ? sum / cnt
        : sampleSurfaceLuminance(dockRect.left + dockRect.width * 0.5, dockRect.top + dockRect.height * 0.5, isDarkTheme);
      mobileCamDock.setAttribute("data-tone", dockLuma < 0.48 ? "dark" : "light");
    }

    if (mobileBrandPill && mobileBrandPill.offsetParent !== null) {
      const r = mobileBrandPill.getBoundingClientRect();
      const tone = sampleSurfaceLuminance(r.left + r.width * 0.5, r.top + r.height * 0.5, isDarkTheme) < 0.48 ? "dark" : "light";
      mobileBrandPill.setAttribute("data-tone", tone);
      mobileBrandPill.setAttribute("data-item-tone", tone);
    }

    [themeToggle, goTopBtn, worldPortalBtn].forEach(btn => {
      if (!btn) return;
      const r = btn.getBoundingClientRect();
      if (r.width <= 0) return;
      const luma = sampleSurfaceLuminance(r.left + r.width * 0.5, r.top + r.height * 0.5, isDarkTheme);
      btn.setAttribute("data-tone", luma < 0.48 ? "dark" : "light");
    });
  }

  function scheduleContrastSync() {
    if (!contrastRaf) contrastRaf = requestAnimationFrame(syncDynamicNavContrast);
  }

  function stepSprings(ts) {
    if (!lastSpringTs) lastSpringTs = ts;
    const dt = Math.min(0.032, Math.max(0.004, (ts - lastSpringTs) / 1000));
    lastSpringTs = ts;
    let active = false;

    if (navSpring.init && navPill) {
      const rx = stepHarmonicSpring(navSpring.x, navSpring.vx, navSpring.tx, dt);
      const rw = stepHarmonicSpring(navSpring.w, navSpring.vw, navSpring.tw, dt);
      navSpring.x = rx.value;
      navSpring.vx = rx.velocity;
      navSpring.w = rw.value;
      navSpring.vw = rw.velocity;

      const stretchX = rx.settled ? 1 : 1 + Math.min(0.08, Math.abs(navSpring.vx) * 0.00011);
      const stretchY = 1 / Math.sqrt(stretchX);
      navPill.style.width = `${navSpring.w.toFixed(2)}px`;
      navPill.style.transform = `translate3d(${navSpring.x.toFixed(2)}px, 0, 0) scale(${stretchX.toFixed(4)}, ${stretchY.toFixed(4)})`;
      if (!rx.settled || !rw.settled) active = true;
    }

    if (camSpring.init && camPill && camScroller && window.innerWidth <= 900) {
      const cx = stepHarmonicSpring(camSpring.x, camSpring.vx, camSpring.tx, dt);
      const cw = stepHarmonicSpring(camSpring.w, camSpring.vw, camSpring.tw, dt);
      camSpring.x = cx.value;
      camSpring.vx = cx.velocity;
      camSpring.w = cw.value;
      camSpring.vw = cw.velocity;

      const stretchX = cx.settled ? 1 : 1 + Math.min(0.08, Math.abs(camSpring.vx) * 0.00011);
      const stretchY = 1 / Math.sqrt(stretchX);
      camPill.style.width = `${camSpring.w.toFixed(2)}px`;
      camPill.style.transform = `translate3d(${camSpring.x.toFixed(2)}px, 0, 0) scale(${stretchX.toFixed(4)}, ${stretchY.toFixed(4)})`;

      let scrollSettled = true;
      if (performance.now() > camManualPauseUntil) {
        const rs = stepHarmonicSpring(camSpring.sl, camSpring.vsl, camSpring.tsl, dt);
        camSpring.sl = rs.value;
        camSpring.vsl = rs.velocity;
        camScroller.scrollLeft = camSpring.sl;
        scrollSettled = rs.settled;
      } else {
        camSpring.sl = camScroller.scrollLeft;
        camSpring.vsl = 0;
      }
      updateDockEdgeMask();
      scheduleContrastSync();
      if (!cx.settled || !cw.settled || !scrollSettled) active = true;
    }

    if (active) {
      springRaf = requestAnimationFrame(stepSprings);
    } else {
      springRaf = null;
      lastSpringTs = 0;
    }
  }

  function startSprings() {
    if (!springRaf) {
      lastSpringTs = 0;
      springRaf = requestAnimationFrame(stepSprings);
    }
  }

  function moveNavPill(activeLink, immediate = false) {
    if (!activeLink || !navPill || activeLink.offsetWidth === 0) {
      navSpring.init = false;
      return;
    }
    navSpring.tx = activeLink.offsetLeft;
    navSpring.tw = activeLink.offsetWidth;
    if (!navSpring.init || immediate) {
      navSpring.x = navSpring.tx;
      navSpring.w = navSpring.tw;
      navSpring.vx = 0;
      navSpring.vw = 0;
      navSpring.init = true;
      navPill.style.width = `${navSpring.w}px`;
      navPill.style.transform = `translate3d(${navSpring.x}px, 0, 0)`;
    } else {
      startSprings();
    }
  }

  function moveCamPill(activeMode, immediate = false) {
    if (!activeMode || !camScroller || !camPill || camScroller.clientWidth === 0) {
      camSpring.init = false;
      return;
    }
    const maxScroll = Math.max(0, camScroller.scrollWidth - camScroller.clientWidth);
    const raw = activeMode.offsetLeft + activeMode.offsetWidth * 0.5 - camScroller.clientWidth * 0.5;
    const clamped = Math.max(0, Math.min(maxScroll, raw));

    camSpring.tx = activeMode.offsetLeft;
    camSpring.tw = activeMode.offsetWidth;
    camSpring.tsl = clamped;

    if (!camSpring.init || immediate) {
      camSpring.x = camSpring.tx;
      camSpring.w = camSpring.tw;
      camSpring.sl = camSpring.tsl;
      camSpring.vx = 0;
      camSpring.vw = 0;
      camSpring.vsl = 0;
      camSpring.init = true;
      camPill.style.width = `${camSpring.w}px`;
      camPill.style.transform = `translate3d(${camSpring.x}px, 0, 0)`;
      camScroller.scrollLeft = camSpring.sl;
      updateDockEdgeMask();
    } else {
      camManualPauseUntil = 0;
      startSprings();
    }
  }

  function setActiveSectionNav(targetId, immediate = false) {
    railDots.forEach(d => d.classList.toggle("active", d.dataset.sec === targetId));
    navLinks.forEach(n => {
      const match = n.getAttribute("href") === `#${targetId}`;
      n.classList.toggle("active", match);
      if (match) moveNavPill(n, immediate);
    });
    camModes.forEach(m => {
      const match = m.dataset.sec === targetId;
      m.classList.toggle("active", match);
      if (match) moveCamPill(m, immediate);
    });
  }

  [...navLinks, ...camModes, ...railDots].forEach(link => {
    link.addEventListener("click", () => {
      const targetId = link.dataset.sec || (link.getAttribute("href") || "").replace(/^#/, "");
      if (!targetId) return;
      scrollLockId = targetId;
      scrollLockUntil = performance.now() + 920;
      setActiveSectionNav(targetId, false);
    });
  });

  const clearScrollLock = () => {
    if (scrollLockUntil && performance.now() < scrollLockUntil) {
      scrollLockId = "";
      scrollLockUntil = 0;
    }
  };
  window.addEventListener("wheel", clearScrollLock, { passive: true });
  window.addEventListener("touchmove", clearScrollLock, { passive: true });

  camScroller?.addEventListener("pointerdown", () => {
    camManualPauseUntil = performance.now() + 1200;
  }, { passive: true });
  camScroller?.addEventListener("scroll", () => {
    if (performance.now() <= camManualPauseUntil) updateDockEdgeMask();
    scheduleContrastSync();
  }, { passive: true });

  function syncScrollSpy() {
    const triggerY = window.innerHeight * 0.36;
    let currentId = trackedSections[0]?.dataset.track || "hero";
    for (const sec of trackedSections) {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= triggerY && rect.bottom > 120) {
        currentId = sec.dataset.track;
      }
    }
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
      currentId = trackedSections[trackedSections.length - 1].dataset.track;
    }

    if (scrollLockId && performance.now() < scrollLockUntil) {
      if (currentId !== scrollLockId) return;
      scrollLockId = "";
      scrollLockUntil = 0;
    }
    if (currentId !== lastSyncedId) {
      lastSyncedId = currentId;
      setActiveSectionNav(currentId, !navSpring.init);
    }
  }

  window.addEventListener("scroll", () => {
    syncScrollSpy();
    scheduleContrastSync();
  }, { passive: true });
  window.addEventListener("resize", () => {
    setActiveSectionNav(lastSyncedId || "hero", true);
    scheduleContrastSync();
  });

  requestAnimationFrame(() => {
    syncScrollSpy();
    scheduleContrastSync();
  });

  return { scheduleContrastSync };
}
