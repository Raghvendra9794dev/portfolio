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
  sortOrder: number;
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

export type PortfolioData = {
  profile: Profile;
  skills: Skill[];
  projects: Project[];
  experiences: Experience[];
  education: Education[];
};
