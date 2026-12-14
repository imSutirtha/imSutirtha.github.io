/**
 * ============================================================================
 * ISLAND MAP TOPOLOGY, 5 LANDMARKS, 10 RANDOMIZED NPC TOPICS & BFS PATHFINDER
 * ============================================================================
 * Rule: Strict naming for Buddz, Coco & Dodo cleanly in every line of copy.
 */

export const TILE_SIZE = 32;
export const MAP_COLS = 44;
export const MAP_ROWS = 30;
export const WORLD_W = MAP_COLS * TILE_SIZE;
export const WORLD_H = MAP_ROWS * TILE_SIZE;

export const TILE_TYPE = {
  WATER: 0,
  GRASS: 1,
  FLOWER: 2,
  PLAZA: 3,
  ROAD: 4,
  PIER: 5
};

export const LANDMARKS = [
  {
    id: "guildhall",
    title: "Engineer’s Guildhall",
    subtitle: "Career Timeline · Education · CV",
    sprite: "bldg_guildhall",
    x: 6,
    y: 7,
    doorX: 8,
    doorY: 11
  },
  {
    id: "arcade",
    title: "Project Arcade",
    subtitle: "11 Case Studies · Playable Gallery",
    sprite: "bldg_arcade",
    x: 19,
    y: 4,
    doorX: 21,
    doorY: 8
  },
  {
    id: "observatory",
    title: "Tech Observatory",
    subtitle: "Android · Spring Boot · Local-First Craft",
    sprite: "bldg_observatory",
    x: 32,
    y: 7,
    doorX: 34,
    doorY: 11
  },
  {
    id: "chill",
    title: "The Chill Zone",
    subtitle: "DarkGoD_Plays · Music · Photography",
    sprite: "bldg_chill",
    x: 31,
    y: 16,
    doorX: 33,
    doorY: 20
  },
  {
    id: "beacon",
    title: "Beacon Pier",
    subtitle: "Availability · Clocks · Portfolio Exit",
    sprite: "bldg_beacon",
    x: 19,
    y: 19,
    doorX: 21,
    doorY: 23
  }
];

export const MAILBOX_SPOT = {
  id: "mailbox",
  label: "Mailbox · Get In Touch",
  x: 18,
  y: 14
};

export const EASTER_EGGS = [
  {
    id: "sunset-bench",
    label: "Evening Overlook",
    x: 9,
    y: 22,
    title: "Quiet Dusk Overlook",
    lines: [
      "Sutirtha pauses here after long sprints to watch the horizon calm down.",
      "Buddz waits along the boulevard while Coco & Dodo inspect nearby flower beds."
    ]
  },
  {
    id: "photo-corner",
    label: "Photography Spot",
    x: 37,
    y: 13,
    title: "Stormy Light Lookout",
    lines: [
      "A clean framing spot aimed across the water toward misty hills.",
      "Capturing fleeting pre-storm geometry keeps eyes sharp for UI balance too."
    ]
  },
  {
    id: "snack-bush",
    label: "Cozy Clearing",
    x: 11,
    y: 14,
    title: "Coco & Dodo’s Favorite Spot",
    lines: [
      "Coco immediately spots hidden treats while Dodo keeps friendly watch around the meadow.",
      "Press [P] or tap Pat anytime to celebrate with Coco & Dodo."
    ]
  }
];

