import { imageIcons } from "./ImageIcons";

import {
  SkillsData,
  AboutDatas,
  ProjectData,
  EducationData,
  ExperienceData,
} from "../types/type";

import {
  BriefcaseBusiness,
  CodeXml,
  User,
  Cog,
  University,
} from "lucide-react";

export const sectionLinks = [
  { name: "About", link: "/about", icon: User },
  { name: "Projects", link: "/projects", icon: CodeXml },
  { name: "Experience", link: "/experience", icon: BriefcaseBusiness },
  { name: "Education", link: "/education", icon: University },
  { name: "Skills", link: "/skills", icon: Cog },
];

export const AboutData: AboutDatas = {
  profilePic: imageIcons.profilePic,
  description: `"Full-Stack Developer. AI Explorer. Problem Solver".

Based in Goa, I bridge the gap between complex backend logic and high-fidelity frontends. My current focus is at the intersection of web development and Artificial Intelligence—implementing and fine-tuning models to create more impactful user tools.

I value clean architecture, continuous learning, and a good cup of coffee. Let’s connect and build something that doesn't just work, but scales.`,
  subtitle: "Side Quests",
  description2: `When I’m not coding, I’m usually surrounded by music. I play guitar, ukulele, and piano, and I love the challenge of picking up a new instrument. Otherwise I’m probably buried in a book, on the football pitch, or losing to my friends at badminton.`,
  availability: "Open to opportunities",
  location: "Goa, India",
  focus: [
    "Full-stack engineering",
    "AI-assisted tooling",
    "Scalable APIs",
    "Product-minded UI",
  ],
  currently:
    "Building VaultHub — a knowledge engine that answers questions from the data you feed it.",
  hobbies: {
    anime: {
      title: "Anime",
      items: [
        "Fullmetal Alchemist",
        "Hajime no Ippo",
        "One Piece",
        "Vinland Saga",
        "Monster",
      ],
    },
    gaming: {
      title: "Games",
      items: [
        "The Witcher 3",
        "Elden Ring",
        "Red Dead Redemption 2",
        "Doom Eternal",
        "Metro Exodus",
      ],
    },
    manga: {
      title: "Manga / Manhwa",
      items: [
        "Berserk",
        "Kingdom",
        "Vagabond",
        "Tower of God",
        "20th Century Boys",
      ],
    },
  },
};

