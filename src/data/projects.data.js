/**
 * ============================================================================
 * PROJECT SHOWCASE CATALOG
 * ============================================================================
 * - `img`: Crisp still 1600x900 banner displayed on the 3D showcase carousel.
 * - `modalGif`: Animated 1024x576 preview loaded ONLY while the modal is open.
 * - `shots`: Raw uncropped app screenshots displayed cleanly inside the modal.
 * - `surface`: Luminance hint ("dark" | "light") for dynamic overlay bar text.
 */

export const PROJECTS = [
  {
    id: "neo-tvos",
    title: "Neo tvOS",
    vis: "Public · MIT",
    surface: "dark",
    img: "assets/projects/neo-tvos-banner.jpg",
    modalImg: "assets/projects/neo-tvos-banner.jpg",
    modalGif: "assets/projects/neo-tvos-anim.gif",
    shots: ["assets/shots/neo-tvos-live.png", "assets/shots/neo-tvos-settings.png"],
    desc: "Apple TV-inspired, zero-telemetry launcher for Android TV & Google TV written in native Java 17 (API 37). Features frosted-glass dock, sub-30ms D-pad latency, 304 unit tests, DeviceAdmin lock, and <5 MB R8 APK.",
    highlights: [
      "Zero Kotlin overhead (~15 MB runtime RAM, <5 MB R8 APK)",
      "304 automated unit tests & live weather / lunar clock",
      "1-click HDMI/AV input switcher & CleanYourTV ready"
    ],
    stack: ["Java 17", "Android TV API 37", "R8 <5 MB", "304 Tests", "DeviceAdmin"],
    link: "https://github.com/imSutirtha/neo-tv-os-launcher",
    linkText: "View GitHub Repo ↗"
  },
  {
    id: "dimibox",
    title: "DimiBox",
    vis: "Private Lab",
    surface: "light",
    img: "assets/projects/dimibox-banner.jpg",
    modalImg: "assets/projects/dimibox-banner.jpg",
    modalGif: "assets/projects/dimibox-anim.gif",
    shots: ["assets/shots/dimibox-light.png"],
    desc: "Offline-first Flutter pocket suite housing 46 practical utilities (calculators, converters, QR tools, ML Kit OCR document scan, Syncfusion PDF workshop, compass/level, SHA-256 hash) backed by 56 passing tests.",
    highlights: [
      "46 offline gadgets + 4 starter kits + custom multi-step Flows",
      "Deferred camera permissions & zero cloud uploads",
      "Verified across Android 14 Samsung & Android 17 Pixel"
    ],
    stack: ["Flutter", "Dart 3.9", "ML Kit OCR", "Syncfusion PDF", "56 Tests"],
    link: null
  },
  {
    id: "fps2027",
    title: "FPS 2027 R1",
    vis: "Private Production",
    surface: "light",
    img: "assets/projects/fps-2027-r1-banner.jpg",
    modalImg: "assets/projects/fps-2027-r1-banner.jpg",
    modalGif: "assets/projects/fps-2027-r1-anim.gif",
    shots: ["assets/shots/fps-home.png", "assets/shots/fps-survey.png"],
    desc: "Latest Food Price Survey Android build in Java 17 (SDK 37). Authenticates observers via Bearer tokens, seeds bundled datasets transactionally into SQLite, flags >30% price shifts, and exports ZIP backups.",
    highlights: [
      "Round 1 & Round 2 guided blocks with draft persistence",
      "Sequential & batch upload reconciliation against server API",
      "Diagnostic logs + FileProvider timestamped ZIP export"
    ],
    stack: ["Java 17", "SDK 37", "SQLite", "Retrofit 3 / OkHttp 5", "ZIP Export"],
    link: "https://play.google.com/store/apps/details?id=com.trackbee.foodpricesurvey",
    linkText: "Food Price Survey on Play Store ↗"
  },
  {
    id: "noctune",
    title: "Noctune",
    vis: "Private · Apache 2.0",
    surface: "dark",
    img: "assets/projects/noctune-banner.jpg",
    modalImg: "assets/projects/noctune-banner.jpg",
    modalGif: "assets/projects/noctune-anim.gif",
    desc: "Glassmorphic offline Android music player built on a Service → Repository → LiveData architecture with ExoPlayer, background-safe ForegroundService, and OEM-resilient MediaStyle notifications.",
    highlights: [
      "UI decoupled cleanly from ExoPlayer via PlayerRepository",
      "Hardware button & lockscreen controls via MediaSession",
      "Scoped Android 13+ READ_MEDIA_AUDIO & POST_NOTIFICATIONS"
    ],
    stack: ["Java", "ExoPlayer", "ForegroundService", "MediaSession", "LiveData"],
    link: null
  },
  {
    id: "gallery",
    title: "Gallery",
    vis: "Private Lab",
    surface: "dark",
    img: "assets/projects/gallery-banner.jpg",
    modalImg: "assets/projects/gallery-banner.jpg",
    modalGif: "assets/projects/gallery-anim.gif",
    desc: "Air-gapped AMOLED Android media suite with zero INTERNET permission in its manifest. Combines 60 FPS ViewPager2 + ZoomableImageView matrix gestures, a 30-day byte-preserving vault, and a non-destructive editor.",
    highlights: [
      "Zero network permissions — strictly air-gapped on-device privacy",
      "Double-tap 3x zoom, 1x–5x pinch, boundary-clamped pan handoff",
      "Scoped MediaStore compliance (Android 14–16) & Aleo serif UI"
    ],
    stack: ["Java 11", "SDK 37", "ViewPager2", "Scoped MediaStore", "Zero INTERNET"],
    link: null
  },
  {
    id: "nexora",
    title: "Nexora",
    vis: "Private Lab",
    surface: "dark",
    img: "assets/projects/nexora-banner.jpg",
    modalImg: "assets/projects/nexora-banner.jpg",
    modalGif: "assets/projects/nexora-anim.gif",
    desc: "Local-first glassmorphic command bridge pairing Windows Studio (.NET 10 / WinUI 3 / Kestrel / OBS WebSocket) with an Android Desk Board tracking CPU, GPU, RAM, Network Up/Down, Disk, and Ping over USB adb or cert-pinned TLS.",
    highlights: [
      "Live CPU, GPU, RAM, Network Up/Down, Disk Usage & Ping telemetry",
      "Cert-pinned TLS + AES-GCM security or direct USB adb link",
      "OBS broadcast studio deck with zero external relay servers"
    ],
    stack: [".NET 10 / WinUI 3", "Java Android", "Cert-Pinned TLS", "OBS WebSocket", "adb"],
    link: null
  },
  {
    id: "springboot",
    title: "SpringBoot RESTful APIs",
    vis: "Public · MIT",
    surface: "dark",
    img: "assets/projects/springboot-rest-api-banner.jpg",
    modalImg: "assets/projects/springboot-rest-api-banner.jpg",
    modalGif: "assets/projects/springboot-rest-api-anim.gif",
    desc: "Layered REST API reference crafted with Java 23, Spring Boot 4.0.2, and PostgreSQL 18. Enforces Controller → Service → Repository boundaries, DTO contracts, Bean Validation, and @RestControllerAdvice.",
    highlights: [
      "Strict PUT (full replace) vs PATCH (partial update) semantics",
      "Zero try/catch in controllers via global exception contracts",
      "PostgreSQL 18 + Hibernate JPA persistence built with Maven"
    ],
    stack: ["Java 23", "Spring Boot 4", "PostgreSQL 18", "Hibernate", "Maven"],
    link: "https://github.com/imSutirtha/SpringBoot-Learning---RESTfulAPIs",
    linkText: "View GitHub Repo ↗"
  },
  {
    id: "permission",
    title: "PermissionChecker",
    vis: "Public · JitPack 1.0.0",
    surface: "light",
    img: "assets/projects/permission-checker-banner.jpg",
    modalImg: "assets/projects/permission-checker-banner.jpg",
    modalGif: "assets/projects/permission-checker-anim.gif",
    desc: "Lightweight Java Android library published on JitPack eliminating runtime permission boilerplate with built-in rationale dialogs, 'Don't ask again' detection, Settings redirection, and four clean callbacks.",
    highlights: [
      "onGranted, onDenied, onBlocked, and onJustBlocked callbacks",
      "Pure Java implementation supporting API 28+",
      "Installable via com.github.imSutirtha:PermissionChecker:1.0.0"
    ],
    stack: ["Java", "Android SDK 28+", "JitPack 1.0.0", "MIT License"],
    link: "https://jitpack.io/#imSutirtha/PermissionChecker",
    linkText: "View on JitPack ↗"
  },
  {
    id: "formsaathi",
    title: "Form Saathi",
    vis: "Collaborated · Private",
    surface: "light",
    img: "assets/projects/form-saathi-banner.jpg",
    modalImg: "assets/projects/form-saathi-banner.jpg",
    modalGif: "assets/projects/form-saathi-anim.gif",
    desc: "Approachable offline-first Android document utility (Passport Photo, Photo Compression, Image-to-PDF, PDF Compression) tailored for first-time smartphone users with Material 3 UI, Room history, and EN/HI/BN localization.",
    highlights: [
      "Generous touch targets, 2x2 home grid, zero technical jargon",
      "UCrop precision passport sizing + PDFBox Android compression",
      "Room DB file history with swipeable tabs & EN/HI/BN fonts"
    ],
    stack: ["Java 11", "Material 3", "Room DB", "UCrop", "PDFBox", "EN / HI / BN"],
    link: null
  },
  {
    id: "ryzenofmac",
    title: "RyzenOfMac HacktoStack",
    vis: "Public · MIT",
    surface: "dark",
    img: "assets/projects/ryzenofmac-banner.jpg",
    modalImg: "assets/projects/ryzenofmac-banner.jpg",
    modalGif: "assets/projects/ryzenofmac-anim.gif",
    desc: "Systems automation guide and developer toolchain for running GPU-accelerated macOS on AMD Ryzen Windows 11 hosts via Reims-Go (Metal 3 → Vulkan over QEMU + WHPX) and MacPorts/OpenCore.",
    highlights: [
      "4-layer architecture bridging Windows 11 Pro host to macOS guest",
      "Automated Shell & PowerShell setup with audit scripts",
      "Mobile & backend toolchain setup (Java 23, Flutter, Node)"
    ],
    stack: ["Shell", "PowerShell", "Reims-Go", "MacPorts", "QEMU / WHPX"],
    link: "https://github.com/imSutirtha/RyzenOfMac-HacktoStack",
    linkText: "View GitHub Repo ↗"
  }
];
