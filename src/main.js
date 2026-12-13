/**
 * ============================================================================
 * PORTFOLIO APPLICATION ENTRYPOINT
 * ============================================================================
 * Hydrates single-source profile image targets, initializes protection, and
 * boots independent UI modules cleanly in order.
 */

import { SITE_CONFIG } from "./config/site.config.js";
import { applySingleProfileAvatar, initContentProtection } from "./utils/dom.util.js";
import { initThemeAndTabs } from "./modules/themeAndTabs.module.js";
import { initPreloader } from "./modules/preloader.module.js";
import { initLiquidNavigation } from "./modules/liquidNav.module.js";
import { initTerminal } from "./modules/terminal.module.js";
import { initExperience } from "./modules/experience.module.js";
import { initProjectsModal } from "./modules/projectsModal.module.js";
import { initContact } from "./modules/contact.module.js";

document.addEventListener("DOMContentLoaded", () => {
  // 1. Hydrate all avatar images (Nav, Mobile pill, Hero portrait, Contact)
  applySingleProfileAvatar(SITE_CONFIG.avatarSrc);

  // 2. Right-click, image drag, and DevTools inspect shortcut guard
  initContentProtection();

  // 3. Boot optical liquid-glass navigation & dynamic contrast sampler
  const navApi = initLiquidNavigation();

  // 4. Boot theme switch, circular portrait tab favicon sync, and Go-to-Top
  initThemeAndTabs(() => navApi.scheduleContrastSync());

  // 5. Boot multilingual preloader and content sections
  initPreloader();
  initTerminal();
  initExperience();
  initProjectsModal(() => navApi.scheduleContrastSync());
  initContact();
});