export const educationData: EducationData = {
  timelineData: [
    {
      degree: "Master of Computer Applications",
      institution: "Goa University",
      duration: "2022 - 2024",
      gpa: "8.39/10",
      highlights: [
        "Top 10% of the class",
        "Co-ordinator, Astral Coder @ Infofest – Managed and organized a competitive coding event as part of a major tech fest.",
      ],
    },
    {
      degree: "Bachelor of Computer Applications",
      institution: "Rosary College of Commerce and Arts",
      duration: "2018 - 2021",
      gpa: "8.18/10",
      highlights: [
        "Top 5% of the class",
        "Built the first full-stack projects that led to my first internship",
      ],
    },
    {
      degree: "Higher Secondary School Certificate",
      institution: "Rosary Higher Secondary School",
      duration: "2016 - 2018",
      gpa: "8/10",
      highlights: [
        "Completed the commerce stream",
        "Played guitar and took part in inter-school competitions",
      ],
    },
    {
      degree: "Secondary School Certificate",
      institution: "Perpetual Succour Convent High School",
      duration: "2005 - 2016",
      gpa: "7.75/10",
      highlights: [
        "Part of the class football team",
        "Took part in inter-school competitions",
      ],
    },
  ],
  certificationData: [
    {
      courseName:
        "Node.js, Express, MongoDB & More: The Complete Bootcamp 2024",
      authorName: "Jonas Schmedtmann",
      description:
        "Learn Node.js, Express, MongoDB, Mongoose, and more to build robust backend APIs and applications.",
      tags: ["nodejs", "express", "mongodb", "backend"],
    },
    {
      courseName: "The Ultimate React Course 2025: React, Redux & More!",
      authorName: "Jonas Schmedtmann",
      description:
        "Master React, Redux, Next.js and modern JavaScript to build powerful web applications with this comprehensive course.",
      tags: ["react", "redux", "nextjs", "javascript", "web development"],
    },
    {
      courseName: "Learning Git & GitHub",
      authorName: "Ray Villalobos",
      description:
        "Learn the fundamentals of Git and GitHub, including version control, branching, merging, and collaboration on software projects.",
      tags: ["git", "github", "version control", "collaboration"],
    },
    {
      courseName: "Javascript Essential Training",
      authorName: "Morten Rand-Hendriksen",
      description:
        "Master the fundamentals of JavaScript, including variables, functions, loops, and objects, to build interactive web applications.",
      tags: ["javascript", "web development", "programming"],
    },
    {
      courseName: "CSS for Programmers",
      authorName: "Morten Rand-Hendriksen",
      description:
        "Learn CSS fundamentals, including selectors, properties, and layout techniques, to style web pages effectively.",
      tags: ["css", "web design", "styling"],
    },
  ],
  institutionData: [
    {
      institutionName: "Goa university",
      institutionIcon: imageIcons.goaUniIcon,
      email: "registrar@unigoa.ac.in",
      address: "Goa University, Taleigao Plateau, Goa 403206, India",
      websiteLink: "https://www.unigoa.ac.in/",
    },
    {
      institutionName: "Rosary College of Commerce and Arts",
      institutionIcon: imageIcons.rosaryBcaIcon,
      email: "principal@rosarycollege.ac.in",
      address: "Navelim, Goa 403707, India",
      websiteLink: "https://www.rosarycollege.org/",
    },
    {
      institutionName: "Rosary Higher Secondary School",
      institutionIcon: imageIcons.rosaryHscIcon,
      email: "rosaryhrsec_1988@yahoo.com",
      address: "Navelim, Goa 403707, India",
      websiteLink: "https://rosaryhssnavelim.in/",
    },
    {
      institutionName: "Perpetual Succour Convent High School",
      institutionIcon: imageIcons.perpetualIcon,
      email: "perpetualschool@gmail.com",
      address: "Navelim, Goa 403707, India",
      websiteLink: "https://perpetualschoolnavelim.edu.in/",
    },
  ],
};

export const experienceData: ExperienceData[] = [
  {
    companyName: "Zapcom Group Inc",
    jobDuration: "Jan 2024 - Present",
    jobTitle: "Frontend Developer",
    jobDescription:
      "Built a responsive UI from scratch using React, TypeScript, and Material UI. Integrated RESTful APIs and applied template-driven patterns for scalable, maintainable code.",
    jobLocation: "Bengaluru, India, Remote",
    techStack: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "TypeScript",
      "Material UI",
      "Git",
      "Postman",
      "Figma",
      "Next.js",
    ],
  },
  {
    companyName: "Mrinqo Technologies",
    jobDuration: "Nov 2019 - Dec 2019",
    jobTitle: "Intern",
    jobDescription:
      "Assisted in testing and debugging web applications, IoT devices, and mobile applications. Gained hands-on experience in testing methodologies and tools.",
    jobLocation: "Goa, India",
    techStack: ["Selenium"],
  },
];

