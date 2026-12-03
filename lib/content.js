export const profile = {
  name: "Amanpal Singh",
  role: "Full-Stack, Android & Game Developer",
  cv: "/Amanpal-Singh-CV.pdf",
  github: "https://github.com/amanpalsingh22",
  linkedin: "https://www.linkedin.com/in/amanpal-singh-",
  email: "amanpalsingh878@gmail.com",
  phone: "+91-8872131699",
  phoneHref: "tel:+918872131699",
  location: "Punjab, India"
};

export const stack = [
  "Next.js",
  "React",
  "TypeScript",
  "React Native",
  "Kotlin",
  "Jetpack Compose",
  "Unity",
  "Phaser",
  "Supabase",
  "Node.js",
  "Socket.IO",
  "Tailwind CSS"
];

export const projects = [
  {
    id: "wildroot",
    name: "Wildroot",
    title: "Wildroot Multiplayer RPG",
    duration: "November 2026",
    status: "Live · playrovo.com",
    kind: "Browser game",
    tagline: "Monster-taming RPG in the browser, with races for up to 50 players.",
    description:
      "Built and launched a monster-taming RPG that runs in the browser, with online exploration races for up to 50 players. Built with Phaser, React, and TypeScript, and live on PlayRovo.",
    features: [
      "115 collectible creatures, turn-based battles and two gyms",
      "Two large regions with ten towns and talking residents",
      "Field map with waypoints and pathfinding",
      "Autosave to IndexedDB, keyboard and touch controls"
    ],
    tags: ["Phaser", "React", "TypeScript"],
    privateRepo: true,
    demoUrl: "https://playrovo.com",
    demoLabel: "Play live",
    cover: "/projects/wildroot/open-world.webp",
    span: "c-4",
    screenshots: [
      { src: "/projects/wildroot/open-world.webp", label: "Open world" },
      { src: "/projects/wildroot/playrovo-landing.webp", label: "PlayRovo landing" },
      { src: "/projects/wildroot/town-conversation.webp", label: "Town conversation" },
      { src: "/projects/wildroot/gym-badge.webp", label: "Gym badge" },
      { src: "/projects/wildroot/field-guide.webp", label: "Field guide" }
    ]
  },
  {
    id: "dayos",
    name: "DayOS",
    title: "DayOS Habit Tracker",
    duration: "September 2026 - Present",
    status: "Android + Web",
    kind: "Habit tracker",
    tagline: "Habit tracker in Kotlin and Compose, synced with a React web app through Supabase.",
    description:
      "Built a daily life tracker for habits, measurements, spending, and mood, with a reflection for each day. A native Android app in Kotlin and Jetpack Compose, synced through Supabase with a React web app.",
    features: [
      "Native Android app with Compose, Hilt and Room",
      "React web app synced with the phone",
      "Home-screen widgets and a focus timer with Live Updates",
      "Offline-first with cloud sync and Drive backup"
    ],
    tags: ["Kotlin", "Compose", "React", "Supabase"],
    privateRepo: true,
    demoUrl: "https://dayos.amanpalsingh.in",
    demoLabel: "Website",
    cover: "/projects/dayos/android-today.webp",
    phone: true,
    span: "c-2 r-2",
    screenshots: [
      { src: "/projects/dayos/web-dashboard.webp", label: "Web dashboard" },
      { src: "/projects/dayos/android-today.webp", label: "Android today" },
      { src: "/projects/dayos/focus-timer.webp", label: "Focus timer" },
      { src: "/projects/dayos/log-time.webp", label: "Log time" },
      { src: "/projects/dayos/journal.webp", label: "Journal" }
    ]
  },
  {
    id: "cashlife",
    name: "Cashlife",
    title: "Cashlife Business Game",
    duration: "November 2026",
    status: "Android + PC",
    kind: "Mobile game",
    tagline: "Business sim from one React Native codebase, with auctions and ranked seasons.",
    description:
      "Built a life and business simulation game for Android with a browser edition for PC, from one React Native and Expo codebase, plus a TypeScript game server for the shared multiplayer world.",
    features: [
      "Founder mode and life stories with companies and markets",
      "Live multiplayer world with auctions and ranked seasons",
      "Google sign-in that keeps guest progress, cloud saves",
      "Desktop web layout and Expo EAS release builds"
    ],
    tags: ["React Native", "Expo", "TypeScript"],
    privateRepo: true,
    cover: "/projects/cashlife/game-room.webp",
    span: "c-2",
    screenshots: [
      { src: "/projects/cashlife/game-room.webp", label: "Game room" },
      { src: "/projects/cashlife/leaderboard.webp", label: "Leaderboard" },
      { src: "/projects/cashlife/company-empire.webp", label: "Company empire" },
      { src: "/projects/cashlife/android-game-room.webp", label: "Android app" },
      { src: "/projects/cashlife/dark-theme.webp", label: "Dark theme" }
    ]
  },
  {
    id: "one-body",
    name: "One Body",
    title: "One Body Co-op Party Game",
    duration: "November 2026 - Present",
    status: "In development",
    kind: "Unity game",
    tagline: "Unity co-op party game with online play and positional voice chat.",
    description:
      "Building a co-op physics party game for Android and iOS in Unity 6, where two to four friends each control one limb of a clumsy creature. Online play uses Netcode for GameObjects with Unity Relay and Lobby.",
    features: [
      "Twelve co-op jobs and Party Versus for up to 8 players",
      "Positional voice chat with Vivox",
      "Active ragdoll physics movement",
      "One-tap replays cut into vertical clips, 276 automated tests"
    ],
    tags: ["Unity 6", "Netcode", "Vivox"],
    privateRepo: true,
    cover: "/projects/one-body/store-hero.webp",
    span: "c-2",
    screenshots: [
      { src: "/projects/one-body/store-hero.webp", label: "Store hero" },
      { src: "/projects/one-body/instant-replay.webp", label: "Instant replay" },
      { src: "/projects/one-body/party-versus.webp", label: "Party Versus" },
      { src: "/projects/one-body/co-op-jobs.webp", label: "Co-op jobs" },
      { src: "/projects/one-body/unlocks.webp", label: "Unlocks" }
    ]
  },
  {
    id: "germany-quiz",
    name: "Germany Quiz",
    title: "Germany Quiz Image Trivia",
    duration: "May - June 2026",
    status: "On Google Play",
    kind: "Android app",
    tagline: "Image-based quizzes on German history, flags, football and culture.",
    description:
      "Built and published a native Android quiz app for learning German history, flags, football players, personalities, places, and culture through interactive image-based quizzes.",
    features: [
      "Published Android app on Google Play",
      "Daily quiz and category-based learning",
      "Image guessing and 4/6 option quiz modes",
      "History timeline learning with explanations"
    ],
    tags: ["Native Android", "Google Play"],
    privateRepo: true,
    demoUrl: "https://play.google.com/store/apps/details?id=com.studex.germanyhistoryquiz&pcampaignid=web_share",
    demoLabel: "Play Store",
    cover: "/projects/germany-quiz/store-promo.png",
    span: "c-2",
    screenshots: [
      { src: "/projects/germany-quiz/store-promo.png", label: "Store promo" },
      { src: "/projects/germany-quiz/home-categories.png", label: "Home categories" },
      { src: "/projects/germany-quiz/history-events.png", label: "History events" },
      { src: "/projects/germany-quiz/profile-stats.png", label: "Profile stats" },
      { src: "/projects/germany-quiz/quiz-explanation.png", label: "Quiz explanation" }
    ]
  },
  {
    id: "chatter",
    name: "Chatter",
    title: "Real-time Chat Application",
    duration: "June - July 2025",
    status: "Live demo",
    kind: "Web app",
    tagline: "Real-time chat with Socket.IO, media uploads and custom themes.",
    description:
      "Built a real-time chat application using React and Tailwind CSS with customizable user-selectable themes. Implemented instant messaging using Socket.IO and integrated Cloudinary for secure media uploads.",
    features: [
      "Real-time messaging",
      "Socket.IO integration",
      "Cloudinary media uploads",
      "Custom theme switching"
    ],
    tags: ["React", "Socket.IO", "Cloudinary"],
    githubUrl: "https://github.com/amanpalsingh22/Chatter",
    demoUrl: "https://chatty.amanpalsingh.in",
    demoLabel: "Live demo",
    cover: "/projects/chatter/chats-page-showcase-v2.png",
    span: "c-2",
    screenshots: [
      { src: "/projects/chatter/chats-page-showcase-v2.png", label: "Chats page" },
      { src: "/projects/chatter/login-page-showcase-v2.png", label: "Login page" },
      { src: "/projects/chatter/settings-page-showcase-v2.png", label: "Settings page" },
      { src: "/projects/chatter/profile-page-showcase-v2.png", label: "Profile page" }
    ]
  },
  {
    id: "quizzy",
    name: "Quizzy",
    title: "AI Quiz Generator",
    duration: "April - May 2025",
    status: "Live demo",
    kind: "AI web app",
    tagline: "AI quiz workspace that builds quizzes from a topic or a PDF.",
    description:
      "Built Quizzy, an AI-powered quiz workspace where users can generate quizzes from topics or readable PDFs, save generated quizzes, and attempt them through a polished answer flow.",
    features: [
      "Topic and PDF quiz generation",
      "Saved quiz library and replay flow",
      "In-progress quiz attempt screen",
      "Secure login and profile workspace"
    ],
    tags: ["React", "AI APIs"],
    demoUrl: "https://quizzy.amanpalsingh.in",
    demoLabel: "Live demo",
    cover: "/projects/ai-quiz/generate-topic.png",
    span: "c-2",
    screenshots: [
      { src: "/projects/ai-quiz/generate-topic.png", label: "Topic builder" },
      { src: "/projects/ai-quiz/generate-pdf.png", label: "PDF builder" },
      { src: "/projects/ai-quiz/my-quizzes.png", label: "My quizzes" },
      { src: "/projects/ai-quiz/quiz-attempt.png", label: "Quiz attempt" },
      { src: "/projects/ai-quiz/login.png", label: "Login" }
    ]
  }
];

