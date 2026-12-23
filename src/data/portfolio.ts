import type {
  EducationItem,
  ExperienceItem,
  NavItem,
  Profile,
  Project,
  SocialLink,
  TechSkill,
} from "@/types/portfolio";

export const profile: Profile = {
  name: "Deekshith M",
  initials: "DM",
  role: "Full Stack Developer & AI Engineer",
  location: "Kannur, Kerala, India",
  phone: "+91 90375 25300",
  whatsappDisplay: "+91 90375 25300",
  whatsappUrl: "https://wa.me/919037525300",
  instagramHandle: "@dee_kshith_._",
  instagramUrl: "https://www.instagram.com/dee_kshith_._/",
  buyMeACoffeeUrl: "https://buymeacoffee.com/deekshith0803",
  email: "deekshithm321@gmail.com",
  avatarUrl: "/avatar.jpg",
  summary:
    "BCA completed (2026) seeking a MERN Stack Developer role. Experienced in building responsive React.js and TypeScript web applications with Tailwind CSS, Redux Toolkit, and REST APIs alongside Node.js, Express.js, and MongoDB.",
  currentFocus:
    "Building full-stack MERN & TypeScript web applications and exploring cloud deployments and AI integrations.",
  availability: "Open to MERN / Full Stack Developer roles",
  year: "2026",
  githubProfile: "https://github.com/deekshith0803",
  linkedinProfile: "https://www.linkedin.com/in/deekshith-m-378bb9302/",
  portfolioUrl: "https://deekshith-five.vercel.app",
};

export const navItems: readonly NavItem[] = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export const socialLinks: readonly SocialLink[] = [
  {
    id: "linkedin",
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/deekshith-m-378bb9302/",
    ariaLabel: "Visit Deekshith M on LinkedIn",
  },
  {
    id: "github",
    name: "GitHub",
    href: "https://github.com/deekshith0803",
    ariaLabel: "Visit Deekshith M on GitHub",
  },
  {
    id: "email",
    name: "Email",
    href: "mailto:deekshithm321@gmail.com",
    ariaLabel: "Send an email to Deekshith M",
  },
];

export const techStack: readonly TechSkill[] = [
  // Languages
  { name: "JavaScript", category: "Languages" },
  { name: "TypeScript", category: "Languages" },
  { name: "Python", category: "Languages" },
  { name: "HTML5", category: "Languages" },
  { name: "CSS3", category: "Languages" },
  // Frontend
  { name: "React.js", category: "Frontend" },
  { name: "Next.js", category: "Frontend" },
  { name: "Formik", category: "Frontend" },
  { name: "Tailwind CSS", category: "Frontend" },
  { name: "Bootstrap", category: "Frontend" },
  // Backend & Realtime
  { name: "Node.js", category: "Backend & Realtime" },
  { name: "Express.js", category: "Backend & Realtime" },
  { name: "REST APIs", category: "Backend & Realtime" },
  { name: "Socket.IO", category: "Backend & Realtime" },
  { name: "Webhooks", category: "Backend & Realtime" },
  // Database
  { name: "MongoDB", category: "Database" },
  { name: "PostgreSQL", category: "Database" },
  // Auth & State
  { name: "JWT", category: "Auth & State" },
  { name: "Clerk", category: "Auth & State" },
  { name: "Redux Toolkit", category: "Auth & State" },
  { name: "Zustand", category: "Auth & State" },
  // Cloud, Media & DevOps
  { name: "Docker", category: "Cloud, Media & DevOps" },
  { name: "AWS EC2", category: "Cloud, Media & DevOps" },
  { name: "Linux", category: "Cloud, Media & DevOps" },
  { name: "Vercel", category: "Cloud, Media & DevOps" },
  { name: "ImageKit", category: "Cloud, Media & DevOps" },
  // AI & Tools
  { name: "Git", category: "AI & Tools" },
  { name: "GitHub", category: "AI & Tools" },
  { name: "VS Code", category: "AI & Tools" },
  { name: "Postman", category: "AI & Tools" },
  { name: "npm", category: "AI & Tools" },
  { name: "Vite", category: "AI & Tools" },
  { name: "Chrome DevTools", category: "AI & Tools" },
  { name: "Antigravity", category: "AI & Tools" },
  { name: "ChatGPT", category: "AI & Tools" },
];

