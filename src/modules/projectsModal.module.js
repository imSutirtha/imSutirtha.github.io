/**
 * ============================================================================
 * PROJECT SHOWCASE CAROUSEL & CASE STUDY MODAL
 * ============================================================================
 * Features:
 *   - 3-card stepped auto-scroll (center sits 1:1 unscaled for razor-sharp UI)
 *   - 3D cursor hover perspective + glare
 *   - Popup modal swaps static banner -> animated HD GIF while open
 *   - Raw uncropped app screenshot gallery (object-fit: contain)
 *   - Locks background page scroll while modal is open
 */

import { PROJECTS } from "../data/projects.data.js";
import { ensureTechSpriteLoaded, renderTechIconBadge, renderTechModalChip } from "../utils/techIcons.util.js";

function mapStackToTechKey(label) {
  const s = label.toLowerCase();
  if (s.includes("java 23")) return "openjdk";
  if (s.includes("java")) return "java";
  if (s.includes("android")) return "android";
  if (s.includes("kotlin")) return "kotlin";
  if (s.includes("flutter")) return "flutter";
  if (s.includes("dart")) return "dart";
  if (s.includes("sqlite") || s.includes("room")) return "sqlite";
  if (s.includes("spring")) return "springboot";
  if (s.includes("postgres")) return "postgresql";
  if (s.includes("hibernate")) return "hibernate";
  if (s.includes("maven")) return "maven";
  if (s.includes("firebase")) return "firebase";
  if (s.includes(".net") || s.includes("winui")) return "dotnet";
  if (s.includes("obs")) return "obsstudio";
  if (s.includes("github")) return "github";
  if (s.includes("git")) return "git";
  if (s.includes("material")) return "material";
  if (s.includes("retrofit") || s.includes("okhttp") || s.includes("rest") || s.includes("tls")) return "restapi";
  if (s.includes("shell") || s.includes("powershell")) return "terminal";
  return "gradle";
}

function buildProjectCardHTML(p, idx) {
  const icons = (p.techKeys || []).slice(0, 4).map(k => renderTechIconBadge(k, 14)).join("");
  return `
    <div class="stage-slot" data-slot="${idx}" data-id="${p.id}">
      <div class="project-tilt-card" data-id="${p.id}" data-surface="${p.surface}" tabindex="0" role="button" aria-label="Open ${p.title} case study">
        <div class="card-layout" data-surface="${p.surface}">
          <img class="studio-banner-img" data-surface="${p.surface}" src="${p.img}" alt="${p.title}" loading="lazy" />
          <div class="card-tech-strip" aria-label="Core technologies">
            ${p.status ? `<span class="card-status-chip">${p.status}</span>` : ""}
            ${icons ? `<div class="card-tech-icons">${icons}</div>` : ""}
          </div>
          <span class="studio-hover-pill">Case Study ↗</span>
        </div>
        <div class="tilt-glare"><div class="tilt-glare-inner"></div></div>
      </div>
    </div>
  `;
}

