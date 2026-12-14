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

function generateWorldSdfMaps() {
  const buildMap = (w, h, bevelPx) => {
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
        const dist = Math.hypot(rx, y);
        const inside = radius - dist;
        let dx = 0;
        let dy = 0;
        if (inside >= 0 && inside < bevelPx && dist > 0.0001) {
          const t = 1 - inside / bevelPx;
          const mag = t * t * Math.sqrt(Math.max(0, 1 - (1 - t) * 0.42));
          dx = -(rx / dist) * mag;
          dy = -(y / dist) * mag;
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
  };

  const XLINK = "http://www.w3.org/1999/xlink";
  [
    ["lgDispWorldBar", 540, 42, 14],
    ["lgDispWorldPill", 180, 38, 12]
  ].forEach(([id, w, h, bevel]) => {
    const node = document.getElementById(id);
    if (!node) return;
    const url = buildMap(w, h, bevel);
    node.setAttribute("href", url);
    node.setAttributeNS(XLINK, "xlink:href", url);
  });
}

function attachWorldGlassSpecular() {
  document.querySelectorAll(".world-glass").forEach(el => {
    el.addEventListener("pointermove", e => {
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) return;
      el.style.setProperty("--lg-mx", `${(((e.clientX - r.left) / r.width) * 100).toFixed(1)}%`);
      el.style.setProperty("--lg-my", `${(((e.clientY - r.top) / r.height) * 100).toFixed(1)}%`);
    });
  });
}

async function bootWorld() {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  applyTheme(localStorage.getItem(THEME_KEY) || "light");
  generateWorldSdfMaps();
  attachWorldGlassSpecular();

  const curtain = document.getElementById("worldCloudCurtain");
  const modePill = document.getElementById("worldModePill");
  const promptEl = document.getElementById("worldPrompt");
  const promptLabel = document.getElementById("worldPromptLabel");
  const npcBox = document.getElementById("npcDialog");
  const npcHead = document.getElementById("npcDialogTopic");
  const npcMeta = document.getElementById("npcDialogSpeaker");
  const npcLines = document.getElementById("npcDialogLines");

  let npcHideTimer = null;
  let typeTimer = null;

  const stopTypewriter = () => {
    if (typeTimer) {
      clearTimeout(typeTimer);
      typeTimer = null;
    }
    if (npcHideTimer) {
      clearTimeout(npcHideTimer);
      npcHideTimer = null;
    }
  };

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
      stopTypewriter();
      npcHead.textContent = topicObj.topic;
      npcMeta.textContent = `${npc.name} · ${npc.activity}`;
      npcLines.innerHTML = "";
      npcBox.classList.add("open");

      const npcText = topicObj.lines?.[0] || "";
      const replyText = topicObj.lines?.[1] || "";

      const typeInto = (bubbleClass, senderName, text, speed, onDone) => {
        const bubble = document.createElement("div");
        bubble.className = `chat-bubble ${bubbleClass}`;
        const label = document.createElement("span");
        label.className = "chat-sender";
        label.textContent = senderName;
        const body = document.createElement("span");
        const caret = document.createElement("span");
        caret.className = "chat-caret";
        bubble.append(label, body, caret);
        npcLines.appendChild(bubble);

        if (reducedMotion) {
          body.textContent = text;
          caret.remove();
          onDone?.();
          return;
        }

        let i = 0;
        const step = () => {
          if (!npcBox.classList.contains("open")) {
            caret.remove();
            return;
          }
          i += 1;
          body.textContent = text.slice(0, i);
          if (i % 2 === 1) {
            worldSound.playTypeTick?.(bubbleClass === "sutirtha");
          }
          if (i < text.length) {
            typeTimer = setTimeout(step, speed);
          } else {
            caret.remove();
            onDone?.();
          }
        };
        typeTimer = setTimeout(step, 40);
      };

      // Turn 1: NPC speaks with typing effect -> Turn 2: Sutirtha replies with typing effect
      typeInto("npc", npc.name, npcText, 20, () => {
        typeTimer = setTimeout(() => {
          typeInto("sutirtha", "Sutirtha", replyText, 18, () => {
            npcHideTimer = setTimeout(() => npcBox.classList.remove("open"), 5200);
          });
        }, reducedMotion ? 40 : 280);
      });
    },
    hideNpcDialog() {
      stopTypewriter();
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

  document.getElementById("worldHelpBtn")?.addEventListener("click", () => modals.openControlsGuide());
  document.getElementById("stampCount")?.addEventListener("click", () => modals.openPassport());
  document.getElementById("worldHintClose")?.addEventListener("click", () => {
    const strip = document.getElementById("worldControlsStrip");
    if (strip) strip.style.display = "none";
  });

  document.getElementById("worldSoundBtn")?.addEventListener("click", () => {
    const muted = worldSound.toggleMute();
    const ico = document.getElementById("worldSoundIco");
    if (ico) ico.textContent = muted ? "volume_off" : "volume_up";
  });

  document.getElementById("npcDialogClose")?.addEventListener("click", () => {
    stopTypewriter();
    npcBox?.classList.remove("open");
  });
  promptEl?.addEventListener("click", () => engine.interactCurrent());

  // Warp pills & Mailbox shortcut + Desktop/Mobile action buttons
  document.querySelectorAll(".world-warp-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.landmark;
      if (id === "mailbox") {
        stopTypewriter();
        npcBox?.classList.remove("open");
        modals.openMailbox();
      } else {
        engine.warpToLandmark(id);
      }
    });
  });

  document.querySelectorAll("[data-act='ride']").forEach(btn => {
    btn.addEventListener("click", () => engine.toggleRide());
  });
  document.querySelectorAll("[data-act='pat']").forEach(btn => {
    btn.addEventListener("click", () => {
      const res = engine.patPets();
      if (res?.dancing) {
        promptLabel.textContent = "Coco & Dodo are dancing around you! ♪";
        promptEl?.classList.add("show");
        setTimeout(() => {
          if (promptLabel.textContent === "Coco & Dodo are dancing around you! ♪") promptEl?.classList.remove("show");
        }, 2600);
      } else if (res) {
        promptLabel.textContent = `Coco & Dodo loved that! (${res.patCount}/${res.needed} to Dance)`;
        promptEl?.classList.add("show");
        setTimeout(() => {
          if (promptLabel.textContent.includes("to Dance)")) promptEl?.classList.remove("show");
        }, 1600);
      }
    });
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