export const projectData: ProjectData[] = [
  {
    slug: "souper",
    projectImages: [
      imageIcons.sooperIconOne,
      imageIcons.sooperIconTwo,
      imageIcons.sooperIconThree,
      imageIcons.sooperIconFour,
    ],
    projectTitle: "Souper",
    projectDescription:
      "A restaurant website built to learn CSS Grid end-to-end, with all imagery generated using AI tools such as Leonardo AI, DALL·E, and Clipdrop.",
    role: "Frontend Developer · Solo project",
    timeline: "2022",
    caseStudy: {
      summary:
        "A restaurant site built to learn CSS Grid end-to-end, with a cohesive visual identity made from AI-generated assets.",
      problem:
        "I wanted to understand CSS Grid beyond tutorials, so I gave myself a real layout brief: a restaurant site with a menu, gallery, about page, and a strong visual identity.",
      approach: [
        "Built the site with semantic HTML and CSS Grid, using grid areas to keep the layout readable and responsive.",
        "Generated the visual assets with Leonardo AI, DALL·E, and Clipdrop, then art-directed them into one cohesive restaurant brand.",
        "Kept the project frontend-only so the focus stayed on layout, typography, and responsive composition.",
      ],
      highlights: [
        "CSS Grid layout system",
        "AI-assisted visual direction",
        "Responsive menu and gallery pages",
      ],
      learned:
        "Grid is not just a layout tool; it is a way to make a design system explicit in code. This is where I stopped fighting CSS and started composing with it.",
    },
    techStackIcons: [
      { icon: imageIcons.htmlICon, name: "HTML5" },
      { icon: imageIcons.cssIcon, name: "CSS3" },
      { icon: imageIcons.jsIcon, name: "JavaScript" },
    ],
    projectLinks: {
      live: "https://sooper-restaurant.vercel.app/",
      github: "https://github.com/shaun-j-barreto/Sooper-Restaurant",
    },
  },
  {
    slug: "animerealm",
    projectImages: [
      imageIcons.animeRealmIconOne,
      imageIcons.animeRealmIconTwo,
      imageIcons.animeRealmIconThree,
      imageIcons.animeRealmIconFour,
      imageIcons.animeRealmIconFive,
      imageIcons.animeRealmIconSix,
    ],
    projectTitle: "AnimeRealm",
    projectDescription:
      "A full-stack anime and manga discovery app with search, details, and a responsive interface powered by the Jikan API.",
    role: "Full-stack Developer · Solo project",
    timeline: "2023",
    caseStudy: {
      summary:
        "A full-stack anime and manga discovery app powered by the Jikan API.",
      problem:
        "Finding a new anime or manga usually means jumping between several sites. I wanted one searchable place with details, ratings, and discovery.",
      approach: [
        "Built a Node.js and Express backend with MongoDB for saved titles and search results.",
        "Consumed the Jikan API and designed a responsive Bootstrap interface around search, details, and discovery.",
        "Deployed the full stack on Render and iterated on loading states and empty results.",
      ],
      highlights: [
        "Jikan API integration",
        "Express + MongoDB backend",
        "Search-first responsive UI",
      ],
      learned:
        "APIs are only half the product. The other half is handling the slow, empty, and broken states gracefully.",
    },
    techStackIcons: [
      { icon: imageIcons.htmlICon, name: "HTML5" },
      { icon: imageIcons.cssIcon, name: "CSS3" },
      { icon: imageIcons.jsIcon, name: "JavaScript" },
      { icon: imageIcons.mongodbIcon, name: "MongoDB" },
      { icon: imageIcons.expressIcon, name: "Express.js" },
      { icon: imageIcons.nodeJsIcon, name: "Node.js" },
      { icon: imageIcons.bootstrapIcon, name: "Bootstrap" },
    ],
    projectLinks: {
      live: "https://animerealm.onrender.com",
      github: "https://github.com/ShaunZap/AnimeRealm",
    },
  },
  {
    slug: "portfolio",
    projectImages: [
      imageIcons.portfolioIconOne,
      imageIcons.portfolioIconTwo,
      imageIcons.portfolioIconThree,
      imageIcons.portfolioIconFour,
      imageIcons.portfolioIconFive,
    ],
    projectTitle: "Portfolio",
    projectDescription:
      "A mobile-first, app-like portfolio built around a terminal-inspired shell, a home dashboard, and folder-like sections.",
    role: "Frontend Developer · Solo project",
    timeline: "2025 — Present",
    caseStudy: {
      summary:
        "A mobile-first, app-like portfolio built around a terminal-inspired shell.",
      problem:
        "Most developer portfolios are a long scroll of cards. I wanted something that felt like a small operating system: a fixed header, a home dashboard, folder-like sections, and a persistent dock.",
      approach: [
        "Designed a 30-column home grid with distinct panels for navigation, a playable game, live GitHub activity, and a now section.",
        "Built reusable motion variants and a route-level page transition system while keeping the shell fixed.",
        "Made the theme switch persistent and kept the visual language monochrome with a single phosphor accent.",
      ],
      highlights: [
        "App-like navigation and shell",
        "Responsive 30-column dashboard",
        "Motion system with reduced-motion support",
      ],
      learned:
        "A portfolio can be a product. The constraint of keeping one shell across pages forced me to think in systems rather than screens.",
    },
    techStackIcons: [
      { icon: imageIcons.reactIcon, name: "React" },
      { icon: imageIcons.cssIcon, name: "CSS3" },
      { icon: imageIcons.typeIcon, name: "TypeScript" },
      { icon: imageIcons.framericon, name: "Framer Motion" },
    ],
    projectLinks: {
      live: "https://portfolio-seven-omega-20.vercel.app/",
      github: "https://github.com/ShaunZap/Portfolio",
    },
  },
  {
    slug: "shortlist",
    projectImages: [
      imageIcons.shortlistIconOne,
      imageIcons.shortlistIconTwo,
      imageIcons.shortlistIconThree,
      imageIcons.shortlistIconFour,
    ],
    projectTitle: "Shortlist",
    projectDescription:
      "An AI-powered resume analyzer that evaluates ATS compatibility, skill relevance, and role alignment, then gives actionable feedback.",
    role: "Full-stack Developer · Solo project",
    timeline: "2025",
    caseStudy: {
      summary:
        "An AI resume analyzer that scores ATS compatibility and gives actionable, role-aware feedback.",
      problem:
        "Job seekers get rejected by filters without knowing why. Resume feedback is usually generic, expensive, or disconnected from the role being applied for.",
      approach: [
        "Built the interface in Next.js with TypeScript and Tailwind, using Aceternity components for the upload and results experience.",
        "Integrated Gemini AI to extract resume structure, score formatting and keyword match, and generate role-specific suggestions.",
        "Designed the results as a readable report instead of a wall of generated text.",
      ],
      highlights: [
        "Gemini-powered analysis",
        "ATS scoring and keyword matching",
        "Actionable, role-aware feedback",
      ],
      learned:
        "AI output is only useful when it is structured. The hard part was designing the schema and the feedback loop, not calling the model.",
    },
    techStackIcons: [
      { icon: imageIcons.nextIcon, name: "NextJs" },
      { icon: imageIcons.typeIcon, name: "TypeScript" },
      { icon: imageIcons.tailwindIcon, name: "Tailwind" },
      { icon: imageIcons.aceternityIcon, name: "Aceternity" },
      { icon: imageIcons.geminiIcon, name: "Gemini" },
    ],
    projectLinks: {
      live: "https://airesume-beta-two.vercel.app/",
      github: "https://github.com/shaun-j-barreto/airesume",
    },
  },
  {
    slug: "blueprint",
    projectImages: [
      imageIcons.blueprintIconOne,
      imageIcons.blueprintIconTwo,
      imageIcons.blueprintIconThree,
      imageIcons.blueprintIconFour,
    ],
    projectTitle: "Blueprint",
    projectDescription:
      "A full-stack project management app for visualizing workflows, tracking tasks, and hitting milestones, built with Next.js, Prisma, PostgreSQL, and AWS.",
    role: "Full-stack Developer · Team project",
    timeline: "2025 — Present",
    caseStudy: {
      summary:
        "A full-stack project management app for visualizing workflows, tasks, and milestones.",
      problem:
        "Small teams often run projects across scattered docs and chat threads. Blueprint needed one clear source of truth for work, ownership, and progress.",
      approach: [
        "Built the frontend in Next.js with TypeScript, Material UI, Tailwind, and Redux Toolkit.",
        "Designed the backend with Node.js, Express, Prisma, and PostgreSQL for type-safe queries and predictable data relationships.",
        "Deployed on AWS with Amplify, EC2, RDS, Cognito, and S3, and iterated on the workflow and milestone views.",
      ],
      highlights: [
        "Next.js + Redux Toolkit frontend",
        "Prisma and PostgreSQL data layer",
        "AWS deployment and authentication",
      ],
      learned:
        "The database schema is the product. Getting relationships and permissions right early made every screen easier to build.",
    },
    techStackIcons: [
      { icon: imageIcons.nextIcon, name: "NextJs" },
      { icon: imageIcons.typeIcon, name: "TypeScript" },
      { icon: imageIcons.tailwindIcon, name: "Tailwind" },
      { icon: imageIcons.nodeJsIcon, name: "NodeJs" },
      { icon: imageIcons.reduxIcon, name: "Redux" },
      { icon: imageIcons.expressIcon, name: "ExpressJs" },
      { icon: imageIcons.muiIcon, name: "Material UI" },
      { icon: imageIcons.prismaIcon, name: "Prisma" },
      { icon: imageIcons.postgreIcon, name: "PostgreSQL" },
      { icon: imageIcons.awsIcon, name: "AWS" },
    ],
    projectLinks: {
      live: "https://main.d1zew6conjh9dq.amplifyapp.com/",
      github: "https://github.com/shaun-j-barreto/blueprint",
    },
  },
];