export function initProjectsModal(onStageMoved) {
  ensureTechSpriteLoaded();
  const stageViewport = document.getElementById("stageViewport");
  const stageTrack = document.getElementById("stageTrack");
  const stageFocusedName = document.getElementById("stageFocusedName");
  const modalBg = document.getElementById("modalBg");
  if (!stageViewport || !stageTrack || !modalBg) return;

  const modalBox = modalBg.querySelector(".modal-box");
  const mImg = document.getElementById("mImg");
  const tripled = [...PROJECTS, ...PROJECTS, ...PROJECTS];
  stageTrack.innerHTML = tripled.map((p, i) => buildProjectCardHTML(p, i)).join("");

  const slots = Array.from(stageTrack.querySelectorAll(".stage-slot"));
  let activeSlot = PROJECTS.length;
  let stagePaused = false;
  let stageTimer = null;
  let modalDownPt = null;

  function positionStage(animate = true) {
    stageViewport.scrollLeft = 0;
    const vw = stageViewport.clientWidth;
    const targetSlot = slots[activeSlot];
    const slotCenter = targetSlot ? targetSlot.offsetLeft + targetSlot.offsetWidth / 2 : 0;
    const centerOffset = vw / 2 - slotCenter;

    if (!animate) stageTrack.classList.add("no-transition");
    else stageTrack.classList.remove("no-transition");

    stageTrack.style.transform = `translate3d(${centerOffset}px, 0, 0)`;

    slots.forEach((s, i) => {
      const dist = Math.abs(i - activeSlot);
      s.classList.toggle("is-center", dist === 0);
      s.classList.toggle("is-side", dist === 1);
    });

    const proj = PROJECTS[activeSlot % PROJECTS.length];
    if (stageFocusedName) stageFocusedName.textContent = proj.title;

    if (!animate) {
      void stageTrack.offsetWidth;
      stageTrack.classList.remove("no-transition");
    }
    if (onStageMoved) setTimeout(onStageMoved, animate ? 480 : 0);
  }

  function stepCarousel() {
    if (stagePaused || modalBg.classList.contains("open")) return;
    activeSlot += 1;
    positionStage(true);
    if (activeSlot >= PROJECTS.length * 2) {
      setTimeout(() => {
        activeSlot = PROJECTS.length;
        positionStage(false);
      }, 900);
    }
  }

  function startAutoplay() {
    clearInterval(stageTimer);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    stageTimer = setInterval(stepCarousel, 3500);
  }

  function openModal(id) {
    const p = PROJECTS.find(x => x.id === id);
    if (!p) return;
    document.getElementById("mVis").textContent = p.vis;
    mImg.onerror = () => {
      mImg.onerror = null;
      mImg.src = p.modalImg;
    };
    // Swap to animated GIF only while the popup is open; carousel retains still image
    mImg.src = p.modalGif || p.modalImg;
    mImg.alt = p.title;

    document.getElementById("mTitle").textContent = p.title;
    document.getElementById("mDesc").textContent = p.desc;
    document.getElementById("mHighlights").innerHTML = p.highlights.map(h => `<div>• ${h}</div>`).join("");

    const mGal = document.getElementById("mGallery");
    if (p.shots && p.shots.length) {
      mGal.innerHTML = p.shots
        .map((src, i) => `<div class="modal-shot-thumb"><img src="${src}" alt="${p.title} screen ${i + 1}" /></div>`)
        .join("");
      mGal.style.display = "grid";
    } else {
      mGal.innerHTML = "";
      mGal.style.display = "none";
    }

    document.getElementById("mStack").innerHTML = p.stack
      .map(s => renderTechModalChip(mapStackToTechKey(s), s))
      .join("");

    document.getElementById("mLink").innerHTML = p.link
      ? `<a class="btn-primary" href="${p.link}" target="_blank" rel="noreferrer">${p.linkText}</a>`
      : `<span class="tag-float" style="background:var(--tag-lav-bg);color:var(--tag-lav-ink);">Private Repository · Architecture Overview</span>`;

    modalBg.classList.add("open");
    document.documentElement.classList.add("modal-open");
    document.body.classList.add("modal-open");
    modalBox.scrollTop = 0;
  }

  function closeModal() {
    modalBg.classList.remove("open");
    document.documentElement.classList.remove("modal-open");
    document.body.classList.remove("modal-open");
    mImg.onerror = null;
    mImg.src = "";
  }

  stageViewport.addEventListener("pointerenter", () => {
    stagePaused = true;
  });
  stageViewport.addEventListener("pointerleave", () => {
    stagePaused = false;
  });
  window.addEventListener("resize", () => positionStage(false));
  if (window.ResizeObserver) {
    new ResizeObserver(() => positionStage(false)).observe(stageViewport);
  }

  stageTrack.querySelectorAll(".project-tilt-card").forEach(card => {
    const glare = card.querySelector(".tilt-glare-inner");
    card.addEventListener("pointermove", e => {
      const r = card.getBoundingClientRect();
      const px = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
      const py = Math.max(0, Math.min(1, (e.clientY - r.top) / r.height));
      const rotX = ((0.5 - py) * 14).toFixed(2);
      const rotY = ((px - 0.5) * 14).toFixed(2);
      card.style.transform = `perspective(1100px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
      const angle = Math.atan2(e.clientX - (r.left + r.width / 2), -(e.clientY - (r.top + r.height / 2))) * (180 / Math.PI);
      glare.style.transform = `rotate(${angle}deg) translate(-50%, -50%)`;
      glare.style.opacity = "0.14";
    });
    card.addEventListener("pointerleave", () => {
      card.style.transform = "perspective(1100px) rotateX(0deg) rotateY(0deg)";
      glare.style.opacity = "0";
    });
    card.addEventListener("click", () => openModal(card.dataset.id));
    card.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openModal(card.dataset.id);
      }
    });
  });

  document.getElementById("mClose")?.addEventListener("click", closeModal);
  document.addEventListener("pointerdown", e => {
    modalDownPt = { x: e.clientX, y: e.clientY };
  });
  document.addEventListener("click", e => {
    if (!modalBg.classList.contains("open")) return;
    if (modalBox.contains(e.target) || e.target.closest(".project-tilt-card")) return;
    if (modalDownPt && Math.hypot(e.clientX - modalDownPt.x, e.clientY - modalDownPt.y) > 8) return;
    closeModal();
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") closeModal();
  });

  positionStage(false);
  startAutoplay();
}
