/**
 * ============================================================================
 * MULTILINGUAL HELLO PRELOADER MODULE
 * ============================================================================
 * Plays sequential upright greetings in 8 languages (English, Bengali, Hindi,
 * Japanese, French, Spanish, Italian, German) before lifting smoothly.
 */

import { SITE_CONFIG } from "../config/site.config.js";

export function initPreloader() {
  const preloader = document.getElementById("preloader");
  const helloWord = document.getElementById("helloWord");
  const prePath = document.getElementById("preloaderPath");
  if (!preloader || !helloWord || !prePath) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    preloader.style.display = "none";
    return;
  }

  const greetings = SITE_CONFIG.greetings;
  let index = 0;
  helloWord.textContent = greetings[0];

  function finish() {
    prePath.setAttribute("d", "M0 0 L1440 0 L1440 820 Q720 820 0 820 Z");
    preloader.classList.add("exit");
    setTimeout(() => {
      if (preloader.classList.contains("exit")) preloader.style.display = "none";
    }, 900);
  }

  function advance() {
    index += 1;
    if (index >= greetings.length) {
      finish();
      return;
    }
    helloWord.textContent = greetings[index];
    setTimeout(advance, 150);
  }

  setTimeout(advance, 850);
}