// 10 Approved Preset Randomized Conversation Topics (NPC message -> Sutirtha reply)
export const NPC_TOPICS = [
  {
    topic: "Buddz & Midnight Highway Loops",
    lines: [
      "Still taking Buddz out past midnight across Vidyasagar Setu?",
      "Always — nothing clears a head full of stack traces like midnight air on Buddz."
    ]
  },
  {
    topic: "Coco vs. Dodo House Rules",
    lines: [
      "How do Coco and Dodo behave during evening walks?",
      "Coco negotiates extra snacks with charm; Dodo runs quiet security patrol at every corner."
    ]
  },
  {
    topic: "Mountains vs. Sea",
    lines: [
      "Misty mountains or coastal sea waves for a weekend reset?",
      "Hard choice — cold mountain air sharpens clarity, while ocean waves mute every notification."
    ]
  },
  {
    topic: "Framing Stormy Light",
    lines: [
      "Spotted your lens near the pier — what do you love photographing most?",
      "Calm skies right before rainstorms, street geometry, and candid outdoor frames."
    ]
  },
  {
    topic: "Monsoon Chai & Offline Sync",
    lines: [
      "Kolkata monsoon dropouts slow your deployments?",
      "They actually stress-test offline SQLite retries better than any lab simulator!"
    ]
  },
  {
    topic: "DarkGoD_Plays Sessions",
    lines: [
      "Queueing a late-night co-op or tactical FPS session on DarkGoD_Plays?",
      "Always — warm-up aim, clean comms, and great squad moments across every genre."
    ]
  },
  {
    topic: "Zero-Telemetry Craft",
    lines: [
      "Why engineer apps like Gallery and DimiBox to run completely offline?",
      "Users deserve fast, local-first tools without mandatory accounts or tracking scripts."
    ]
  },
  {
    topic: "Spring Boot Clean Boundaries",
    lines: [
      "One backend rule you never compromise on?",
      "Strict Controller → Service → Repository layers with @RestControllerAdvice handling contracts."
    ]
  },
  {
    topic: "Music & Late-Night Builds",
    lines: [
      "What soundtrack powers deep-focus hours here?",
      "Synth loops and calm rhythms — pairing atmosphere with tactile glass craft."
    ]
  },
  {
    topic: "IST & Global Collaboration",
    lines: [
      "Working out of Kolkata with international teams sounds busy.",
      "IST (UTC+5:30) actually bridges APAC mornings, EU afternoons, and US overlaps neatly."
    ]
  }
];

export const NPC_CAST = [
  { id: "n0", name: "Claude", activity: "Sketching", sprite: "npc_0", x: 14, y: 10, workDir: "left" },
  { id: "n1", name: "ChatGPT", activity: "Chai Stall", sprite: "npc_1", x: 25, y: 15, workDir: "up" },
  { id: "n2", name: "Gemini", activity: "Synth Deck", sprite: "npc_2", x: 16, y: 17, workDir: "up" },
  { id: "n3", name: "Grok", activity: "Stargazing", sprite: "npc_3", x: 28, y: 10, workDir: "right" },
  { id: "n4", name: "Perplexity", activity: "Bookstall", sprite: "npc_4", x: 12, y: 9, workDir: "left" },
  { id: "n5", name: "Copilot", activity: "Photography", sprite: "npc_5", x: 23, y: 24, workDir: "left" }
];

