/**
 * ============================================================================
 * LITTLE WORLD ENTRYPOINT CONTROLLER
 * ============================================================================
 * Synchronizes Light/Dark glass palette with main portfolio, coordinates
 * Clash-of-Clans cloud open/exit curtains, wires mobile D-Pad, fast-travel
 * pills, Buddz Ride/Park toggle, Coco & Dodo pat celebration & NPC banter.
 */

import { WorldEngine } from "./engine.js";
import { WorldModalController } from "./worldModals.js";
import { worldSound } from "./audio.js";

const THEME_KEY = "sgm-theme";

function applyTheme(next) {
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem(THEME_KEY, next);
  const ico = document.getElementById("worldThemeIco");
  if (ico) ico.textContent = next === "dark" ? "light_mode" : "mode_night";
}

function exitToPortfolio(curtain, reducedMotion) {
  if (curtain) curtain.classList.add("closed");
  setTimeout(() => {
    window.location.href = "../index.html";
  }, reducedMotion ? 120 : 520);
}

async function bootWorld() {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  applyTheme(localStorage.getItem(THEME_KEY) || "light");

  const curtain = document.getElementById("worldCloudCurtain");
  const modePill = document.getElementById("worldModePill");
  const promptEl = document.getElementById("worldPrompt");
  const promptLabel = document.getElementById("worldPromptLabel");
  const npcBox = document.getElementById("npcDialog");
  const npcHead = document.getElementById("npcDialogTopic");
  const npcMeta = document.getElementById("npcDialogSpeaker");
  const npcLines = document.getElementById("npcDialogLines");

  let npcHideTimer = null;

  const modals = new WorldModalController();
  document.getElementById("landmarkModalBg")?.addEventListener("click", e => {
    if (e.target.id === "landmarkModalBg") modals.close();
  });

  const engine = new WorldEngine(document.getElementById("worldCanvas"), modals, {
    onModeChange(riding) {
      if (modePill) modePill.textContent = riding ? "Mode · Riding Buddz" : "Mode · Walking";
      document.querySelectorAll("[data-act='ride']").forEach(b => {
        const lbl = b.querySelector("span:last-child");
        if (lbl) lbl.textContent = riding ? "Park Buddz" : "Ride Buddz";
      });
    },
    onPromptChange(target) {
      if (!promptEl || !promptLabel) return;
      if (target) {
        promptLabel.textContent = target.label;
        promptEl.classList.add("show");
      } else {
        promptEl.classList.remove("show");
      }
    },
    showNpcDialog(npc, topicObj) {
      if (!npcBox) return;
      npcHead.textContent = topicObj.topic;
      npcMeta.textContent = `${npc.name} · ${npc.activity}`;
      npcLines.innerHTML = topicObj.lines.map(l => `<div>${l}</div>`).join("");
      npcBox.classList.add("open");
      clearTimeout(npcHideTimer);
      npcHideTimer = setTimeout(() => npcBox.classList.remove("open"), 7200);
    },
    hideNpcDialog() {
      npcBox?.classList.remove("open");
    },
    flashTip(msg) {
      if (!promptEl || !promptLabel) return;
      promptLabel.textContent = msg;
      promptEl.classList.add("show");
      setTimeout(() => {
        if (promptLabel.textContent === msg) promptEl.classList.remove("show");
      }, 1800);
    },
    onExitWorld() {
      exitToPortfolio(curtain, reducedMotion);
    }
  });

  await engine.init();

  // Part clouds smoothly once canvas and sprites are ready
  requestAnimationFrame(() => {
    setTimeout(() => curtain?.classList.remove("closed"), reducedMotion ? 80 : 260);
  });

  // Top Bar Actions
  document.getElementById("exitWorldBtn")?.addEventListener("click", () => exitToPortfolio(curtain, reducedMotion));

  document.getElementById("worldThemeBtn")?.addEventListener("click", () => {
    const cur = document.documentElement.getAttribute("data-theme") || "light";
    applyTheme(cur === "dark" ? "light" : "dark");
  });

  document.getElementById("worldSoundBtn")?.addEventListener("click", () => {
    const muted = worldSound.toggleMute();
    const ico = document.getElementById("worldSoundIco");
    if (ico) ico.textContent = muted ? "volume_off" : "volume_up";
  });

  document.getElementById("npcDialogClose")?.addEventListener("click", () => npcBox?.classList.remove("open"));
  promptEl?.addEventListener("click", () => engine.interactCurrent());

  // Warp pills & Desktop/Mobile action buttons
  document.querySelectorAll(".world-warp-btn").forEach(btn => {
    btn.addEventListener("click", () => engine.warpToLandmark(btn.dataset.landmark));
  });

  document.querySelectorAll("[data-act='ride']").forEach(btn => {
    btn.addEventListener("click", () => engine.toggleRide());
  });
  document.querySelectorAll("[data-act='pat']").forEach(btn => {
    btn.addEventListener("click", () => engine.patPets());
  });
  document.querySelectorAll("[data-act='use']").forEach(btn => {
    btn.addEventListener("click", () => engine.interactCurrent());
  });

  // Responsive D-Pad continuous hold listeners
  const activeDirs = new Set();
  const syncTouchVec = () => {
    let x = 0;
    let y = 0;
    if (activeDirs.has("left")) x -= 1;
    if (activeDirs.has("right")) x += 1;
    if (activeDirs.has("up")) y -= 1;
    if (activeDirs.has("down")) y += 1;
    engine.setTouchDirection(x, y);
  };

  document.querySelectorAll("[data-dir]").forEach(btn => {
    const dir = btn.dataset.dir;
    const start = e => {
      e.preventDefault();
      activeDirs.add(dir);
      syncTouchVec();
    };
    const end = e => {
      e.preventDefault();
      activeDirs.delete(dir);
      syncTouchVec();
    };
    btn.addEventListener("pointerdown", start);
    btn.addEventListener("pointerup", end);
    btn.addEventListener("pointercancel", end);
    btn.addEventListener("pointerleave", end);
  });
}

document.addEventListener("DOMContentLoaded", bootWorld);
