export type SocialLinks = {
  github: string;
  linkedin: string;
  instagram: string;
  twitter: string;
  website: string;
};

export type SeoSettings = {
  title: string;
  description: string;
  keywords: string;
};

export type Profile = {
  name: string;
  title: string;
  tagline: string;
  bio: string;
  about: string;
  email: string;
  phone: string;
  location: string;
  resumeUrl: string;
  avatarUrl: string;
  availability: string;
  socials: SocialLinks;
  seo: SeoSettings;
};

export type Skill = {
  id: number;
  name: string;
  category: string;
  level: number;
  sortOrder: number;
};

export type Project = {
  id: number;
  slug: string;
  title: string;
  summary: string;
  description: string;
  coverUrl: string;
  tags: string[];
  liveUrl: string;
  repoUrl: string;
  featured: boolean;
  year: string;
  sortOrder: number;
};

export type Experience = {
  id: number;
  role: string;
  organization: string;
  period: string;
  description: string;
  sortOrder: number;
};

export type Education = {
  id: number;
  school: string;
  degree: string;
  period: string;
  score: string;
  sortOrder: number;
};

export type ProfileExtras = {
  certifications: string[];
  languages: string[];
};

export type ContactMessage = {
  id: number;
  name: string;
  email: string;
  subject: string;
  body: string;
  createdAt: string;
  read: boolean;
};

export type SiteDisplay = {
  menuAbout: boolean;
  menuWork: boolean;
  menuContact: boolean;
  homeSkills: boolean;
  homeAbout: boolean;
  homeExperience: boolean;
  homeEducation: boolean;
  homeHighlights: boolean;
  homeWork: boolean;
  homeResume: boolean;
  homeContact: boolean;
};

export const defaultDisplay: SiteDisplay = {
  menuAbout: true,
  menuWork: true,
  menuContact: true,
  homeSkills: true,
  homeAbout: true,
  homeExperience: true,
  homeEducation: true,
  homeHighlights: true,
  homeWork: true,
  homeResume: true,
  homeContact: true,
};

export type PortfolioData = {
  profile: Profile;
  skills: Skill[];
  projects: Project[];
  experiences: Experience[];
  education: Education[];
  extras: ProfileExtras;
  display: SiteDisplay;
};
