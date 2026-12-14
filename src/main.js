/**
 * ============================================================================
 * PORTFOLIO APPLICATION ENTRYPOINT
 * ============================================================================
 * Hydrates single-source profile image targets, initializes protection, and
 * boots independent UI modules cleanly in order.
 */

import { SITE_CONFIG } from "./config/site.config.js";
import { applySingleCvDocument, applySingleProfileAvatar, initContentProtection } from "./utils/dom.util.js";
import { initThemeAndTabs } from "./modules/themeAndTabs.module.js";
import { initPreloader } from "./modules/preloader.module.js";
import { initLiquidNavigation } from "./modules/liquidNav.module.js";
import { initOrbitAndBeyond } from "./modules/orbit.module.js";
import { initTerminal } from "./modules/terminal.module.js";
import { initExperience } from "./modules/experience.module.js";
import { initProjectsModal } from "./modules/projectsModal.module.js";
import { initContact } from "./modules/contact.module.js";
import { initAnalytics } from "./modules/analytics.module.js";
import { initWorldPortal } from "./modules/worldPortal.module.js";

document.addEventListener("DOMContentLoaded", () => {
  // 1. Hydrate single-source profile avatars & CV download path
  applySingleProfileAvatar(SITE_CONFIG.avatarSrc);
  applySingleCvDocument(SITE_CONFIG.cvSrc);

  // 2. Right-click, image drag, and DevTools inspect shortcut guard
  initContentProtection();

  // 3. Boot optical liquid-glass navigation & dynamic contrast sampler
  const navApi = initLiquidNavigation();

  // 4. Boot theme switch, circular portrait tab favicon sync, clocks & Go-to-Top
  initThemeAndTabs(() => navApi.scheduleContrastSync());

  // 5. Boot multilingual preloader, orbit showcase, sections, analytics & world portal
  initPreloader();
  initOrbitAndBeyond();
  initTerminal();
  initExperience();
  initProjectsModal(() => navApi.scheduleContrastSync());
  initContact();
  initAnalytics();
  initWorldPortal();
});
