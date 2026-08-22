export const personalInfo = {
  name: "Kushagra Krishna",
  title: "Frontend Engineer",
  subtitle: "React, Next.js & TypeScript Specialist",
  experience: "3+",
  location: "India",
  email: "krishna619kk@gmail.com",
  phone: "+91-7000366369",
  website: "kushagrakrishna.dev",
  linkedin: "https://www.linkedin.com/in/kushagra-krishna-69b22a179",
  github: "https://github.com/kushagrakrish",
  resumeUrl: "/resume/Kushagra_Krishna_Resume.pdf",
  availability: "Available for new opportunities",
  locationDetail: "based in india • available for remote work worldwide",
  freelancing:
    "Open to freelance work worldwide — let's take your product to the next level",
};

export const heroData = {
  heading: "Frontend Engineer\nBuilding Scalable SaaS Experiences",
  subtext:
    "3+ years of experience building scalable SaaS applications using React, Next.js, and TypeScript. Experienced in implementing RBAC systems, CMS platforms, and performance-optimized web solutions for enterprise and SaaS clients.",
  stats: [
    { value: "3+", label: "Years Experience" },
    { value: "25+", label: "Companies Trust" },
    { value: "15M+", label: "Page Events" },
    { value: "85+", label: "PageSpeed Score" },
  ],
  badge1: { value: "3+ Years", label: "Experience" },
  badge2: { value: "25+", label: "Companies Served" },
  connectLabel: "Connect:",
};

export const aboutData = {
  summary:
    "Frontend Engineer with 3+ years of experience building scalable SaaS applications using React, Next.js, and TypeScript. Experienced in implementing RBAC systems, CMS platforms, and performance-optimized web solutions for enterprise and SaaS clients.",
  description:
    "Strong background in client-facing development and cross-functional collaboration. I've worked end-to-end with multiple SaaS and high-growth startups, including organizations featured on Shark Tank India, as well as Fortune 500 clients. I played a key role in building Levo — a lightweight AI-powered CMS and analytics platform that enables teams to publish content faster and grow their audience without developer dependencies.",
  highlights: [
    "React.js & Next.js Expert",
    "TypeScript & Modern JavaScript",
    "RBAC Systems & Access Control",
    "CMS & Analytics Platforms",
    "SaaS & Enterprise Solutions",
    "Performance Optimization",
  ],
  clients: [],
};

export const experiences = [
  {
    id: 1,
    company: "The Internet Folks",
    project: undefined as string | undefined,
    role: "Software Developer",
    period: "October 2023 – Present",
    location: "Bhopal, India",
    logo: null as string | null,
    secondaryLogo: undefined as string | undefined,
    companyUrl: undefined as string | undefined,
    clientUrl: undefined as string | undefined,
    highlights: [
      "Worked end-to-end with multiple SaaS and high-growth startups, including organizations featured on Shark Tank India such as Janitri and Wanderlooms, along with Fortune 500 clients",
      "Led client conversations and collaborated closely with cross-functional development, design, and operations teams to deliver scalable web solutions",
      "Played a key role in building Levo — a lightweight AI-powered CMS and analytics platform that enables teams to publish content faster and grow their audience without developer dependencies",
      "Levo Impact: Trusted by 25+ fast-growing companies; supports 15M+ page events; 2.5M+ total page views; 1M+ hosted pages; maintains 85+ PageSpeed score across hosted sites",
      "Designed and implemented scalable Role-Based Access Control (RBAC) systems across SaaS applications to improve security and permission workflows",
      "Optimized frontend performance, resolved production issues, and enhanced overall application stability and user experience",
    ],
    techStack: [
      "React.js",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Zustand",
    ],
  },
  {
    id: 2,
    company: "Incentiv",
    project: "Tabulate" as string | undefined,
    role: "Founding Frontend Developer",
    period: "January 2023 – July 2023",
    location: "Bangalore, India",
    logo: null as string | null,
    secondaryLogo: undefined as string | undefined,
    companyUrl: undefined as string | undefined,
    clientUrl: undefined as string | undefined,
    highlights: [
      "Served as a founding and initial frontend developer, helping build the Incentiv ESOP and equity management platform from concept to production",
      "Developed responsive UI components and integrated REST APIs for cap table management, ESOP automation, and secure equity workflows",
      "The product now powers Tabulate — an equity, ESOP, and liquidity management solution serving a growing client base of startups and organizations",
      "Collaborated closely with product, backend, and QA teams throughout the complete development lifecycle",
    ],
    techStack: [
      "React.js",
      "TypeScript",
      "REST APIs",
      "Tailwind CSS",
    ],
  },
  {
    id: 3,
    company: "Frontend Developer Bootcamp",
    project: undefined as string | undefined,
    role: "Full Stack Web Development Program",
    period: "June 2022 – August 2022",
    location: "Remote",
    logo: null as string | null,
    secondaryLogo: undefined as string | undefined,
    companyUrl: undefined as string | undefined,
    clientUrl: undefined as string | undefined,
    highlights: [
      "Completed an intensive full-stack development bootcamp focused on React.js, Next.js, TypeScript, and modern frontend architecture",
      "Built responsive applications with REST API integrations and implemented Git-based collaborative workflows",
      "Worked in agile-style sprints including feature implementation, code reviews, and deployment practices",
    ],
    techStack: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Git",
    ],
  },
];