export const coreConcepts: readonly string[] = [
  "CRUD Operations",
  "API Integration",
  "Authentication",
  "Protected Routes",
  "LocalStorage",
  "JSON",
];

export const projects: readonly Project[] = [
  {
    id: "my-chat-app",
    title: "iMessage — Real-Time Chat App",
    description:
      "A sleek, modern real-time messaging app with direct conversations, typing indicators, room management, username search, cookie-based JWT auth, and a dark/light mode UI.",
    image: "/projects/chat-app.png",
    imageAlt:
      "iMessage Real-Time Chat App dark mode interface showcase with direct conversations and live messaging",
    tags: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Redux Toolkit",
      "Node.js",
      "Express",
      "Socket.IO",
      "PostgreSQL",
      "JWT",
    ],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/deekshith0803/my-chat-app",
        kind: "github",
      },
      {
        label: "Live Demo",
        href: "https://my-chat-app-crsk.onrender.com/",
        kind: "live",
      },
    ],
  },
  {
    id: "learnhub",
    title: "LearnHub (E-Learning LMS)",
    description:
      "Full-stack e-learning management system structured with separate frontend and backend repositories, implementing RESTful APIs and a responsive interface for course, authentication, and user management workflows.",
    image: "/projects/learnhub.png",
    imageAlt:
      "LearnHub E-Learning Management System course and dashboard interface screenshot",
    tags: [
      "TypeScript",
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Tailwind CSS",
      "REST APIs",
    ],
    links: [
      {
        label: "Frontend GitHub",
        href: "https://github.com/deekshith0803/LearnHub-E-Learning-Management-System",
        kind: "github",
      },
      {
        label: "Backend GitHub",
        href: "https://github.com/deekshith0803/LearnHub-Backend-E-Learning-Management-System",
        kind: "github",
      },
      {
        label: "Live Demo",
        href: "https://learnhub-psi-two.vercel.app",
        kind: "live",
      },
    ],
  },
  {
    id: "task-manager",
    title: "Task Manager App",
    description:
      "Full-stack task management web application enabling users to register, log in, and manage daily tasks privately with complete CRUD workflows, state management, and responsive UI components.",
    image: "/projects/task-manager.png",
    imageAlt:
      "Task Manager App task board and CRUD workflow interface screenshot",
    tags: [
      "React.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Tailwind CSS",
      "Vite",
      "REST APIs",
    ],
    links: [
      {
        label: "Client GitHub",
        href: "https://github.com/deekshith0803/Task-Manager-App--client",
        kind: "github",
      },
      {
        label: "Server GitHub",
        href: "https://github.com/deekshith0803/Task-Manager-App--server",
        kind: "github",
      },
    ],
  },
  {
    id: "cinetrack",
    title: "CineTrack (Movie & Series Tracker)",
    description:
      "Responsive movie and series tracking application built with React.js and Tailwind CSS, integrating the TMDB API for dynamic media discovery, detail pages, favorites, watchlists, and watching-activity tracking.",
    image: "/projects/cinetrack.png",
    imageAlt:
      "CineTrack Movie and Series Tracker discovery and watchlist interface screenshot",
    tags: ["React.js", "JavaScript", "Tailwind CSS", "Vite", "TMDB API"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/deekshith0803/CineTrack-Movie-Series-Tracker",
        kind: "github",
      },
      {
        label: "Live Demo",
        href: "https://cine-track-movie-series-tracker.vercel.app",
        kind: "live",
      },
    ],
  },
];

export const experiences: readonly ExperienceItem[] = [
  {
    id: "futura-labs",
    role: "MERN Stack Intern",
    organization: "Futura Labs",
    period: "2026",
    bullets: [
      "Full-stack web development internship focused on the MERN stack.",
      "Hands-on practice with React.js, Node.js, Express.js, MongoDB, JavaScript, and related web development technologies.",
      "Built practical full-stack projects to strengthen frontend and backend engineering skills.",
    ],
  },
];

export const educationList: readonly EducationItem[] = [
  {
    id: "bca",
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Pilathara Co-operative Arts & Science College, Kannur University",
    period: "2026",
    detail: "Kannur, Kerala, India",
  },
  {
    id: "higher-secondary",
    degree: "Higher Secondary Education (Bio-Science)",
    institution: "OKKGHSS Ramanthali",
    period: "2021 – 2023",
    detail: "71%",
  },
];
