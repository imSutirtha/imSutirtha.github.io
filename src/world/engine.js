/**
 * ============================================================================
 * 2D PIXEL-ART CANVAS RENDERER, INPUT ROUTER & Y-SORTED WORLD ENGINE
 * ============================================================================
 * Renders the Dusk-Pastel Island using crisp integer-nearest pixel sprites,
 * dynamic ambient fireflies & lantern light, keyboard/touch/BFS-click movement,
 * NPC proximity contact banter, and landmark prompts.
 */

import {
  buildIslandGrid,
  EASTER_EGGS,
  findTilePath,
  LANDMARKS,
  MAILBOX_SPOT,
  MAP_COLS,
  MAP_ROWS,
  TILE_SIZE,
  TILE_TYPE,
  WORLD_H,
  WORLD_W
} from "./mapData.js";
import { WorldEntities } from "./entities.js";
import { worldSound } from "./audio.js";

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

export class WorldEngine {
  constructor(canvas, modals, uiCallbacks) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.modals = modals;
    this.ui = uiCallbacks;

    const { grid, blocked, props } = buildIslandGrid();
    this.grid = grid;
    this.blocked = blocked;
    this.props = props;
    this.entities = new WorldEntities(blocked);

    this.keys = new Set();
    this.touchVec = { x: 0, y: 0 };
    this.cam = { x: 0, y: 0 };
    this.lastTime = 0;
    this.clock = 0;
    this.activeTarget = null;
    this.fireflies = Array.from({ length: 28 }, () => ({
      x: (3 + Math.random() * (MAP_COLS - 6)) * TILE_SIZE,
      y: (3 + Math.random() * (MAP_ROWS - 6)) * TILE_SIZE,
      phase: Math.random() * Math.PI * 2,
      speed: 0.7 + Math.random() * 0.9
    }));
  }

  getZoom() {
    const w = window.innerWidth;
    if (w <= 480) return 1.45;
    if (w <= 960) return 1.7;
    return 2.0;
  }

  async init() {
    const [charSheet, charMeta, envSheet, envMeta] = await Promise.all([
      loadImage("../assets/world/characters.png"),
      fetch("../assets/world/characters.json").then(r => r.json()),
      loadImage("../assets/world/environment.png"),
      fetch("../assets/world/environment.json").then(r => r.json())
    ]);
    this.charSheet = charSheet;
    this.charMeta = charMeta;
    this.envSheet = envSheet;
    this.envMeta = envMeta;

    this.resizeCanvas();
    this.bindInputs();
    this.lastTime = performance.now();
    requestAnimationFrame(t => this.frame(t));
  }

  resizeCanvas() {
    const rect = this.canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.viewW = Math.max(300, Math.round(rect.width));
    this.viewH = Math.max(240, Math.round(rect.height));
    this.canvas.width = Math.round(this.viewW * dpr);
    this.canvas.height = Math.round(this.viewH * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.ctx.imageSmoothingEnabled = false;
  }

  bindInputs() {
    window.addEventListener("resize", () => this.resizeCanvas());

    window.addEventListener("keydown", e => {
      if (e.key === "Escape") {
        this.modals.close();
        this.ui.hideNpcDialog?.();
        return;
      }
      if (this.modals.isOpen()) return;

      const lower = e.key.toLowerCase();
      if (["arrowup", "arrowdown", "arrowleft", "arrowright", " "].includes(lower)) {
        e.preventDefault();
      }
      this.keys.add(lower);

      if (lower === "r") {
        const riding = this.entities.toggleRide();
        this.ui.onModeChange?.(riding);
      } else if (lower === "p") {
        const res = this.entities.patCompanions();
        this.ui.flashTip?.(
          res?.dancing
            ? "Coco & Dodo are dancing around you! ♪"
            : `Coco & Dodo loved that! (${res?.patCount ?? 1}/${res?.needed ?? 3} to Dance)`
        );
      } else if (lower === "enter" || lower === " ") {
        this.interactCurrent();
      }
    });

    window.addEventListener("keyup", e => {
      this.keys.delete(e.key.toLowerCase());
    });

    window.addEventListener("blur", () => this.keys.clear());

    this.canvas.addEventListener("pointerdown", e => {
      if (this.modals.isOpen()) return;
      const rect = this.canvas.getBoundingClientRect();
      const zoom = this.getZoom();
      const wx = (e.clientX - rect.left) / zoom + this.cam.x;
      const wy = (e.clientY - rect.top) / zoom + this.cam.y;
      const tx = Math.floor(wx / TILE_SIZE);
      const ty = Math.floor(wy / TILE_SIZE);
      const sx = Math.floor(this.entities.player.x / TILE_SIZE);
      const sy = Math.floor(this.entities.player.y / TILE_SIZE);

      // Direct tap inside nearby landmark doorway or mailbox triggers path right beside it
      if (tx === MAILBOX_SPOT.x && ty === MAILBOX_SPOT.y) {
        const path = findTilePath(this.blocked, sx, sy, MAILBOX_SPOT.x + 1, MAILBOX_SPOT.y);
        this.entities.setPath(path);
        return;
      }
      const tappedLM = LANDMARKS.find(l => tx >= l.x && tx < l.x + 4 && ty >= l.y && ty < l.y + 3);
      if (tappedLM) {
        const path = findTilePath(this.blocked, sx, sy, tappedLM.doorX, tappedLM.doorY);
        this.entities.setPath(path);
        return;
      }
      const path = findTilePath(this.blocked, sx, sy, tx, ty);
      this.entities.setPath(path);
    });
  }

  setTouchDirection(dx, dy) {
    this.touchVec.x = dx;
    this.touchVec.y = dy;
  }

  warpToLandmark(landmarkId) {
    const lm = LANDMARKS.find(l => l.id === landmarkId);
    if (!lm) return;
    this.entities.teleportNear(lm.doorX, lm.doorY);
    this.ui.hideNpcDialog?.();
    this.modals.openLandmark(lm.id, this.ui.onExitWorld);
  }

  toggleRide() {
    const riding = this.entities.toggleRide();
    this.ui.onModeChange?.(riding);
  }

  patPets() {
    return this.entities.patCompanions();
  }

  interactCurrent() {
    if (!this.activeTarget) return;
    if (this.activeTarget.kind === "landmark") {
      this.modals.openLandmark(this.activeTarget.ref.id, this.ui.onExitWorld);
    } else if (this.activeTarget.kind === "mailbox") {
      this.modals.openMailbox();
    } else if (this.activeTarget.kind === "egg") {
      this.modals.openEasterEgg(this.activeTarget.ref);
    } else if (this.activeTarget.kind === "pier") {
      this.ui.onExitWorld?.();
    }
  }

  readInputVector() {
    if (this.modals.isOpen()) return { x: 0, y: 0 };
    let x = this.touchVec.x;
    let y = this.touchVec.y;
    if (this.keys.has("arrowleft") || this.keys.has("a")) x -= 1;
    if (this.keys.has("arrowright") || this.keys.has("d")) x += 1;
    if (this.keys.has("arrowup") || this.keys.has("w")) y -= 1;
    if (this.keys.has("arrowdown") || this.keys.has("s")) y += 1;
    return { x: Math.max(-1, Math.min(1, x)), y: Math.max(-1, Math.min(1, y)) };
  }

  checkProximity() {
    const { x, y } = this.entities.player;
    let found = null;

    for (const lm of LANDMARKS) {
      const dx = (lm.doorX * TILE_SIZE + 16) - x;
      const dy = (lm.doorY * TILE_SIZE + 16) - y;
      if (Math.hypot(dx, dy) <= 50) {
        found = { kind: "landmark", ref: lm, label: `Enter ${lm.title}` };
        break;
      }
    }

    if (!found) {
      const mdx = (MAILBOX_SPOT.x * TILE_SIZE + 16) - x;
      const mdy = (MAILBOX_SPOT.y * TILE_SIZE + 16) - y;
      if (Math.hypot(mdx, mdy) <= 46) {
        found = { kind: "mailbox", ref: MAILBOX_SPOT, label: "Open Mailbox · Get In Touch" };
      }
    }

    if (!found) {
      for (const egg of EASTER_EGGS) {
        const dx = (egg.x * TILE_SIZE + 16) - x;
        const dy = (egg.y * TILE_SIZE + 16) - y;
        if (Math.hypot(dx, dy) <= 44) {
          found = { kind: "egg", ref: egg, label: `Inspect ${egg.label}` };
          break;
        }
      }
    }

    if (!found && y >= 27 * TILE_SIZE) {
      found = { kind: "pier", ref: null, label: "Return to Portfolio" };
    }

    this.activeTarget = found;
    this.ui.onPromptChange?.(found);

    const contactedNpc = this.entities.findTriggeredNPC();
    if (contactedNpc && !this.modals.isOpen()) {
      const topicObj = this.entities.nextTopic();
      worldSound.playChime();
      this.ui.showNpcDialog?.(contactedNpc, topicObj);
    }
  }

  frame(now) {
    const dt = Math.min(0.05, Math.max(0.001, (now - this.lastTime) / 1000));
    this.lastTime = now;
    this.clock += dt;

    this.entities.update(dt, this.readInputVector());
    this.checkProximity();
    this.updateCamera();
    this.render();

    requestAnimationFrame(t => this.frame(t));
  }

  updateCamera() {
    const zoom = this.getZoom();
    const worldSpanX = this.viewW / zoom;
    const worldSpanY = this.viewH / zoom;
    const targetX = this.entities.player.x - worldSpanX / 2;
    const targetY = this.entities.player.y - worldSpanY / 2;
    this.cam.x = Math.max(0, Math.min(Math.max(0, WORLD_W - worldSpanX), targetX));
    this.cam.y = Math.max(0, Math.min(Math.max(0, WORLD_H - worldSpanY), targetY));
  }

  drawEnv(key, wx, wy, w, h) {
    const rect = this.envMeta[key];
    if (!rect) return;
    const [sx, sy, sw, sh] = rect;
    this.ctx.drawImage(this.envSheet, sx, sy, sw, sh, Math.round(wx), Math.round(wy), w || sw, h || sh);
  }

  drawChar(spriteName, dir, frameIdx, centerX, footY) {
    const spec = this.charMeta[spriteName];
    if (!spec) return;
    const list = spec.frames[dir] || spec.frames.down;
    const [sx, sy] = list[frameIdx % list.length];
    const dx = Math.round(centerX - spec.w / 2);
    const dy = Math.round(footY - spec.h + 4);
    this.ctx.drawImage(this.charSheet, sx, sy, spec.w, spec.h, dx, dy, spec.w, spec.h);
  }

  render() {
    const ctx = this.ctx;
    const zoom = this.getZoom();
    ctx.clearRect(0, 0, this.viewW, this.viewH);
    ctx.save();
    ctx.scale(zoom, zoom);
    ctx.translate(-Math.round(this.cam.x), -Math.round(this.cam.y));
    ctx.imageSmoothingEnabled = false;

    const waterKey = Math.floor(this.clock * 1.4) % 2 === 0 ? "water_0" : "water_1";
    const startCol = Math.max(0, Math.floor(this.cam.x / TILE_SIZE) - 1);
    const endCol = Math.min(MAP_COLS - 1, Math.ceil((this.cam.x + this.viewW / zoom) / TILE_SIZE) + 1);
    const startRow = Math.max(0, Math.floor(this.cam.y / TILE_SIZE) - 1);
    const endRow = Math.min(MAP_ROWS - 1, Math.ceil((this.cam.y + this.viewH / zoom) / TILE_SIZE) + 1);

    for (let y = startRow; y <= endRow; y++) {
      for (let x = startCol; x <= endCol; x++) {
        const t = this.grid[y][x];
        let key = "grass_0";
        if (t === TILE_TYPE.WATER) key = waterKey;
        else if (t === TILE_TYPE.FLOWER) key = "grass_1";
        else if (t === TILE_TYPE.PLAZA) key = "plaza";
        else if (t === TILE_TYPE.ROAD) key = "road";
        else if (t === TILE_TYPE.PIER) key = "pier";
        this.drawEnv(key, x * TILE_SIZE, y * TILE_SIZE, TILE_SIZE, TILE_SIZE);
      }
    }

    // Destination ripple marker for click-to-move clicks
    if (this.entities.pathQueue.length) {
      const dest = this.entities.pathQueue[this.entities.pathQueue.length - 1];
      ctx.save();
      ctx.strokeStyle = "rgba(165, 180, 252, 0.85)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(dest.x, dest.y + 4, 8 + Math.sin(this.clock * 7) * 2, 4, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Discovery spot subtle ground shimmer & floating ✦ beacon
    for (const egg of EASTER_EGGS) {
      const ex = egg.x * TILE_SIZE + 16;
      const ey = egg.y * TILE_SIZE + 16;
      const foundEgg = this.modals.stamps?.has(egg.id);
      const pulse = 0.45 + 0.4 * Math.sin(this.clock * 3.5 + egg.x);
      ctx.save();
      ctx.strokeStyle = foundEgg ? "rgba(52, 211, 153, 0.45)" : `rgba(250, 204, 21, ${pulse.toFixed(2)})`;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.ellipse(ex, ey + 5, 9, 4.5, 0, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = foundEgg ? "rgba(110, 231, 183, 0.75)" : "#fde047";
      ctx.font = "700 10px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("✦", ex, ey - 8 + Math.sin(this.clock * 3 + egg.y) * 2.5);
      ctx.restore();
    }

    // Y-Sorted Actors, Props & Landmark Buildings
    const renderList = [];

    for (const lm of LANDMARKS) {
      renderList.push({
        sortY: (lm.y + 3) * TILE_SIZE,
        draw: () => {
          const bx = lm.x * TILE_SIZE;
          const by = lm.y * TILE_SIZE - 16;
          this.drawEnv(lm.sprite, bx, by, 128, 112);
          ctx.fillStyle = "rgba(15, 23, 42, 0.72)";
          const labelW = lm.title.length * 5.6 + 16;
          const lx = bx + 64 - labelW / 2;
          ctx.beginPath();
          ctx.roundRect(lx, by - 16, labelW, 15, 7);
          ctx.fill();
          ctx.fillStyle = "#f8fafc";
          ctx.font = "700 8px Manrope, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText(lm.title, bx + 64, by - 5.5);
        }
      });
    }

    for (const p of this.props) {
      renderList.push({
        sortY: (p.y + 1) * TILE_SIZE,
        draw: () => {
          const px = p.x * TILE_SIZE;
          const py = p.y * TILE_SIZE + TILE_SIZE - p.h;
          if (p.glow) {
            const grad = ctx.createRadialGradient(px + 8, py + 12, 2, px + 8, py + 12, 34);
            grad.addColorStop(0, "rgba(253, 224, 71, 0.28)");
            grad.addColorStop(1, "rgba(253, 224, 71, 0)");
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(px + 8, py + 12, 34, 0, Math.PI * 2);
            ctx.fill();
          }
          this.drawEnv(p.sprite, px, py, p.w, p.h);
          if (p.steam) {
            const sy = (this.clock * 14) % 12;
            ctx.fillStyle = `rgba(248, 250, 252, ${(0.55 - sy / 22).toFixed(2)})`;
            ctx.beginPath();
            ctx.arc(px + 24 + Math.sin(this.clock * 4) * 2, py + 18 - sy, 2.2, 0, Math.PI * 2);
            ctx.fill();
          }
          if (p.pulse) {
            const pGlow = 0.22 + 0.18 * Math.sin(this.clock * 6);
            ctx.fillStyle = `rgba(56, 189, 248, ${pGlow.toFixed(2)})`;
            ctx.fillRect(px + 5, py + 11, 21, 4);
          }
          if (p.mailbox) {
            ctx.fillStyle = "rgba(79, 70, 229, 0.88)";
            ctx.beginPath();
            ctx.roundRect(px - 4, py - 14, 32, 12, 6);
            ctx.fill();
            ctx.fillStyle = "#ffffff";
            ctx.font = "700 7px Manrope, sans-serif";
            ctx.textAlign = "center";
            ctx.fillText("MAIL", px + 12, py - 5.5);
          }
        }
      });
    }

    if (!this.entities.player.riding) {
      const bp = this.entities.buddzParked;
      renderList.push({
        sortY: bp.y,
        draw: () => this.drawChar("buddz_parked", bp.dir, 0, bp.x, bp.y)
      });
    }

    for (const npc of this.entities.npcs) {
      renderList.push({
        sortY: npc.py,
        draw: () => {
          const f = Math.floor(npc.animPhase) % 2;
          const bob = f === 1 ? -1 : 0;
          this.drawChar(npc.sprite, npc.dir, f, npc.px, npc.py + bob);
          ctx.fillStyle = "rgba(15, 23, 42, 0.72)";
          const tag = `${npc.name} · ${npc.activity}`;
          const tw = tag.length * 4.5 + 12;
          ctx.beginPath();
          ctx.roundRect(npc.px - tw / 2, npc.py - 50, tw, 12, 6);
          ctx.fill();
          ctx.fillStyle = "#f8fafc";
          ctx.font = "600 7px Manrope, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText(tag, npc.px, npc.py - 41.5);
        }
      });
    }

    const pushPet = (pet, name) => {
      renderList.push({
        sortY: pet.y,
        draw: () => {
          const f = pet.patTimer > 0 ? 3 : (pet.phase > 0 ? Math.floor(pet.phase) % 3 : 0);
          const hop = pet.patTimer > 0 ? Math.abs(Math.sin(pet.patTimer * 12)) * 5 : 0;
          this.drawChar(name, pet.dir, f, pet.x, pet.y - hop);
        }
      });
    };
    pushPet(this.entities.coco, "coco");
    pushPet(this.entities.dodo, "dodo");

    const pl = this.entities.player;
    renderList.push({
      sortY: pl.y,
      draw: () => {
        if (pl.riding) {
          // Warm Buddz headlamp halo ahead of rider
          const offsets = { right: [28, -4], left: [-28, -4], up: [0, -28], down: [0, 22] };
          const [ox, oy] = offsets[pl.dir] || [0, 18];
          const hl = ctx.createRadialGradient(pl.x + ox, pl.y + oy, 3, pl.x + ox, pl.y + oy, 36);
          hl.addColorStop(0, "rgba(224, 242, 254, 0.34)");
          hl.addColorStop(1, "rgba(224, 242, 254, 0)");
          ctx.fillStyle = hl;
          ctx.beginPath();
          ctx.arc(pl.x + ox, pl.y + oy, 36, 0, Math.PI * 2);
          ctx.fill();
        }
        const sp = pl.riding ? "sutirtha_ride" : "sutirtha_walk";
        const mod = pl.riding ? 2 : 3;
        const f = pl.moving ? Math.floor(pl.animPhase) % mod : 0;
        this.drawChar(sp, pl.dir, f, pl.x, pl.y);
      }
    });

    renderList.sort((a, b) => a.sortY - b.sortY);
    for (const item of renderList) item.draw();

    // Floating pat hearts & dance music notes
    for (const h of this.entities.hearts) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, h.life));
      ctx.fillStyle = h.color || "#f43f5e";
      ctx.font = "700 11px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(h.glyph || "♥", h.x, h.y);
      ctx.restore();
    }

    // Soft Twilight Fireflies over Meadow
    for (const ff of this.fireflies) {
      const a = 0.25 + 0.55 * Math.abs(Math.sin(this.clock * ff.speed + ff.phase));
      ctx.fillStyle = `rgba(253, 230, 138, ${a.toFixed(2)})`;
      ctx.fillRect(Math.round(ff.x + Math.sin(this.clock + ff.phase) * 6), Math.round(ff.y + Math.cos(this.clock + ff.phase) * 4), 2, 2);
    }

    ctx.restore();
  }
}
