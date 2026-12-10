// Portfolio Types

export interface Skill {
  name: string;
  level: number;
  icon: string;
}

export interface SkillCategory {
  title: string;
  icon: string;
  skills: Skill[];
}

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface Project {
  title: string;
  description: string;
  category: 'web' | 'mobile' | 'ui';
  year: string;
  tags: string[];
  links: {
    live?: string;
    github?: string;
    behance?: string;
  };
  icon: string;
  problem: string;
  solution: string;
  impact: string;
  metrics?: ProjectMetric[];
  snippet?: string;
}

export interface ContactInfo {
  email: string;
  phone: string;
  location: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
  label: string;
}

export interface Experience {
  period: string;
  role: string;
  company: string;
  description: string;
  technologies: string[];
}

export interface Certificate {
  title: string;
  issuer: string;
  program: string;
  period: string;
  description: string;
  skills: string[];
  icon: string;
  credentialUrl?: string;
  image?: string;
}

export interface PortfolioData {
  hero: {
    name: string;
    subtitle: string;
    title: string;
    description: string;
    photo?: string;
  };
  stats: {
    years: number;
    projects: number;
    clients: number;
  };
  about: {
    role: string;
    paragraphs: string[];
  };
  experience: Experience[];
  contact: ContactInfo;
  social: SocialLink[];
}
