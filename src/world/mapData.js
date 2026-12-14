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

// 100 Unique Preset Randomized Conversation Topics (NPC message -> Sutirtha reply)
// Strictly enforces Buddz, Coco & Dodo naming with >=20-turn non-repeat cooldown in entities.js
export const NPC_TOPICS = [
  // 01-10: Buddz, Coco, Dodo & Island Life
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
    topic: "Coco’s Treat Radar",
    lines: [
      "Does Coco seriously hear a wrapper open from two rooms away?",
      "Every single time — Coco has lower latency than any WebSocket listener I’ve written."
    ]
  },
  {
    topic: "Dodo’s Quiet Watch",
    lines: [
      "Notices Dodo always sits near the doorway while you debug late at night.",
      "Dodo keeps silent watch until the build turns green, then demands an ear scratch."
    ]
  },
  {
    topic: "Three Pats for a Dance",
    lines: [
      "Heard Coco and Dodo start orbiting around you if someone pats them enough?",
      "Three good pats in a row and they break into a victory circle every single time!"
    ]
  },
  {
    topic: "Parking Buddz by the Plaza",
    lines: [
      "Why park Buddz instead of cruising everywhere across the island?",
      "Walking slows the pace down — Coco and Dodo prefer inspecting every meadow corner on foot."
    ]
  },
  {
    topic: "Rainy Evening Care for Buddz",
    lines: [
      "Keeping Buddz spotless through Kolkata rainstorms must take patience.",
      "Quick wipe-down after every run — clean hardware lasts just as much as clean code."
    ]
  },
  {
    topic: "Buddz Headlamp Glow",
    lines: [
      "That crisp white beam when you cruise on Buddz through dusk looks sharp.",
      "Had to get the dusk visibility right — late-night loops deserve a proper headlight cone."
    ]
  },
  {
    topic: "Cozy Clearing Regulars",
    lines: [
      "Where do Coco and Dodo run first whenever you open the west meadow gate?",
      "Straight to the Cozy Clearing ✦ spot — half exploring, half hunting hidden treats."
    ]
  },
  {
    topic: "Morning Greeting Duty",
    lines: [
      "Who wakes you up faster — alarm clocks or Coco and Dodo?",
      "Not even close: Coco nudges the hand while Dodo waits politely by the door."
    ]
  },

  // 11-20: Android & Offline-First Architecture
  {
    topic: "Monsoon Chai & Offline Sync",
    lines: [
      "Kolkata monsoon dropouts slow your mobile deployments?",
      "They actually stress-test offline SQLite retries better than any lab simulator!"
    ]
  },
  {
    topic: "5,000+ Daily Survey Records",
    lines: [
      "What kept Food Price Survey fast when handling over five thousand daily field records?",
      "Transactional SQLite writes, indexed draft tables, and strict retry reconciliation."
    ]
  },
  {
    topic: "Sole Android Ownership",
    lines: [
      "What was owning Food Price Survey solo across two years like?",
      "Every crash log, Play Store AAB release, and field edge case stopped at my desk — best teacher ever."
    ]
  },
  {
    topic: "Field Surveyor Battery Budgeting",
    lines: [
      "Do field apps suffer when surveyors work 8 hours on weak mobile networks?",
      "Yes — batching uploads instead of polling continuously saved huge battery and data overhead."
    ]
  },
  {
    topic: "TrackBee Branching Logic",
    lines: [
      "How did TrackBee Survey Tool handle dynamic branching questionnaires smoothly?",
      "By separating rule graphs from XML view rendering so question transitions stay instant."
    ]
  },
  {
    topic: "Android Runtime Permissions",
    lines: [
      "Which Android OS upgrade gave you the trickiest permission edge cases?",
      "Scoped storage and camera permission changes across Android versions needed careful fallback UX."
    ]
  },
  {
    topic: "SalesBeam Media Smoothness",
    lines: [
      "What powered smooth video engagement inside SalesBeam?",
      "ExoPlayer paired with Glide pre-caching and clean OkHttp retry interceptors."
    ]
  },
  {
    topic: "ZIP Archive Diagnostics",
    lines: [
      "Why build ZIP export directly inside the field survey app?",
      "When cellular connectivity disappears completely in rural belts, local ZIP bundles never lose data."
    ]
  },
  {
    topic: "R8 Shrinking Discipline",
    lines: [
      "Still keeping signed Android App Bundles razor-lean with R8?",
      "Always — sub-5 MB release footprints respect real users on budget phones."
    ]
  },
  {
    topic: "Conflict Resolution Timestamps",
    lines: [
      "How do you prevent duplicate submissions during flaky uploads?",
      "Client-side draft IDs combined with timestamp and version reconciliation on sync."
    ]
  },

  // 21-30: Dastaan (Work in Progress)
  {
    topic: "Don’t Just Play Something",
    lines: [
      "What’s the one sentence behind Dastaan that clicked right from day one?",
      "Don’t just play something — enter somewhere built around how you feel right now."
    ]
  },
  {
    topic: "Monsoon Study Room Skin",
    lines: [
      "Which Dastaan focus environment are you tuning most carefully?",
      "Rainy Study Room and Monsoon Kolkata — muted glass surfaces with calm ambient control."
    ]
  },
  {
    topic: "Night Highway Experience",
    lines: [
      "What makes Night Highway inside Dastaan feel distinct from a generic player?",
      "Smoked dashboard glass, subtle headlight accents, and journey ambience instead of clutter."
    ]
  },
  {
    topic: "60 Unique Daily Quotes",
    lines: [
      "Why design Dastaan’s quote engine with fifteen four-part sets instead of random shuffling?",
      "One morning-to-night story stays cohesive all day without repeating inside a fifteen-day cycle."
    ]
  },
  {
    topic: "Zero-Account Onboarding",
    lines: [
      "No login wall at all in Dastaan?",
      "Zero accounts — you type your preferred name once locally and step straight into an atmosphere."
    ]
  },
  {
    topic: "Puja Radio Atmosphere",
    lines: [
      "Will regional cultural spaces like Puja Radio get their own dedicated skin in Dastaan?",
      "Definitely — warm amber glass, festival palettes, and Bengali/Hindi curation baked cleanly in."
    ]
  },
  {
    topic: "Learning Kotlin Through Dastaan",
    lines: [
      "Building Dastaan in Kotlin and Jetpack Compose while sharpening Kotlin from scratch?",
      "Hands-on architecture beats passive tutorials every time — Material 3 state flows click fast."
    ]
  },
  {
    topic: "App Shell vs. Experience Skin",
    lines: [
      "How do Light and Dark themes interact with Dastaan’s room atmospheres?",
      "The app shell follows your Light/Dark setting cleanly while each room keeps its own mood palette."
    ]
  },
  {
    topic: "External Music Links Without Rehosting",
    lines: [
      "How does Dastaan pair atmosphere with tracks responsibly?",
      "Minimal playback controls paired with clean external links to YouTube, Spotify, and Apple Music."
    ]
  },
  {
    topic: "No Settings Tab Rule",
    lines: [
      "Why keep Dastaan’s bottom bar strictly to Home, Explore, and Library?",
      "Less navigation clutter — global tools like Appearance and Sleep Timer tuck neatly into the menu."
    ]
  },

  // 31-40: Local-First & Open-Source Portfolio Projects
  {
    topic: "Zero-Telemetry Craft",
    lines: [
      "Why engineer apps like Gallery and DimiBox to run completely offline?",
      "Users deserve fast, local-first tools without mandatory accounts or tracking scripts."
    ]
  },
  {
    topic: "Neo tvOS on Android TV",
    lines: [
      "304 unit tests on an Android TV UI like Neo tvOS — wasn’t that intense for D-pad screens?",
      "DPAD focus bugs ruin living-room UX fast — automated tests keep every shelf predictable."
    ]
  },
  {
    topic: "DimiBox Document Workflow",
    lines: [
      "What sparked building DimiBox in Flutter & Dart?",
      "Everyday Indian portal uploads fail on exact KB limits and aspect ratios — local-first fixes that safely."
    ]
  },
  {
    topic: "PermissionChecker on JitPack",
    lines: [
      "Is PermissionChecker actually plug-and-play via JitPack?",
      "One Gradle dependency cleanly wraps sequential Android permissions without boilerplate activity overrides."
    ]
  },
  {
    topic: "Form Saathi OCR Privacy",
    lines: [
      "Does Form Saathi send ID card scans anywhere to extract text?",
      "Never — Google ML Kit runs completely on-device so sensitive details stay strictly on your phone."
    ]
  },
  {
    topic: "Noctune Tactile Vibes",
    lines: [
      "Noctune looks remarkably atmospheric for a music experience prototype.",
      "Custom dynamic gradients and motion cues make tracks feel alive right from the first frame."
    ]
  },
  {
    topic: "Nexora Live Desktop Telemetry",
    lines: [
      "Monitoring CPU, GPU, disk, network up/down, and ping inside Nexora looks super clean.",
      "WinUI 3 on .NET 10 gave silky native graphs without sluggish Electron memory overhead."
    ]
  },
  {
    topic: "RyzenOfMac Bridge",
    lines: [
      "What problem made RyzenOfMac fun to wire together?",
      "Tight macOS-style desktop continuity paired seamlessly with Windows hardware ergonomics."
    ]
  },
  {
    topic: "Offline Vault Philosophy",
    lines: [
      "Why build a completely air-gapped Gallery app instead of syncing everything to cloud albums?",
      "Not every personal photo belongs on a remote index — fast encrypted local access feels liberating."
    ]
  },
  {
    topic: "Minimal Dependencies Rule",
    lines: [
      "You seem careful about adding external SDKs to both mobile apps and this portfolio.",
      "Every library adds upgrade debt — vanilla primitives keep load speed and ownership high."
    ]
  },

  // 41-50: Spring Boot, Databases & Engineering Hygiene
  {
    topic: "Spring Boot Clean Boundaries",
    lines: [
      "One backend rule you never compromise on?",
      "Strict Controller → Service → Repository layers with @RestControllerAdvice handling contracts."
    ]
  },
  {
    topic: "PostgreSQL 18 Tuning",
    lines: [
      "Favorite part of pairing Spring Boot 4 with PostgreSQL 18?",
      "Predictable constraints, crisp migration indexing, and rock-solid relational integrity under load."
    ]
  },
  {
    topic: "PUT vs. PATCH Discipline",
    lines: [
      "Do you enforce strict semantic HTTP verbs in REST APIs?",
      "Always — confusing partial updates with full replacements creates silent data loss in production."
    ]
  },
  {
    topic: "Predictable Error Payloads",
    lines: [
      "How does an Android client react best when a backend API throws a validation error?",
      "Only when every endpoint returns one standardized timestamped JSON error envelope from @RestControllerAdvice."
    ]
  },
  {
    topic: "Git Discipline Under Deadlines",
    lines: [
      "What saves teams most often during frantic Friday hotfix releases?",
      "Small, atomic commits with clear scopes and zero untested schema changes snuck in last minute."
    ]
  },
  {
    topic: "Postman Smoke Collections",
    lines: [
      "Do you still keep curated Postman collections alongside Spring Boot repositories?",
      "Yes — executable request suites double as living API contracts between mobile and backend devs."
    ]
  },
  {
    topic: "Defensive UI Validation",
    lines: [
      "Noticed the Mailbox cleared errors the instant someone started typing!",
      "Immediate feedback lowers friction — never scold a user with stale red borders while they fix input."
    ]
  },
  {
    topic: "FIFO Topic Cooldown Trick",
    lines: [
      "Wait — how do you stop 100 chat topics from repeating right after a reshuffle?",
      "Keep a rolling 20-item recent history queue and filter every fresh Fisher-Yates deck against it."
    ]
  },
  {
    topic: "BFS Click-to-Pathfinding",
    lines: [
      "Did you write a whole grid pathfinder just so clicking grass walks cleanly around buildings?",
      "Yep! A lightweight BFS solver in mapData.js keeps Buddz and walking routes snag-free around lamps and kiosks."
    ]
  },
  {
    topic: "Single Source of Truth",
    lines: [
      "Both your main portfolio and /world/ pull from site.config.js and projects.data.js?",
      "Always — updating one CV path or timeline date updates the guildhall and homepage together."
    ]
  },

  // 51-60: Kolkata, Weather, Food & Global Collaboration
  {
    topic: "IST & Global Collaboration",
    lines: [
      "Working out of Kolkata with international teams sounds busy.",
      "IST (UTC+5:30) actually bridges APAC mornings, EU afternoons, and US overlaps neatly."
    ]
  },
  {
    topic: "Best Chai Fuel Spot",
    lines: [
      "Espresso shot or earthen-cup cha before a deep coding session?",
      "Definitely a hot Kolkata kulhad cha right before evening sprints begin!"
    ]
  },
  {
    topic: "Kolkata Evening Traffic vs. Code",
    lines: [
      "How do you survive city rush hour around Park Street and Salt Lake?",
      "Good music in headphones on buses, or waiting until late night when streets open up for Buddz."
    ]
  },
  {
    topic: "Remote, Hybrid, or Onsite?",
    lines: [
      "Which team setup suits your workflow best right now?",
      "Open to Remote, Hybrid, and Onsite roles alike — immediate availability and ready to ship."
    ]
  },
  {
    topic: "Trilingual Focus",
    lines: [
      "Switching between English, Bengali, and Hindi shapes how you build products?",
      "Huge advantage — regional context makes apps like Dastaan feel genuinely warm instead of generic."
    ]
  },
  {
    topic: "Post-Monsoon Breeze",
    lines: [
      "Best weather on the calendar for long evening walks with Coco and Dodo?",
      "Late autumn in Kolkata — crisp dry air right after October showers clear out."
    ]
  },
  {
    topic: "Sundays Near Hooghly",
    lines: [
      "Ever pause along Prinsep Ghat or the pier when you need non-screen perspective?",
      "Nothing beats watching river lights reflect calmly — practically inspired Beacon Pier right here."
    ]
  },
  {
    topic: "Whiteboard Before IDE",
    lines: [
      "Start straight in Android Studio or sketch states on paper first?",
      "Always map states and offline edge cases on paper for fifteen minutes before touching code."
    ]
  },
  {
    topic: "Async Handoffs Done Right",
    lines: [
      "Favorite habit when collaborating across US and European timezones?",
      "Crystal-clear PR notes, screen recordings, and reproducible test steps so no one wakes up blocked."
    ]
  },
  {
    topic: "Immediate Availability Ready",
    lines: [
      "Heard you wrapped up your ResearchRoma Analytics chapter in October 2026!",
      "Yes — wrapped up Oct 30, 2026, sharp from mentoring and QA, and ready to join a strong team immediately."
    ]
  },

  // 61-70: DarkGoD_Plays, PC Gaming & Hardware Tinkering
  {
    topic: "DarkGoD_Plays Sessions",
    lines: [
      "Queueing a late-night co-op or tactical FPS session on DarkGoD_Plays?",
      "Always — warm-up aim, clean comms, and great squad moments across every genre."
    ]
  },
  {
    topic: "AAA Stories vs. Competitive Lobbies",
    lines: [
      "Do you prefer intense multiplayer matches or slow immersive AAA worlds?",
      "Depends on the week — tactical multiplayer for adrenaline, story-heavy AAA worlds to unwind."
    ]
  },
  {
    topic: "Framerate Stability Over Ultra Settings",
    lines: [
      "High eye-candy visuals or silky locked frametimes when tuning PC games?",
      "Locked frametimes win every single time — smooth frame pacing beats unstable ultra sliders."
    ]
  },
  {
    topic: "Origin of DarkGoD_Plays",
    lines: [
      "How long have you been running the DarkGoD_Plays banner across YouTube and Kick?",
      "Started as a creative outlet for gaming highlights, PC tuning experiments, and live squad nights."
    ]
  },
  {
    topic: "Obsidian vs. Neon Battle Station",
    lines: [
      "Full blinding RGB desk setup or subtle amber-and-indigo desk glow?",
      "Subtle cool indigo lighting — enough ambiance without turning the room into a laser show."
    ]
  },
  {
    topic: "Co-op Squad Synergy",
    lines: [
      "What separates a fun gaming squad from a chaotic queue?",
      "Zero tilt when a round goes sideways and quick callouts you can actually trust."
    ]
  },
  {
    topic: "Hardware Tinkering Bench",
    lines: [
      "Still tweaking local PC thermals, fan curves, and Windows utilities on weekends?",
      "Can’t help it — half of Nexora was born directly out of wanting cleaner live rig telemetry."
    ]
  },
  {
    topic: "Dual-Screen Stream Control",
    lines: [
      "Hardest part of streaming while keeping PC latency crisp?",
      "Clean OBS scene routing and disciplined CPU/GPU encoding headroom so gameplay stays snappy."
    ]
  },
  {
    topic: "Retro Arcade Inspiration",
    lines: [
      "Did classic pixel games inspire Project Arcade’s design?",
      "100% — treating software case studies like playable cabinets makes browsing fun instead of dry."
    ]
  },
  {
    topic: "Late-Night Boss Fight Soundtrack",
    lines: [
      "What track type hits hardest during clutch rounds?",
      "High-energy synthwave and driving electronic beats — literally inspired Dastaan’s Gaming skin."
    ]
  },

  // 71-80: Photography, Music, Mountains & Sea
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
    topic: "Music & Late-Night Builds",
    lines: [
      "What soundtrack powers deep-focus hours here?",
      "Synth loops and calm rhythms — pairing atmosphere with tactile glass craft."
    ]
  },
  {
    topic: "Golden Hour vs. Blue Hour",
    lines: [
      "Which slice of daylight wins for street photography?",
      "Blue hour right as streetlamps flicker on against cool indigo clouds — basically this whole island!"
    ]
  },
  {
    topic: "Mountain Hairpin Loops",
    lines: [
      "Dream road trip destination once work clears out?",
      "High mountain mist roads north of Bengal with fresh cold wind and zero slack pings."
    ]
  },
  {
    topic: "Sound of Rain on Glass",
    lines: [
      "Notice how calm dusk chimes sound over the island right now?",
      "Soft non-intrusive ambience keeps exploration peaceful without overwhelming the browser."
    ]
  },
  {
    topic: "Minimal Gear Packing",
    lines: [
      "Heavy camera backpack on trips or just essential glass?",
      "Keep it light — too much heavy gear makes you miss fleeting candid moments in front of you."
    ]
  },
  {
    topic: "Horizon Therapy",
    lines: [
      "What does staring out at an empty sea coastline reset for an engineer?",
      "Remembers how small urgent Jira tickets really are in the grand scheme of life."
    ]
  },
  {
    topic: "Playlist Curation Habit",
    lines: [
      "Do you sort music strictly by genre or by mood and time of day?",
      "Always by mood and hour — that exact instinct turned directly into Dastaan’s architecture."
    ]
  },
  {
    topic: "Capturing Motion Cleanly",
    lines: [
      "Favorite composition rule when shooting street scenes?",
      "Find clean symmetry or leading lines first, then wait patiently for one human element to step in."
    ]
  },

  // 81-90: Engineering Leadership, QA & Problem Solving
  {
    topic: "ResearchRoma QA Mindset",
    lines: [
      "How did leading web & mobile QA at ResearchRoma sharpen your own feature code?",
      "Once you triage production defects full-time, you instinctively write edge-case guards up front."
    ]
  },
  {
    topic: "Mentoring 4+ Developers",
    lines: [
      "Best advice you gave junior engineers during code reviews?",
      "Write code your teammate three months from now can debug in five minutes without guessing."
    ]
  },
  {
    topic: "Human-in-the-Loop AI Flow",
    lines: [
      "Where do AI coding agents shine most versus human architecture?",
      "Agents accelerate scaffolding fast, while humans must own architecture, edge cases, and manual QA."
    ]
  },
  {
    topic: "Reproducing Elusive Bugs",
    lines: [
      "Step one when someone reports an intermittent bug with zero stack trace?",
      "Shrink variables ruthlessly — isolate network, offline state, and permissions until it reproduces reliably."
    ]
  },
  {
    topic: "Dijkstra’s Simplicity Rule",
    lines: [
      "Favorite engineering principle card on your main portfolio?",
      "Dijkstra’s reminder: simplicity is the prerequisite for reliability — clever hacks age poorly."
    ]
  },
  {
    topic: "Martin Fowler on Readability",
    lines: [
      "Why prioritize readable modules instead of dense one-liners?",
      "Machines parse anything; humans maintain software across years of production updates."
    ]
  },
  {
    topic: "Hybrid Attendance Tool Origin",
    lines: [
      "What mattered most when shipping the Hybrid Attendance Tool at ResearchRoma?",
      "Making distributed check-ins effortless for staff while keeping admin audits rock-solid."
    ]
  },
  {
    topic: "M.Sc. Theory in Practice",
    lines: [
      "Does formal Computer Science coursework still show up in daily app work?",
      "Constantly — complexity, database indexing, state machines, and even our BFS island pathfinder!"
    ]
  },
  {
    topic: "Documentation Without Bloat",
    lines: [
      "Why write detailed READMEs and setup guides for open-source projects?",
      "Clean setup checklists turn a personal repo into something anyone can clone and launch smoothly."
    ]
  },
  {
    topic: "Release Readiness Checklist",
    lines: [
      "What never gets skipped before hitting publish on a release build?",
      "Cold-start verification across Light/Dark states, offline retry paths, and responsiveness on small viewports."
    ]
  },

  // 91-100: AI Neighbors, Liquid Glass & Meta Island Banter
  {
    topic: "AI Neighbors at Work",
    lines: [
      "Pretty cool how Claude sketches by the plaza while ChatGPT runs the chai stall!",
      "Every neighbor brings good energy — Gemini mixes dusk beats while Grok watches the stars."
    ]
  },
  {
    topic: "Perplexity’s Research Stall",
    lines: [
      "What is Perplexity busy cross-checking over at the bookstall?",
      "Verifying timestamps, stack citations, and making sure zero fake stats ever slip into the guildhall."
    ]
  },
  {
    topic: "Copilot at Beacon Pier",
    lines: [
      "Spotted Copilot lining up a sunset frame on the tripod near Beacon Pier.",
      "Capturing that exact dusky reflection before visitors sail back to the main portfolio."
    ]
  },
  {
    topic: "Optical Liquid Glass Lens",
    lines: [
      "Wait — those HUD pills actually bend edge light with a real SDF displacement map?",
      "Yes! A runtime Canvas capsule map drives SVG feDisplacementMap with zero heavy WebGL bloat."
    ]
  },
  {
    topic: "Volumetric Cloud Arrival",
    lines: [
      "That cloud curtain glide when jumping between the portfolio and Little World feels nostalgic!",
      "Inspired straight by classic strategy cloud transitions — soft enough never to stall slow devices."
    ]
  },
  {
    topic: "Two Faces, One Identity",
    lines: [
      "Why keep a crisp recruiter portfolio at / alongside an explorable island at /world/?",
      "Recruiters get instant CVs and specs in seconds; curious visitors get an unforgettable adventure."
    ]
  },
  {
    topic: "Unlocked All 8 Stamps Yet?",
    lines: [
      "Have visitors found all three glowing ✦ spots hidden around the island?",
      "Click the Discovered badge in the top bar anytime — the Island Passport gives gentle clues!"
    ]
  },
  {
    topic: "Mailbox Around the Corner",
    lines: [
      "Can hiring managers reach you straight from inside Little World without leaving the island?",
      "Walk up to the MAIL postbox by the plaza or tap Mailbox — messages go straight to my inbox."
    ]
  },
  {
    topic: "Dual Orbit Physics",
    lines: [
      "Saw the two counter-rotating skill rings around your hero photo back on the portfolio!",
      "Android & offline skills orbit clockwise inside while Spring Boot & Cloud spin counter-clockwise outside."
    ]
  },
  {
    topic: "Built With Zero Bundlers",
    lines: [
      "Still amazed this entire portfolio and pixel world runs natively without React or Vite.",
      "Pure HTML5, modular CSS, ES Modules, and Canvas 2D — zero build step and instant GitHub Pages deploys."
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
