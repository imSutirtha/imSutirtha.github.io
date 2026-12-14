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
import { stepHarmonicSpring } from "../utils/dom.util.js";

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

  // Interactive Kolkata IST & US/EU/APAC collaboration world-clock strip (harmonic spring)
  const tzToggleBtn = document.getElementById("tzToggleBtn");
  const tzChevIcon = document.getElementById("tzChevIcon");
  const tzPopover = document.getElementById("tzPopover");
  const tzPopoverInner = document.getElementById("tzPopoverInner");
  const tzLiveIst = document.getElementById("tzLiveIst");
  const tzSummaryText = document.getElementById("tzSummaryText");
  const tzClocksGrid = document.getElementById("tzClocksGrid");
  if (tzLiveIst && SITE_CONFIG.availability) {
    if (tzSummaryText) tzSummaryText.textContent = SITE_CONFIG.availability.timezoneSummary;
    const renderClocks = () => {
      const now = new Date();
      try {
        const istTime = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true
        }).format(now);
        tzLiveIst.textContent = `Kolkata · ${istTime} IST (UTC+5:30)`;
        if (tzClocksGrid) {
          tzClocksGrid.innerHTML = SITE_CONFIG.availability.worldClocks
            .map(c => {
              const t = new Intl.DateTimeFormat("en-GB", {
                timeZone: c.tz,
                hour: "2-digit",
                minute: "2-digit",
                hour12: true
              }).format(now);
              return `<div class="tz-clock-box"><strong>${t}</strong><span>${c.label}</span></div>`;
            })
            .join("");
        }
      } catch {
        // Fallback label already in markup
      }
    };
    renderClocks();
    setInterval(renderClocks, 30000);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let isOpen = false;
    let springH = 0;
    let velH = 0;
    let targetH = 0;
    let naturalH = 140;
    let tzRaf = null;
    let lastTs = 0;

    const applySpringFrame = h => {
      const progress = naturalH > 0 ? Math.max(0, Math.min(1, h / naturalH)) : 0;
      tzPopover.style.height = `${Math.max(0, h).toFixed(2)}px`;
      tzPopover.style.marginTop = `${(-6 * progress).toFixed(2)}px`;
      tzPopover.style.marginBottom = `${(18 * progress).toFixed(2)}px`;
      tzPopover.style.opacity = `${Math.min(1, progress * 1.12).toFixed(3)}`;
      tzPopover.style.transform = `translateY(${((1 - progress) * -6).toFixed(2)}px) scale(${(0.982 + 0.018 * progress).toFixed(4)})`;
    };

    const stepTzSpring = ts => {
      if (!lastTs) lastTs = ts;
      const dt = Math.min(0.032, Math.max(0.004, (ts - lastTs) / 1000));
      lastTs = ts;

      const res = stepHarmonicSpring(springH, velH, targetH, dt, 210, 25);
      springH = res.value;
      velH = res.velocity;
      applySpringFrame(springH);

      if (res.settled) {
        springH = targetH;
        velH = 0;
        tzRaf = null;
        lastTs = 0;
        if (isOpen) {
          tzPopover.style.height = "auto";
          tzPopover.style.marginTop = "-6px";
          tzPopover.style.marginBottom = "18px";
          tzPopover.style.opacity = "1";
          tzPopover.style.transform = "none";
        } else {
          tzPopover.setAttribute("hidden", "");
          tzPopover.style.height = "0px";
        }
        return;
      }
      tzRaf = requestAnimationFrame(stepTzSpring);
    };

    tzToggleBtn?.addEventListener("click", () => {
      if (!tzPopover) return;
      isOpen = !isOpen;
      tzToggleBtn.setAttribute("aria-expanded", String(isOpen));
      if (tzChevIcon) tzChevIcon.textContent = isOpen ? "keyboard_arrow_up" : "keyboard_arrow_down";

      if (isOpen) {
        tzPopover.removeAttribute("hidden");
        naturalH = tzPopoverInner?.offsetHeight || tzPopover.scrollHeight || 140;
        if (reducedMotion) {
          tzPopover.style.height = "auto";
          tzPopover.style.marginTop = "-6px";
          tzPopover.style.marginBottom = "18px";
          tzPopover.style.opacity = "1";
          tzPopover.style.transform = "none";
          return;
        }
        targetH = naturalH;
      } else {
        naturalH = tzPopoverInner?.offsetHeight || tzPopover.offsetHeight || naturalH;
        if (springH <= 0) springH = naturalH;
        if (reducedMotion) {
          tzPopover.setAttribute("hidden", "");
          return;
        }
        tzPopover.style.height = `${springH}px`;
        targetH = 0;
      }

      if (!tzRaf) {
        lastTs = 0;
        tzRaf = requestAnimationFrame(stepTzSpring);
      }
    });
  }
}
