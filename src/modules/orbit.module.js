/**
 * ============================================================================
 * DUAL COUNTER-ROTATING TECHNOLOGY ORBIT & BEYOND-CODE HYDRATION MODULE
 * ============================================================================
 * Features:
 *   - 2 concentric circular rings (Inner clockwise Android/Mobile core; Outer
 *     counter-clockwise Backend/Cloud craft) rendered cleanly around avatarSrc
 *   - Mathematically equal spacing -> zero badge collisions at any screen size
 *   - Smooth cursor 3D parallax & tilt while keeping both rings rotating
 *   - Hover/focus tooltips + IntersectionObserver battery/CPU gating
 *   - Reduced-motion static radial fallback
 */

import { SITE_CONFIG } from "../config/site.config.js";
import { ensureTechSpriteLoaded, TECH_META } from "../utils/techIcons.util.js";

function renderOrbitBadge(item, ringKey) {
  const meta = TECH_META[item.key] || { label: item.label, symbol: "si-terminal", color: "#818cf8" };
  return `
    <button type="button" class="orbit-badge" data-ring="${ringKey}" data-label="${item.label}" aria-label="${item.label}" title="${item.label}">
      <svg viewBox="0 0 24 24" aria-hidden="true" style="color:${meta.color};fill:currentColor;">
        <use href="#${meta.symbol}"></use>
      </svg>
    </button>
  `;
}