export const skillsData: SkillsData = {
  frontendData: [
    {
      title: "React",
      icon: imageIcons.reactIcon,
      category: "frontend",
      status: "core",
      description:
        "I build typed, component-driven interfaces with hooks, context, and clean API boundaries. Used across Blueprint, Shortlist, and this portfolio.",
      highlights: [
        "Component architecture",
        "Context API",
        "State management",
        "React Hooks",
      ],
      usedIn: [
        { label: "Blueprint", href: "/projects/blueprint" },
        { label: "Shortlist", href: "/projects/shortlist" },
        { label: "Portfolio", href: "/projects/portfolio" },
      ],
      moreInfoLink: "https://reactjs.org/",
    },
    {
      title: "TypeScript",
      icon: imageIcons.typeIcon,
      category: "frontend",
      status: "core",
      description:
        "I use TypeScript to make data shapes explicit across the frontend and backend, from API contracts to component props.",
      highlights: [
        "Type safety",
        "Interfaces",
        "Generics",
        "Discriminated unions",
      ],
      usedIn: [
        { label: "Blueprint", href: "/projects/blueprint" },
        { label: "Shortlist", href: "/projects/shortlist" },
        { label: "Portfolio", href: "/projects/portfolio" },
      ],
      moreInfoLink: "https://www.typescriptlang.org/",
    },
    {
      title: "Tailwind CSS",
      icon: imageIcons.tailwindIcon,
      category: "frontend",
      status: "core",
      description:
        "I build responsive layouts quickly with utility classes, then extract patterns once a component earns its own abstraction.",
      highlights: ["Responsive design", "Design tokens", "Custom themes"],
      usedIn: [
        { label: "Shortlist", href: "/projects/shortlist" },
        { label: "Blueprint", href: "/projects/blueprint" },
      ],
      moreInfoLink: "https://tailwindcss.com/",
    },
    {
      title: "JavaScript",
      icon: imageIcons.jsIcon,
      category: "frontend",
      status: "core",
      description:
        "I write modern ES6+ JavaScript for interactive interfaces and Node services, with a focus on async flows and readable state.",
      highlights: [
        "ES6+",
        "DOM manipulation",
        "Asynchronous programming",
      ],
      usedIn: [
        { label: "Souper", href: "/projects/souper" },
        { label: "AnimeRealm", href: "/projects/animerealm" },
      ],
      moreInfoLink: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
    },
    {
      title: "Next.js",
      icon: imageIcons.nextIcon,
      category: "frontend",
      status: "comfortable",
      description:
        "I build full-stack React apps with file-based routing, server rendering, and API routes.",
      highlights: ["File-based routing", "SSR / SSG", "API routes"],
      usedIn: [
        { label: "Shortlist", href: "/projects/shortlist" },
        { label: "Blueprint", href: "/projects/blueprint" },
      ],
      moreInfoLink: "https://nextjs.org/",
    },
    {
      title: "Bootstrap",
      icon: imageIcons.bootstrapIcon,
      category: "frontend",
      status: "comfortable",
      description:
        "I use Bootstrap's grid and components when a project needs a familiar, fast responsive foundation.",
      highlights: ["Grid system", "Utility classes", "Responsive layout"],
      usedIn: [{ label: "AnimeRealm", href: "/projects/animerealm" }],
      moreInfoLink: "https://getbootstrap.com/",
    },
    {
      title: "Material UI",
      icon: imageIcons.muiIcon,
      category: "frontend",
      status: "comfortable",
      description:
        "I use MUI to build accessible, themeable interfaces, especially when a product needs a mature component system.",
      highlights: ["Components", "Theming", "Accessibility"],
      usedIn: [{ label: "Blueprint", href: "/projects/blueprint" }],
      moreInfoLink: "https://mui.com/",
    },
    {
      title: "Framer Motion",
      icon: imageIcons.framericon,
      category: "frontend",
      status: "comfortable",
      description:
        "I use motion to make interface state changes legible—page transitions, reveals, and micro-interactions that respect reduced motion.",
      highlights: ["Animations", "Transitions", "Gestures"],
      usedIn: [{ label: "Portfolio", href: "/projects/portfolio" }],
      moreInfoLink: "https://motion.dev/",
    },
    {
      title: "Redux",
      icon: imageIcons.reduxIcon,
      category: "frontend",
      status: "comfortable",
      description:
        "I use Redux Toolkit for predictable shared state in larger applications where server and UI state need clear boundaries.",
      highlights: ["Actions", "Reducers", "Store"],
      usedIn: [{ label: "Blueprint", href: "/projects/blueprint" }],
      moreInfoLink: "https://redux.js.org/",
    },
  ],
  backEndData: [
    {
      title: "Node.js",
      icon: imageIcons.nodeJsIcon,
      category: "backend",
      status: "core",
      description:
        "I build API services and tooling with Node.js, focusing on clear module boundaries and predictable async behavior.",
      highlights: ["Express.js", "RESTful APIs", "Middleware"],
      usedIn: [
        { label: "AnimeRealm", href: "/projects/animerealm" },
        { label: "Blueprint", href: "/projects/blueprint" },
      ],
      moreInfoLink: "https://nodejs.org/",
    },
    {
      title: "Express.js",
      icon: imageIcons.expressIcon,
      category: "backend",
      status: "comfortable",
      description:
        "I design REST APIs with Express, including validation, middleware, and error handling that stays readable as the app grows.",
      highlights: ["Routing", "Middleware", "API design"],
      usedIn: [
        { label: "AnimeRealm", href: "/projects/animerealm" },
        { label: "Blueprint", href: "/projects/blueprint" },
      ],
      moreInfoLink: "https://expressjs.com/",
    },
    {
      title: "Python",
      icon: imageIcons.pythonIcon,
      category: "backend",
      status: "exploring",
      description:
        "I'm using Python for AI experiments, scripting, and evaluating models—currently with FastAPI, LangChain, Pandas, and Playwright.",
      highlights: ["FastAPI", "LangChain", "Pandas", "Playwright"],
      moreInfoLink: "https://www.python.org/",
    },
  ],
  databaseData: [
    {
      title: "PostgreSQL",
      icon: imageIcons.postgreIcon,
      category: "database",
      status: "core",
      description:
        "I model relational data with PostgreSQL and Prisma, using indexes and constraints to keep queries fast and behavior predictable.",
      highlights: ["SQL queries", "Data modeling", "Indexing"],
      usedIn: [{ label: "Blueprint", href: "/projects/blueprint" }],
      moreInfoLink: "https://www.postgresql.org/",
    },
    {
      title: "MongoDB",
      icon: imageIcons.mongodbIcon,
      category: "database",
      status: "comfortable",
      description:
        "I model document data with MongoDB and Mongoose, choosing embedding or references deliberately rather than by default.",
      highlights: ["Data modeling", "Aggregation framework", "Indexing"],
      usedIn: [{ label: "AnimeRealm", href: "/projects/animerealm" }],
      moreInfoLink: "https://www.mongodb.com/",
    },
    {
      title: "Firebase",
      icon: imageIcons.firebaseIcon,
      category: "database",
      status: "comfortable",
      description:
        "I use Firebase Auth, Firestore, and Hosting for small products that need a reliable backend without managing infrastructure.",
      highlights: ["Authentication", "Firestore", "Hosting"],
      moreInfoLink: "https://firebase.google.com/",
    },
    {
      title: "Supabase",
      icon: imageIcons.supabaseIcon,
      category: "database",
      status: "exploring",
      description:
        "I'm exploring Supabase for Postgres-backed products that need auth, realtime updates, and edge functions in one place.",
      highlights: ["PostgreSQL", "Auth", "Realtime DB"],
      moreInfoLink: "https://supabase.com/",
    },
  ],
  otherToolsData: [
    {
      title: "Git",
      icon: imageIcons.gitIcon,
      category: "tools",
      status: "core",
      description:
        "I use Git for version control, branching, and clean change history—including conventional commits and focused pull requests.",
      highlights: ["Version control", "Branching", "Merging"],
      usedIn: [
        { label: "Blueprint", href: "/projects/blueprint" },
        { label: "Portfolio", href: "/projects/portfolio" },
      ],
      moreInfoLink: "https://git-scm.com/",
    },
    {
      title: "GitHub",
      icon: imageIcons.githubIcon,
      category: "tools",
      status: "core",
      description:
        "I use GitHub for code hosting, pull requests, issue tracking, and Actions-based automation.",
      highlights: ["Repositories", "Pull requests", "Actions"],
      usedIn: [
        { label: "Blueprint", href: "/projects/blueprint" },
        { label: "Portfolio", href: "/projects/portfolio" },
      ],
      moreInfoLink: "https://github.com/",
    },
    {
      title: "Postman",
      icon: imageIcons.postmanIcon,
      category: "tools",
      status: "comfortable",
      description:
        "I use Postman to test APIs, document requests, and debug integration issues before they reach the UI.",
      highlights: ["API testing", "Collections", "Environment variables"],
      usedIn: [
        { label: "Blueprint", href: "/projects/blueprint" },
        { label: "AnimeRealm", href: "/projects/animerealm" },
      ],
      moreInfoLink: "https://www.postman.com/",
    },
    {
      title: "Figma",
      icon: imageIcons.figmaIcon,
      category: "tools",
      status: "comfortable",
      description:
        "I use Figma to translate product ideas into layouts, component states, and responsive breakpoints before writing code.",
      highlights: ["UI design", "Prototyping", "Team collaboration"],
      usedIn: [
        { label: "Blueprint", href: "/projects/blueprint" },
        { label: "Shortlist", href: "/projects/shortlist" },
      ],
      moreInfoLink: "https://figma.com/",
    },
    {
      title: "Docker",
      icon: imageIcons.dockerIcon,
      category: "tools",
      status: "exploring",
      description:
        "I'm learning to containerize services and keep development environments reproducible with Docker.",
      highlights: ["Containers", "Images", "Dockerfile"],
      moreInfoLink: "https://www.docker.com/",
    },
    {
      title: "AWS",
      icon: imageIcons.awsIcon,
      category: "tools",
      status: "exploring",
      description:
        "I'm exploring AWS through Blueprint's deployment: Amplify, EC2, RDS, Cognito, and S3.",
      highlights: ["EC2", "S3", "RDS", "Amplify"],
      usedIn: [{ label: "Blueprint", href: "/projects/blueprint" }],
      moreInfoLink: "https://aws.amazon.com/",
    },
  ],
};
