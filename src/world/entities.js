/**
 * ============================================================================
 * WORLD ENTITIES: SUTIRTHA (WALK / RIDE BUDDZ), COCO, DODO & TOWNSFOLK NPCs
 * ============================================================================
 * Manages movement, collision, breadcrumb trailing for Coco & Dodo, happy pat
 * hearts, autonomous NPC strolling, and 10 randomized conversation topics.
 */

import { MAP_COLS, MAP_ROWS, NPC_CAST, NPC_TOPICS, TILE_SIZE } from "./mapData.js";
import { worldSound } from "./audio.js";

const TOPIC_COOLDOWN = 20;
const TOPIC_HIST_KEY = "sgm-world-topic-history";

function shuffleIndices(n) {
  const arr = Array.from({ length: n }, (_, i) => i);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export class WorldEntities {
  constructor(blocked) {
    this.blocked = blocked;
    this.player = {
      x: 21 * TILE_SIZE + 16,
      y: 13 * TILE_SIZE + 16,
      dir: "down",
      riding: false,
      animPhase: 0,
      moving: false,
      stepTimer: 0
    };

    this.buddzParked = {
      x: 19 * TILE_SIZE + 16,
      y: 13 * TILE_SIZE + 16,
      dir: "right"
    };

    // Breadcrumb trail for Coco & Dodo so they naturally troop along behind Sutirtha
    this.trail = Array.from({ length: 24 }, (_, idx) => ({
      x: this.player.x - idx * 3,
      y: this.player.y + 8,
      dir: "right"
    }));

    this.coco = {
      x: this.player.x - 24,
      y: this.player.y + 10,
      dir: "down",
      phase: 0,
      patTimer: 0
    };

    this.dodo = {
      x: this.player.x + 24,
      y: this.player.y + 12,
      dir: "down",
      phase: 0.5,
      patTimer: 0
    };

    this.pathQueue = [];
    this.hearts = [];
    this.patCount = 0;
    this.danceTimer = 0;
    this.dancePhase = 0;
    this.danceSparkTimer = 0;
    try {
      this.recentTopics = JSON.parse(localStorage.getItem(TOPIC_HIST_KEY) || "[]")
        .filter(n => Number.isInteger(n) && n >= 0 && n < NPC_TOPICS.length)
        .slice(-TOPIC_COOLDOWN);
    } catch {
      this.recentTopics = [];
    }
    const blockedSet = new Set(this.recentTopics);
    this.topicDeck = shuffleIndices(NPC_TOPICS.length).filter(i => !blockedSet.has(i));

    this.npcs = NPC_CAST.map((cfg, idx) => ({
      ...cfg,
      px: cfg.x * TILE_SIZE + 16,
      py: cfg.y * TILE_SIZE + 16,
      dir: cfg.workDir || "down",
      inContact: false,
      animPhase: idx * 0.65
    }));
  }

  canStand(px, py) {
    const half = 9;
    const pts = [
      [px - half, py - 4],
      [px + half, py - 4],
      [px - half, py + 7],
      [px + half, py + 7]
    ];
    for (const [cx, cy] of pts) {
      const tx = Math.floor(cx / TILE_SIZE);
      const ty = Math.floor(cy / TILE_SIZE);
      if (tx < 0 || ty < 0 || tx >= MAP_COLS || ty >= MAP_ROWS) return false;
      if (this.blocked[ty][tx]) return false;
    }
    return true;
  }

  toggleRide() {
    this.player.riding = !this.player.riding;
    if (!this.player.riding) {
      // Park Buddz neatly on a clear adjacent tile beside Sutirtha
      const offsets = [[28, 0], [-28, 0], [0, -24], [0, 24], [0, 0]];
      for (const [ox, oy] of offsets) {
        if (this.canStand(this.player.x + ox, this.player.y + oy)) {
          this.buddzParked.x = this.player.x + ox;
          this.buddzParked.y = this.player.y + oy;
          this.buddzParked.dir = this.player.dir;
          break;
        }
      }
    }
    worldSound.playMount();
    return this.player.riding;
  }

  patCompanions() {
    this.patCount += 1;
    const triggeredDance = this.patCount >= 3;

    if (triggeredDance) {
      this.patCount = 0;
      this.danceTimer = 5.2;
      this.dancePhase = 0;
      this.coco.patTimer = 5.2;
      this.dodo.patTimer = 5.2;
      for (let i = 0; i < 8; i++) {
        this.hearts.push({
          x: this.player.x + (Math.random() - 0.5) * 44,
          y: this.player.y - 14 - Math.random() * 14,
          vx: (Math.random() - 0.5) * 26,
          vy: -30 - Math.random() * 16,
          life: 1.25 + Math.random() * 0.4,
          glyph: i % 2 === 0 ? "♪" : "♥",
          color: i % 2 === 0 ? "#818cf8" : "#f43f5e"
        });
      }
      worldSound.playDance?.();
      return { dancing: true, patCount: 3, needed: 3 };
    }

    this.coco.patTimer = 1.65;
    this.dodo.patTimer = 1.65;
    for (const pet of [this.coco, this.dodo]) {
      for (let i = 0; i < 4; i++) {
        this.hearts.push({
          x: pet.x + (Math.random() - 0.5) * 20,
          y: pet.y - 14 - Math.random() * 6,
          vx: (Math.random() - 0.5) * 18,
          vy: -26 - Math.random() * 14,
          life: 1.05 + Math.random() * 0.35,
          glyph: "♥",
          color: "#f43f5e"
        });
      }
    }
    worldSound.playPat();
    return { dancing: false, patCount: this.patCount, needed: 3 };
  }

  nextTopic() {
    if (!this.topicDeck.length) {
      const blockedSet = new Set(this.recentTopics);
      this.topicDeck = shuffleIndices(NPC_TOPICS.length).filter(i => !blockedSet.has(i));
      if (!this.topicDeck.length) {
        this.topicDeck = shuffleIndices(NPC_TOPICS.length);
      }
    }
    const picked = this.topicDeck.pop();
    this.recentTopics.push(picked);
    if (this.recentTopics.length > TOPIC_COOLDOWN) {
      this.recentTopics.shift();
    }
    try {
      localStorage.setItem(TOPIC_HIST_KEY, JSON.stringify(this.recentTopics));
    } catch (_) {}
    return NPC_TOPICS[picked];
  }

  setPath(path) {
    this.pathQueue = Array.isArray(path) ? path : [];
  }

  teleportNear(tx, ty) {
    this.pathQueue = [];
    this.player.x = tx * TILE_SIZE + 16;
    this.player.y = ty * TILE_SIZE + 16;
    this.player.dir = "up";
    this.trail = Array.from({ length: 24 }, () => ({
      x: this.player.x,
      y: this.player.y + 8,
      dir: "up"
    }));
    this.coco.x = this.player.x - 22;
    this.coco.y = this.player.y + 8;
    this.dodo.x = this.player.x + 22;
    this.dodo.y = this.player.y + 8;
  }

  update(dt, inputVec) {
    let dx = inputVec.x;
    let dy = inputVec.y;

    if (dx !== 0 || dy !== 0) {
      this.pathQueue = [];
    } else if (this.pathQueue.length) {
      const target = this.pathQueue[0];
      const vx = target.x - this.player.x;
      const vy = target.y - this.player.y;
      const d = Math.hypot(vx, vy);
      if (d < 5) {
        this.pathQueue.shift();
      } else {
        dx = vx / d;
        dy = vy / d;
      }
    }

    const speed = this.player.riding ? 248 : 146;
    const mag = Math.hypot(dx, dy);
    this.player.moving = mag > 0.05;

    if (this.player.moving) {
      const nx = (dx / mag) * speed * dt;
      const ny = (dy / mag) * speed * dt;

      if (Math.abs(dx) >= Math.abs(dy)) {
        this.player.dir = dx >= 0 ? "right" : "left";
      } else {
        this.player.dir = dy >= 0 ? "down" : "up";
      }

      if (this.canStand(this.player.x + nx, this.player.y)) {
        this.player.x += nx;
      }
      if (this.canStand(this.player.x, this.player.y + ny)) {
        this.player.y += ny;
      }

      this.player.animPhase += dt * (this.player.riding ? 10 : 8);
      this.player.stepTimer += dt;
      if (!this.player.riding && this.player.stepTimer >= 0.28) {
        this.player.stepTimer = 0;
        worldSound.playStep();
      }

      const head = this.trail[0];
      if (!head || Math.hypot(this.player.x - head.x, this.player.y - head.y) >= 5) {
        this.trail.unshift({ x: this.player.x, y: this.player.y, dir: this.player.dir });
        if (this.trail.length > 36) this.trail.pop();
      }
    } else {
      this.player.animPhase = 0;
    }

    // Companion orbit-dance mode (after 3 pats) or smooth breadcrumb following
    if (this.danceTimer > 0) {
      this.danceTimer = Math.max(0, this.danceTimer - dt);
      this.dancePhase += dt * 4.6;
      this.danceSparkTimer += dt;
      this.updateDancingCompanion(this.coco, this.dancePhase, dt);
      this.updateDancingCompanion(this.dodo, this.dancePhase + Math.PI, dt);
      if (this.danceSparkTimer >= 0.32) {
        this.danceSparkTimer = 0;
        const src = Math.random() > 0.5 ? this.coco : this.dodo;
        this.hearts.push({
          x: src.x + (Math.random() - 0.5) * 12,
          y: src.y - 16,
          vx: (Math.random() - 0.5) * 16,
          vy: -26,
          life: 0.95,
          glyph: Math.random() > 0.4 ? "♪" : "♥",
          color: Math.random() > 0.4 ? "#38bdf8" : "#f43f5e"
        });
      }
    } else {
      this.updateCompanion(this.coco, 7, -14, 6, dt);
      this.updateCompanion(this.dodo, 14, 15, 8, dt);
    }

    // Floating heart particles
    for (let i = this.hearts.length - 1; i >= 0; i--) {
      const h = this.hearts[i];
      h.x += h.vx * dt;
      h.y += h.vy * dt;
      h.life -= dt;
      if (h.life <= 0) this.hearts.splice(i, 1);
    }

    // Stationary AI NPCs working at their stalls/stations (turn to Sutirtha on contact)
    for (const npc of this.npcs) {
      npc.animPhase += dt * 3.0;
      const dist = Math.hypot(this.player.x - npc.px, this.player.y - npc.py);
      if (dist >= 62) {
        npc.inContact = false;
      }
      if (dist < 58) {
        const vx = this.player.x - npc.px;
        const vy = this.player.y - npc.py;
        if (Math.abs(vx) >= Math.abs(vy)) npc.dir = vx >= 0 ? "right" : "left";
        else npc.dir = vy >= 0 ? "down" : "up";
      } else {
        npc.dir = npc.workDir || "down";
      }
    }
  }

  updateDancingCompanion(pet, angle, dt) {
    if (pet.patTimer > 0) pet.patTimer = Math.max(0, pet.patTimer - dt);
    const radiusX = 30;
    const radiusY = 20;
    const tx = this.player.x + Math.cos(angle) * radiusX;
    const ty = this.player.y + Math.sin(angle) * radiusY + 4;
    const vx = tx - pet.x;
    const vy = ty - pet.y;
    pet.x += vx * Math.min(1, dt * 12);
    pet.y += vy * Math.min(1, dt * 12);
    pet.phase += dt * 14;
    const tangentX = -Math.sin(angle);
    const tangentY = Math.cos(angle);
    if (Math.abs(tangentX) >= Math.abs(tangentY)) pet.dir = tangentX >= 0 ? "right" : "left";
    else pet.dir = tangentY >= 0 ? "down" : "up";
  }

  updateCompanion(pet, trailIdx, offsetX, offsetY, dt) {
    if (pet.patTimer > 0) pet.patTimer = Math.max(0, pet.patTimer - dt);
    const slot = this.trail[Math.min(trailIdx, this.trail.length - 1)] || this.player;
    const goalX = slot.x + (this.player.moving ? offsetX * 0.45 : offsetX);
    const goalY = slot.y + (this.player.moving ? 6 : offsetY);
    const vx = goalX - pet.x;
    const vy = goalY - pet.y;
    const d = Math.hypot(vx, vy);
    if (d > 2) {
      const followRate = Math.min(1, dt * 8.5);
      pet.x += vx * followRate;
      pet.y += vy * followRate;
      pet.phase += dt * 9;
      if (Math.abs(vx) >= Math.abs(vy)) pet.dir = vx >= 0 ? "right" : "left";
      else pet.dir = vy >= 0 ? "down" : "up";
    } else if (pet.patTimer <= 0) {
      pet.phase = 0;
    }
  }

  findTriggeredNPC() {
    for (const npc of this.npcs) {
      if (npc.inContact) continue;
      if (Math.hypot(this.player.x - npc.px, this.player.y - npc.py) < 46) {
        npc.inContact = true;
        return npc;
      }
    }
    return null;
  }
}
