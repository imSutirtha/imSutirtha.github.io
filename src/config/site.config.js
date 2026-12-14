/**
 * ============================================================================
 * SITE CONFIGURATION — SINGLE SOURCE OF TRUTH
 * ============================================================================
 * Edit values in this file to update branding, profile photos, metadata,
 * skills terminal entries, work experience chapters, or contact settings
 * across the entire portfolio without hunting through HTML or logic files.
 */

export const SITE_CONFIG = {
  // --------------------------------------------------------------------------
  // 1. PROFILE IMAGE (Single Source of Truth)
  //    Drop any .jpg / .jpeg / .png photo of ANY size into assets/profile/ and
  //    update this single path. It automatically updates:
  //      - Active & background browser tab Favicons (auto-cropped to circle)
  //      - Desktop & mobile navigation bar avatars
  //      - Hero portrait frame (auto-cropped via CSS object-fit: cover)
  //      - Get In Touch profile avatar
  // --------------------------------------------------------------------------
  avatarSrc: "assets/profile/avatar.png",
  // Single-source CV PDF: swap the file inside assets/cv/ and update here once.
  cvSrc: "assets/cv/Sutirtha_Guha_Majumder.pdf",
  personName: "Sutirtha Guha Majumder",
  shortName: "Sutirtha",

  // --------------------------------------------------------------------------
  // 1B. AVAILABILITY, WORK MODES & INTERNATIONAL TIMEZONE COORDINATION
  // --------------------------------------------------------------------------
  availability: {
    statusPill: "AVAILABLE TO JOIN IMMEDIATELY · KOLKATA",
    workModes: "Open to Remote · Hybrid · Onsite Opportunities",
    timezoneSummary:
      "Based in Kolkata, India (IST · UTC+5:30). Open to coordinating working hours with teams across the US, Europe and APAC.",
    worldClocks: [
      { label: "Kolkata (IST)", tz: "Asia/Kolkata" },
      { label: "New York (US)", tz: "America/New_York" },
      { label: "London (EU)", tz: "Europe/London" },
      { label: "Singapore (APAC)", tz: "Asia/Singapore" }
    ]
  },

  // --------------------------------------------------------------------------
  // 1C. DUAL COUNTER-ROTATING ORBITAL SKILLS & ANALYTICS / WORLD PLACEHOLDER
  // --------------------------------------------------------------------------
  orbitSkills: {
    // Inner Ring (Clockwise): Mobile & Offline Core
    inner: [
      { key: "android", label: "Android SDK / TV" },
      { key: "java", label: "Java 11 / 17 / 23" },
      { key: "kotlin", label: "Kotlin" },
      { key: "flutter", label: "Flutter & Dart" },
      { key: "sqlite", label: "SQLite & Room DB" }
    ],
    // Outer Ring (Counter-Clockwise): Backend, Cloud & Release Craft
    outer: [
      { key: "springboot", label: "Spring Boot 4" },
      { key: "postgresql", label: "PostgreSQL" },
      { key: "restapi", label: "REST APIs & OkHttp" },
      { key: "firebase", label: "Firebase" },
      { key: "git", label: "Git & GitHub CI/CD" },
      { key: "aws", label: "AWS S3 & CloudFront" }
    ]
  },

  beyondCode: {
    gaming: {
      handle: "DarkGoD_Plays",
      bannerSrc: "assets/profile/yt-banner.jpg",
      badge: "AAA · FPS · Co-op",
      tagline: "PC Gaming · Multiplayer & AAA · Creator Desk",
      desc: "Competitive tactical FPS, co-op squad sessions, and story-driven AAA titles — capturing highlights, tuning PC hardware & graphics pipelines, and connecting with communities across live platforms.",
      links: [
        { label: "YouTube", url: "https://youtube.com/@DarkGoD_Plays" },
        { label: "Kick", url: "https://kick.com/darkgod-plays" },
        { label: "Gaming IG", url: "https://instagram.com/darkgod_plays" }
      ]
    },
    music: {
      title: "Music & Tinkering",
      desc: "Blending late-night synth & upbeat focus playlists with local-first hardware and software experiments — no cloud crutches required."
    },
    outdoors: {
      title: "Bike Riding · Photography · Mountains & Sea",
      desc: "Midnight highway loops on two wheels, framing stormy skies and candid geometry through photography, and recharging where misty hills meet the coast.",
      instagram: "https://instagram.com/iamsgm10"
    }
  },

  analytics: {
    goatcounterCode: "sutirtha",
    statsJsonUrl: "https://gist.githubusercontent.com/imSutirtha/56961e35255c45a5b7b6e9a1fae7450f/raw/stats.json"
  },

  worldPortal: {
    label: "Explore my Little World",
    hint: "Buddz · Coco · Dodo ↗",
    href: "world/",
    placeholderMode: false
  },

  // --------------------------------------------------------------------------
  // 2. TAB METADATA & SOCIAL CONTACT SETTINGS
  // --------------------------------------------------------------------------
  tabTitleActive: "Portfolio | Sutirtha Guha Majumder — Software Design Engineer",
  tabDescActive:
    "Portfolio of Sutirtha Guha Majumder — Software Design Engineer with 4+ years building offline-first native Android apps, Spring Boot REST APIs, and local-first tools.",
  tabTitleAway: "Come Back To Portfolio · Sutirtha Guha Majumder",
  tabDescAway:
    "Explore Sutirtha Guha Majumder's Android systems, Spring Boot APIs, and interactive software engineering builds.",

  email: "iamsgm10@gmail.com",
  phone: "+91 80162 84855",
  githubUrl: "https://github.com/imSutirtha",
  linkedinUrl: "https://linkedin.com/in/iamsutirtha",
  // Free Formspree endpoint (e.g. "https://formspree.io/f/xxxxxx").
  // Leave empty to use the pre-filled mailto: draft fallback.
  contactEndpoint: "https://formspree.io/f/mqpbqqwd",

  // --------------------------------------------------------------------------
  // 3. MULTILINGUAL PRELOADER GREETINGS (8 Languages)
  //    English, Bengali, Hindi, Japanese, French, Spanish, Italian, German
  // --------------------------------------------------------------------------
  greetings: ["Hello", "নমস্কার", "नमस्ते", "こんにちは", "Bonjour", "Hola", "Ciao", "Hallo"],

  // --------------------------------------------------------------------------
  // 4. TECHNICAL STACK TERMINAL DATA
  // --------------------------------------------------------------------------
  cliOrder: ["android", "backend", "cloud", "ai"],
  cliTabs: [
    { key: "android", label: "--android" },
    { key: "backend", label: "--backend" },
    { key: "cloud", label: "--cloud-ops" },
    { key: "ai", label: "--web-and-ai" }
  ],
  cliStacks: {
    android: {
      cmd: "sutirtha stack --android --offline-first --api-37",
      rows: [
        ["Core Languages", "Java 11 / Java 17, Kotlin (working knowledge), XML Views, Material 3"],
        ["Offline Persistence", "SQLite (transactional seeding & draft state), Room DB, ZIP Export"],
        ["Sync & Networking", "Retrofit, OkHttp, Gson, Timestamp/Version Conflict Reconciliation, Bearer Auth"],
        ["Media & Hardware", "Android TV (API 37), ExoPlayer, Glide, MediaSession, UCrop, PDFBox, GPS"],
        ["Cross-Platform", "Flutter, Dart 3.9+, Google ML Kit OCR, Syncfusion PDF"]
      ]
    },
    backend: {
      cmd: "sutirtha stack --backend --spring-boot-4 --postgres-18",
      rows: [
        ["Java & Framework", "Java 23, Spring Boot 4.0.2, Hibernate / Spring Data JPA, Spring Security"],
        ["API Architecture", "Controller → Service → Repository layering, strict PUT/PATCH, DTO validation"],
        ["Error Contracts", "Centralized @RestControllerAdvice, standardized error & status payloads"],
        ["Databases & Build", "PostgreSQL 18, MariaDB, SQL, Maven, Postman, PHP"]
      ]
    },
    cloud: {
      cmd: "sutirtha stack --cloud --release-engineering",
      rows: [
        ["Object Storage & CDN", "AWS S3, Wasabi S3, CloudFront, Amazon EC2"],
        ["Play Store Delivery", "Signed Android App Bundles (AAB), R8 shrinking (<5 MB builds), hotfixes"],
        ["CI/CD & Tooling", "Git, Gradle Version Catalogs, GitHub Actions, Jira Epics & Sprints"],
        ["Quality & Testing", "Unit Test Suites (304 tests in Neo tvOS), QA/Regression/UAT, Crash Triage"]
      ]
    },
    ai: {
      cmd: "sutirtha stack --web --human-in-the-loop-ai",
      rows: [
        ["Web & Scripting", "HTML5, CSS3, JavaScript, TypeScript, Python"],
        ["AI Engineering Flow", "Agentic implementation paired with human architecture, code review & manual QA"],
        ["Leadership", "Mentored 4+ developers, code-review standards, stakeholder demos & tutorials"],
        ["Spoken Languages", "English · Hindi · Bengali"]
      ]
    }
  },

  // --------------------------------------------------------------------------
  // 5. PROFESSIONAL EXPERIENCE CHAPTERS
  // --------------------------------------------------------------------------
  roles: [
    {
      role: "Software Design Engineer",
      org: "ResearchRoma Analytics Pvt. Ltd. · Kolkata",
      duration: "Jan 2025 – Oct 2026",
      points: [
        "<strong>QA &amp; Release Ownership:</strong> Directed regression testing, defect triage, and release-readiness sign-off for <strong>RomaScript</strong> across web and mobile stakeholders.",
        "<strong>Public Web Delivery:</strong> Engineered and refined <strong>romascript.com</strong> to present survey workflows clearly, paired with product walkthrough videos.",
        "<strong>Human-in-the-Loop AI Engineering:</strong> Accelerated implementation with AI coding agents backed by human architecture, code review, and manual QA.",
        "<strong>Internal Tooling &amp; Mentorship:</strong> Built the <strong>Hybrid Attendance Tool</strong>, mentored <strong>4+ developers</strong>, and translated product goals into Jira epics and sprints."
      ],
      summary: "Coordinated web & mobile QA, launched romascript.com, shipped the Hybrid Attendance Tool, and mentored 4+ engineers.",
      metrics: [
        { val: "4+ Devs", lbl: "Mentored &amp; Reviewed" },
        { val: "RomaScript", lbl: "QA &amp; Live Web Owned" }
      ],
      stack: ["HTML5 / CSS3", "JavaScript", "QA &amp; UAT", "Jira Sprints", "AI-Assisted Review", "Hybrid Attendance Tool"]
    },
    {
      role: "Android Developer",
      org: "Trackbee Data Solution Pvt. Ltd. · Kolkata",
      duration: "Nov 2022 – Dec 2024",
      points: [
        "<strong>Full Android Lifecycle Ownership:</strong> Sole Android developer for <strong>Food Price Survey</strong> across 2+ years — Java architecture, SQLite persistence, Play Store AAB releases, and maintenance.",
        "<strong>High-Volume Field Resilience:</strong> Engineered offline capture, upload retry handling, and timestamp/version reconciliation for <strong>10–15 field surveyors</strong> handling <strong>5,000+ daily records</strong>.",
        "<strong>TrackBee Survey Tool (5K+ Downloads):</strong> Maintained dynamic branching questionnaires, GPS capture, runtime camera permissions, and Android OS compatibility hotfixes.",
        "<strong>Cross-Team Production Support:</strong> Partnered with QA and backend engineers to trace defects, validate REST API payloads, and deliver verified hotfixes."
      ],
      summary: "Owned Food Price Survey (5,000+ daily records) & TrackBee Survey Tool (5K+ downloads) across 2+ years in production.",
      metrics: [
        { val: "5,000+", lbl: "Daily Field Records" },
        { val: "5K+", lbl: "Play Store Installs" }
      ],
      stack: ["Java", "Android SDK", "SQLite", "Retrofit / OkHttp", "Runtime Permissions", "Signed AAB"]
    },
    {
      role: "Software Developer Intern",
      org: "Trackbee Data Solution Pvt. Ltd. · Kolkata",
      duration: "May 2022 – Oct 2022",
      points: [
        "<strong>Native Java Feature Delivery:</strong> Implemented production Android screens and field-survey workflows in native Java inside active production builds.",
        "<strong>Debugging &amp; Release Foundations:</strong> Supported issue reproduction, bug resolution, regression testing, and Play Store release verification alongside senior engineers."
      ],
      summary: "Built native Java Android workflows and established production debugging & release QA foundations.",
      metrics: [
        { val: "6 Mos", lbl: "Engineering Internship" },
        { val: "Java", lbl: "Native Android Base" }
      ],
      stack: ["Java", "Android Studio", "XML Layouts", "Git", "REST APIs", "QA Testing"]
    }
  ],

  // --------------------------------------------------------------------------
  // 6. CLASSIC SOFTWARE ENGINEERING QUOTES
  // --------------------------------------------------------------------------
  quotes: [
    { q: "Simplicity is prerequisite for reliability.", a: "Edsger W. Dijkstra" },
    { q: "Any fool can write code that a computer can understand. Good programmers write code that humans can understand.", a: "Martin Fowler" },
    { q: "Make it work, make it right, make it fast.", a: "Kent Beck" },
    { q: "Premature optimization is the root of all evil.", a: "Donald Knuth" },
    { q: "Clear is better than clever.", a: "Rob Pike" }
  ]
};
