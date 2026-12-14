/**
 * ============================================================================
 * WORLD LANDMARK DRAWERS, SHARED DATA & STAMP PERSISTENCE
 * ============================================================================
 * Reuses SITE_CONFIG & PROJECTS from the primary portfolio so timeline dates,
 * 11 project case studies, CV downloads & Beyond Code stay in a single source
 * of truth. Zero duplicate professional records.
 */

import { SITE_CONFIG } from "../config/site.config.js";
import { PROJECTS } from "../data/projects.data.js";
import { EASTER_EGGS, LANDMARKS } from "./mapData.js";
import { ensureTechSpriteLoaded, renderTechIconBadge, renderTechModalChip } from "../utils/techIcons.util.js";
import { worldSound } from "./audio.js";

const STAMP_KEY = "sgm-world-stamps";
const TOTAL_STAMPS = LANDMARKS.length + EASTER_EGGS.length;

function relAsset(path) {
  if (!path) return "";
  if (path.startsWith("http") || path.startsWith("../") || path.startsWith("data:")) return path;
  return `../${path}`;
}

export class WorldModalController {
  constructor() {
    this.modalBg = document.getElementById("landmarkModalBg");
    this.modalBox = document.getElementById("landmarkModalBox");
    this.stampPill = document.getElementById("stampCount");
    this.stamps = new Set(JSON.parse(localStorage.getItem(STAMP_KEY) || "[]"));
    this.clockInterval = null;
    ensureTechSpriteLoaded("../assets/icons/tech-sprite.svg");
    this.syncStamps();
  }

  addStamp(id) {
    if (!id) return;
    if (!this.stamps.has(id)) {
      this.stamps.add(id);
      localStorage.setItem(STAMP_KEY, JSON.stringify([...this.stamps]));
      this.syncStamps();
    }
  }

  syncStamps() {
    if (this.stampPill) {
      this.stampPill.textContent = `${this.stamps.size} / ${TOTAL_STAMPS} Discovered`;
    }
    document.querySelectorAll(".world-warp-btn").forEach(btn => {
      btn.classList.toggle("visited", this.stamps.has(btn.dataset.landmark));
    });
  }

  isOpen() {
    return this.modalBg?.classList.contains("open");
  }

  close() {
    if (!this.modalBg) return;
    this.modalBg.classList.remove("open");
    if (this.clockInterval) {
      clearInterval(this.clockInterval);
      this.clockInterval = null;
    }
  }

  openLandmark(id, onExitToPortfolio) {
    this.addStamp(id);
    worldSound.playChime();
    if (!this.modalBox || !this.modalBg) return;

    switch (id) {
      case "guildhall":
        this.renderGuildhall();
        break;
      case "arcade":
        this.renderArcade();
        break;
      case "observatory":
        this.renderObservatory();
        break;
      case "chill":
        this.renderChillZone();
        break;
      case "beacon":
        this.renderBeacon(onExitToPortfolio);
        break;
      default:
        return;
    }
    this.modalBg.classList.add("open");
    this.modalBox.scrollTop = 0;
  }