export const experience = {
  dates: "Jul 2025 – Jan 2026",
  role: "Frontend / Full-Stack Developer",
  company: "Virtuous / Vivgram",
  summary:
    "Built and improved frontend workflows for a research facility operations platform that helps teams manage animal care tasks, room and cage activity, requests, protocols, inventory, alerts, and analytics from role-specific dashboards.",
  points: [
    "Contributed to Vivgram, a cloud-based platform for animal care and research facility operations, with role-focused dashboard interfaces using Next.js, React, and Material UI.",
    "Built frontend workflows for room, rack, and cage visibility, including capacity tracking, utilization states, movement requests, and overcrowding-focused operational views.",
    "Developed task, request, and protocol screens for faculty and operations users with API-driven status updates and role-aware navigation."
  ],
  highlights: [
    ["Product", "Vivgram"],
    ["Scope", "Research Ops"],
    ["Views", "Rooms / Racks / Cages"]
  ],
  modules: ["Facility tracking", "Task scheduling", "Requests and protocols", "Health reports and alerts"],
  tags: ["Next.js", "React", "Material UI", "REST APIs"]
};

export const skillGroups = [
  { name: "Languages", span: "c-2", items: ["JavaScript", "TypeScript", "Kotlin", "C#", "C++", "C"] },
  { name: "Frontend", span: "c-2", items: ["React", "Next.js", "Tailwind CSS", "Material UI", "Bootstrap", "HTML", "CSS"] },
  { name: "Mobile & Games", span: "c-2", items: ["Jetpack Compose", "Android", "React Native", "Expo", "Unity", "Phaser"] },
  { name: "Backend & Data", span: "c-3", items: ["Node.js", "Express.js", "REST APIs", "Socket.IO", "Supabase", "MongoDB", "MySQL", "Room"] },
  { name: "AI & Integrations", span: "c-3", items: ["OpenAI API", "Anthropic API", "Cloudinary"] },
  { name: "Developer Tools", span: "c-2", items: ["Git", "GitHub"] },
  { name: "Professional", span: "c-4", items: ["Problem Solving", "Collaboration", "Project Management", "Adaptability"] }
];