export function initOrbitAndBeyond() {
  ensureTechSpriteLoaded();

  const stage = document.getElementById("orbitStage");
  const heroStage = document.querySelector(".hero-stage");
  const innerPlane = document.getElementById("orbitInnerPlane");
  const outerPlane = document.getElementById("orbitOuterPlane");
  const portraitCenter = document.getElementById("orbitPortraitCenter");
  const tooltip = document.getElementById("orbitTooltip");

  if (stage && innerPlane && outerPlane) {
    const innerItems = SITE_CONFIG.orbitSkills?.inner || [];
    const outerItems = SITE_CONFIG.orbitSkills?.outer || [];

    innerPlane.innerHTML =
      `<div class="orbit-ring-track inner" aria-hidden="true"></div>` +
      innerItems.map(it => renderOrbitBadge(it, "inner")).join("");
    outerPlane.innerHTML =
      `<div class="orbit-ring-track outer" aria-hidden="true"></div>` +
      outerItems.map(it => renderOrbitBadge(it, "outer")).join("");

    const innerBadges = Array.from(innerPlane.querySelectorAll(".orbit-badge"));
    const outerBadges = Array.from(outerPlane.querySelectorAll(".orbit-badge"));
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isTouch = window.matchMedia("(pointer: coarse)").matches;

    let angleInner = 0; // degrees (clockwise +)
    let angleOuter = 30; // offset start phase cleanly (counter-clockwise -)
    let innerSpeedMul = 1;
    let outerSpeedMul = 1;
    let targetPx = 0;
    let targetPy = 0;
    let curPx = 0;
    let curPy = 0;
    let isVisible = true;
    let rafId = null;
    let lastTs = 0;

    let sizeCache = stage.clientWidth || 356;
    if (window.ResizeObserver) {
      new ResizeObserver(() => {
        sizeCache = stage.clientWidth || 356;
        paintPositions();
      }).observe(stage);
    }

    function showTooltip(label) {
      if (!tooltip) return;
      tooltip.textContent = label;
      tooltip.classList.add("show");
    }
    function hideTooltip() {
      if (!tooltip) return;
      tooltip.classList.remove("show");
    }

    [...innerBadges, ...outerBadges].forEach(btn => {
      const ring = btn.dataset.ring;
      const enter = () => {
        if (ring === "inner") innerSpeedMul = 0.22;
        else outerSpeedMul = 0.22;
        showTooltip(btn.dataset.label || "");
      };
      const leave = () => {
        innerSpeedMul = 1;
        outerSpeedMul = 1;
        hideTooltip();
      };
      btn.addEventListener("pointerenter", enter);
      btn.addEventListener("pointerleave", leave);
      btn.addEventListener("focus", enter);
      btn.addEventListener("blur", leave);
      btn.addEventListener("click", () => showTooltip(btn.dataset.label || ""));
    });

    if (heroStage && !isTouch && !reducedMotion) {
      heroStage.addEventListener("pointermove", e => {
        const r = heroStage.getBoundingClientRect();
        if (!r.width || !r.height) return;
        targetPx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2));
        targetPy = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - 0.5) * 2));
      });
      heroStage.addEventListener("pointerleave", () => {
        targetPx = 0;
        targetPy = 0;
      });
    }

    function paintPositions() {
      const r1 = sizeCache * 0.322;
      const r2 = sizeCache * 0.444;

      if (!reducedMotion) {
        innerPlane.style.transform = `translate3d(${(-curPx * 5).toFixed(2)}px, ${(-curPy * 5).toFixed(2)}px, 0) rotateX(${(-curPy * 4.5).toFixed(2)}deg) rotateY(${(curPx * 4.5).toFixed(2)}deg)`;
        outerPlane.style.transform = `translate3d(${(curPx * 9).toFixed(2)}px, ${(curPy * 9).toFixed(2)}px, 0) rotateX(${(-curPy * 7).toFixed(2)}deg) rotateY(${(curPx * 7).toFixed(2)}deg)`;
        if (portraitCenter) {
          portraitCenter.style.transform = `rotateX(${(-curPy * 3).toFixed(2)}deg) rotateY(${(curPx * 3).toFixed(2)}deg)`;
        }
      }

      const n1 = innerBadges.length || 1;
      innerBadges.forEach((b, i) => {
        const deg = angleInner + (360 / n1) * i;
        const rad = (deg * Math.PI) / 180;
        const x = Math.cos(rad) * r1;
        const y = Math.sin(rad) * r1;
        b.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
      });

      const n2 = outerBadges.length || 1;
      outerBadges.forEach((b, i) => {
        const deg = angleOuter + (360 / n2) * i;
        const rad = (deg * Math.PI) / 180;
        const x = Math.cos(rad) * r2;
        const y = Math.sin(rad) * r2;
        b.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
      });
    }

    function loop(ts) {
      if (!isVisible || document.hidden || reducedMotion) {
        rafId = null;
        lastTs = 0;
        return;
      }
      if (!lastTs) lastTs = ts;
      const dt = Math.min(0.05, Math.max(0.004, (ts - lastTs) / 1000));
      lastTs = ts;

      angleInner = (angleInner + 14 * innerSpeedMul * dt) % 360;
      angleOuter = (angleOuter - 9.5 * outerSpeedMul * dt) % 360;

      curPx += (targetPx - curPx) * 0.08;
      curPy += (targetPy - curPy) * 0.08;

      paintPositions();
      rafId = requestAnimationFrame(loop);
    }

    function startOrbit() {
      paintPositions();
      if (!reducedMotion && !rafId && isVisible && !document.hidden) {
        lastTs = 0;
        rafId = requestAnimationFrame(loop);
      }
    }

    if (window.IntersectionObserver) {
      new IntersectionObserver(entries => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) startOrbit();
      }, { threshold: 0.05 }).observe(stage);
    }
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && isVisible) startOrbit();
    });

    startOrbit();
  }

  // Hydrate "Life Outside the Editor" Bento from single-source SITE_CONFIG.beyondCode
  const beyond = SITE_CONFIG.beyondCode;
  if (!beyond) return;
  const gBadge = document.getElementById("beyondGamingBadge");
  const gBanner = document.getElementById("beyondGamingBanner");
  const gLinks = document.getElementById("beyondGamingLinks");
  const gDesc = document.getElementById("beyondGamingDesc");
  if (gBadge && beyond.gaming?.badge) gBadge.textContent = beyond.gaming.badge;
  if (gBanner && beyond.gaming?.bannerSrc) gBanner.src = beyond.gaming.bannerSrc;
  if (gDesc && beyond.gaming) gDesc.textContent = beyond.gaming.desc;
  if (gLinks && beyond.gaming?.links) {
    gLinks.innerHTML = beyond.gaming.links
      .map(l => `<a class="c-chip" href="${l.url}" target="_blank" rel="noreferrer">${l.label} ↗</a>`)
      .join("");
  }
}
