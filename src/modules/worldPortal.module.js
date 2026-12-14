/**
 * ============================================================================
 * FLOATING "EXPLORE MY LITTLE WORLD" PORTAL & CLOUD TRANSITION MODULE
 * ============================================================================
 * Anchors the non-intrusive bottom-left Liquid Glass invitation button and
 * plays a soft pastel/twilight Clash-of-Clans–inspired cloud transition.
 * Opens a polished Coming Soon preview modal until /world/ (Stage 2) ships.
 */

import { SITE_CONFIG } from "../config/site.config.js";

export function initWorldPortal() {
  const btn = document.getElementById("worldPortalBtn");
  const curtain = document.getElementById("cloudCurtain");
  const teaserBg = document.getElementById("worldTeaserBg");
  const teaserClose = document.getElementById("worldTeaserClose");
  if (!btn || !curtain) return;

  const portalCfg = SITE_CONFIG.worldPortal || {};
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let busy = false;

  function openTeaser() {
    if (teaserBg) {
      teaserBg.classList.add("open");
      document.documentElement.classList.add("modal-open");
      document.body.classList.add("modal-open");
    }
  }

  function closeTeaser() {
    if (!teaserBg || !teaserBg.classList.contains("open")) return;
    teaserBg.classList.remove("open");
    document.documentElement.classList.remove("modal-open");
    document.body.classList.remove("modal-open");
  }

  btn.addEventListener("click", () => {
    if (busy) return;
    if (!portalCfg.placeholderMode && portalCfg.href) {
      busy = true;
      curtain.classList.add("active");
      setTimeout(() => {
        window.location.href = portalCfg.href;
      }, reducedMotion ? 120 : 480);
      return;
    }

    busy = true;
    curtain.classList.add("active");
    setTimeout(() => {
      openTeaser();
      requestAnimationFrame(() => {
        setTimeout(() => {
          curtain.classList.remove("active");
          busy = false;
        }, reducedMotion ? 80 : 280);
      });
    }, reducedMotion ? 80 : 420);
  });

  teaserClose?.addEventListener("click", closeTeaser);
  teaserBg?.addEventListener("click", e => {
    if (e.target === teaserBg) closeTeaser();
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") closeTeaser();
  });
}