export function buildIslandGrid() {
  const grid = Array.from({ length: MAP_ROWS }, () => Array(MAP_COLS).fill(TILE_TYPE.GRASS));
  const blocked = Array.from({ length: MAP_ROWS }, () => Array(MAP_COLS).fill(false));

  // Water perimeter (2 tiles wide bottom/sides, 1 tile top)
  for (let y = 0; y < MAP_ROWS; y++) {
    for (let x = 0; x < MAP_COLS; x++) {
      if (x <= 1 || x >= MAP_COLS - 2 || y === 0 || y >= MAP_ROWS - 3) {
        grid[y][x] = TILE_TYPE.WATER;
        blocked[y][x] = true;
      } else if ((x * 5 + y * 9) % 13 === 0) {
        grid[y][x] = TILE_TYPE.FLOWER;
      }
    }
  }

  // Wide cobblestone loop road around main island (suited for Buddz & strolling)
  for (let x = 5; x <= 38; x++) {
    grid[12][x] = TILE_TYPE.ROAD;
    grid[13][x] = TILE_TYPE.ROAD;
    grid[22][x] = TILE_TYPE.ROAD;
  }
  for (let y = 9; y <= 22; y++) {
    grid[y][14] = TILE_TYPE.ROAD;
    grid[y][15] = TILE_TYPE.ROAD;
    grid[y][28] = TILE_TYPE.ROAD;
    grid[y][29] = TILE_TYPE.ROAD;
  }

  // Cream stone plaza promenades linking avenues to building doors
  for (let y = 8; y <= 14; y++) {
    for (let x = 19; x <= 23; x++) grid[y][x] = TILE_TYPE.PLAZA;
  }
  for (let x = 6; x <= 10; x++) grid[11][x] = TILE_TYPE.PLAZA;
  for (let x = 32; x <= 36; x++) grid[11][x] = TILE_TYPE.PLAZA;
  for (let x = 31; x <= 35; x++) grid[20][x] = TILE_TYPE.PLAZA;
  for (let x = 19; x <= 23; x++) {
    grid[23][x] = TILE_TYPE.PLAZA;
    grid[24][x] = TILE_TYPE.PLAZA;
  }

  // Harbor Pier extending into southern dusk water (Portfolio Exit Beacon)
  for (let y = 25; y <= 28; y++) {
    for (let x = 20; x <= 22; x++) {
      grid[y][x] = TILE_TYPE.PIER;
      blocked[y][x] = false;
    }
  }

  // Landmark building footprints (4x3 solid collision, leaving doorway walkable)
  for (const b of LANDMARKS) {
    for (let dy = 0; dy < 3; dy++) {
      for (let dx = 0; dx < 4; dx++) {
        blocked[b.y + dy][b.x + dx] = true;
      }
    }
  }

  // Decorative Trees, Twilight Lamps, Benches & Chai Kiosk
  const props = [];
  const treeSpots = [
    [3, 3, "tree_emerald"], [40, 3, "tree_blossom"], [3, 18, "tree_blossom"], [39, 21, "tree_emerald"],
    [25, 4, "tree_blossom"], [17, 4, "tree_emerald"], [4, 9, "tree_emerald"], [38, 8, "tree_blossom"],
    [5, 24, "tree_blossom"], [36, 24, "tree_emerald"], [12, 5, "tree_blossom"], [30, 5, "tree_emerald"]
  ];
  for (const [tx, ty, sp] of treeSpots) {
    props.push({ sprite: sp, x: tx, y: ty, w: 48, h: 56 });
    blocked[ty][tx] = true;
    blocked[ty][tx + 1] = true;
  }

  // Kiosk, Mailbox, NPC Work Stations, Benches & Twilight Streetlamps
  props.push({ sprite: "kiosk", x: 25, y: 14, w: 48, h: 48, steam: true });
  blocked[14][25] = true;
  blocked[14][26] = true;

  props.push({ sprite: "mailbox", x: MAILBOX_SPOT.x, y: MAILBOX_SPOT.y, w: 24, h: 36, mailbox: true });
  blocked[MAILBOX_SPOT.y][MAILBOX_SPOT.x] = true;

  const stations = [
    ["easel", 13, 10, 24, 34, false],
    ["synth_deck", 16, 16, 32, 32, true],
    ["telescope", 29, 10, 24, 34, false],
    ["bookstall", 11, 9, 36, 36, false],
    ["tripod", 22, 24, 24, 34, false]
  ];
  for (const [sp, sx, sy, sw, sh, pulse] of stations) {
    props.push({ sprite: sp, x: sx, y: sy, w: sw, h: sh, pulse });
    blocked[sy][sx] = true;
  }

  for (const n of NPC_CAST) {
    blocked[n.y][n.x] = true;
  }

  for (const [bx, by] of [[10, 21], [35, 13]]) {
    props.push({ sprite: "bench", x: bx, y: by, w: 32, h: 28 });
    blocked[by][bx] = true;
  }
  for (const [lx, ly] of [[13, 11], [27, 11], [13, 21], [29, 21], [18, 24], [24, 24]]) {
    props.push({ sprite: "lamp", x: lx, y: ly, w: 16, h: 48, glow: true });
    blocked[ly][lx] = true;
  }

  return { grid, blocked, props };
}

/** Breadth-First Search grid pathfinder for click-to-move clicks on canvas */
export function findTilePath(blocked, sx, sy, tx, ty) {
  if (tx < 0 || ty < 0 || tx >= MAP_COLS || ty >= MAP_ROWS || blocked[ty][tx]) return [];
  if (sx === tx && sy === ty) return [];
  const q = [[sx, sy]];
  const seen = new Set([`${sx},${sy}`]);
  const parent = new Map();
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];

  while (q.length) {
    const [cx, cy] = q.shift();
    if (cx === tx && cy === ty) {
      const path = [];
      let cur = `${tx},${ty}`;
      while (cur && cur !== `${sx},${sy}`) {
        const [px, py] = cur.split(",").map(Number);
        path.unshift({ x: px * TILE_SIZE + 16, y: py * TILE_SIZE + 16 });
        cur = parent.get(cur);
      }
      return path;
    }
    for (const [dx, dy] of dirs) {
      const nx = cx + dx;
      const ny = cy + dy;
      const k = `${nx},${ny}`;
      if (nx < 0 || ny < 0 || nx >= MAP_COLS || ny >= MAP_ROWS || seen.has(k) || blocked[ny][nx]) continue;
      seen.add(k);
      parent.set(k, `${cx},${cy}`);
      q.push([nx, ny]);
    }
  }
  return [];
}
