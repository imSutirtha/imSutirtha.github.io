/**
 * ============================================================================
 * TECHNOLOGY ICON SPRITE & ACCESSIBLE BADGE RENDERER
 * ============================================================================
 * Injects the self-hosted CC0 Simple Icons SVG <symbol> sprite sheet once into
 * the document, and renders accessible technology badges + modal stack chips
 * with color accents and fallback vector icons.
 */

export const TECH_META = {
  android: { label: "Android", symbol: "si-android", color: "#3ddc84" },
  java: { label: "Java", symbol: "si-java", color: "#f89820" },
  openjdk: { label: "Java 23", symbol: "si-openjdk", color: "#fb923c" },
  kotlin: { label: "Kotlin", symbol: "si-kotlin", color: "#a97bff" },
  flutter: { label: "Flutter", symbol: "si-flutter", color: "#42a5f5" },
  dart: { label: "Dart", symbol: "si-dart", color: "#29b6f6" },
  sqlite: { label: "SQLite / Room", symbol: "si-sqlite", color: "#60a5fa" },
  springboot: { label: "Spring Boot", symbol: "si-springboot", color: "#6db33f" },
  postgresql: { label: "PostgreSQL", symbol: "si-postgresql", color: "#38bdf8" },
  hibernate: { label: "Hibernate JPA", symbol: "si-hibernate", color: "#bcae79" },
  firebase: { label: "Firebase", symbol: "si-firebase", color: "#ffca28" },
  git: { label: "Git", symbol: "si-git", color: "#f05032" },
  github: { label: "GitHub", symbol: "si-github", color: "#e2e8f0" },
  aws: { label: "AWS", symbol: "si-aws", color: "#ff9900" },
  dotnet: { label: ".NET 10 / WinUI 3", symbol: "si-dotnet", color: "#a78bfa" },
  obsstudio: { label: "OBS WebSocket", symbol: "si-obsstudio", color: "#cbd5e1" },
  html5: { label: "HTML5", symbol: "si-html5", color: "#f97316" },
  javascript: { label: "JavaScript", symbol: "si-javascript", color: "#facc15" },
  maven: { label: "Maven", symbol: "si-maven", color: "#fb7185" },
  gradle: { label: "Gradle", symbol: "si-gradle", color: "#2dd4bf" },
  material: { label: "Material 3", symbol: "si-material", color: "#93c5fd" },
  restapi: { label: "REST APIs", symbol: "si-restapi", color: "#34d399" },
  terminal: { label: "Shell / PowerShell", symbol: "si-terminal", color: "#38bdf8" }
};

let spritePromise = null;

/**
 * Loads `assets/icons/tech-sprite.svg` (or custom relative path such as from `/world/`)
 * once into a hidden container on <body> so `<use href="#si-...">` renders cleanly.
 */
export function ensureTechSpriteLoaded(spriteUrl = "assets/icons/tech-sprite.svg") {
  if (document.getElementById("techIconSpriteRoot")) return Promise.resolve();
  if (spritePromise) return spritePromise;

  spritePromise = fetch(spriteUrl)
    .then(res => (res.ok ? res.text() : ""))
    .then(svg => {
      if (!svg || document.getElementById("techIconSpriteRoot")) return;
      const host = document.createElement("div");
      host.id = "techIconSpriteRoot";
      host.setAttribute("aria-hidden", "true");
      host.style.cssText = "position:absolute;width:0;height:0;overflow:hidden;pointer-events:none;";
      host.innerHTML = svg;
      document.body.prepend(host);
    })
    .catch(() => {
      // Safe no-op if unavailable offline; icon slots fall back to clean initials/badges
    });
  return spritePromise;
}

/**
 * Renders an inline accessible tech icon badge with tooltip for showcase cards.
 */
export function renderTechIconBadge(key, size = 14) {
  const meta = TECH_META[key] || { label: key, symbol: "si-terminal", color: "#94a3b8" };
  return `
    <span class="tech-ico-pill" title="${meta.label}" aria-label="${meta.label}" data-tech="${key}">
      <svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true" style="color:${meta.color};fill:currentColor;">
        <use href="#${meta.symbol}"></use>
      </svg>
    </span>
  `;
}

/**
 * Renders a labelled modal chip pairing the brand icon with a readable string label.
 */
export function renderTechModalChip(key, displayText) {
  const meta = TECH_META[key] || { label: displayText || key, symbol: "si-terminal", color: "currentColor" };
  return `
    <span class="tag-float modal-tech-chip">
      <svg width="13" height="13" viewBox="0 0 24 24" aria-hidden="true" style="color:${meta.color};fill:currentColor;flex-shrink:0;">
        <use href="#${meta.symbol}"></use>
      </svg>
      <span>${displayText || meta.label}</span>
    </span>
  `;
}