export const projectsData = {
  description:
    "A curated collection of projects showcasing my expertise in building modern, production-grade web applications.",
};

export const projects = [
  {
    id: 1,
    title: "AI Chef",
    category: "AI Cooking Companion",
    emoji: "🍳",
    image: null as string | null,
    problem:
      "Home cooks frequently face food waste and decision fatigue, trying to figure out what to cook with random leftover ingredients in their fridge or pantry.",
    solution:
      "Developed a smart kitchen assistant that allows users to input their ingredients manually or snap a photo of their fridge/pantry. The app uses Google's Gemini Pro AI to instantly identify ingredients, suggest tailored recipes, track pantry items, and estimate prep time and portions.",
    impact:
      "Empowered over 10,000+ home cooks to reduce food waste, save budget on groceries, and discover new recipes in under 25 minutes using real-time AI recipe generation.",
    techStack: ["Next.js 16", "React 19", "Gemini Pro", "Clerk", "Strapi CMS", "Tailwind CSS", "Arcjet"],
    github: "#",
    live: "https://ai-chef-peach.vercel.app/",
    featured: true,
  },
  {
    id: 2,
    title: "Prept",
    category: "AI Mock Interview Platform",
    emoji: "🎯",
    image: null as string | null,
    problem:
      "Job seekers struggle to get realistic, company-specific mock interviews and actionable feedback, while experienced interviewers lack the tools to generate role-specific questions and manage booking schedules seamlessly.",
    solution:
      "Designed and built a dual-sided interview platform using Next.js 16 and Prisma. Integrated GetStream.io for high-definition video calls, Stream Chat for persistent candidate-interviewer messaging, Arcjet for bot protection and rate limiting, and Gemini Pro AI to dynamically generate role-specific questions and deliver detailed post-interview feedback reports.",
    impact:
      "Created a robust, secure, and end-to-end interview prep system with credit-based booking, live AI co-pilot question generation, call recording playback, and detailed metrics-based performance reports.",
    techStack: [
      "Next.js 16",
      "Stream SDK",
      "Gemini Pro AI",
      "Prisma",
      "Arcjet",
      "Clerk",
      "Tailwind CSS",
      "PostgreSQL",
    ],
    github: "https://github.com/kushagrakrish/Prept",
    live: "https://prept-mocha.vercel.app/",
    featured: true,
  },
  {
    id: 3,
    title: "Modern Portfolio",
    category: "Developer Portfolio",
    emoji: "✨",
    image: null as string | null,
    problem:
      "A professional frontend developer needs a modern, high-performance, and visually outstanding online presence to showcase skills, experience, and projects in a premium manner.",
    solution:
      "Created this responsive, highly interactive developer portfolio. Utilized Framer Motion for premium fluid micro-animations, 3D tilt effects on project cards, shadcn/ui for polished custom components, and Next.js for high-speed server-side rendering and static export optimization.",
    impact:
      "Delivered a premium digital resume with high performance, beautiful interactive components, and optimized layout structure for seamless user experiences.",
    techStack: ["Next.js 14", "Framer Motion", "Tailwind CSS", "shadcn/ui", "Radix UI", "TypeScript"],
    github: "https://github.com/kushagrakrish/Modern-Portfolio",
    live: "https://kushagra-dev.vercel.app/",
    featured: true,
  },
  {
    id: 4,
    title: "Podcaster AI",
    category: "AI Podcast Platform",
    emoji: "🎙️",
    image: null as string | null,
    problem:
      "Content creators needed an easy way to generate podcast content including transcripts and cover images from simple text prompts.",
    solution:
      "Built an AI-powered podcast platform using Next.js 14, Convex for backend, and Clerk for authentication — enabling users to generate transcripts and images from prompts with a responsive audio player.",
    impact:
      "Streamlined podcast creation workflow with AI-powered content generation, secure authentication, and optimized frontend performance.",
    techStack: ["Next.js 14", "Convex", "Clerk", "Zod", "shadcn/ui"],
    github: "#",
    live: "https://podcaster-wheat.vercel.app/",
    featured: true,
  },
  {
    id: 5,
    title: "CollabDoc",
    category: "Real-Time Editor",
    emoji: "📝",
    image: null as string | null,
    problem:
      "Teams needed a collaborative document editing solution with real-time presence indicators and contextual commenting.",
    solution:
      "Developed a Google Docs-like collaborative editor with live cursors, contextual commenting, real-time updates, and a notification system with performance monitoring using Sentry.",
    impact:
      "Enabled real-time document collaboration with live presence indicators, contextual comments, and performance monitoring for production reliability.",
    techStack: ["Next.js 14", "Tailwind CSS", "Clerk", "Sentry"],
    github: "#",
    live: "https://bubble-doc.vercel.app/",
    featured: true,
  },
  {
    id: 6,
    title: "Admin Dashboard",
    category: "Dashboard UI",
    emoji: "📊",
    image: null as string | null,
    problem:
      "Businesses needed a fully responsive admin panel with rich data visualizations and a modular, reusable component structure.",
    solution:
      "Built a fully responsive admin panel with dashboards, interactive charts, and a modular component structure using React and Syncfusion. Implemented reusable UI components and state management using Context API.",
    impact:
      "Delivered a production-quality admin interface with modular components and rich chart visualizations for data-driven decision making.",
    techStack: ["React", "Tailwind CSS", "Syncfusion", "Context API"],
    github: "#",
    live: "https://admin-dashhboard-2.netlify.app/",
    featured: true,
  },
];

