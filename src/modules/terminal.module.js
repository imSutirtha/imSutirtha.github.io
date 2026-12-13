/**
 * ============================================================================
 * COMMAND LINE TECHNICAL STACK MODULE
 * ============================================================================
 * Renders the 3x duplicated horizontal looping pill belt and animates CLI
 * command typing + staggered rows across Android, Backend, Cloud, and Web/AI.
 */

import { SITE_CONFIG } from "../config/site.config.js";

export function initTerminal() {
  const termBody = document.getElementById("termBody");
  const termShell = document.getElementById("terminalShell");
  const termTabsViewport = document.getElementById("termTabsViewport");
  const termTabsContainer = document.getElementById("termTabs");
  const termStatusDot = document.getElementById("termAutoLabel");
  if (!termBody || !termShell || !termTabsViewport || !termTabsContainer) return;

  const { cliOrder, cliTabs, cliStacks } = SITE_CONFIG;
  const loopTabItems = [...cliTabs, ...cliTabs, ...cliTabs];
  termTabsContainer.innerHTML = loopTabItems
    .map((t, i) => `<button type="button" class="term-tab" data-stack="${t.key}" data-tidx="${i}">${t.label}</button>`)
    .join("");

  const termTabs = Array.from(termTabsContainer.querySelectorAll(".term-tab"));
  let cliIdx = 0;
  let activeTabSlot = cliTabs.length;
  let cliTimer = null;
  let cliCycleTimer = null;
  let tabSnapTimer = null;
  let cliPaused = false;

  function centerTabPill(slotIdx, smooth = true) {
    const target = termTabs[slotIdx];
    if (!target) return;
    const left = target.offsetLeft - termTabsViewport.clientWidth / 2 + target.offsetWidth / 2;
    termTabsViewport.scrollTo({ left, behavior: smooth ? "smooth" : "auto" });
  }

  function runTerminal(key, clickedSlot) {
    const spec = cliStacks[key];
    const baseIdx = cliOrder.indexOf(key);
    const middleSlot = cliTabs.length + baseIdx;
    clearTimeout(tabSnapTimer);

    let targetSlot = middleSlot;
    if (typeof clickedSlot === "number") {
      targetSlot = clickedSlot;
    } else if (baseIdx === 0 && activeTabSlot === cliTabs.length + cliOrder.length - 1) {
      targetSlot = cliTabs.length * 2;
    }

    activeTabSlot = targetSlot;
    termTabs.forEach((b, i) => b.classList.toggle("active", i === targetSlot));
    centerTabPill(targetSlot, true);

    if (targetSlot !== middleSlot) {
      tabSnapTimer = setTimeout(() => {
        activeTabSlot = middleSlot;
        termTabs.forEach((b, i) => b.classList.toggle("active", i === middleSlot));
        centerTabPill(middleSlot, false);
      }, 440);
    }

    clearInterval(cliTimer);
    termBody.innerHTML = `
      <div class="prompt-line">
        <span class="prompt-user">sutirtha@dev</span>
        <span style="color:var(--ink-3);">~</span>
        <span class="prompt-cmd" id="cliCmd"></span><span class="caret"></span>
      </div>
      <div id="cliOut"></div>
    `;
    const cmdEl = document.getElementById("cliCmd");
    const outEl = document.getElementById("cliOut");
    let pos = 0;
    cliTimer = setInterval(() => {
      pos += 1;
      cmdEl.textContent = spec.cmd.slice(0, pos);
      if (pos >= spec.cmd.length) {
        clearInterval(cliTimer);
        outEl.innerHTML = spec.rows
          .map(
            ([k, v], idx) => `
              <div class="term-row" style="animation-delay:${idx * 90}ms">
                <span class="term-k">${k}</span>
                <span class="term-v">${v}</span>
              </div>
            `
          )
          .join("");
      }
    }, 15);
  }

  function startAutoCycle() {
    clearInterval(cliCycleTimer);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    cliCycleTimer = setInterval(() => {
      if (cliPaused) return;
      cliIdx = (cliIdx + 1) % cliOrder.length;
      runTerminal(cliOrder[cliIdx]);
    }, 5200);
  }

  termTabs.forEach((btn, idx) => {
    btn.addEventListener("click", () => {
      cliIdx = cliOrder.indexOf(btn.dataset.stack);
      runTerminal(btn.dataset.stack, idx);
    });
  });

  termShell.addEventListener("pointerenter", () => {
    cliPaused = true;
    if (termStatusDot) termStatusDot.textContent = "❚❚ paused";
  });
  termShell.addEventListener("pointerleave", () => {
    cliPaused = false;
    if (termStatusDot) termStatusDot.textContent = "● live";
  });

  runTerminal("android");
  startAutoCycle();
}
