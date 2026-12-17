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
  role: "Full Stack Developer · MERN Stack",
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
  { name: "JavaScript", category: "Languages" },
  { name: "TypeScript", category: "Languages" },
  { name: "Python", category: "Languages" },
  { name: "HTML5", category: "Languages" },
  { name: "CSS3", category: "Languages" },
  { name: "React.js", category: "Frontend" },
  { name: "Next.js", category: "Frontend" },
  { name: "Redux Toolkit", category: "Frontend" },
  { name: "Formik", category: "Frontend" },
  { name: "Tailwind CSS", category: "Frontend" },
  { name: "Bootstrap", category: "Frontend" },
  { name: "Node.js", category: "Backend" },
  { name: "Express.js", category: "Backend" },
  { name: "REST APIs", category: "Backend" },
  { name: "MongoDB", category: "Database" },
  { name: "PostgreSQL", category: "Database" },
  { name: "Git", category: "Tools" },
  { name: "GitHub", category: "Tools" },
  { name: "VS Code", category: "Tools" },
  { name: "Postman", category: "Tools" },
  { name: "npm", category: "Tools" },
  { name: "Vite", category: "Tools" },
  { name: "Chrome DevTools", category: "Tools" },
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
