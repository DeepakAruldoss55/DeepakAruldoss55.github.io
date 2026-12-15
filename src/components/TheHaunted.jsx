import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import "aos/dist/aos.css";
import AOS from "aos";
import { useEngagement } from "../context/EngagementContext";

const LIVE_GAME_URL = "https://the-haunted-game.github.io/";
const PROMO_BANNER_PATH = "/static/media/img/hunter_game/Haunted_Hospital_Game_Promo.webp";

const TECH_TAGS = [
  "React 18",
  "TypeScript",
  "Vite",
  "Three.js",
  "React Three Fiber",
  "Drei",
  "Zustand",
  "Tailwind CSS",
  "Howler.js",
  "Framer Motion",
  "GSAP"
];

const GAME_FEATURES = [
  {
    icon: "bi-door-open",
    title: "13 Interconnected Horror Rooms",
    description:
      "A continuous first-person progression spanning 13 distinct hospital spaces—from St. Jude Asylum Reception down to the subterranean Floor -13 chamber."
  },
  {
    icon: "bi-search",
    title: "Interactive Clue Investigation",
    description:
      "Inspect reception terminals, patient charts, engraved steel toe tags, reel-to-reel audio tapes, wall etchings, and a Polaroid with a delayed haunted text reveal."
  },
  {
    icon: "bi-puzzle",
    title: "Multi-Type Environmental Puzzles",
    description:
      "Features keypad code locks, ordered sequence mechanisms, and deduction choices backed by a 3-tier progressive hint system and tactile feedback."
  },
  {
    icon: "bi-eye-slash",
    title: "Psychological Horror Without Cheap Jump-Monsters",
    description:
      "Built around atmosphere rather than visible monsters: self-rocking nursery chairs, rolling wheelchairs, knocking behind mirrors, and unsettling silence."
  },
  {
    icon: "bi-flashlight",
    title: "Dynamic Flashlight & Supernatural Torch Disturbance",
    description:
      "Real-time SpotLight beam and fill lighting paired with a scripted disturbance system that causes irregular torch flickering in key rooms."
  },
  {
    icon: "bi-layers",
    title: "Procedural 3D Environments & Atmospheric Fog",
    description:
      "Peeling hospital walls, stained tiles, rusted basement metal, and worn concrete are generated procedurally on HTML5 Canvas textures with per-room exponential fog and lightning flashes."
  },
  {
    icon: "bi-volume-up",
    title: "Spatial Audio & Synchronized Sound Design",
    description:
      "Combines Howler.js and Web Audio API with 3D positional sound cues, room-specific ambiences, and a deduplicated audio manager that prevents overlapping triggers."
  },
  {
    icon: "bi-tv",
    title: "Scripted 3D CRT Video Setpiece (Room 08)",
    description:
      "In The Ring room, a vintage CRT television powers on after 5 seconds of active gameplay, cuts the player's flashlight, and plays a video broadcast mapped onto a 3D mesh."
  },
  {
    icon: "bi-arrow-down-square",
    title: "Cinematic Elevator Descent into Room 13",
    description:
      "A 12-second scripted one-way elevator sequence from Room 12 with cabin vibration, flickering cage lighting, erratic LED floor readouts (B1 → B7 → ERR → -13), and permanently sealed doors."
  },
  {
    icon: "bi-phone",
    title: "Unified Desktop & Mobile Controls",
    description:
      "Supports desktop Pointer Lock (WASD, Shift sprint, E interact, F flashlight, J journal) alongside dedicated dual-zone mobile touch controls for movement and camera look."
  },
  {
    icon: "bi-save",
    title: "Persistent Save, Journal & Accessibility Settings",
    description:
      "Automatically saves room progression, inventory keys, solved puzzles, discovered clues, and completed scare states to localStorage, with configurable graphics and reduced-flashing options."
  }
];

