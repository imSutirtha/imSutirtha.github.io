/**
 * ============================================================================
 * PROFESSIONAL EXPERIENCE MODULE
 * ============================================================================
 * Drives sticky scroll progression across engineering chapters and sequential
 * highlight animation within the active role card.
 */

import { SITE_CONFIG } from "../config/site.config.js";

export function initExperience() {
  const expTrack = document.getElementById("expTrack");
  const expBodyGrid = document.getElementById("expBodyGrid");
  const expStepDots = document.querySelectorAll("#expStepDots .exp-sdot");
  if (!expTrack || !expBodyGrid) return;

  const roles = SITE_CONFIG.roles;
  let activeRole = -1;
  let rowLoopTimer = null;
  let rowTimers = [];

  function startSequentialRowLoop() {
    clearInterval(rowLoopTimer);
    rowTimers.forEach(clearTimeout);
    rowTimers = [];

    const rows = Array.from(document.querySelectorAll("#expStoryList .exp-point"));
    if (!rows.length) return;

    rows.forEach((row, i) => {
      const timer = setTimeout(() => {
        row.classList.add("entered");
        if (i === 0) row.classList.add("spotlight");
      }, i * 190);
      rowTimers.push(timer);
    });

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cursor = 0;
    rowLoopTimer = setInterval(() => {
      cursor = (cursor + 1) % rows.length;
      rows.forEach((r, idx) => r.classList.toggle("spotlight", idx === cursor));
    }, 2200);
  }

  function renderRole(idx) {
    if (idx === activeRole || idx < 0 || idx >= roles.length) return;
    activeRole = idx;
    const ch = roles[idx];
    expBodyGrid.classList.add("switching");

    setTimeout(() => {
      document.getElementById("expRole").textContent = ch.role;
      document.getElementById("expOrg").textContent = ch.org;
      document.getElementById("expDuration").textContent = ch.duration;

      document.getElementById("expStoryList").innerHTML = ch.points
        .map(
          (pt, i) => `
            <div class="exp-point">
              <span class="exp-idx">0${i + 1}</span>
              <div>${pt}</div>
            </div>
          `
        )
        .join("");

      document.getElementById("expImpactPanel").innerHTML = `
        <div>
          <div class="exp-impact-label">Verified Scope</div>
          <div class="exp-metrics-grid" style="margin-top:10px;">
            ${ch.metrics.map(m => `<div class="exp-metric-box"><strong>${m.val}</strong><span>${m.lbl}</span></div>`).join("")}
          </div>
        </div>
        <div style="padding:14px 16px;border-radius:16px;background:var(--glass-inner);border:1px solid var(--hairline);font-size:0.87rem;line-height:1.58;color:var(--ink-2);">
          <div class="exp-impact-label" style="margin-bottom:6px;">Role Summary</div>
          ${ch.summary}
        </div>
        <div>
          <div class="exp-impact-label" style="margin-bottom:9px;">Core Stack &amp; Focus</div>
          <div class="exp-stack-pills">${ch.stack.map(s => `<span>${s}</span>`).join("")}</div>
        </div>
      `;

      expBodyGrid.classList.remove("switching");
      startSequentialRowLoop();
    }, 130);

    expStepDots.forEach((dot, i) => dot.classList.toggle("active", i === idx));
  }

  expStepDots.forEach(dot => {
    dot.addEventListener("click", () => renderRole(Number(dot.dataset.step)));
  });

  window.addEventListener(
    "scroll",
    () => {
      const rect = expTrack.getBoundingClientRect();
      const scrollable = expTrack.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;
      const progress = Math.max(0, Math.min(0.999, -rect.top / scrollable));
      renderRole(Math.floor(progress * roles.length));
    },
    { passive: true }
  );

  renderRole(0);
}
