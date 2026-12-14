/**
 * ============================================================================
 * PRIVACY-CONSCIOUS VISITOR ANALYTICS MODULE (GOATCOUNTER + GIST CACHE)
 * ============================================================================
 * 1. Injects GoatCounter's cookieless tracking script when configured.
 * 2. Reads public cached Unique Visitors + Total Page Views from statsJsonUrl
 *    (updated cleanly by a scheduled GitHub Action with zero exposed tokens).
 * 3. Keeps the footer counter hidden if unconfigured or blocked (never fake counts).
 */

import { SITE_CONFIG } from "../config/site.config.js";

function formatNumber(n) {
  return Number(n).toLocaleString("en-IN");
}

export function initAnalytics() {
  const cfg = SITE_CONFIG.analytics;
  if (!cfg) return;

  if (cfg.goatcounterCode && !document.querySelector('script[data-goatcounter]')) {
    const s = document.createElement("script");
    s.async = true;
    s.src = "https://gc.zgo.at/count.js";
    s.setAttribute("data-goatcounter", `https://${cfg.goatcounterCode}.goatcounter.com/count`);
    document.head.appendChild(s);
  }

  const pill = document.getElementById("visitorStatsPill");
  const textEl = document.getElementById("visitorStatsText");
  if (!pill || !textEl || !cfg.statsJsonUrl) return;

  fetch(cfg.statsJsonUrl, { cache: "no-store" })
    .then(r => (r.ok ? r.json() : null))
    .then(data => {
      if (!data) return;
      const allTime = Number(data.allTimeVisitors ?? data.totalViews ?? 0);
      const last30d = Number(data.last30dVisitors ?? data.uniqueVisitors ?? 0);
      if (!Number.isFinite(allTime) || !Number.isFinite(last30d) || (allTime === 0 && last30d === 0)) return;
      textEl.textContent = `${formatNumber(allTime)} Visitors · ${formatNumber(last30d)} Last 30d`;
      pill.hidden = false;
    })
    .catch(() => {
      // Remain hidden cleanly if stats endpoint fails or is blocked by extensions
    });
}