const ROOMS = [
  {
    number: "01",
    name: "Reception",
    subtitle: "St. Jude Asylum Intake",
    atmosphere: "Ringing Telephones & Unseen Footsteps",
    description:
      "Inspect the intake terminal, old desk telephone, and a haunted Polaroid to compute the 3-digit reception drawer code and recover the Ward Key.",
    accent: "#7a8f8a"
  },
  {
    number: "02",
    name: "Patient Ward",
    subtitle: "Isolation Beds",
    atmosphere: "Creaking Beds & Rolling Wheelchairs",
    description:
      "Cross-reference scratched wall markings and stamped bed tags to deduce the 3-bed patient transfer sequence and unlock the compartment beneath Bed 1.",
    accent: "#6d8280"
  },
  {
    number: "03",
    name: "Mirror Room",
    subtitle: "Hall of Reflections",
    atmosphere: "Cracking Glass & Knocking Behind Mirrors",
    description:
      "Decode mirrored, right-to-left glass etchings across the west and east mirrors to reveal the 3-symbol reflection sequence for the Nursery Key.",
    accent: "#658596"
  },
  {
    number: "04",
    name: "Nursery",
    subtitle: "Abandoned Children's Ward",
    atmosphere: "Detuned Music Box & Self-Rocking Chair",
    description:
      "Examine numbered children's crayon drawings along the nursery wall and arrange them chronologically to wind the musical toy box.",
    accent: "#8c7d63"
  },
  {
    number: "05",
    name: "Operating Room",
    subtitle: "Surgical Theater",
    atmosphere: "Falling Scalpels & Faint Heart Monitor",
    description:
      "Study Dr. Vance's surgical telemetry display beside the operating table to input the exact 3-step instrument procedure and open the medical cabinet.",
    accent: "#72948b"
  },
  {
    number: "06",
    name: "Basement",
    subtitle: "Sub-Level Utility Tunnels",
    atmosphere: "Dripping Water & Scratching Inside Walls",
    description:
      "Match wire colors, labels, and voltage ratings while avoiding the faulted 48V circuit to restore power in ascending voltage order (12V → 24V → 36V).",
    accent: "#4a88a6"
  },
  {
    number: "07",
    name: "Morgue",
    subtitle: "Cold Storage",
    atmosphere: "Refrigeration Hum & Sliding Metal Drawers",
    description:
      "Inspect the engraved stainless steel examination plate and cold storage records to identify the unmarked 03:14 AM drawer and release the Chapel Key.",
    accent: "#5c879c"
  },
  {
    number: "08",
    name: "The Ring",
    subtitle: "The Television Ward",
    atmosphere: "Cold Static & Unmarked VHS Broadcast",
    description:
      "Survive a scripted CRT television broadcast that cuts your flashlight mid-room, then combine the VHS tape number and day count to unlock the cabinet.",
    accent: "#4c788a",
    highlight: "Scripted 3D CRT Video Sequence"
  },
  {
    number: "09",
    name: "Chapel",
    subtitle: "Sanctuary of Ashes",
    atmosphere: "Distant Bells & Echoing Chants",
    description:
      "Read the carved sanctuary stone tablet beside the pews to decode the three-step midnight liturgical sequence and open the hidden altar compartment.",
    accent: "#9c714c"
  },
  {
    number: "10",
    name: "Archive",
    subtitle: "Forbidden Records",
    atmosphere: "Falling Papers & Footsteps Between Shelves",
    description:
      "Play the reel-to-reel archive tape and cross-reference the index terminal to match the Class-B restricted shelf with the un-discharged patient dossier.",
    accent: "#857760"
  },
  {
    number: "11",
    name: "The Conjuring – MISS ME",
    subtitle: "Abandoned Chamber",
    atmosphere: "Dead Silence & Blood Written on the Wall",
    description:
      "Investigate the unsettling wall writing and abandoned wardrobe furniture inside a dead-silent chamber to unlock the Final Corridor Key.",
    accent: "#8f2d2d"
  },
  {
    number: "12",
    name: "Final Corridor",
    subtitle: "The Sealed Elevator",
    atmosphere: "Deep Drones, Approaching Footsteps & Final Silence",
    description:
      "Combine the asylum's final seal clues to unlock the old hospital elevator and initiate the one-way subterranean descent.",
    accent: "#b91c1c",
    highlight: "Triggers Elevator Descent"
  },
  {
    number: "13",
    name: "The Curse",
    subtitle: "Floor -13 Subterranean Chamber",
    atmosphere: "Underground Silence & Ritual Echoes",
    description:
      "Reached exclusively via the cinematic elevator descent from Room 12. Once inside, the elevator doors seal permanently—break the final subterranean seal to escape.",
    accent: "#dc2626",
    highlight: "Secret Subterranean Finale"
  }
];

const TECH_STACK = [
  {
    name: "React 18 & TypeScript",
    role: "Application Architecture & Type Safety",
    detail:
      "Structures the 3D scene tree, HUD overlays, clue journal, puzzle modals, and strict interfaces for rooms, objectives, scare lifecycles, and settings."
  },
  {
    name: "Vite 5",
    role: "Build Tooling & Fast Iteration",
    detail:
      "Provides instant hot module replacement during 3D scene tuning and produces an optimized static production bundle deployed to GitHub Pages."
  },
  {
    name: "Three.js, React Three Fiber & Drei",
    role: "Real-Time 3D Rendering Engine",
    detail:
      "Drives the WebGL canvas, ACES Filmic tone mapping, dynamic SpotLight flashlight, exponential atmospheric fog, 3D CRT VideoTexture, and room geometry."
  },
  {
    name: "Zustand",
    role: "Centralized Game State & Persistence",
    detail:
      "Manages phase transitions, inventory, room objectives, puzzle progress, environmental states, scare deduplication flags, and localStorage save/load."
  },
  {
    name: "Howler.js & Web Audio API",
    role: "Spatial & Sequenced Horror Audio",
    detail:
      "Orchestrates ambient drones, positional environmental audio, synchronized elevator descent sound with arrival fade-out, and one-time narrative cues."
  },
  {
    name: "Tailwind CSS, Framer Motion & GSAP",
    role: "Diegetic UI, HUD & Cinematic Transitions",
    detail:
      "Styles the minimal horror HUD, document inspector, puzzle panels, mobile touch interface, and smooth intro/ending screen transitions."
  }
];

const ENGINEERING_AREAS = [
  {
    title: "3D Scene Construction & Procedural PBR Textures",
    points: [
      "All 13 rooms are arranged seamlessly along the Z-axis (from Reception down to Floor -13) inside a persistent WebGL canvas.",
      "A custom TextureGenerator creates peeling hospital walls, stained tiles, rusted steel, and worn concrete on HTML5 Canvas textures at runtime—eliminating heavy external texture downloads and scaling down 0.5x on mobile."
    ]
  },
  {
    title: "Materials, Lighting & Atmospheric Rendering",
    points: [
      "Uses ACESFilmicToneMapping with per-room LightingController profiles controlling FogExp2 density, ambient light, and hemisphere illumination.",
      "Combines a player-mounted SpotLight flashlight and soft PointLight fill with external thunderstorm lightning flashes and emissive puzzle indicators."
    ]
  },
  {
    title: "Camera & Dual-Platform Player Controls",
    points: [
      "Desktop uses Pointer Lock with smooth YXZ Euler mouse look, velocity-damped WASD walking/sprinting, and keyboard shortcuts (E, F, J).",
      "Mobile provides strictly separated non-overlapping sibling touch zones: left 45% virtual joystick and right 55% camera look with short tap-to-interact."
    ]
  },
  {
    title: "Collision & Interaction Systems",
    points: [
      "A 2D AABB CollisionSystem enforces asylum perimeter walls, room dividers, and furniture obstacles with smooth wall sliding.",
      "Doors unlock dynamically when matching keys are collected, while a dedicated collision rule permanently seals the Room 12 elevator behind the player once Room 13 is entered."
    ]
  },
  {
    title: "Audio & 3D Video Playback",
    points: [
      "HorrorAudioManager and AudioSystem coordinate positional sound effects, room ambience, and narrative triggers without audio overlap.",
      "Room 08 binds an HTML5 <video> element to a THREE.VideoTexture on a 3D CRT screen, complete with procedural static noise, pause/resume handling, and flashlight blackout choreography."
    ]
  },
  {
    title: "Performance & Adaptive Rendering",
    points: [
      "An AdaptivePerformanceGuard samples rolling 3-second average FPS during active gameplay and automatically steps graphicsQuality down (high → medium → low) if sustained FPS drops below 24.",
      "Dynamically scales device pixel ratio (DPR), disables shadows/antialiasing on low-tier and mobile devices, and disposes cached textures cleanly on unmount."
    ]
  }
];

