// ─────────────────────────────────────────────────────────────
//  All of the site's content lives in this file. Edit, save, refresh.
//  Each entry in `cards` is a glass card on the spiral, in order. Its `type` decides
//  what the detail panel shows: about, stack, project, education or contact.
//  Pictures: put them in images/, run  python3 pack.py , then use the file name in `image`.
// ─────────────────────────────────────────────────────────────
window.SITE = {
  "title": "MAX · PORTFOLIO",
  "nav": [
    {
      "label": "WORK",
      "go": "work"
    },
    {
      "label": "CONTACT",
      "go": "contact"
    }
  ],
  "filter": {
    "question": "WHAT ARE YOU LOOKING FOR?",
    "categories": [
      {
        "key": "about",
        "label": "ABOUT ME"
      },
      {
        "key": "stack",
        "label": "TECH STACK"
      },
      {
        "key": "work",
        "label": "PROJECTS"
      },
      {
        "key": "education",
        "label": "EDUCATION"
      },
      {
        "key": "contact",
        "label": "CONTACT"
      }
    ]
  },
  "ask": {
    "text": "SAY HELLO...",
    "go": "contact"
  },
  "options": {
    "water": true,
    "waterStrength": 1,
    "scrollSpeed": 1
  },
  "profile": {
    "name": "Maxwell Agyakwa-Otsiwa",
    "short": "Max",
    "roles": [
      "Frontend Developer",
      "Full-Stack Builder",
      "Mobile & 3D Developer",
      "Digital Forensics Enthusiast"
    ],
    "bio": "Computer Science student at the University of Ghana, Legon. I build clean, performant web experiences, from pixel-precise interfaces to full-stack, mobile and 3D apps.",
    "location": "Accra-Legon, Ghana",
    "email": "MaxwellOtsiwa61@gmail.com",
    "phone": "+233505746530",
    "socials": [
      {
        "label": "GitHub",
        "icon": "fa-brands fa-github",
        "link": "https://github.com/Maxorleans55"
      },
      {
        "label": "LinkedIn",
        "icon": "fa-brands fa-linkedin",
        "link": "https://www.linkedin.com/in/maxwell-agyakwa-otsiwa-01643a3b2"
      },
      {
        "label": "Instagram",
        "icon": "fa-brands fa-instagram",
        "link": "https://www.instagram.com/orleans9405"
      },
      {
        "label": "WhatsApp",
        "icon": "fa-brands fa-whatsapp",
        "link": "https://whatsapp.com/channel/0029Vb6rpEcBVJl1VDOy323z"
      },
      {
        "label": "Snapchat",
        "icon": "fa-brands fa-snapchat",
        "link": "https://www.snapchat.com/add/max_orleans?share_id=yeKbQbbH5B4&locale=en-US"
      }
    ],
    "emailjs": {
      "publicKey": "t5gYIl4YvglaeB0m9",
      "service": "service_tz7b0sj",
      "template": "template_38rgj0s"
    }
  },
  "stack": {
    "readouts": [
      [
        "45",
        "Repos scanned"
      ],
      [
        "9",
        "Languages"
      ],
      [
        "60",
        "Tools & frameworks"
      ],
      [
        "16",
        "Featured projects"
      ],
      [
        "7",
        "Live deployments"
      ]
    ],
    "languages": [
      [
        "HTML",
        32.9,
        "#e34c26",
        19
      ],
      [
        "TypeScript",
        29.4,
        "#3178c6",
        6
      ],
      [
        "JavaScript",
        16.8,
        "#f1e05a",
        16
      ],
      [
        "Lua",
        7.1,
        "#3d3dff",
        2
      ],
      [
        "Java",
        4.5,
        "#b07219",
        3
      ],
      [
        "CSS",
        2.6,
        "#8e5bd6",
        11
      ],
      [
        "C#",
        2.6,
        "#2ea043",
        1
      ],
      [
        "Vue",
        2.4,
        "#41b883",
        1
      ],
      [
        "Python",
        1.7,
        "#3572a5",
        4
      ]
    ],
    "modules": [
      [
        "fa-solid fa-code",
        "Languages",
        [
          "TypeScript",
          "JavaScript",
          "HTML5",
          "CSS3",
          "Java",
          "Luau",
          "Python",
          "C#",
          "C++"
        ]
      ],
      [
        "fa-solid fa-layer-group",
        "Frontend",
        [
          "React",
          "Next.js",
          "Vue 3",
          "Vite",
          "Tailwind CSS",
          "Framer Motion",
          "Pinia",
          "Zustand"
        ]
      ],
      [
        "fa-solid fa-mobile-screen",
        "Mobile",
        [
          "React Native",
          "Expo",
          "Expo Router",
          "Capacitor",
          "Clerk Auth"
        ]
      ],
      [
        "fa-solid fa-cube",
        "3D, Games & Motion",
        [
          "Three.js",
          "React Three Fiber",
          "GSAP",
          "MediaPipe",
          "Unity",
          "Roblox Studio",
          "Rojo"
        ]
      ],
      [
        "fa-solid fa-server",
        "Backend & Data",
        [
          "Node.js",
          "Express",
          "Prisma",
          "Mongoose",
          "MongoDB",
          "PostgreSQL",
          "Supabase",
          "Firebase",
          "IndexedDB",
          "JDBC",
          "REST APIs + JWT"
        ]
      ],
      [
        "fa-solid fa-shield-halved",
        "Security & Crypto",
        [
          "Signal Protocol",
          "X3DH / Double Ratchet",
          "SQLCipher",
          "Noble crypto",
          "Secure Store"
        ]
      ],
      [
        "fa-solid fa-wand-magic-sparkles",
        "AI Integration",
        [
          "Google Gemini",
          "OpenAI API",
          "Vercel AI SDK",
          "WhatsApp Baileys"
        ]
      ],
      [
        "fa-solid fa-screwdriver-wrench",
        "DevOps & Tooling",
        [
          "Git & GitHub",
          "GitHub Actions",
          "Docker",
          "Vercel",
          "Railway",
          "Gradle",
          "Jest",
          "React Testing Library",
          "Vitest",
          "Playwright",
          "EmailJS"
        ]
      ]
    ]
  },
  "education": [
    {
      "date": "2026 — Present",
      "title": "BSc Computer Science",
      "place": "University of Ghana, Legon",
      "desc": "Studying core computer science fundamentals including algorithms, data structures, software engineering and web development."
    },
    {
      "date": "2025 — Present",
      "title": "Frontend Web Development",
      "place": "Self-directed & online courses",
      "desc": "Intensive self-study covering HTML, CSS, JavaScript and modern frameworks. Built 30+ projects, from static sites to full-stack, mobile and 3D apps."
    },
    {
      "date": "2020 — 2023",
      "title": "West African Senior School Certificate",
      "place": "Secondary School, Ghana",
      "desc": "Completed WASSCE with electives in Mathematics, Physics and ICT. Developed an early interest in programming and problem-solving."
    }
  ],
  "cards": [
    {
      "type": "about",
      "client": "FRONTEND · CS @ UG LEGON",
      "title": "HI, I'M MAX",
      "category": "about",
      "color": "#2a50e8",
      "image": "max.jpg",
      "crop": [0, 0.16, 1, 0.62]
    },
    {
      "type": "stack",
      "client": "PULLED FROM MY GITHUB",
      "title": "TECH STACK",
      "category": "stack",
      "color": "#2ad0b0"
    },
    {
      "type": "project",
      "client": "FRONTEND LEAD · CLIENT PROJECT",
      "title": "SCHOOL MANAGEMENT SYSTEM",
      "name": "School Management System",
      "category": "work",
      "color": "#e0457b",
      "icon": "fa-solid fa-school",
      "desc": "Full-stack system for Alive Educational Complex, Accra, built by a 7-person team for DCIT 208. Separate admin, teacher and parent portals handle enrollment, attendance, grades, fees, invoices and announcements. Access rules are enforced by the server, and 168 automated tests run in CI.",
      "tags": [
        "React",
        "Tailwind CSS",
        "Context API",
        "Node.js",
        "Express",
        "MongoDB",
        "JWT",
        "Jest",
        "GitHub Actions"
      ],
      "badge": "Frontend Lead · Client project",
      "live": "https://alive-edu.up.railway.app",
      "link": "https://alive-edu.up.railway.app"
    },
    {
      "type": "project",
      "client": "REACT NATIVE · EXPO",
      "title": "USTWO",
      "name": "UsTwo",
      "category": "work",
      "color": "#d050c0",
      "icon": "fa-solid fa-lock",
      "desc": "Private, end-to-end encrypted messaging app for two people. Signal Protocol (X3DH + Double Ratchet) encryption, keys in the device keychain, and an encrypted SQLCipher message store.",
      "tags": [
        "React Native",
        "Expo",
        "TypeScript",
        "Signal Protocol",
        "SQLCipher",
        "Zustand"
      ],
      "badge": "",
      "repo": "https://github.com/Maxorleans55/e2ee-couple-app",
      "link": "https://github.com/Maxorleans55/e2ee-couple-app"
    },
    {
      "type": "project",
      "client": "AEROQUANT LABS",
      "title": "PLANSTUDY",
      "name": "PlanStudy",
      "category": "work",
      "color": "#3a8aff",
      "icon": "fa-solid fa-brain",
      "desc": "AI study planner: drop in a course outline PDF and it pulls out topics and exam date in the browser, then Gemini builds a dated study schedule with a focus timer and progress tracking.",
      "tags": [
        "React",
        "TypeScript",
        "Vite",
        "Supabase",
        "Gemini",
        "Tailwind",
        "Vitest"
      ],
      "badge": "AeroQuant Labs",
      "live": "https://planstudy-test1.vercel.app",
      "repo": "https://github.com/AeroQuant-Labs/planstudy-test1",
      "link": "https://planstudy-test1.vercel.app"
    },
    {
      "type": "project",
      "client": "THREE.JS · JAVASCRIPT",
      "title": "CHRISTMAS AT LEGON",
      "name": "Christmas at Legon",
      "category": "work",
      "color": "#2ad0b0",
      "icon": "fa-solid fa-tree",
      "desc": "3D Christmas experience of the University of Ghana, Legon campus built from open map data, plus a Christmas village. Ships to the web, Android and iOS, with CI builds for each.",
      "tags": [
        "Three.js",
        "JavaScript",
        "Capacitor",
        "Unity (C#)",
        "GitHub Actions"
      ],
      "badge": "",
      "live": "http://alive-school.me/ug-legon/",
      "repo": "https://github.com/Maxorleans55/ug-legon",
      "link": "http://alive-school.me/ug-legon/"
    },
    {
      "type": "project",
      "client": "TYPESCRIPT · NODE.JS",
      "title": "MULTI-BOT",
      "name": "Multi-Bot",
      "category": "work",
      "color": "#2ae08a",
      "icon": "fa-solid fa-robot",
      "desc": "Multi-session WhatsApp bot with a plugin command system, media downloads from Instagram, TikTok and YouTube, sticker creation, auto-reconnect and a Vue dashboard.",
      "tags": [
        "TypeScript",
        "Node.js",
        "Baileys",
        "Prisma",
        "MongoDB",
        "Vue 3",
        "Docker"
      ],
      "badge": "",
      "repo": "https://github.com/Maxorleans55/multi-bot",
      "link": "https://github.com/Maxorleans55/multi-bot"
    },
    {
      "type": "project",
      "client": "CO-DEVELOPER",
      "title": "+1 WINGS",
      "name": "+1 Wings",
      "category": "work",
      "color": "#e8a040",
      "icon": "fa-solid fa-gamepad",
      "desc": "Roblox simulator game where every tap adds Wing Power: eight sky worlds, ring races, pets and rebirths. The whole game, map and UI included, is built from code and rebuilt by CI on every push.",
      "tags": [
        "Luau",
        "Roblox Studio",
        "Rojo",
        "GitHub Actions"
      ],
      "badge": "Co-developer",
      "repo": "https://github.com/SecureDatabase-Inc/Roblox-plus-one-wings",
      "link": "https://github.com/SecureDatabase-Inc/Roblox-plus-one-wings"
    },
    {
      "type": "project",
      "client": "REACT · TYPESCRIPT",
      "title": "CHRISTMAS TREE GALLERY",
      "name": "Christmas Tree Gallery",
      "category": "work",
      "color": "#f05a2a",
      "icon": "fa-solid fa-images",
      "desc": "Interactive 3D Christmas tree that hangs photos and videos as polaroids. Hand-gesture control through the webcam, browser-saved edits, and PNG or video capture of the scene.",
      "tags": [
        "React",
        "TypeScript",
        "React Three Fiber",
        "MediaPipe",
        "IndexedDB"
      ],
      "badge": "",
      "repo": "https://github.com/Maxorleans55/christmas-tree-gallery",
      "link": "https://github.com/Maxorleans55/christmas-tree-gallery"
    },
    {
      "type": "project",
      "client": "JAVASCRIPT · HTML5",
      "title": "DCIT PREP",
      "name": "DCIT Prep",
      "category": "work",
      "color": "#7a4ff0",
      "icon": "fa-solid fa-graduation-cap",
      "desc": "Self-marking practice exams for University of Ghana DCIT courses, with timed papers, per-course scope and saved attempts. Hundreds of questions for Operating Systems and Multimedia & Web Design.",
      "tags": [
        "JavaScript",
        "HTML5",
        "CSS3",
        "Capacitor",
        "Vercel"
      ],
      "badge": "",
      "live": "https://os-quiz-sage.vercel.app",
      "repo": "https://github.com/Maxorleans55/os-quiz",
      "link": "https://os-quiz-sage.vercel.app"
    },
    {
      "type": "project",
      "client": "NEXT.JS · REACT",
      "title": "AEROQUANT LABS",
      "name": "AeroQuant Labs",
      "category": "work",
      "color": "#2a50e8",
      "icon": "fa-solid fa-rocket",
      "desc": "Website for AeroQuant Labs, a team of young developers building tools that solve problems in society. Animated, themeable marketing site with a markdown-driven content section.",
      "tags": [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Framer Motion"
      ],
      "badge": "",
      "live": "https://aeroquant-labs.vercel.app",
      "repo": "https://github.com/Maxorleans55/AeroQuant-Labs",
      "link": "https://aeroquant-labs.vercel.app"
    },
    {
      "type": "project",
      "client": "GROUP PROJECT",
      "title": "SMART SERVICE OPTIMIZER",
      "name": "Smart Service Optimizer",
      "category": "work",
      "color": "#e8a040",
      "icon": "fa-solid fa-diagram-project",
      "desc": "Simulates campus service operations with hand-built data structures: Dijkstra, BFS/DFS, heaps, hash tables and greedy scheduling over a PostgreSQL dataset, with performance benchmarks.",
      "tags": [
        "Java",
        "Gradle",
        "PostgreSQL",
        "JDBC",
        "Docker"
      ],
      "badge": "Group project",
      "repo": "https://github.com/eliyevu/DSA-GroupProject",
      "link": "https://github.com/eliyevu/DSA-GroupProject"
    },
    {
      "type": "project",
      "client": "NODE.JS · EXPRESS",
      "title": "LIGHT YAGAMI BOT",
      "name": "Light Yagami Bot",
      "category": "work",
      "color": "#9a6cff",
      "icon": "fa-solid fa-bolt",
      "desc": "WhatsApp bot with AI chat through Gemini and OpenAI, media downloading, view-once saving and automatic status management.",
      "tags": [
        "Node.js",
        "Express",
        "Baileys",
        "Gemini",
        "OpenAI"
      ],
      "badge": "",
      "repo": "https://github.com/Maxorleans55/light-yagami",
      "link": "https://github.com/Maxorleans55/light-yagami"
    },
    {
      "type": "project",
      "client": "HTML5 · CSS3",
      "title": "FATHER'S DAY WEB APP",
      "name": "Father's Day Web App",
      "category": "work",
      "color": "#3a6df0",
      "icon": "fa-solid fa-heart",
      "desc": "Interactive web application to create personalized Father's Day messages, seal them in beautiful 3D envelopes, and share via unique links with Firebase backend.",
      "tags": [
        "HTML5",
        "CSS3",
        "JavaScript",
        "Firebase",
        "UI/UX"
      ],
      "badge": "",
      "live": "https://father-s-day-366f2.web.app/",
      "repo": "https://github.com/Maxorleans55/Father-s-Day-web-app",
      "image": "fathers-day.jpg",
      "link": "https://father-s-day-366f2.web.app/"
    },
    {
      "type": "project",
      "client": "HTML5 · CSS3",
      "title": "HARRISON BIRTHDAY",
      "name": "Harrison Birthday",
      "category": "work",
      "color": "#ff6fb0",
      "icon": "fa-solid fa-cake-candles",
      "desc": "Animated interactive birthday celebration page featuring confetti cannons, fireworks animations, floating balloons, media gallery with lightbox, and background music controls.",
      "tags": [
        "HTML5",
        "CSS3",
        "JavaScript",
        "GSAP",
        "Animations"
      ],
      "badge": "",
      "live": "https://harrison-birthday.vercel.app/",
      "repo": "https://github.com/Maxorleans55/harrison-birthday",
      "image": "harrison-birthday.jpg",
      "link": "https://harrison-birthday.vercel.app/"
    },
    {
      "type": "project",
      "client": "REACT NATIVE · EXPO",
      "title": "BUD-GO",
      "name": "BUD-GO",
      "category": "work",
      "color": "#2ad0b0",
      "icon": "fa-solid fa-wallet",
      "desc": "Cross-platform expense tracker for managing personal finances. Add, edit, and delete expenses, categorize transactions, and view summaries in a clean dashboard, with secure sign-in.",
      "tags": [
        "React Native",
        "Expo",
        "Expo Router",
        "Clerk Auth",
        "Dashboard"
      ],
      "badge": "",
      "repo": "https://github.com/Maxorleans55/BUD-GO",
      "link": "https://github.com/Maxorleans55/BUD-GO"
    },
    {
      "type": "project",
      "client": "HTML5 · CSS3",
      "title": "GIFT CARD MANAGER",
      "name": "Gift Card Manager",
      "category": "work",
      "color": "#f0b429",
      "icon": "fa-solid fa-gift",
      "desc": "Full-stack gift card management application with Node.js backend and browser-only alternative. Features CRUD operations, persistent JSON data storage, search functionality, and multiple payment platform cards.",
      "tags": [
        "HTML5",
        "CSS3",
        "JavaScript",
        "Node.js",
        "Backend"
      ],
      "badge": "",
      "repo": "https://github.com/Maxorleans55/project",
      "link": "https://github.com/Maxorleans55/project"
    },
    {
      "type": "project",
      "client": "HTML5 · CSS3",
      "title": "STUDY GROUP TIMETABLE",
      "name": "Study Group Timetable",
      "category": "work",
      "color": "#6a5cff",
      "icon": "fa-solid fa-calendar-days",
      "desc": "Personal study group timetable application for statistics and computer science students. Organize and manage study sessions with an intuitive scheduling interface and clean, responsive design.",
      "tags": [
        "HTML5",
        "CSS3",
        "JavaScript",
        "Scheduling",
        "Education"
      ],
      "badge": "",
      "repo": "https://github.com/Maxorleans55/study-group-timetable-",
      "link": "https://github.com/Maxorleans55/study-group-timetable-"
    },
    {
      "type": "education",
      "client": "MY BACKGROUND",
      "title": "EDUCATION",
      "category": "education",
      "color": "#e8a040"
    },
    {
      "type": "contact",
      "client": "OPEN TO INTERNSHIPS & COLLABS",
      "title": "LET'S TALK",
      "category": "contact",
      "color": "#d050c0"
    }
  ]
};
