export interface Profile {
  readonly name: string;
  readonly initials: string;
  readonly role: string;
  readonly location: string;
  readonly phone: string;
  readonly whatsappDisplay: string;
  readonly whatsappUrl: string;
  readonly instagramHandle: string;
  readonly instagramUrl: string;
  readonly buyMeACoffeeUrl: string;
  readonly email: string;
  readonly avatarUrl: string;
  readonly summary: string;
  readonly currentFocus: string;
  readonly availability: string;
  readonly year: string;
  readonly githubProfile: string;
  readonly linkedinProfile: string;
  readonly portfolioUrl: string;
}

export interface NavItem {
  readonly id: string;
  readonly label: string;
  readonly href: string;
}

export interface SocialLink {
  readonly id: "linkedin" | "github" | "email" | "portfolio";
  readonly name: string;
  readonly href: string;
  readonly ariaLabel: string;
}

export type TechCategory =
  | "Languages"
  | "Frontend"
  | "Backend & Realtime"
  | "Database"
  | "Auth & State"
  | "Cloud, Media & DevOps"
  | "AI & Tools";

export interface TechSkill {
  readonly name: string;
  readonly category: TechCategory;
}

export interface ProjectLink {
  readonly label: string;
  readonly href: string;
  readonly kind: "github" | "live";
}

export interface Project {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly image: string;
  readonly imageAlt: string;
  readonly tags: readonly string[];
  readonly links: readonly ProjectLink[];
}

export interface ExperienceItem {
  readonly id: string;
  readonly role: string;
  readonly organization: string;
  readonly period: string;
  readonly bullets: readonly string[];
}

export interface EducationItem {
  readonly id: string;
  readonly degree: string;
  readonly institution: string;
  readonly period: string;
  readonly detail?: string;
}

export interface Capability {
  readonly title: string;
  readonly description: string;
  readonly skills: readonly string[];
}

export interface ContactPayload {
  name: string;
  email: string;
  message: string;
  website?: string;
}