const CHALLENGES = [
  {
    title: "Maintaining Smooth 3D Performance Across Desktop & Mobile",
    problem:
      "Rendering 13 richly detailed horror rooms with dynamic lighting, shadows, and textured surfaces in a browser can easily drop frame rates on mobile devices or integrated GPUs.",
    approach:
      "Avoid large static texture payloads and adapt rendering cost dynamically based on real-time hardware performance.",
    solution:
      "Built a procedural CanvasTexture generator that caches textures and scales resolution by 0.5x on mobile, paired with an AdaptivePerformanceGuard that monitors rolling FPS and automatically steps down DPR, shadows, and antialiasing when needed."
  },
  {
    title: "Preventing Duplicate Audio & Overlapping Scare Triggers",
    problem:
      "Re-entering rooms, rapid interaction clicks, or loading saved progress could cause one-time horror audio cues (such as the Room 01 Polaroid reveal or drawer laugh) to replay or stack awkwardly.",
    approach:
      "Track every scripted scare with an explicit lifecycle state and enforce a single authoritative playback entry point.",
    solution:
      "Implemented persisted scareEventStates ('pending' | 'executing' | 'completed') in Zustand, routed cues through HorrorAudioManager with a 240ms interaction debounce, and persisted completion flags to localStorage."
  },
  {
    title: "Synchronizing Video Playback with 3D Objects & Flashlight State",
    problem:
      "Room 08 requires a 3D CRT television to power on exactly 5 seconds after entering, darken the room by switching off the flashlight, handle pause/resume safely, and restore lighting cleanly when the clip ends.",
    approach:
      "Decouple the sequence timeline into an independent phase controller driven by active gameplay time rather than raw wall-clock timers.",
    solution:
      "Created RingTVController to manage the idle → counting_5s → powering_on → playing_video → post_flicker → completed state machine, binding the video element to a THREE.VideoTexture and driving an irregular flashlight flicker envelope on completion."
  },
  {
    title: "Supporting Conflict-Free Desktop & Mobile Controls",
    problem:
      "Window-level touch listeners often cause virtual joystick drags to hijack camera rotation or misfire interactions on mobile screens.",
    approach:
      "Isolate movement and camera touch inputs into non-overlapping DOM zones with independent pointer capture.",
    solution:
      "Built MobileControls with a left 45% movement joystick zone and right 55% camera-look/tap-to-interact zone using touch-action: none, pointer capture, and ResizeObserver metrics, while keeping desktop Pointer Lock isolated in PointerLockManager."
  },
  {
    title: "Choreographing the One-Way Elevator Descent into Room 13",
    problem:
      "Transitioning from Room 12 to subterranean Room 13 needed to feel physically weighty—combining cabin shake, flickering lights, erratic LED floor readouts, synchronized audio, and a permanent lock preventing backtracking.",
    approach:
      "Model the elevator as a deterministic timeline controller that coordinates visuals, camera micro-shake, audio fade-out, and collision boundaries together.",
    solution:
      "Engineered ElevatorController with a 12-second descent timeline (B1 → B2 → B7 → ?? → ERR → -13), synchronized elevator-sound.mp3 volume/fade-out, and a persistent one-way collision seal that locks the North elevator doors once the player steps into Room 13."
  },
  {
    title: "Preserving Progression Across 13 Rooms & Puzzles",
    problem:
      "Multi-step investigation puzzles, discovered clues, unlocked doors, and one-time events must remain consistent across room transitions and browser reloads.",
    approach:
      "Centralize all progression data in a serializable store synchronized with localStorage.",
    solution:
      "Structured Zustand's gameStore to persist current room, inventory keys, opened doors, solved puzzles, per-room puzzle attempts/hints, discovered clues, and completed scare states under a versioned save key."
  }
];

const EXPERIENCE_PILLARS = [
  {
    icon: "bi-compass",
    title: "First-Person Exploration",
    text: "Navigate darkened corridors and claustrophobic wards with responsive movement, spatial depth, and atmospheric exponential fog."
  },
  {
    icon: "bi-journal-text",
    title: "Clue-Driven Investigation",
    text: "Every lock is grounded in environmental evidence—hospital intake logs, surgical telemetry, carved stone tablets, and audio tapes."
  },
  {
    icon: "bi-key",
    title: "Rewarding Puzzle Solving",
    text: "Three distinct puzzle types with progressive 3-tier hints keep tension high without leaving players stuck."
  },
  {
    icon: "bi-building",
    title: "Environmental Storytelling",
    text: "Uncover the mystery of St. Jude Asylum through patient records, children's drawings, and shifting room atmospheres."
  },
  {
    icon: "bi-headphones",
    title: "Atmospheric Spatial Audio",
    text: "Best experienced with headphones in a dark room—distant footsteps, creaking beds, static bursts, and sudden silence drive the suspense."
  },
  {
    icon: "bi-lightning",
    title: "Psychological Tension",
    text: "Subtle supernatural disturbances—flickering flashlights, self-rocking furniture, and scripted cinematic setpieces—build lasting dread."
  }
];