  openEasterEgg(egg) {
    this.addStamp(egg.id);
    worldSound.playChime();
    this.modalBox.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
        <span class="tag-float" style="background:var(--tag-mint-bg);color:var(--tag-mint-ink);">Discovery · ${egg.label}</span>
        <button type="button" class="btn-soft" id="lmCloseBtn" style="padding:7px 14px;">Close</button>
      </div>
      <h2 style="margin:0 0 10px;font-family:var(--font-display);">${egg.title}</h2>
      <div style="display:grid;gap:10px;color:var(--ink-2);line-height:1.65;">
        ${egg.lines.map(l => `<p style="margin:0;">${l}</p>`).join("")}
      </div>
    `;
    this.bindCloseButton();
    this.modalBg.classList.add("open");
  }

  bindCloseButton() {
    this.modalBox.querySelector("#lmCloseBtn")?.addEventListener("click", () => this.close());
  }

  renderHeader(badge, title, subtitle) {
    return `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:14px;">
        <span class="tag-float" style="background:var(--tag-lav-bg);color:var(--tag-lav-ink);">${badge}</span>
        <button type="button" class="btn-soft" id="lmCloseBtn" style="padding:7px 14px;">Close</button>
      </div>
      <h2 style="margin:0 0 4px;font-family:var(--font-display);">${title}</h2>
      <p style="margin:0 0 18px;font-size:0.86rem;color:var(--ink-3);">${subtitle}</p>
    `;
  }

  renderGuildhall() {
    const cvUrl = relAsset(SITE_CONFIG.cvSrc || "assets/cv/Sutirtha_Guha_Majumder.pdf");
    const avail = SITE_CONFIG.availability || {};
    const roles = SITE_CONFIG.roles || [];

    this.modalBox.innerHTML = `
      ${this.renderHeader("District 01 · Career & Credentials", "Engineer’s Guildhall", "4+ Years Shipping Production Android & Spring Boot Systems")}
      <div style="display:grid;gap:12px;">
        <div class="gh-box" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;">
          <div>
            <strong>${avail.statusPill || "AVAILABLE TO JOIN IMMEDIATELY · KOLKATA"}</strong>
            <span>${avail.workModes || "Open to Remote · Hybrid · Onsite Opportunities"}</span>
          </div>
          <a class="btn-primary" href="${cvUrl}" download="Sutirtha_Guha_Majumder_CV.pdf" style="padding:9px 16px;font-size:0.82rem;">Download CV ↗</a>
        </div>

        ${roles.map(r => `
          <article class="gh-box">
            <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;">
              <strong>${r.role}</strong>
              <span style="font-family:var(--font-mono);font-size:0.74rem;color:var(--accent-1);">${r.duration}</span>
            </div>
            <span>${r.org}</span>
            <p style="margin:8px 0 0;font-size:0.85rem;color:var(--ink-2);line-height:1.55;">${r.summary}</p>
          </article>
        `).join("")}

        <article class="gh-box">
          <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <strong>M.Sc. Computer Science · B.Sc. Computer Science (Hons)</strong>
            <span style="font-family:var(--font-mono);font-size:0.74rem;color:var(--accent-teal);">2020 – 2022 · 2017 – 2020</span>
          </div>
          <span>West Bengal State University (72.16% · 1st Class) · Ramakrishna Mission Vivekananda Centenary College</span>
        </article>
      </div>
    `;
    this.bindCloseButton();
  }

  renderArcade() {
    this.modalBox.innerHTML = `
      ${this.renderHeader("District 02 · Interactive Showcase", "Project Arcade", "All 11 Projects — Tap any cabinet to inspect live architecture & media")}
      <div class="drawer-arcade-grid">
        ${PROJECTS.map((p, idx) => `
          <button type="button" class="arcade-mini-card" data-proj-idx="${idx}">
            <img src="${relAsset(p.img)}" alt="${p.title}" loading="lazy" />
            <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:6px;">
              <strong style="font-family:var(--font-display);font-size:0.9rem;">${p.title}</strong>
              <span class="tag-float" style="background:var(--tag-mint-bg);color:var(--tag-mint-ink);font-size:0.58rem;max-width:100%;overflow:hidden;text-overflow:ellipsis;">${p.status || p.vis}</span>
            </div>
            <span style="font-size:0.76rem;color:var(--ink-3);line-height:1.4;">${p.vis}</span>
            <div class="card-tech-icons">${(p.techKeys || []).slice(0, 4).map(k => renderTechIconBadge(k, 13)).join("")}</div>
          </button>
        `).join("")}
      </div>
    `;
    this.bindCloseButton();
    this.modalBox.querySelectorAll("[data-proj-idx]").forEach(btn => {
      btn.addEventListener("click", () => this.renderArcadeProject(Number(btn.dataset.projIdx)));
    });
  }

  renderArcadeProject(index) {
    const p = PROJECTS[index];
    if (!p) return;
    const keys = p.techKeys || [];
    const linkHtml = p.link
      ? `<a class="btn-primary" href="${p.link}" target="_blank" rel="noreferrer">${p.linkLabel || "Inspect Live Repository ↗"}</a>`
      : `<span class="tag-float" style="background:var(--glass-inner);border:1px solid var(--hairline);color:var(--ink-3);padding:8px 14px;">Confidential Internal Suite</span>`;

    this.modalBox.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
        <button type="button" class="btn-soft" id="arcBackBtn" style="padding:7px 14px;">← All 11 Projects</button>
        <button type="button" class="btn-soft" id="lmCloseBtn" style="padding:7px 14px;">Close</button>
      </div>
      <div class="modal-shot"><img src="${relAsset(p.modalGif || p.img)}" alt="${p.title}" /></div>
      <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-bottom:8px;">
        <span class="tag-float" style="background:var(--tag-lav-bg);color:var(--tag-lav-ink);">${p.status || p.vis}</span>
        <span style="font-family:var(--font-mono);font-size:0.74rem;color:var(--ink-3);">${p.vis}</span>
      </div>
      <h2 style="margin:0 0 8px;font-family:var(--font-display);">${p.title}</h2>
      <p style="margin:0 0 14px;color:var(--ink-2);line-height:1.66;">${p.desc}</p>
      <div style="display:grid;gap:6px;margin-bottom:14px;font-size:0.88rem;color:var(--ink-2);">
        ${p.highlights.map(h => `<div>• ${h}</div>`).join("")}
      </div>
      ${p.shots?.length ? `<div class="modal-gallery" style="display:grid;">${p.shots.map(s => `<div class="modal-shot-thumb"><img src="${relAsset(s)}" alt="${p.title} screen" loading="lazy" /></div>`).join("")}</div>` : ""}
      <div style="display:flex;flex-wrap:wrap;gap:6px;margin:14px 0 18px;">
        ${p.stack.map((t, idx) => (keys[idx] ? renderTechModalChip(keys[idx], t) : `<span class="tag-float modal-tech-chip">${t}</span>`)).join("")}
      </div>
      <div>${linkHtml}</div>
    `;
    this.bindCloseButton();
    this.modalBox.querySelector("#arcBackBtn")?.addEventListener("click", () => this.renderArcade());
    this.modalBox.scrollTop = 0;
  }

