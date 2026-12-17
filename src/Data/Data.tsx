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
  description: `Full-stack developer building production web platforms and applied AI systems.

I work across React, TypeScript, Node.js, and PostgreSQL, with a focus on reliable APIs, clean architecture, and measurable product outcomes. Recent work includes RAG pipelines, MCP-based tooling, and agentic workflows.`,
  subtitle: "Side Quests",
  description2: `When I’m not coding, I’m usually surrounded by music. I play guitar, ukulele, and piano, and I love the challenge of picking up a new instrument. Otherwise I’m probably buried in a book, on the football pitch, or losing to my friends at badminton.`,
  availability: "Open to work · Freelance available",
  location: "Goa, India",
  focus: [
    "Full-stack engineering",
    "AI-assisted tooling",
    "Scalable APIs",
    "Product-minded UI",
    "RAG",
    "MCPs",
    "AI workflows",
  ],
  currently:
    "BluePrint is live — a full-stack project workspace for small teams, running on four free tiers.",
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
        "Solo Leveling",
      ],
    },
  },
};

export const educationData: EducationData = {
  timelineData: [
    {
      degree: "Master of Computer Applications",
      level: "Postgraduate",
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
      level: "Undergraduate",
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
      level: "Higher secondary",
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
      level: "Secondary school",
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
};

export const experienceData: ExperienceData[] = [
  {
    companyName: "Zapcom Group Inc",
    jobDuration: "Jan 2024 - Mar 2026",
    jobTitle: "Frontend Developer",
    jobDescription:
      "Built and maintained the product frontend: a responsive React interface that turned REST API data into feature-rich product screens.",
    jobLocation: "Bengaluru, India · Remote",
    jobType: "Full-time",
    current: false,
    owned: [
      "The responsive UI, built from scratch with React, TypeScript, and Material UI.",
      "Reusable, template-driven component patterns that keep feature work scalable.",
      "REST API integration across product screens, from request shape to rendered state.",
    ],
    shipped: [
      "A maintainable frontend foundation the team could extend without rewriting screens.",
      "Consistent interface behaviour across desktop and smaller breakpoints.",
    ],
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
      "Supported the QA effort across web applications, IoT devices, and mobile apps, learning how software fails before it reaches users.",
    jobLocation: "Goa, India",
    jobType: "Internship",
    current: false,
    owned: [
      "Testing and debugging across web applications, IoT devices, and mobile apps.",
    ],
    shipped: [
      "Hands-on exposure to testing methodologies and tools, including Selenium.",
    ],
    techStack: ["Selenium"],
  },
];

export const projectData: ProjectData[] = [
  {
    slug: "blueprint",
    projectImages: [
      imageIcons.blueprintIconOne,
      imageIcons.blueprintIconTwo,
      imageIcons.blueprintIconThree,
      imageIcons.blueprintIconFour,
      imageIcons.blueprintIconFive,
    ],
    projectTitle: "Blueprint",
    projectDescription:
      "Projects, four task views, file attachments, role-based members, and email invitations — shipped live for $0/month on four free tiers.",
    role: "Solo Full-Stack Engineer · Design, frontend, backend, database, infrastructure",
    timeline: "2026 · ~6 months, part-time",
    caseStudy: {
      summary:
        "A full-stack project workspace for small teams — projects, tasks across four views, files, role-based members, and email invitations — shipped live for $0/month on four free tiers.",
      context: `BluePrint is a full-stack project workspace for small teams: projects, tasks across four views, file attachments, role-based members, and email invitations. It is built as a Next.js + Express + PostgreSQL monorepo and runs on four free tiers — Vercel, Render, Neon, and Brevo — at roughly $0/month. The build took about six months part-time across 46 commits and 12 branches.`,
      problem: `Small teams juggling Jira, Trello, and a spreadsheet need only a fraction of what those tools offer: a place to see projects, move tasks, attach files, and know who is allowed to do what. Rather than build a CRUD tutorial, Blueprint had to ship that fraction properly — real permissions, real email, and real deployment. The hard constraint was cost: no paid plans and no credit card anywhere in the stack.`,
      constraints: [
        "No paid plans and no credit card anywhere in the stack.",
        "Solo build across roughly six months, part-time.",
        "Role permissions enforced on the server, not mirrored in the UI.",
        "Transactional email on a host that blocks outbound SMTP ports.",
        "First-party sessions across a split Vercel and Render deployment.",
        "Four task views kept responsive on free-tier compute.",
      ],
      approach: [
        {
          title: "Foundation first",
          detail:
            "Built Better Auth, the Prisma schema, and the authorization guards before product screens, with every route authenticated by default.",
        },
        {
          title: "Product surface",
          detail:
            "Shipped four task views, member management, invitations, search, and project directories on top of the guarded API.",
        },
        {
          title: "Production hardening",
          detail:
            "Added Docker Compose, CI, seed guards, and the deployment pipeline, keeping typecheck, lint, and build green at the end of each phase.",
        },
        {
          title: "Re-platform for $0",
          detail:
            "Retired the AWS trial stack — Amplify for the client, EC2 with PM2 for the API, RDS for PostgreSQL, and S3 for attachments — and moved to Vercel, Render, Neon, and Brevo without changing application code.",
        },
        {
          title: "Design last",
          detail:
            "Redesigned the shipped app as one coherent “Midnight BluePrint” system with a written rulebook: dark-only pre-auth surfaces, shadcn for marketing and auth, square corners reserved for DataGrid and Gantt, red for errors only.",
        },
      ],
      decisions: [
        {
          decision: "API shape",
          choice: "Split Express API instead of Next.js API routes",
          tradeoff:
            "Two processes cost more to run, but the backend stays host-agnostic and the domain layer is testable with Supertest instead of mocked Next request objects.",
        },
        {
          decision: "Authentication",
          choice: "Self-hosted Better Auth instead of a hosted provider",
          tradeoff:
            "Sessions, verification tokens, and reset tokens live in the project's own Postgres, with no per-MAU pricing or vendor lock-in.",
        },
        {
          decision: "Cookie strategy",
          choice: "Proxy /api/auth/* and /backend/* through Next",
          tradeoff:
            "Adds a rewrite layer, but the session cookie stays first-party on the Vercel domain and cross-site cookie problems disappear.",
        },
        {
          decision: "Permissions",
          choice: "Two-layer workspace and project RBAC enforced server-side",
          tradeoff:
            "More middleware and invariant checks, but deactivation and role changes apply immediately, and the database enforces one owner per workspace and one manager per project.",
        },
        {
          decision: "Attachments",
          choice: "Store files in Postgres as bytea instead of object storage",
          tradeoff:
            "No bucket credentials, policies, or CORS, and no extra cost, but storage is capped by Neon's 0.5 GB free tier.",
        },
        {
          decision: "Email",
          choice: "Brevo HTTP API behind a transport resolver",
          tradeoff:
            "Mail is tied to HTTPS, but it works on Render Free — which blocks SMTP ports — while local dev logs links and tests force the console transport.",
        },
      ],
      architecture: [
        {
          label: "Frontend",
          items: [
            "Next.js 16 App Router",
            "React 19",
            "TypeScript",
            "Redux Toolkit + RTK Query",
            "Tailwind CSS 4",
            "shadcn/ui",
            "MUI X DataGrid",
            "SVAR Gantt",
            "Recharts",
            "Motion",
          ],
        },
        {
          label: "API",
          items: ["Express 5", "Prisma 7", "Zod", "Helmet", "Better Auth"],
        },
        {
          label: "Data",
          items: [
            "PostgreSQL 17 on Neon (Singapore)",
            "Prisma migrations",
            "Attachments stored as bytea",
          ],
        },
        {
          label: "Request path",
          items: [
            "Same-origin /api/auth/* and /backend/* rewrites",
            "API_INTERNAL_URL",
            "First-party session cookie",
          ],
        },
        {
          label: "Mail",
          items: [
            "Brevo HTTP API",
            "Nodemailer SMTP fallback",
            "10-second timeout",
            "Non-blocking delivery",
          ],
        },
        {
          label: "Delivery & tests",
          items: [
            "Vercel Hobby",
            "Render Free (Singapore)",
            "Neon Free",
            "Brevo Free",
            "GitHub Actions",
            "Docker Compose",
            "Vitest + Supertest",
          ],
        },
      ],
      challenges: [
        {
          challenge: "Invitation emails silently failed in production",
          fix: "Three bugs landed in one afternoon: the Brevo key was the SMTP password instead of the v3 API key, and MAIL_FROM was missing its closing angle bracket. The mailer now resolves its transport at startup, times out after ten seconds, and never fails the invitation write — the UI always shows a copyable link.",
        },
        {
          challenge: "Render and Neon were in different hemispheres",
          fix: "Measured instead of guessed: direct calls were fast, but every database-backed request through Vercel took around a second. Moving the Render instance from Oregon to Singapore was free and cut warm API calls to a few hundred milliseconds.",
        },
        {
          challenge: "Cold starts without burning free compute",
          fix: "Kept Render warm with an UptimeRobot monitor on /live, an endpoint written to avoid the database, so Neon could still suspend and its monthly compute hours survived.",
        },
        {
          challenge: "The lockfile broke the Render build",
          fix: "Regenerated package-lock.json with the platform's npm major (11.x on Node 24) and documented matching the platform rather than the laptop.",
        },
        {
          challenge: "Prisma migrations rejected the pooled connection string",
          fix: "Ran prisma migrate deploy against the direct Neon URL inline, keeping a single DATABASE_URL variable for the deployed app.",
        },
        {
          challenge: "Docs drifted from the deployed reality",
          fix: "Rewrote the README against the live stack and added a troubleshooting table of the exact errors hit during deployment.",
        },
      ],
      results: [
        "Live and publicly usable on four free tiers, with no card on file.",
        "Monthly spend sits at roughly $0, down from a recurring AWS bill after the trial ended.",
        "50 integration tests cover auth guards, ownership invariants, the invitation lifecycle, and project scoping against a real PostgreSQL instance.",
        "Three CI jobs, including a production-Compose smoke test that boots real images and exercises the API through the Next.js rewrite.",
        "Warm API latency fell from about one second per call to a few hundred milliseconds by colocating regions, with no paid upgrade.",
        "15 Prisma models, 9 route modules, 8 controllers, and 4 migrations.",
      ],
      metrics: [
        { value: "$0", label: "Monthly cost" },
        { value: "50", label: "Integration tests" },
        { value: "15", label: "Prisma models" },
        { value: "4", label: "Free tiers" },
      ],
      improvements: [
        "Ship two well-chosen task views first instead of four before having a single user's feedback.",
        "Treat payload size and pagination as design problems; the task list still returns every task with all of its comments.",
        "Add error tracking so production debugging is not just reading Render logs.",
        "Finish the comment thread UI, profile and password settings, and the password-reset landing page.",
      ],
      highlights: [
        "Two-layer RBAC enforced server-side",
        "Same-origin Next to Express rewrites",
        "Four task views, including DataGrid and Gantt",
        "Brevo HTTP mail with SMTP fallback",
        "50 integration tests on real PostgreSQL",
        "AWS to free-tier migration without code changes",
      ],
      learned: `Cost discipline was the design constraint, not a compromise. Every free-tier limit produced a concrete decision — HTTP mail instead of SMTP, a database-free /live endpoint, region colocation instead of a bigger plan, and Postgres blobs instead of a bucket. Modelling permissions as invariants meant every "you can't do that" lived in middleware with a test, so the four task views could be built without re-deciding access. The API and frontend split paid off exactly once, dramatically: the move off AWS touched infrastructure, not features.`,
    },
    techStackIcons: [
      { icon: imageIcons.nextIcon, name: "Next.js" },
      { icon: imageIcons.reactIcon, name: "React" },
      { icon: imageIcons.typeIcon, name: "TypeScript" },
      { icon: imageIcons.reduxIcon, name: "Redux" },
      { icon: imageIcons.tailwindIcon, name: "Tailwind" },
      { icon: imageIcons.nodeJsIcon, name: "Node.js" },
      { icon: imageIcons.expressIcon, name: "Express" },
      { icon: imageIcons.muiIcon, name: "MUI X" },
      { icon: imageIcons.prismaIcon, name: "Prisma" },
      { icon: imageIcons.postgreIcon, name: "PostgreSQL" },
      { icon: imageIcons.dockerIcon, name: "Docker" },
    ],
    projectLinks: {
      live: "https://blueprint-beryl-theta.vercel.app/",
      github: "https://github.com/shaun-j-barreto/blueprint",
    },
  },
  {
    slug: "shortlist",
    projectImages: [
      imageIcons.shortlistIconOne,
      imageIcons.shortlistIconTwo,
      imageIcons.shortlistIconThree,
    ],
    projectTitle: "Shortlist",
    projectDescription:
      "An AI résumé analyser that turns PDFs into typed ATS scores, keyword gaps, and role-alignment charts.",
    role: "Frontend / Full-Stack Engineer · Solo",
    timeline: "Mar – May 2026",
    caseStudy: {
      summary:
        "An AI résumé analyser that scores ATS compatibility, maps keyword gaps, and renders structured alignment analytics.",
      context: `Shortlist takes a résumé and a target role, extracts the text, and returns a structured breakdown: ATS parsing risk, keyword coverage, and category scores. The output is rendered as gauges, radar charts, and category bars rather than a wall of model prose.`,
      problem: `Job seekers are rejected by applicant tracking systems without learning why. Generic résumé advice does not explain which keywords were missing, which sections parsed badly, or how the document scored against a specific role. Shortlist had to turn an unstructured PDF into deterministic, typed analytics without hallucinated metrics or charts that break when the model chats back.`,
      constraints: [
        "PDFs arrive in inconsistent layouts and encodings.",
        "All analysis had to fit inside Next.js server execution limits.",
        "Model output had to bind to fixed chart schemas every time.",
        "No dedicated backend or long-running worker budget.",
      ],
      approach: [
        {
          title: "Parse before prompting",
          detail:
            "Built a PDF ingestion pipeline that strips text and isolates headers and metadata, so the model received a cleaner document instead of raw binary noise.",
        },
        {
          title: "Constrain the model",
          detail:
            "Wrote system instructions with explicit rubrics, structural delimiters, few-shot scoring examples, and a lower temperature to force deterministic output.",
        },
        {
          title: "Sanitise the contract",
          detail:
            "Added an extraction layer that sliced bounded JSON out of conversational filler, validated the schema, and rejected incomplete payloads before they reached the UI.",
        },
        {
          title: "Render the analysis",
          detail:
            "Bound the sanitised payload to Recharts radar and gauge components, with Aceternity UI and Framer Motion handling the upload and reveal states.",
        },
      ],
      decisions: [
        {
          decision: "Model output format",
          choice: "Delimiter-bounded structured data instead of freeform markdown",
          tradeoff:
            "Adds regex and string-slicing overhead on the server, but makes chart binding predictable and typed.",
        },
        {
          decision: "Execution environment",
          choice: "Next.js server actions and API routes instead of a dedicated backend",
          tradeoff:
            "Heavy files can hit platform timeout limits, but the product ships as one deployable with no extra service to operate.",
        },
        {
          decision: "Scoring model",
          choice: "Objective point deductions instead of holistic judgement",
          tradeoff:
            "Scores are less nuanced, but repeated runs on the same résumé stay consistent enough to trust.",
        },
      ],
      architecture: [
        {
          label: "Framework",
          items: ["Next.js App Router", "TypeScript"],
        },
        {
          label: "Interface",
          items: ["Tailwind CSS", "Aceternity UI", "Framer Motion"],
        },
        {
          label: "Analytics",
          items: ["Recharts radar diagrams", "Score gauges", "Category bars"],
        },
        {
          label: "AI pipeline",
          items: [
            "Gemini API",
            "Prompt-enforced scoring rubric",
            "Delimiter extraction + schema validation",
          ],
        },
        {
          label: "Runtime",
          items: ["Next.js server actions", "API routes"],
        },
      ],
      challenges: [
        {
          challenge: "Conversational noise broke chart binding",
          fix: "Lowered temperature, added rigid few-shot rubrics, wrapped the data contract in explicit delimiters, and ran an extraction and validation pass before Recharts.",
        },
        {
          challenge: "Scores drifted between identical résumés",
          fix: "Replaced holistic judgement with a point-deduction rubric covering missing metrics, non-standard headings, and weak action verbs; consistency moved past 95%.",
        },
      ],
      results: [
        "Structured extraction held at roughly 95% across varied résumé formats.",
        "End-to-end scoring, gap analysis, and chart rendering completed in under 3.5 seconds.",
        "Zero chart crashes after sanitising model output before render.",
        "A single deployable handled parsing, inference, and presentation.",
      ],
      metrics: [
        { value: "~95%", label: "Extraction reliability" },
        { value: "<3.5s", label: "End-to-end analysis" },
        { value: "0", label: "Chart crashes" },
        { value: "1", label: "Deployable" },
      ],
      improvements: [
        "Use provider-native JSON Schema or structured output instead of delimiters plus regex.",
        "Add coordinate-based bounding-box parsing for multi-column résumés so text interleaving stops corrupting section detection.",
      ],
      highlights: [
        "Delimiter-bounded Gemini output",
        "Schema validation before render",
        "Radar and gauge analytics",
        "Runs inside Next.js server limits",
      ],
      learned: `A model is only as useful as the contract around it. Most of the engineering was not prompting; it was parsing, validating, and deciding what to do when the response was almost right. Once the schema was enforced, the charts were the easy part.`,
    },
    techStackIcons: [
      { icon: imageIcons.nextIcon, name: "NextJs" },
      { icon: imageIcons.typeIcon, name: "TypeScript" },
      { icon: imageIcons.tailwindIcon, name: "Tailwind" },
      { icon: imageIcons.aceternityIcon, name: "Aceternity" },
      { icon: imageIcons.geminiIcon, name: "Gemini" },
      { icon: imageIcons.framericon, name: "Framer Motion" },
    ],
    projectLinks: {
      live: "https://shortlist-resume-app.vercel.app/",
      github: "https://github.com/shaun-j-barreto/Shortlist",
    },
  },
  {
    slug: "portfolio",
    projectImages: [
      imageIcons.portfolioIconOne,
      imageIcons.portfolioIconTwo,
    ],
    projectTitle: "Portfolio",
    projectDescription:
      "An app-like portfolio built around a fixed terminal shell, a dashboard home, and full route-level case studies.",
    role: "Frontend Engineer · Solo",
    timeline: "Ongoing",
    caseStudy: {
      summary:
        "An app-like developer portfolio built around a fixed terminal shell, a dashboard home, and route-level case studies.",
      context: `This site treats a portfolio as a small operating system: a persistent header, a folder-style home dashboard, route transitions, a dock, a command palette, and a case study for every project. It is also the place where new interface ideas get tested in public.`,
      problem: `Linear portfolios struggle to show how someone thinks about state, navigation, and responsive systems. A long scroll of cards demonstrates taste, but not architecture. The site needed to stay memorable to technical reviewers while remaining usable on a phone, with a keyboard, and under reduced-motion settings.`,
      constraints: [
        "One shell had to survive every route.",
        "The desktop metaphor had to become a mobile app layout, not a shrunken desktop.",
        "Motion could not cost accessibility or frame rate.",
        "Static hosting with no runtime secrets in public data.",
      ],
      approach: [
        {
          title: "Design the shell first",
          detail:
            "Defined the fixed header, scrollable main region, and dock before building pages, so every route inherited the same spatial rules.",
        },
        {
          title: "Treat mobile as a different device",
          detail:
            "Instead of scaling the desktop grid down, breakpoints pivot the dashboard into a single-column app layout with full-width sheets.",
        },
        {
          title: "Build a motion system",
          detail:
            "Centralised variants for page transitions, reveals, and hover states, then gated them behind reduced-motion checks.",
        },
        {
          title: "Add real utilities",
          detail:
            "Shipped a command palette, route metadata, a GitHub activity snapshot, a playable mini-game, and full case studies.",
        },
      ],
      decisions: [
        {
          decision: "Animation layer",
          choice: "Framer Motion instead of hand-written CSS transitions",
          tradeoff:
            "More JavaScript, but window states and page transitions share one predictable model.",
        },
        {
          decision: "Information architecture",
          choice: "Desktop OS metaphor instead of a minimalist single page",
          tradeoff:
            "Roughly twice the responsive work, but a distinctive shell that holds up in interviews.",
        },
        {
          decision: "GitHub data",
          choice: "Static daily snapshot instead of a live client call",
          tradeoff:
            "Data is only as fresh as the sync, but no token ships to the browser and visitors never hit a rate limit.",
        },
      ],
      architecture: [
        {
          label: "Core",
          items: ["React 19", "TypeScript", "React Router", "Vite"],
        },
        {
          label: "Styling & motion",
          items: ["Global CSS with design tokens", "Component-scoped styles", "Motion"],
        },
        {
          label: "Data",
          items: ["Static GitHub snapshot", "Scheduled sync script", "Local content modules"],
        },
        {
          label: "Quality",
          items: [
            "Vitest + Testing Library",
            "ESLint",
            "Route metadata and sitemap",
            "Reduced-motion support",
          ],
        },
      ],
      challenges: [
        {
          challenge: "The desktop metaphor broke on small screens",
          fix: "Rebuilt breakpoints around a mobile OS mode: full-width sheets, an app-style tray, and the same information hierarchy rather than compressed desktop panels.",
        },
        {
          challenge: "Transitions caused repaint drops",
          fix: "Kept animated properties to transform and opacity, moved overlays out of layout flow, and avoided animating box metrics.",
        },
      ],
      results: [
        "Consistent layout from small phones to ultra-wide monitors.",
        "60 FPS window and route transitions using transform and opacity only.",
        "Five full case studies, a command palette, and a GitHub panel behind one shell.",
        "Keyboard, focus, and reduced-motion handling across navigation and overlays.",
      ],
      metrics: [
        { value: "100%", label: "Responsive scaling" },
        { value: "60 FPS", label: "Transitions" },
        { value: "5", label: "Case studies" },
        { value: "1", label: "Persistent shell" },
      ],
      improvements: [
        "Move window and overlay stacking into a dedicated manager, likely Zustand, instead of route-local state.",
        "Code-split heavy modules such as the mini-game with React.lazy to trim the initial bundle.",
      ],
      highlights: [
        "Fixed OS-like shell",
        "Command palette and route metadata",
        "Static GitHub activity sync",
        "Accessible overlays and focus handling",
      ],
      learned: `A portfolio is a product with the same constraints as any other: navigation, state, performance, and accessibility. Designing the shell first made the content pages almost trivial, and the constraint of one visual language forced better decisions than a page-by-page build would have.`,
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
      "A full-stack anime and manga discovery app with search, schedules, and private watchlists.",
    role: "Full-Stack Engineer · Solo",
    timeline: "2 months",
    caseStudy: {
      summary:
        "A full-stack anime and manga discovery app with search, schedules, and private watchlists.",
      context: `AnimeRealm combines a Jikan-powered catalogue with user accounts and watchlists. Visitors can search anime and manga, browse details and schedules, and keep a private list backed by MongoDB.`,
      problem: `Anime discovery is scattered across ad-heavy sites with inconsistent search and noisy interfaces. Keeping a watchlist usually means creating an account on yet another platform. AnimeRealm needed fast catalogue search, secure sessions, and private storage on a zero-budget deployment.`,
      constraints: [
        "Jikan is a third-party API with rate limits and no SLA.",
        "Authentication and private watchlists on free hosting.",
        "No budget for a cache layer or managed infrastructure.",
        "A vanilla multi-page frontend rather than a framework.",
      ],
      approach: [
        {
          title: "Integrate the catalogue",
          detail:
            "Wired Jikan for paginated anime and manga metadata, search, and schedule feeds.",
        },
        {
          title: "Persist the user layer",
          detail:
            "Built an Express and Node.js service on MongoDB to store credentials and nested watchlist documents.",
        },
        {
          title: "Secure the routes",
          detail:
            "Implemented JWT issuing, bcrypt password hashing, and Express middleware that verifies bearer tokens before protected handlers run.",
        },
        {
          title: "Protect the UI",
          detail:
            "Added client-side route checks and redirected unauthenticated users into the login flow.",
        },
        {
          title: "Tame the API",
          detail:
            "Debounced search input so typing produced one request after the user paused, not a burst of 429s.",
        },
      ],
      decisions: [
        {
          decision: "Data store",
          choice: "MongoDB document store over relational SQL",
          tradeoff:
            "No strict relational guarantees between external media IDs, but watchlists and evolving API shapes fit naturally in nested documents.",
        },
        {
          decision: "Catalogue strategy",
          choice: "Live Jikan queries over a cached catalogue",
          tradeoff:
            "Search is exposed to upstream rate limits, but the database stays small and there is no sync job to maintain.",
        },
        {
          decision: "Session model",
          choice: "JWT middleware over server-rendered sessions",
          tradeoff:
            "More client-side token handling, but a clean separation between the Express API and the static frontend.",
        },
      ],
      architecture: [
        {
          label: "Frontend",
          items: ["HTML5", "CSS3", "ES6+ JavaScript", "Bootstrap"],
        },
        {
          label: "Backend",
          items: ["Node.js", "Express"],
        },
        {
          label: "Data",
          items: ["MongoDB", "Mongoose ODM"],
        },
        {
          label: "Auth & APIs",
          items: ["JSON Web Tokens", "bcrypt", "Jikan REST API"],
        },
      ],
      challenges: [
        {
          challenge: "Protecting private endpoints and handling expired sessions",
          fix: "Custom middleware decoded and verified bearer tokens on every protected request, returning unauthenticated traffic to login before handlers executed.",
        },
        {
          challenge: "Jikan 429s during rapid search",
          fix: "Client-side debouncing collapsed keystrokes into a single outbound query after the user stopped typing.",
        },
      ],
      results: [
        "Full CRUD watchlists behind authenticated routes.",
        "No unauthorised access to protected endpoints after the JWT middleware pass.",
        "Smooth browsing across 1,000+ indexed titles with debounced requests.",
        "A zero-budget deployment on Render and MongoDB.",
      ],
      metrics: [
        { value: "1,000+", label: "Indexed titles" },
        { value: "0", label: "Auth breaches" },
        { value: "100%", label: "Watchlist CRUD" },
        { value: "2 mo", label: "Build time" },
      ],
      improvements: [
        "Put Redis or an in-memory cache in front of frequent Jikan responses to remove rate-limit failures entirely.",
        "Rebuild the multi-page frontend in React so catalogue state and transitions survive navigation.",
      ],
      highlights: [
        "Jikan catalogue integration",
        "JWT-protected watchlists",
        "Debounced search",
        "Express + MongoDB backend",
      ],
      learned: `Third-party APIs define a large part of your UX. Once search was debounced and empty states were designed, the app felt stable even though the upstream service was not under my control. Security work is similar: the middleware has to be boring and consistent.`,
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
    slug: "souper",
    projectImages: [
      imageIcons.sooperIconOne,
      imageIcons.sooperIconTwo,
      imageIcons.sooperIconThree,
      imageIcons.sooperIconFour,
    ],
    projectTitle: "Souper",
    projectDescription:
      "A restaurant concept built to master two-dimensional CSS Grid and a cohesive AI-generated visual identity.",
    role: "Frontend Developer · Solo",
    timeline: "2 weeks",
    caseStudy: {
      summary:
        "A restaurant concept built to master two-dimensional CSS Grid and a cohesive AI-generated visual identity.",
      context: `Souper is a restaurant site with a menu, gallery, about page, and a deliberately asymmetrical layout. It was a self-set brief: build a high-impact brand experience with vanilla HTML and CSS, no framework, and no preprocessor.`,
      problem: `Asymmetrical editorial layouts break quickly under one-dimensional layout systems. Flexbox alone produced fragile alignment hacks and inconsistent scaling when the same design had to hold together on phones, tablets, and wide screens. The site had to stay pixel-aligned without a framework or utility library.`,
      constraints: [
        "Vanilla HTML5, CSS3, and JavaScript only.",
        "No Tailwind, Bootstrap, or preprocessors.",
        "AI-generated imagery had to feel like one brand.",
        "Strict alignment across very different aspect ratios.",
      ],
      approach: [
        {
          title: "Art-direct the assets",
          detail:
            "Generated food and brand imagery with DALL·E, Leonardo.ai, and Clipdrop, then selected and cleaned a consistent set.",
        },
        {
          title: "Design the grid",
          detail:
            "Mapped the layout on a two-dimensional coordinate system using explicit grid-template-areas, fractional tracks, and minmax() sizing.",
        },
        {
          title: "Add restrained motion",
          detail:
            "Used lightweight CSS keyframes and transitions for an upscale dining feel without JavaScript animation libraries.",
        },
        {
          title: "Reflow the layout",
          detail:
            "Re-mapped tracks per breakpoint, moving from asymmetrical desktop boards to single-column cards on small screens.",
        },
        {
          title: "Compress the payload",
          detail:
            "Converted generated assets to WebP in Clipdrop to cut weight without visible quality loss.",
        },
      ],
      decisions: [
        {
          decision: "Master layout system",
          choice: "CSS Grid over Flexbox",
          tradeoff:
            "More upfront track planning, but no nested wrapper bloat and no alignment breakage between rows.",
        },
        {
          decision: "Tooling",
          choice: "Vanilla stack over a CSS framework",
          tradeoff:
            "More handwritten CSS, but direct control over rendering and a first-principles understanding of positioning.",
        },
      ],
      architecture: [
        {
          label: "Core",
          items: [
            "Semantic HTML5",
            "Modern CSS3",
            "Grid, Flexbox, custom properties",
          ],
        },
        {
          label: "Behaviour",
          items: ["Vanilla JavaScript", "DOM manipulation", "Mobile menu toggling"],
        },
        {
          label: "Creative production",
          items: ["DALL·E", "Leonardo.ai", "Clipdrop", "WebP conversion"],
        },
        {
          label: "Delivery",
          items: ["Static site", "Vercel"],
        },
      ],
      challenges: [
        {
          challenge: "Implicit grid placement overflowed on smaller screens",
          fix: "Replaced implicit placement with named grid-template-areas and minmax() tracks, so every item had an explicit home and could wrap without hardcoded widths.",
        },
        {
          challenge: "Generated images were too heavy",
          fix: "Compressed and converted the set to WebP through Clipdrop, cutting transfer size without visible artefacts.",
        },
      ],
      results: [
        "Fluid alignment across mobile, tablet, and desktop with no framework.",
        "Sub-one-second initial render after asset optimisation.",
        "A complete restaurant concept: menu, gallery, about, and contact.",
        "A working command of two-dimensional layout and responsive track reflow.",
      ],
      metrics: [
        { value: "<1s", label: "First render" },
        { value: "100%", label: "Responsive alignment" },
        { value: "0", label: "Frameworks" },
        { value: "2 wks", label: "Build time" },
      ],
      improvements: [
        "Use CSS subgrid so nested card text and buttons share baselines across adjacent cells.",
        "Add accessibility-first behaviours: live regions for dynamic updates and validated high-contrast colour pairs.",
      ],
      highlights: [
        "CSS Grid coordinate system",
        "AI-directed brand imagery",
        "WebP asset pipeline",
        "Vanilla responsive build",
      ],
      learned: `Grid rewards planning. Once the layout was expressed as named areas and tracks, the responsive versions were mostly a remapping exercise instead of a rewrite. The project also taught me that generated assets need the same art direction as any other source, or they read as a pile of images.`,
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
      status: "core",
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
        "I'm exploring AWS through Blueprint's original deployment: Amplify for the client, EC2 with PM2 for the API, RDS for PostgreSQL, and S3 for attachments.",
      highlights: ["EC2", "S3", "RDS", "Amplify"],
      usedIn: [{ label: "Blueprint", href: "/projects/blueprint" }],
      moreInfoLink: "https://aws.amazon.com/",
    },
  ],
};