const TheHaunted = () => {
  const { markExplored } = useEngagement();

  useEffect(() => {
    AOS.init({ duration: 950, easing: "ease-out-cubic", once: true });
    window.scrollTo({ top: 0, behavior: "smooth" });
    markExplored("the-haunted");

    const prevTitle = document.title;
    const pageTitle = "THE HAUNTED – 3D Horror Exploration Game | Deepak Aruldoss";
    const pageDescription =
      "Explore THE HAUNTED, a 13-room 3D psychological horror exploration game developed by Deepak Aruldoss. Discover interactive puzzles, immersive environments and cinematic horror experiences.";
    const bannerUrl = `${window.location.origin}${PROMO_BANNER_PATH}`;

    document.title = pageTitle;

    const upsertMeta = (selector, attrName, attrValue, content) => {
      let el = document.querySelector(selector);
      const created = !el;
      const prevContent = el ? el.getAttribute("content") : null;
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attrName, attrValue);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
      return { el, created, prevContent };
    };

    const metaChanges = [
      upsertMeta('meta[name="description"]', "name", "description", pageDescription),
      upsertMeta('meta[property="og:title"]', "property", "og:title", pageTitle),
      upsertMeta('meta[property="og:description"]', "property", "og:description", pageDescription),
      upsertMeta('meta[property="og:type"]', "property", "og:type", "website"),
      upsertMeta('meta[property="og:url"]', "property", "og:url", window.location.href),
      upsertMeta('meta[property="og:image"]', "property", "og:image", bannerUrl)
    ];

    return () => {
      document.title = prevTitle;
      metaChanges.forEach(({ el, created, prevContent }) => {
        if (created) {
          el.remove();
        } else if (prevContent !== null) {
          el.setAttribute("content", prevContent);
        }
      });
    };
  }, [markExplored]);

  return (
    <section
      id="the-haunted-case-study"
      className="section position-relative"
      style={{ paddingTop: "115px", paddingBottom: "80px", overflowX: "clip" }}
    >
      {/* Subtle Scoped Atmospheric Crimson Vignette (confined to this case study) */}
      <div className="haunted-ambient-glow" aria-hidden="true" />

      <div className="container position-relative" style={{ zIndex: 2 }}>
        {/* Top Breadcrumb Bar */}
        <div
          className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4"
          data-aos="fade-down"
        >
          <div className="d-flex align-items-center gap-2 flex-wrap">
            <Link
              to="/projects"
              className="btn glass-v2 text-white px-3 py-2 rounded-pill d-inline-flex align-items-center gap-2"
              style={{ border: "1px solid rgba(220, 38, 38, 0.35)", fontSize: "0.9rem" }}
            >
              <i className="bi bi-arrow-left"></i> Back to Projects
            </Link>
            <span
              className="badge rounded-pill px-3 py-2 fw-semibold"
              style={{
                background: "rgba(220, 38, 38, 0.14)",
                color: "#FCA5A5",
                border: "1px solid rgba(220, 38, 38, 0.4)"
              }}
            >
              <i className="bi bi-controller me-1"></i> 3D Game Engineering Case Study
            </span>
          </div>
        </div>

        {/* ================================================================ */}
        {/* SECTION 1 – HERO                                                 */}
        {/* ================================================================ */}
        <div
          className="glass-v2 p-4 p-lg-5 rounded-5 mb-5 position-relative overflow-hidden"
          data-aos="fade-up"
          style={{
            border: "1px solid rgba(220, 38, 38, 0.42)",
            background:
              "radial-gradient(circle at 80% 15%, rgba(185, 28, 28, 0.22), rgba(16, 185, 129, 0.08) 46%, rgba(9, 13, 22, 0.96) 78%)",
            boxShadow: "0 25px 60px -15px rgba(0, 0, 0, 0.85), 0 0 40px rgba(220, 38, 38, 0.12)"
          }}
        >
          <div className="row align-items-center g-4 g-lg-5">
            <div className="col-lg-6">
              <div className="d-flex flex-wrap gap-2 mb-3">
                <span
                  className="badge rounded-pill px-3 py-2 text-uppercase fw-bold"
                  style={{
                    background: "rgba(220, 38, 38, 0.18)",
                    color: "#FCA5A5",
                    border: "1px solid rgba(248, 113, 113, 0.45)",
                    letterSpacing: "1px",
                    fontSize: "0.75rem"
                  }}
                >
                  Personal Project • 13 Rooms
                </span>
                <span
                  className="badge rounded-pill px-3 py-2 fw-semibold"
                  style={{
                    background: "rgba(16, 185, 129, 0.14)",
                    color: "#34D399",
                    border: "1px solid rgba(16, 185, 129, 0.35)",
                    fontSize: "0.75rem"
                  }}
                >
                  Desktop &amp; Mobile WebGL
                </span>
              </div>

              <h1
                className="text-white fw-900 mb-2"
                style={{ fontSize: "clamp(2.4rem, 5vw, 3.8rem)", letterSpacing: "-0.03em", lineHeight: 1.05 }}
              >
                THE <span style={{ color: "#EF4444" }}>HAUNTED</span>
              </h1>
              <p
                className="fw-semibold mb-3"
                style={{ color: "#FCA5A5", fontSize: "1.2rem", letterSpacing: "0.03em" }}
              >
                A 3D Horror Exploration Game
              </p>
              <p className="text-white-50 mb-4" style={{ fontSize: "1.05rem", lineHeight: 1.8 }}>
                Step into an abandoned hospital where every corridor hides a mystery. Explore 13
                rooms, discover hidden clues, solve environmental puzzles and experience
                psychological horror through immersive 3D environments, atmospheric lighting and
                synchronized sound effects.
              </p>

              {/* Technology Tags */}
              <div className="d-flex flex-wrap gap-2 mb-4">
                {TECH_TAGS.map((tag) => (
                  <span
                    key={tag}
                    className="badge rounded-pill px-3 py-2 fw-medium"
                    style={{
                      background: "rgba(15, 23, 42, 0.85)",
                      color: "#E2E8F0",
                      border: "1px solid rgba(148, 163, 184, 0.25)",
                      fontSize: "0.78rem"
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Hero CTA Buttons (Single Primary Game CTA on Case Study) */}
              <div className="d-flex flex-wrap gap-3">
                <a
                  href={LIVE_GAME_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn px-4 py-3 rounded-4 fw-bold text-white d-inline-flex align-items-center gap-2"
                  style={{
                    background: "linear-gradient(135deg, #DC2626, #991B1B)",
                    border: "1px solid rgba(248, 113, 113, 0.5)",
                    boxShadow: "0 12px 28px -6px rgba(220, 38, 38, 0.5)"
                  }}
                >
                  <i className="bi bi-play-fill fs-5"></i> Play THE HAUNTED{" "}
                  <i className="bi bi-box-arrow-up-right ms-1" style={{ fontSize: "0.78rem" }}></i>
                </a>
                <Link
                  to="/projects"
                  className="btn glass-v2 text-white px-4 py-3 rounded-4 fw-bold d-inline-flex align-items-center gap-2"
                  style={{
                    border: "1px solid rgba(16, 185, 129, 0.4)",
                    background: "rgba(16, 185, 129, 0.12)"
                  }}
                >
                  <i className="bi bi-grid-3x3-gap"></i> Back to Projects
                </Link>
              </div>
            </div>

            <div className="col-lg-6">
              <div
                className="rounded-4 overflow-hidden position-relative"
                style={{
                  border: "1px solid rgba(220, 38, 38, 0.45)",
                  boxShadow: "0 24px 55px -12px rgba(0, 0, 0, 0.9)"
                }}
              >
                <img
                  src={`${process.env.PUBLIC_URL}${PROMO_BANNER_PATH}`}
                  alt="THE HAUNTED — 3D Horror Exploration Game Promotional Banner"
                  className="img-fluid w-100"
                  style={{ display: "block", objectFit: "cover" }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Compact Project Timeline Card (Near Hero) */}
        <div
          className="glass-v2 p-3 p-md-4 rounded-4 mb-5"
          data-aos="fade-up"
          style={{
            border: "1px solid rgba(16, 185, 129, 0.24)",
            background: "rgba(9, 13, 22, 0.82)"
          }}
        >
          <div className="row g-3 align-items-center">
            <div className="col-md-4">
              <div className="d-flex align-items-center gap-3">
                <div
                  className="rounded-3 d-flex align-items-center justify-content-center flex-shrink-0"
                  style={{
                    width: "42px",
                    height: "42px",
                    background: "rgba(220, 38, 38, 0.16)",
                    border: "1px solid rgba(220, 38, 38, 0.38)",
                    color: "#FCA5A5"
                  }}
                >
                  <i className="bi bi-clock-history fs-5"></i>
                </div>
                <div>
                  <div
                    className="text-uppercase fw-bold"
                    style={{ color: "#94A3B8", fontSize: "0.7rem", letterSpacing: "0.8px" }}
                  >
                    Total Duration
                  </div>
                  <div className="text-white fw-bold">1 Month (Development + Testing)</div>
                </div>
              </div>
            </div>
            <div className="col-md-4 border-md-start border-white border-opacity-10">
              <div className="ps-md-3">
                <div
                  className="text-uppercase fw-bold"
                  style={{ color: "#34D399", fontSize: "0.7rem", letterSpacing: "0.8px" }}
                >
                  Development
                </div>
                <div className="text-white-50 small">Part of the one-month project timeline.</div>
              </div>
            </div>
            <div className="col-md-4 border-md-start border-white border-opacity-10">
              <div className="ps-md-3">
                <div
                  className="text-uppercase fw-bold"
                  style={{ color: "#FBBF24", fontSize: "0.7rem", letterSpacing: "0.8px" }}
                >
                  Testing
                </div>
                <div className="text-white-50 small">Included within the same one-month timeline.</div>
              </div>
            </div>
          </div>
        </div>

        {/* ================================================================ */}
        {/* SECTION 2 – PROJECT OVERVIEW                                     */}
        {/* ================================================================ */}
        <div className="mb-5" data-aos="fade-up">
          <div className="d-flex align-items-center gap-2 mb-3">
            <span className="haunted-section-pill">01 / Overview</span>
            <h2 className="text-white fw-bold mb-0" style={{ fontSize: "clamp(1.6rem, 3vw, 2.2rem)" }}>
              Project Overview
            </h2>
          </div>

          <div
            className="glass-v2 p-4 p-lg-5 rounded-4"
            style={{ border: "1px solid rgba(16, 185, 129, 0.2)" }}
          >
            <div className="row g-4">
              <div className="col-lg-7">
                <h3 className="text-white h5 fw-bold mb-3">
                  Atmospheric 3D Psychological Horror Built for the Modern Browser
                </h3>
                <p className="text-white-50 mb-3" style={{ lineHeight: 1.85 }}>
                  <strong className="text-white">THE HAUNTED</strong> is a first-person 3D
                  psychological horror exploration game set inside the abandoned{" "}
                  <strong className="text-white">St. Jude Asylum</strong>. Rather than relying on
                  visible monsters or repetitive jumpscares, the game builds tension through
                  darkness, directional flashlight beams, spatial audio cues, environmental
                  storytelling, and tightly choreographed scripted sequences.
                </p>
                <p className="text-white-50 mb-3" style={{ lineHeight: 1.85 }}>
                  This personal project was created to push practical{" "}
                  <strong className="text-white">
                    3D web development, real-time WebGL rendering, interactive environments, and
                    browser-based gameplay engineering
                  </strong>
                  . Every corridor, locked compartment, sound trigger, and camera transition runs
                  natively in the browser with no downloads or plugins required.
                </p>
                <p className="text-white-50 mb-0" style={{ lineHeight: 1.85 }}>
                  Players explore 13 interconnected rooms along a continuous spatial layout—reading
                  patient dossiers, interpreting mirrored etchings, restoring basement circuits,
                  surviving a scripted CRT television broadcast, and descending in a sealed elevator
                  to subterranean Floor -13. The entire project was completed in a{" "}
                  <strong className="text-white">total duration of 1 month</strong>, encompassing
                  both development and testing within the same one-month timeline.
                </p>
              </div>
              <div className="col-lg-5">
                <div className="row g-3">
                  {[
                    { label: "Explorable Rooms", value: "13", note: "Reception to Floor -13", color: "#F87171" },
                    { label: "Rendering", value: "WebGL", note: "Three.js + React Three Fiber", color: "#34D399" },
                    { label: "Controls", value: "Dual", note: "Desktop Pointer Lock & Mobile Touch", color: "#FBBF24" },
                    { label: "Textures", value: "100%", note: "Procedural Canvas PBR Surfaces", color: "#38BDF8" }
                  ].map((stat) => (
                    <div className="col-6" key={stat.label}>
                      <div
                        className="p-3 rounded-4 h-100"
                        style={{
                          background: "rgba(9, 13, 22, 0.78)",
                          border: "1px solid rgba(148, 163, 184, 0.16)"
                        }}
                      >
                        <div className="fw-900 mb-1" style={{ fontSize: "1.75rem", color: stat.color }}>
                          {stat.value}
                        </div>
                        <div className="text-white fw-semibold small">{stat.label}</div>
                        <div className="text-white-50" style={{ fontSize: "0.78rem" }}>
                          {stat.note}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ================================================================ */}
        {/* SECTION 3 – GAME FEATURES                                        */}
        {/* ================================================================ */}
        <div className="mb-5" data-aos="fade-up">
          <div className="d-flex align-items-center gap-2 mb-3">
            <span className="haunted-section-pill">02 / Capabilities</span>
            <h2 className="text-white fw-bold mb-0" style={{ fontSize: "clamp(1.6rem, 3vw, 2.2rem)" }}>
              Implemented Game Features
            </h2>
          </div>

          <div className="row g-3 g-lg-4">
            {GAME_FEATURES.map((feature, idx) => (
              <div className="col-md-6 col-xl-4" key={feature.title} data-aos="fade-up" data-aos-delay={(idx % 3) * 60}>
                <div
                  className="glass-v2 p-4 rounded-4 h-100 d-flex flex-column"
                  style={{ border: "1px solid rgba(148, 163, 184, 0.18)" }}
                >
                  <div
                    className="d-inline-flex align-items-center justify-content-center rounded-3 mb-3"
                    style={{
                      width: "44px",
                      height: "44px",
                      background: "rgba(220, 38, 38, 0.14)",
                      border: "1px solid rgba(220, 38, 38, 0.35)",
                      color: "#FCA5A5"
                    }}
                  >
                    <i className={`bi ${feature.icon} fs-5`}></i>
                  </div>
                  <h3 className="text-white h6 fw-bold mb-2">{feature.title}</h3>
                  <p className="text-white-50 small mb-0" style={{ lineHeight: 1.7 }}>
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ================================================================ */}
        {/* SECTION 4 – ROOM EXPLORATION (ALL 13 ROOMS)                      */}
        {/* ================================================================ */}
        <div className="mb-5" data-aos="fade-up">
          <div className="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-3">
            <div className="d-flex align-items-center gap-2">
              <span className="haunted-section-pill">03 / World Design</span>
              <h2 className="text-white fw-bold mb-0" style={{ fontSize: "clamp(1.6rem, 3vw, 2.2rem)" }}>
                13-Room Exploration Progression
              </h2>
            </div>
            <span className="text-white-50 small">
              Continuous Z-axis asylum progression ending in the one-way elevator descent to Floor -13
            </span>
          </div>

          <div className="row g-3">
            {ROOMS.map((room, idx) => (
              <div
                className={room.number === "13" ? "col-12" : "col-md-6 col-lg-4"}
                key={room.number}
                data-aos="fade-up"
                data-aos-delay={(idx % 3) * 50}
              >
                <div
                  className="glass-v2 p-4 rounded-4 h-100 position-relative overflow-hidden"
                  style={{
                    border:
                      room.number === "13"
                        ? "1px solid rgba(220, 38, 38, 0.55)"
                        : "1px solid rgba(148, 163, 184, 0.18)",
                    background:
                      room.number === "13"
                        ? "linear-gradient(135deg, rgba(127, 29, 29, 0.28) 0%, rgba(9, 13, 22, 0.94) 65%)"
                        : undefined
                  }}
                >
                  {/* Top room accent bar */}
                  <div
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      right: 0,
                      height: "3px",
                      background: room.accent
                    }}
                  />
                  <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
                    <span
                      className="badge rounded-pill px-2 py-1 fw-bold"
                      style={{
                        background: "rgba(15, 23, 42, 0.9)",
                        color: room.number === "13" ? "#FCA5A5" : "#34D399",
                        border: `1px solid ${room.number === "13" ? "rgba(220, 38, 38, 0.5)" : "rgba(16, 185, 129, 0.35)"}`,
                        fontSize: "0.75rem"
                      }}
                    >
                      ROOM {room.number}
                    </span>
                    {room.highlight && (
                      <span
                        className="badge rounded-pill px-2 py-1 fw-semibold"
                        style={{
                          background: "rgba(220, 38, 38, 0.18)",
                          color: "#FCA5A5",
                          border: "1px solid rgba(248, 113, 113, 0.4)",
                          fontSize: "0.7rem"
                        }}
                      >
                        {room.highlight}
                      </span>
                    )}
                  </div>

                  <h3 className="text-white h5 fw-bold mb-1">{room.name}</h3>
                  <div className="small fw-semibold mb-2" style={{ color: "#94A3B8" }}>
                    {room.subtitle}
                  </div>
                  <div
                    className="small mb-2 d-inline-flex align-items-center gap-1"
                    style={{ color: "#FBBF24", fontSize: "0.78rem" }}
                  >
                    <i className="bi bi-soundwave"></i> {room.atmosphere}
                  </div>
                  <p className="text-white-50 small mb-0" style={{ lineHeight: 1.7 }}>
                    {room.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ================================================================ */}
        {/* SECTION 5 – TECHNICAL IMPLEMENTATION                             */}
        {/* ================================================================ */}
        <div className="mb-5" data-aos="fade-up">
          <div className="d-flex align-items-center gap-2 mb-3">
            <span className="haunted-section-pill">04 / Engineering</span>
            <h2 className="text-white fw-bold mb-0" style={{ fontSize: "clamp(1.6rem, 3vw, 2.2rem)" }}>
              Technical Implementation
            </h2>
          </div>

          {/* Technology Stack Grid */}
          <div className="row g-3 mb-4">
            {TECH_STACK.map((item) => (
              <div className="col-md-6 col-lg-4" key={item.name}>
                <div
                  className="glass-v2 p-4 rounded-4 h-100"
                  style={{ border: "1px solid rgba(16, 185, 129, 0.22)" }}
                >
                  <div className="small fw-bold text-uppercase mb-1" style={{ color: "#34D399", fontSize: "0.72rem", letterSpacing: "0.8px" }}>
                    {item.role}
                  </div>
                  <h3 className="text-white h6 fw-bold mb-2">{item.name}</h3>
                  <p className="text-white-50 small mb-0" style={{ lineHeight: 1.65 }}>
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Engineering Subsystems */}
          <div
            className="glass-v2 p-4 p-lg-5 rounded-4"
            style={{ border: "1px solid rgba(148, 163, 184, 0.2)" }}
          >
            <h3 className="text-white h5 fw-bold mb-4">Core Systems Architecture</h3>
            <div className="row g-4">
              {ENGINEERING_AREAS.map((area) => (
                <div className="col-md-6" key={area.title}>
                  <h4 className="text-white h6 fw-bold mb-2 d-flex align-items-center gap-2">
                    <i className="bi bi-cpu text-primary"></i> {area.title}
                  </h4>
                  <ul className="list-unstyled mb-0">
                    {area.points.map((pt, i) => (
                      <li key={i} className="text-white-50 small mb-2 d-flex align-items-start gap-2" style={{ lineHeight: 1.65 }}>
                        <i className="bi bi-chevron-right mt-1" style={{ color: "#F87171", fontSize: "0.72rem" }}></i>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ================================================================ */}
        {/* SECTION 6 – DEVELOPMENT CHALLENGES AND SOLUTIONS                 */}
        {/* ================================================================ */}
        <div className="mb-5" data-aos="fade-up">
          <div className="d-flex align-items-center gap-2 mb-3">
            <span className="haunted-section-pill">05 / Problem Solving</span>
            <h2 className="text-white fw-bold mb-0" style={{ fontSize: "clamp(1.6rem, 3vw, 2.2rem)" }}>
              Development Challenges &amp; Solutions
            </h2>
          </div>

          <div className="row g-4">
            {CHALLENGES.map((item, idx) => (
              <div className="col-lg-6" key={item.title} data-aos="fade-up" data-aos-delay={(idx % 2) * 80}>
                <div
                  className="glass-v2 p-4 rounded-4 h-100 d-flex flex-column"
                  style={{ border: "1px solid rgba(220, 38, 38, 0.24)" }}
                >
                  <div className="d-flex align-items-center gap-2 mb-3">
                    <span
                      className="badge rounded-pill px-2 py-1 fw-bold"
                      style={{
                        background: "rgba(220, 38, 38, 0.16)",
                        color: "#FCA5A5",
                        border: "1px solid rgba(220, 38, 38, 0.35)"
                      }}
                    >
                      Challenge 0{idx + 1}
                    </span>
                    <h3 className="text-white h6 fw-bold mb-0">{item.title}</h3>
                  </div>

                  <div className="mb-2">
                    <span className="small fw-bold text-uppercase" style={{ color: "#F87171", fontSize: "0.72rem" }}>
                      1. Problem:
                    </span>
                    <p className="text-white-50 small mb-0 mt-1" style={{ lineHeight: 1.65 }}>
                      {item.problem}
                    </p>
                  </div>

                  <div className="mb-2">
                    <span className="small fw-bold text-uppercase" style={{ color: "#FBBF24", fontSize: "0.72rem" }}>
                      2. Approach:
                    </span>
                    <p className="text-white-50 small mb-0 mt-1" style={{ lineHeight: 1.65 }}>
                      {item.approach}
                    </p>
                  </div>

                  <div>
                    <span className="small fw-bold text-uppercase" style={{ color: "#34D399", fontSize: "0.72rem" }}>
                      3. Implemented Solution:
                    </span>
                    <p className="text-white-50 small mb-0 mt-1" style={{ lineHeight: 1.65 }}>
                      {item.solution}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ================================================================ */}
        {/* SECTION 7 – GAMEPLAY EXPERIENCE                                  */}
        {/* ================================================================ */}
        <div className="mb-5 pb-lg-2" data-aos="fade-up">
          <div className="d-flex align-items-center gap-2 mb-3">
            <span className="haunted-section-pill">06 / Player Experience</span>
            <h2 className="text-white fw-bold mb-0" style={{ fontSize: "clamp(1.6rem, 3vw, 2.2rem)" }}>
              Gameplay Experience
            </h2>
          </div>

          <div
            className="glass-v2 p-4 p-lg-5 rounded-4 position-relative overflow-hidden"
            style={{
              border: "1px solid rgba(148, 163, 184, 0.2)",
              background:
                "radial-gradient(circle at 15% 20%, rgba(185, 28, 28, 0.12), rgba(9, 13, 22, 0.94) 65%)"
            }}
          >
            <div className="row g-4">
              {EXPERIENCE_PILLARS.map((pillar) => (
                <div className="col-md-6 col-lg-4" key={pillar.title}>
                  <div className="d-flex align-items-start gap-3">
                    <div
                      className="rounded-3 d-flex align-items-center justify-content-center flex-shrink-0"
                      style={{
                        width: "40px",
                        height: "40px",
                        background: "rgba(16, 185, 129, 0.14)",
                        border: "1px solid rgba(16, 185, 129, 0.35)",
                        color: "#34D399"
                      }}
                    >
                      <i className={`bi ${pillar.icon}`}></i>
                    </div>
                    <div>
                      <h3 className="text-white h6 fw-bold mb-1">{pillar.title}</h3>
                      <p className="text-white-50 small mb-0" style={{ lineHeight: 1.65 }}>
                        {pillar.text}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div
              className="mt-4 pt-3 border-top border-white border-opacity-10 d-flex flex-wrap align-items-center gap-3 text-white-50 small"
            >
              <span className="d-inline-flex align-items-center gap-2">
                <i className="bi bi-headphones text-primary"></i> Recommended with headphones for directional audio cues
              </span>
              <span className="d-none d-sm-inline opacity-50">•</span>
              <span className="d-inline-flex align-items-center gap-2">
                <i className="bi bi-display text-primary"></i> Playable on desktop and mobile browsers
              </span>
            </div>
          </div>
        </div>

        {/* ================================================================ */}
        {/* SECTION 8 – PROJECT INFORMATION & CLOSING SUMMARY                */}
        {/* ================================================================ */}
        <div data-aos="fade-up">
          <div className="d-flex align-items-center gap-2 mb-3">
            <span className="haunted-section-pill">07 / Details</span>
            <h2 className="text-white fw-bold mb-0" style={{ fontSize: "clamp(1.6rem, 3vw, 2.2rem)" }}>
              Project Information
            </h2>
          </div>

          <div
            className="glass-v2 p-4 p-lg-5 rounded-4"
            style={{ border: "1px solid rgba(16, 185, 129, 0.22)" }}
          >
            <div className="row g-3">
              {[
                { label: "Project", value: "THE HAUNTED" },
                { label: "Type", value: "Personal Project" },
                { label: "Category", value: "3D Horror Exploration Game" },
                { label: "Rooms", value: "13 (Reception → Floor -13)" },
                { label: "Platform", value: "Browser WebGL (Desktop & Mobile)" },
                { label: "Developer", value: "Deepak Aruldoss" }
              ].map((info) => (
                <div className="col-sm-6 col-lg-4" key={info.label}>
                  <div
                    className="p-3 rounded-3 h-100"
                    style={{
                      background: "rgba(9, 13, 22, 0.72)",
                      border: "1px solid rgba(148, 163, 184, 0.15)"
                    }}
                  >
                    <div
                      className="text-uppercase fw-bold mb-1"
                      style={{ color: "#94A3B8", fontSize: "0.72rem", letterSpacing: "0.8px" }}
                    >
                      {info.label}
                    </div>
                    <div className="text-white fw-semibold">{info.value}</div>
                  </div>
                </div>
              ))}
              <div className="col-12">
                <div
                  className="p-3 rounded-3 d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-2"
                  style={{
                    background: "rgba(9, 13, 22, 0.72)",
                    border: "1px solid rgba(220, 38, 38, 0.28)"
                  }}
                >
                  <div>
                    <div
                      className="text-uppercase fw-bold mb-1"
                      style={{ color: "#FCA5A5", fontSize: "0.72rem", letterSpacing: "0.8px" }}
                    >
                      Total Duration (Development + Testing)
                    </div>
                    <div className="text-white fw-semibold">
                      1 Month (Development + Testing Combined)
                    </div>
                  </div>
                  <div className="text-white-50 small">
                    Both development and testing were completed within the same one-month timeline.
                  </div>
                </div>
              </div>
            </div>

            {/* Clean Closing Summary & Creator Credit */}
            <div className="border-top border-white border-opacity-10 pt-4 mt-4 d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
              <div>
                <p className="text-white-50 small mb-1" style={{ maxWidth: "620px", lineHeight: 1.7 }}>
                  THE HAUNTED demonstrates end-to-end 3D web game architecture—combining procedural
                  textures, real-time lighting, spatial audio, adaptive performance management, and
                  scripted interactive storytelling in React and Three.js.
                </p>
                <p className="text-white-50 small mb-0" style={{ opacity: 0.75 }}>
                  Designed &amp; engineered by <strong className="text-white">Deepak Aruldoss</strong> • &copy; 2026 Deepak Aruldoss. All Rights Reserved.
                </p>
              </div>
              <Link
                to="/projects"
                className="btn glass-v2 text-white px-4 py-2 rounded-pill fw-semibold d-inline-flex align-items-center gap-2 flex-shrink-0"
                style={{ border: "1px solid rgba(16, 185, 129, 0.35)" }}
              >
                <i className="bi bi-arrow-left"></i> Back to Projects
              </Link>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .haunted-ambient-glow {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 540px;
          background: radial-gradient(ellipse at 50% 10%, rgba(185, 28, 28, 0.18), transparent 70%);
          pointer-events: none;
          z-index: 1;
        }
        .haunted-section-pill {
          display: inline-block;
          padding: 5px 12px;
          border-radius: 999px;
          font-size: 0.74rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.8px;
          background: rgba(220, 38, 38, 0.16);
          color: #FCA5A5;
          border: 1px solid rgba(220, 38, 38, 0.38);
        }
      `}</style>
    </section>
  );
};

export default TheHaunted;
