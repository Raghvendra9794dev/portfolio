import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { getDb } from "@/lib/db";
import type {
  ContactMessage,
  Education,
  Experience,
  PortfolioData,
  Profile,
  ProfileExtras,
  Project,
  SeoSettings,
  SiteDisplay,
  Skill,
  SocialLinks,
} from "@/lib/types";
import { defaultDisplay } from "@/lib/types";

type ProfileRow = {
  name: string;
  title: string;
  tagline: string;
  bio: string;
  about: string;
  email: string;
  phone: string;
  location: string;
  resume_url: string;
  avatar_url: string;
  availability: string;
  socials: string;
  seo: string;
};

type SkillRow = {
  id: number;
  name: string;
  category: string;
  level: number;
  sort_order: number;
};

type ProjectRow = {
  id: number;
  slug: string;
  title: string;
  summary: string;
  description: string;
  cover_url: string;
  tags: string;
  live_url: string;
  repo_url: string;
  featured: number;
  year: string;
  sort_order: number;
};

type ExperienceRow = {
  id: number;
  role: string;
  organization: string;
  period: string;
  description: string;
  sort_order: number;
};

type EducationRow = {
  id: number;
  school: string;
  degree: string;
  period: string;
  score: string;
  sort_order: number;
};

type MessageRow = {
  id: number;
  name: string;
  email: string;
  subject: string;
  body: string;
  created_at: string;
  read: number;
};

function parseJson<T>(value: string, fallback: T): T {
  try {
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
}

function mapProfile(row: ProfileRow): Profile {
  return {
    name: row.name,
    title: row.title,
    tagline: row.tagline,
    bio: row.bio,
    about: row.about,
    email: row.email,
    phone: row.phone,
    location: row.location,
    resumeUrl: row.resume_url,
    avatarUrl: row.avatar_url,
    availability: row.availability,
    socials: parseJson<SocialLinks>(row.socials, {
      github: "",
      linkedin: "",
      instagram: "",
      twitter: "",
      website: "",
    }),
    seo: parseJson<SeoSettings>(row.seo, {
      title: row.name,
      description: row.bio,
      keywords: row.name,
    }),
  };
}

function mapSkill(row: SkillRow): Skill {
  return {
    id: row.id,
    name: row.name,
    category: row.category,
    level: row.level,
    sortOrder: row.sort_order,
  };
}

function mapProject(row: ProjectRow): Project {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    summary: row.summary,
    description: row.description,
    coverUrl: row.cover_url,
    tags: parseJson<string[]>(row.tags, []),
    liveUrl: row.live_url,
    repoUrl: row.repo_url,
    featured: Boolean(row.featured),
    year: row.year,
    sortOrder: row.sort_order,
  };
}

function mapExperience(row: ExperienceRow): Experience {
  return {
    id: row.id,
    role: row.role,
    organization: row.organization,
    period: row.period,
    description: row.description,
    sortOrder: row.sort_order,
  };
}

function mapEducation(row: EducationRow): Education {
  return {
    id: row.id,
    school: row.school,
    degree: row.degree,
    period: row.period,
    score: row.score || "",
    sortOrder: row.sort_order,
  };
}

function mapMessage(row: MessageRow): ContactMessage {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    subject: row.subject,
    body: row.body,
    createdAt: row.created_at,
    read: Boolean(row.read),
  };
}

export function loadPortfolio(): PortfolioData {
  const db = getDb();
  const profileRow = db.prepare("SELECT * FROM profile WHERE id = 1").get() as ProfileRow;
  const skills = (db.prepare("SELECT * FROM skills ORDER BY sort_order, id").all() as SkillRow[]).map(
    mapSkill,
  );
  const projects = (
    db.prepare("SELECT * FROM projects ORDER BY sort_order, id").all() as ProjectRow[]
  ).map(mapProject);
  const experiences = (
    db.prepare("SELECT * FROM experiences ORDER BY sort_order, id").all() as ExperienceRow[]
  ).map(mapExperience);
  const education = (
    db.prepare("SELECT * FROM education ORDER BY sort_order, id").all() as EducationRow[]
  ).map(mapEducation);
  const settingsRow = db.prepare("SELECT display FROM site_settings WHERE id = 1").get() as
    | { display: string }
    | undefined;
  const extrasRow = db.prepare("SELECT certifications, languages FROM profile_extras WHERE id = 1").get() as
    | { certifications: string; languages: string }
    | undefined;

  return {
    profile: mapProfile(profileRow),
    skills,
    projects,
    experiences,
    education,
    extras: {
      certifications: parseJson<string[]>(extrasRow?.certifications || "", []),
      languages: parseJson<string[]>(extrasRow?.languages || "", []),
    } satisfies ProfileExtras,
    display: {
      ...defaultDisplay,
      ...parseJson<Partial<SiteDisplay>>(settingsRow?.display || "", {}),
    },
  };
}

export async function getPortfolio(): Promise<PortfolioData> {
  "use cache";
  cacheLife("hours");
  cacheTag("portfolio");
  return loadPortfolio();
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  "use cache";
  cacheLife("hours");
  cacheTag("portfolio");
  const db = getDb();
  const row = db.prepare("SELECT * FROM projects WHERE slug = ?").get(slug) as ProjectRow | undefined;
  return row ? mapProject(row) : null;
}

export function getAdminPortfolio(): PortfolioData {
  return loadPortfolio();
}

export function getMessages(): ContactMessage[] {
  const db = getDb();
  return (db.prepare("SELECT * FROM messages ORDER BY id DESC").all() as MessageRow[]).map(mapMessage);
}

export function getUnreadMessageCount(): number {
  const db = getDb();
  const row = db.prepare("SELECT COUNT(*) AS count FROM messages WHERE read = 0").get() as {
    count: number;
  };
  return row.count;
}

export function findAdminByUsername(username: string) {
  const db = getDb();
  return db
    .prepare("SELECT id, username, password_hash FROM admin_users WHERE username = ?")
    .get(username) as { id: number; username: string; password_hash: string } | undefined;
}

export function updateAdminPassword(userId: number, passwordHash: string) {
  const db = getDb();
  db.prepare("UPDATE admin_users SET password_hash = ? WHERE id = ?").run(passwordHash, userId);
}