export const skills = {
  frontend: [
    { name: "React.js", level: 95 },
    { name: "Next.js", level: 90 },
    { name: "TypeScript", level: 90 },
    { name: "JavaScript (ES6+)", level: 95 },
    { name: "HTML5", level: 95 },
    { name: "CSS3", level: 90 },
    { name: "Tailwind CSS", level: 90 },
  ],
  stateManagement: [
    { name: "React Query", level: 85 },
    { name: "Zustand", level: 85 },
    { name: "Context API", level: 90 },
    { name: "Redux Toolkit", level: 80 },
  ],
  backendTools: [
    { name: "Firebase", level: 75 },
    { name: "Convex", level: 80 },
    { name: "Clerk", level: 85 },
    { name: "Zod", level: 80 },
    { name: "Sentry", level: 75 },
    { name: "Postman", level: 85 },
  ],
  uiLibraries: [
    { name: "shadcn/ui", level: 90 },
    { name: "Material UI", level: 80 },
    { name: "Chakra UI", level: 75 },
    { name: "Webflow", level: 70 },
  ],
  versionControl: [
    { name: "Git", level: 90 },
    { name: "GitHub", level: 90 },
  ],
};

export const techTicker = [
  "React.js",
  "TypeScript",
  "Next.js",
  "Tailwind CSS",
  "Zustand",
  "React Query",
  "Redux Toolkit",
  "Firebase",
  "Convex",
  "Clerk",
  "Zod",
  "Sentry",
  "shadcn/ui",
  "Material UI",
  "Chakra UI",
  "Git",
  "Postman",
];

export const education = [
  {
    degree: "Bachelor of Technology — Computer Science Engineering",
    institution: "Shri Vaishnav Vidyapeeth Vishwavidyalaya",
    period: "August 2019 – May 2023",
    location: "Indore, India",
  },
];

export const journeyData = {
  title: "The Journey",
  subtitle: "from curiosity to building at scale",
  sections: [
    {
      title: "The Beginning",
      description:
        "It started with curiosity — tinkering with HTML and CSS in college, trying to understand how the websites I browsed every day actually worked. That curiosity turned into late-night coding sessions, building small projects, and eventually a full-stack bootcamp that taught me what it takes to ship real software. React, Next.js, and TypeScript became my tools of choice.",
      icon: "💡",
    },
    {
      title: "The Evolution",
      description:
        "My first real role as a founding frontend developer at Incentiv threw me into the deep end — building an ESOP and equity management platform from concept to production. I learned what it means to own a product, collaborate across functions, and ship features that real users depend on. The product now powers Tabulate, serving a growing base of startups.",
      icon: "🚀",
    },
    {
      title: "The Present",
      description:
        "Today, I'm a Software Developer at The Internet Folks, working end-to-end with SaaS startups and Fortune 500 clients. I played a key role in building Levo — an AI-powered CMS trusted by 25+ companies, supporting 15M+ page events. I design RBAC systems, optimize frontend performance, and lead client conversations, always with an eye on scalable, user-centric solutions.",
      icon: "⚡",
    },
  ],
};