export const about =
  "I'm a Computer Science Engineering student at Lovely Professional University and a full-stack, Android, and game developer focused on practical, polished products across web and mobile. I've built role-based dashboards, real-time chat systems, AI quiz tools, a live multiplayer browser RPG, a habit tracker that syncs a native Android app with the web, a published Android quiz app, and React Native and Unity games.";

export const strengths = [
  "Problem Solver",
  "Team Player",
  "Project Management",
  "Adaptable Developer",
  "Fast Learner",
  "AI Tool Explorer"
];

export const education = [
  {
    school: "Lovely Professional University, Punjab, India",
    degree: "B.Tech, Computer Science and Engineering",
    detail: "Since Sept 2022"
  },
  {
    school: "M.R. Citi Public Senior Secondary School, Balachaur",
    degree: "Intermediate",
    detail: "76.4% · 2019 – 2021"
  },
  {
    school: "Balachaur Public Senior Secondary School, Balachaur",
    degree: "Matriculation",
    detail: "94.1% · 2017 – 2019"
  }
];

export const certificates = [
  ["Full Stack Web Development Bootcamp", "Feb 2025"],
  ["Data Structures and Algorithms using C++", "April 2025"],
  ["Generative AI for Everyone · DeepLearning.AI", "May 2024"],
  ["Generative AI with Large Language Models · DeepLearning.AI and AWS", "April 2024"],
  ["Introduction to Large Language Models · Google Cloud", "April 2024"]
];

export const extracurriculars = [
  {
    title: "Social Work",
    date: "July 2023",
    description: "Volunteered to serve meals to visually impaired and differently-abled individuals at an NGO."
  },
  {
    title: "Event Management",
    date: "March 2024",
    description: "Volunteered in backstage management and supported event discipline coordination."
  }
];