  renderObservatory() {
    const labelMap = {
      android: "Android",
      backend: "Spring Boot & APIs",
      cloud: "Cloud & Release",
      ai: "Web & Craft"
    };
    const tabs = SITE_CONFIG.cliTabs || [
      { key: "android", label: "--android" },
      { key: "backend", label: "--backend" },
      { key: "cloud", label: "--cloud-ops" },
      { key: "ai", label: "--web-and-ai" }
    ];

    const renderTab = key => {
      const s = SITE_CONFIG.cliStacks?.[key];
      if (!s) return "";
      const rows = s.rows || [];
      return `
        <div style="font-family:var(--font-mono);font-size:0.78rem;color:var(--term-cmd);margin-bottom:12px;">$ ${s.cmd}</div>
        <div style="display:grid;gap:10px;">
          ${rows.map(([grp, vals]) => `
            <div class="gh-box">
              <strong style="font-size:0.88rem;margin-bottom:8px;">${grp}</strong>
              <div style="display:flex;flex-wrap:wrap;gap:6px;">
                ${String(vals).split(",").map(v => `<span class="tag-float modal-tech-chip">${v.trim()}</span>`).join("")}
              </div>
            </div>
          `).join("")}
        </div>
      `;
    };

    this.modalBox.innerHTML = `
      ${this.renderHeader("District 03 · Stack & Telemetry", "Tech Observatory", "Core Mobile, Spring Boot, Cloud & Local-First Craft")}
      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
        ${tabs.map((t, idx) => `
          <button type="button" class="${idx === 0 ? "btn-primary" : "btn-soft"} obs-tab-btn" data-tab="${t.key}" style="padding:7px 14px;font-size:0.8rem;">
            ${labelMap[t.key] || t.label}
          </button>
        `).join("")}
      </div>
      <div id="obsTabBody">${renderTab(tabs[0]?.key || "android")}</div>
    `;
    this.bindCloseButton();
    this.modalBox.querySelectorAll(".obs-tab-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        this.modalBox.querySelectorAll(".obs-tab-btn").forEach(b => {
          b.className = b === btn ? "btn-primary obs-tab-btn" : "btn-soft obs-tab-btn";
        });
        const body = this.modalBox.querySelector("#obsTabBody");
        if (body) body.innerHTML = renderTab(btn.dataset.tab);
      });
    });
  }

  renderChillZone() {
    const bc = SITE_CONFIG.beyondCode || {};
    const gaming = bc.gaming || {};
    const music = bc.music || {};
    const outdoors = bc.outdoors || {};

    this.modalBox.innerHTML = `
      ${this.renderHeader("District 04 · Personal Sanctuary", "The Chill Zone", "DarkGoD_Plays · Soundtracks · Photography · Buddz, Coco & Dodo")}
      <div style="display:grid;gap:10px;margin-bottom:14px;">
        <article class="gh-box">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;">
            <strong>${gaming.handle || "DarkGoD_Plays"}</strong>
            <span class="tag-float" style="background:var(--tag-mint-bg);color:var(--tag-mint-ink);">${gaming.badge || "AAA · FPS · Co-op"}</span>
          </div>
          <p style="margin:0;font-size:0.84rem;color:var(--ink-2);line-height:1.55;">${gaming.desc || ""}</p>
        </article>

        <article class="gh-box">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;">
            <strong>${music.title || "Music & Local-First Tinkering"}</strong>
            <span class="tag-float" style="background:var(--tag-lav-bg);color:var(--tag-lav-ink);">Soundscapes · Dastaan</span>
          </div>
          <p style="margin:0;font-size:0.84rem;color:var(--ink-2);line-height:1.55;">${music.desc || ""}</p>
        </article>

        <article class="gh-box">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;">
            <strong>Buddz, Coco &amp; Dodo</strong>
            <span class="tag-float" style="background:var(--tag-mint-bg);color:var(--tag-mint-ink);">Daily Companions</span>
          </div>
          <p style="margin:0;font-size:0.84rem;color:var(--ink-2);line-height:1.55;">
            Evening island loops with Buddz parked cleanly along the boulevard while Coco &amp; Dodo scout every corner for treats and pats.
          </p>
        </article>

        <article class="gh-box">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;">
            <strong>Photography · Mountains &amp; Sea</strong>
            <span class="tag-float" style="background:var(--tag-lav-bg);color:var(--tag-lav-ink);">Outdoors</span>
          </div>
          <p style="margin:0;font-size:0.84rem;color:var(--ink-2);line-height:1.55;">
            Framing stormy pre-rain skies, misty mountain passes, and quiet coastlines far away from notifications.
          </p>
        </article>
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:8px;">
        ${(gaming.links || []).map(l => `<a class="btn-soft" href="${l.url}" target="_blank" rel="noreferrer" style="padding:8px 14px;font-size:0.78rem;">${l.label} ↗</a>`).join("")}
        ${outdoors.instagram ? `<a class="btn-soft" href="${outdoors.instagram}" target="_blank" rel="noreferrer" style="padding:8px 14px;font-size:0.78rem;">Personal IG ↗</a>` : ""}
      </div>
    `;
    this.bindCloseButton();
  }

  renderBeacon(onExitToPortfolio) {
    const avail = SITE_CONFIG.availability || {};
    const zones = avail.worldClocks || [
      { label: "Kolkata (IST)", tz: "Asia/Kolkata" },
      { label: "New York (US)", tz: "America/New_York" },
      { label: "London (EU)", tz: "Europe/London" },
      { label: "Singapore (APAC)", tz: "Asia/Singapore" }
    ];

    this.modalBox.innerHTML = `
      ${this.renderHeader("District 05 · Harbor Departure", "Beacon Pier", avail.timezoneSummary || "Kolkata, India (IST · UTC+5:30)")}
      <div style="display:grid;gap:12px;">
        <div class="gh-box">
          <strong>${avail.statusPill || "AVAILABLE TO JOIN IMMEDIATELY · KOLKATA"}</strong>
          <span>${avail.workModes || "Open to Remote · Hybrid · Onsite Opportunities"}</span>
        </div>
        <div class="tz-clocks-grid" style="grid-template-columns:repeat(2,minmax(0,1fr));">
          ${zones.map(z => `
            <div class="tz-clock-box">
              <strong data-beacon-tz="${z.tz}">--:--</strong>
              <span>${z.label}</span>
            </div>
          `).join("")}
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:4px;">
          <button type="button" class="btn-primary" id="beaconExitBtn" style="padding:10px 18px;">Return to Portfolio ↗</button>
          <a class="btn-soft" href="mailto:${SITE_CONFIG.email}" style="padding:10px 16px;">${SITE_CONFIG.email}</a>
          <a class="btn-soft" href="${SITE_CONFIG.githubUrl || "https://github.com/imSutirtha"}" target="_blank" rel="noreferrer" style="padding:10px 16px;">GitHub ↗</a>
          <a class="btn-soft" href="${SITE_CONFIG.linkedinUrl || "https://linkedin.com/in/iamsutirtha"}" target="_blank" rel="noreferrer" style="padding:10px 16px;">LinkedIn ↗</a>
        </div>
      </div>
    `;

    const tick = () => {
      const now = new Date();
      this.modalBox.querySelectorAll("[data-beacon-tz]").forEach(el => {
        try {
          el.textContent = new Intl.DateTimeFormat("en-US", {
            timeZone: el.dataset.beaconTz,
            hour: "2-digit",
            minute: "2-digit",
            hour12: true
          }).format(now);
        } catch (_) {}
      });
    };
    tick();
    this.clockInterval = setInterval(tick, 15000);
    this.bindCloseButton();
    this.modalBox.querySelector("#beaconExitBtn")?.addEventListener("click", () => {
      this.close();
      onExitToPortfolio?.();
    });
  }

  openMailbox() {
    worldSound.playChime();
    if (!this.modalBox || !this.modalBg) return;

    this.modalBox.innerHTML = `
      ${this.renderHeader("Island Post · Direct Message", "Get In Touch Mailbox", `Direct delivery to ${SITE_CONFIG.email || "iamsgm10@gmail.com"}`)}
      <form id="worldMailForm" novalidate style="display:grid;gap:12px;">
        <div class="field-wrap">
          <label class="field-group" id="wmFgName">
            <input type="text" id="wmName" placeholder="Your Full Name" required />
          </label>
          <div class="field-err" id="wmErrName" aria-live="polite"></div>
        </div>
        <div class="field-wrap">
          <label class="field-group" id="wmFgEmail">
            <input type="email" id="wmEmail" placeholder="Email Address" required />
          </label>
          <div class="field-err" id="wmErrEmail" aria-live="polite"></div>
        </div>
        <div class="field-wrap">
          <label class="field-group" id="wmFgPhone">
            <input type="tel" id="wmPhone" placeholder="Phone Number (Optional)" />
          </label>
        </div>
        <div class="field-wrap">
          <label class="field-group area" id="wmFgMsg">
            <textarea id="wmMsg" placeholder="Share details about your role, project scope, or inquiry..." required></textarea>
          </label>
          <div class="field-err" id="wmErrMsg" aria-live="polite"></div>
        </div>
        <div class="form-footer">
          <span id="wmStatus" class="form-status-pill" aria-live="polite"></span>
          <button type="submit" class="btn-primary" id="wmSubmitBtn">Send Message →</button>
        </div>
      </form>
    `;

    this.bindCloseButton();
    const form = this.modalBox.querySelector("#worldMailForm");
    const nameIn = this.modalBox.querySelector("#wmName");
    const emailIn = this.modalBox.querySelector("#wmEmail");
    const phoneIn = this.modalBox.querySelector("#wmPhone");
    const msgIn = this.modalBox.querySelector("#wmMsg");
    const status = this.modalBox.querySelector("#wmStatus");
    const submitBtn = this.modalBox.querySelector("#wmSubmitBtn");

    const setErr = (fgId, errId, text) => {
      const fg = this.modalBox.querySelector(`#${fgId}`);
      const err = this.modalBox.querySelector(`#${errId}`);
      if (fg) fg.classList.toggle("is-invalid", Boolean(text));
      if (err) {
        err.textContent = text || "";
        err.classList.toggle("show", Boolean(text));
      }
    };

    nameIn?.addEventListener("input", () => setErr("wmFgName", "wmErrName", ""));
    emailIn?.addEventListener("input", () => setErr("wmFgEmail", "wmErrEmail", ""));
    msgIn?.addEventListener("input", () => setErr("wmFgMsg", "wmErrMsg", ""));

    form?.addEventListener("submit", async e => {
      e.preventDefault();
      const name = nameIn?.value.trim() || "";
      const email = emailIn?.value.trim() || "";
      const phone = phoneIn?.value.trim() || "";
      const msg = msgIn?.value.trim() || "";
      let ok = true;

      if (name.length < 2) {
        setErr("wmFgName", "wmErrName", "Please enter your name.");
        ok = false;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setErr("wmFgEmail", "wmErrEmail", "Please enter a valid email address.");
        ok = false;
      }
      if (msg.length < 6) {
        setErr("wmFgMsg", "wmErrMsg", "Please add a short message.");
        ok = false;
      }
      if (!ok) return;

      const endpoint = SITE_CONFIG.contactEndpoint;
      if (!endpoint) {
        const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
        const body = encodeURIComponent(`${msg}\n\n— ${name} (${email}${phone ? `, ${phone}` : ""})`);
        window.location.href = `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`;
        return;
      }

      if (submitBtn) submitBtn.disabled = true;
      if (status) {
        status.classList.remove("is-err");
        status.textContent = "Sending via Island Post…";
      }

      try {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ name, email, phone: phone || "Not provided", message: msg, source: "Little World Mailbox" })
        });
        if (!res.ok) throw new Error("Send failed");
        form.reset();
        if (status) status.textContent = "Message delivered cleanly! Expect a reply soon.";
      } catch {
        if (status) {
          status.classList.add("is-err");
          status.textContent = `Could not send automatically — email ${SITE_CONFIG.email} directly.`;
        }
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });

    this.modalBg.classList.add("open");
    this.modalBox.scrollTop = 0;
  }

  openControlsGuide() {
    worldSound.playChime();
    if (!this.modalBox || !this.modalBg) return;

    const rows = [
      ["WASD / Arrow Keys / Click or Tap", "Walk or cruise smoothly across roads, plazas, and piers (click/tap anywhere to auto-path)."],
      ["R Key or Ride Buddz", "Mount Buddz for faster island cruising with headlamp light, or park Buddz cleanly beside you."],
      ["P Key or Pat Coco & Dodo", "Give Coco & Dodo pats for floating hearts — pat 3 times to trigger their orbit dance!"],
      ["Enter / Space / Tap Prompt", "Enter nearby Landmark buildings, inspect hidden Discovery Spots, or open the MAIL Postbox."],
      ["Walk Up to AI Neighbors", "Approach Claude, ChatGPT, Gemini, Grok, Perplexity, or Copilot at their stations for a 2-turn chat."],
      ["Mobile Touch Deck", "Use the bottom-left D-Pad to move and right-side buttons to Ride Buddz, Pat, or Inspect nearby."],
      ["Esc / Close", "Close any open Landmark drawer, chat bubble, or the Get In Touch Mailbox."]
    ];

    this.modalBox.innerHTML = `
      ${this.renderHeader("Island Guide · Quick Reference", "Controls & Interactions", "Everything you can do across Sutirtha’s Little World")}
      <div style="display:grid;gap:9px;">
        ${rows.map(([keys, desc]) => `
          <div class="gh-box" style="display:grid;gap:4px;">
            <strong style="font-family:var(--font-mono);font-size:0.78rem;color:var(--accent-1);">${keys}</strong>
            <span style="font-size:0.84rem;color:var(--ink-2);line-height:1.45;">${desc}</span>
          </div>
        `).join("")}
      </div>
    `;
    this.bindCloseButton();
    this.modalBg.classList.add("open");
    this.modalBox.scrollTop = 0;
  }

  openPassport() {
    worldSound.playChime();
    if (!this.modalBox || !this.modalBg) return;

    const hints = {
      "sunset-bench": "Southwest corner near the evening bench",
      "photo-corner": "East end of the main avenue overlooking the water",
      "snack-bush": "West meadow just south of the cobblestone avenue"
    };

    this.modalBox.innerHTML = `
      ${this.renderHeader("Island Passport", `${this.stamps.size} / ${TOTAL_STAMPS} Discovered`, "Track all 5 main districts and 3 hidden ✦ spots across the island")}
      <div style="display:grid;gap:10px;">
        <div class="gh-box">
          <strong style="font-size:0.86rem;margin-bottom:6px;display:block;">Main Districts (5)</strong>
          <div style="display:grid;gap:6px;">
            ${LANDMARKS.map(l => {
              const done = this.stamps.has(l.id);
              return `<div style="display:flex;justify-content:space-between;font-size:0.84rem;color:${done ? "var(--ink-1)" : "var(--ink-3)"};">
                <span>${done ? "✓" : "○"} ${l.title}</span>
                <span style="font-family:var(--font-mono);font-size:0.72rem;">${done ? "Visited" : "Unvisited"}</span>
              </div>`;
            }).join("")}
          </div>
        </div>
        <div class="gh-box">
          <strong style="font-size:0.86rem;margin-bottom:6px;display:block;">Hidden ✦ Discovery Spots (3)</strong>
          <div style="display:grid;gap:8px;">
            ${EASTER_EGGS.map(e => {
              const done = this.stamps.has(e.id);
              return `<div style="display:flex;justify-content:space-between;gap:8px;font-size:0.84rem;color:${done ? "var(--ink-1)" : "var(--ink-2)"};">
                <span>${done ? "✓" : "✦"} ${e.label}</span>
                <span style="font-size:0.74rem;color:var(--ink-3);text-align:right;">${done ? "Discovered" : (hints[e.id] || "Explore island")}</span>
              </div>`;
            }).join("")}
          </div>
        </div>
      </div>
    `;
    this.bindCloseButton();
    this.modalBg.classList.add("open");
    this.modalBox.scrollTop = 0;
  }
}
