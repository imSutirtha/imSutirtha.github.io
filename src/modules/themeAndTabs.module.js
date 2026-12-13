/**
 * ============================================================================
 * THEME, ACTIVE/AWAY TAB METADATA & GO-TO-TOP MODULE
 * ============================================================================
 * Coordinates:
 *   - Light (Pastel) / Dark (Obsidian) theme persistence
 *   - Dynamic auto-cropped circular portrait Favicons & visibilityState Titles
 *   - Scroll-threshold Go-To-Top button behavior
 */

import { SITE_CONFIG } from "../config/site.config.js";
import { createAvatarFavicons } from "../utils/favicon.util.js";

export function initThemeAndTabs(onThemeUpdated) {
  const rootEl = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");
  const goTopBtn = document.getElementById("goTopBtn");
  const faviconEl = document.getElementById("favicon");
  const metaDescEl = document.querySelector('meta[name="description"]');

  let favicons = { activeIcon: "", awayIcon: "" };

  function syncTabMetadata() {
    const isVisible = document.visibilityState === "visible";
    document.title = isVisible ? SITE_CONFIG.tabTitleActive : SITE_CONFIG.tabTitleAway;
    if (faviconEl && (favicons.activeIcon || favicons.awayIcon)) {
      faviconEl.href = isVisible ? favicons.activeIcon : favicons.awayIcon;
    }
    if (metaDescEl) {
      metaDescEl.setAttribute("content", isVisible ? SITE_CONFIG.tabDescActive : SITE_CONFIG.tabDescAway);
    }
  }

  createAvatarFavicons(SITE_CONFIG.avatarSrc, readyIcons => {
    favicons = readyIcons;
    syncTabMetadata();
  });

  document.addEventListener("visibilitychange", syncTabMetadata);
  window.addEventListener("focus", syncTabMetadata);
  window.addEventListener("pageshow", syncTabMetadata);
  syncTabMetadata();

  function applyTheme(theme) {
    rootEl.setAttribute("data-theme", theme);
    if (themeIcon) themeIcon.textContent = theme === "dark" ? "light_mode" : "mode_night";
    try {
      localStorage.setItem("sgm-theme", theme);
    } catch {
      // Safe fallback when storage is unavailable
    }
    if (onThemeUpdated) requestAnimationFrame(onThemeUpdated);
  }

  const savedTheme = (() => {
    try {
      return localStorage.getItem("sgm-theme");
    } catch {
      return null;
    }
  })();
  applyTheme(savedTheme || "light");

  themeToggle?.addEventListener("click", () => {
    const next = rootEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
  });

  function syncGoTopVisibility() {
    if (!goTopBtn) return;
    const threshold = Math.max(380, window.innerHeight * 0.55);
    goTopBtn.classList.toggle("visible", window.scrollY > threshold);
  }

  goTopBtn?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  window.addEventListener("scroll", syncGoTopVisibility, { passive: true });
  syncGoTopVisibility();
}
