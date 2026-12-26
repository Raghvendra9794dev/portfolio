"use server";

import { updateTag } from "next/cache";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { slugify } from "@/lib/slug";

export type FormState = { error?: string; success?: string } | undefined;

function refreshPortfolio() {
  updateTag("portfolio");
}

const profileSchema = z.object({
  name: z.string().trim().min(2),
  title: z.string().trim().min(2),
  tagline: z.string().trim().min(4),
  bio: z.string().trim().min(8),
  about: z.string().trim().min(8),
  email: z.string().trim().email(),
  phone: z.string().trim(),
  location: z.string().trim(),
  resumeUrl: z.string().trim(),
  avatarUrl: z.string().trim(),
  availability: z.string().trim(),
  github: z.string().trim(),
  linkedin: z.string().trim(),
  instagram: z.string().trim(),
  twitter: z.string().trim(),
  website: z.string().trim(),
  seoTitle: z.string().trim().min(4),
  seoDescription: z.string().trim().min(12),
  seoKeywords: z.string().trim(),
});

export async function updateProfileAction(
  _state: FormState,
  formData: FormData,
): Promise<FormState> {
  await requireAdmin();
  const parsed = profileSchema.safeParse(Object.fromEntries(formData.entries()));
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message || "Please check the profile fields." };
  }

  const data = parsed.data;
  const db = getDb();
  db.prepare(
    `UPDATE profile SET
      name = ?, title = ?, tagline = ?, bio = ?, about = ?, email = ?, phone = ?,
      location = ?, resume_url = ?, avatar_url = ?, availability = ?, socials = ?, seo = ?
    WHERE id = 1`,
  ).run(
    data.name,
    data.title,
    data.tagline,
    data.bio,
    data.about,
    data.email,
    data.phone,
    data.location,
    data.resumeUrl,
    data.avatarUrl,
    data.availability,
    JSON.stringify({
      github: data.github,
      linkedin: data.linkedin,
      instagram: data.instagram,
      twitter: data.twitter,
      website: data.website,
    }),
    JSON.stringify({
      title: data.seoTitle,
      description: data.seoDescription,
      keywords: data.seoKeywords,
    }),
  );

  refreshPortfolio();
  return { success: "Profile saved." };
}

const skillSchema = z.object({
  name: z.string().trim().min(2),
  category: z.string().trim().min(2),
  level: z.coerce.number().min(1).max(100),
  sortOrder: z.coerce.number().int().min(0),
});

export async function saveSkillAction(_state: FormState, formData: FormData): Promise<FormState> {
  await requireAdmin();
  const parsed = skillSchema.safeParse(Object.fromEntries(formData.entries()));
  if (!parsed.success) {
    return { error: "Please check the skill fields." };
  }

  const db = getDb();
  const id = Number(formData.get("id") || 0);
  if (id) {
    db.prepare(
      "UPDATE skills SET name = ?, category = ?, level = ?, sort_order = ? WHERE id = ?",
    ).run(parsed.data.name, parsed.data.category, parsed.data.level, parsed.data.sortOrder, id);
  } else {
    db.prepare(
      "INSERT INTO skills (name, category, level, sort_order) VALUES (?, ?, ?, ?)",
    ).run(parsed.data.name, parsed.data.category, parsed.data.level, parsed.data.sortOrder);
  }

  refreshPortfolio();
  return { success: "Skill saved." };
}

export async function deleteSkillAction(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get("id"));
  if (!id) return;
  getDb().prepare("DELETE FROM skills WHERE id = ?").run(id);
  refreshPortfolio();
}

const projectSchema = z.object({
  title: z.string().trim().min(2),
  slug: z.string().trim(),
  summary: z.string().trim().min(8),
  description: z.string().trim().min(12),
  coverUrl: z.string().trim(),
  tags: z.string().trim(),
  liveUrl: z.string().trim(),
  repoUrl: z.string().trim(),
  year: z.string().trim().min(4),
  sortOrder: z.coerce.number().int().min(0),
});

export async function saveProjectAction(
  _state: FormState,
  formData: FormData,
): Promise<FormState> {
  await requireAdmin();
  const parsed = projectSchema.safeParse(Object.fromEntries(formData.entries()));
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message || "Please check the project fields." };
  }

  const slug = slugify(parsed.data.slug || parsed.data.title);
  if (!slug) {
    return { error: "Add a valid project slug." };
  }

  const tags = parsed.data.tags
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);
  const featured = formData.get("featured") === "on" ? 1 : 0;
  const db = getDb();
  const id = Number(formData.get("id") || 0);

  try {
    if (id) {
      db.prepare(
        `UPDATE projects SET
          slug = ?, title = ?, summary = ?, description = ?, cover_url = ?, tags = ?,
          live_url = ?, repo_url = ?, featured = ?, year = ?, sort_order = ?
        WHERE id = ?`,
      ).run(
        slug,
        parsed.data.title,
        parsed.data.summary,
        parsed.data.description,
        parsed.data.coverUrl,
        JSON.stringify(tags),
        parsed.data.liveUrl,
        parsed.data.repoUrl,
        featured,
        parsed.data.year,
        parsed.data.sortOrder,
        id,
      );
    } else {
      db.prepare(
        `INSERT INTO projects (
          slug, title, summary, description, cover_url, tags, live_url, repo_url, featured, year, sort_order
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      ).run(
        slug,
        parsed.data.title,
        parsed.data.summary,
        parsed.data.description,
        parsed.data.coverUrl,
        JSON.stringify(tags),
        parsed.data.liveUrl,
        parsed.data.repoUrl,
        featured,
        parsed.data.year,
        parsed.data.sortOrder,
      );
    }
  } catch {
    return { error: "That slug is already in use." };
  }

  refreshPortfolio();
  return { success: "Project saved." };
}

export async function deleteProjectAction(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get("id"));
  if (!id) return;
  getDb().prepare("DELETE FROM projects WHERE id = ?").run(id);
  refreshPortfolio();
}

const experienceSchema = z.object({
  role: z.string().trim().min(2),
  organization: z.string().trim().min(2),
  period: z.string().trim().min(2),
  description: z.string().trim().min(8),
  sortOrder: z.coerce.number().int().min(0),
});

export async function saveExperienceAction(
  _state: FormState,
  formData: FormData,
): Promise<FormState> {
  await requireAdmin();
  const parsed = experienceSchema.safeParse(Object.fromEntries(formData.entries()));
  if (!parsed.success) {
    return { error: "Please check the experience fields." };
  }

  const db = getDb();
  const id = Number(formData.get("id") || 0);
  if (id) {
    db.prepare(
      "UPDATE experiences SET role = ?, organization = ?, period = ?, description = ?, sort_order = ? WHERE id = ?",
    ).run(
      parsed.data.role,
      parsed.data.organization,
      parsed.data.period,
      parsed.data.description,
      parsed.data.sortOrder,
      id,
    );
  } else {
    db.prepare(
      "INSERT INTO experiences (role, organization, period, description, sort_order) VALUES (?, ?, ?, ?, ?)",
    ).run(
      parsed.data.role,
      parsed.data.organization,
      parsed.data.period,
      parsed.data.description,
      parsed.data.sortOrder,
    );
  }

  refreshPortfolio();
  return { success: "Experience saved." };
}

export async function deleteExperienceAction(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get("id"));
  if (!id) return;
  getDb().prepare("DELETE FROM experiences WHERE id = ?").run(id);
  refreshPortfolio();
}

const educationSchema = z.object({
  school: z.string().trim().min(2),
  degree: z.string().trim().min(2),
  period: z.string().trim().min(2),
  score: z.string().trim(),
  sortOrder: z.coerce.number().int().min(0),
});

export async function saveEducationAction(
  _state: FormState,
  formData: FormData,
): Promise<FormState> {
  await requireAdmin();
  const parsed = educationSchema.safeParse(Object.fromEntries(formData.entries()));
  if (!parsed.success) {
    return { error: "Please check the education fields." };
  }

  const db = getDb();
  const id = Number(formData.get("id") || 0);
  if (id) {
    db.prepare(
      "UPDATE education SET school = ?, degree = ?, period = ?, score = ?, sort_order = ? WHERE id = ?",
    ).run(
      parsed.data.school,
      parsed.data.degree,
      parsed.data.period,
      parsed.data.score,
      parsed.data.sortOrder,
      id,
    );
  } else {
    db.prepare(
      "INSERT INTO education (school, degree, period, score, sort_order) VALUES (?, ?, ?, ?, ?)",
    ).run(
      parsed.data.school,
      parsed.data.degree,
      parsed.data.period,
      parsed.data.score,
      parsed.data.sortOrder,
    );
  }

  refreshPortfolio();
  return { success: "Education saved." };
}

export async function deleteEducationAction(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get("id"));
  if (!id) return;
  getDb().prepare("DELETE FROM education WHERE id = ?").run(id);
  refreshPortfolio();
}

const displayKeys = [
  "menuAbout",
  "menuWork",
  "menuContact",
  "homeSkills",
  "homeAbout",
  "homeExperience",
  "homeEducation",
  "homeHighlights",
  "homeWork",
  "homeResume",
  "homeContact",
] as const;

export async function updateDisplayAction(
  _state: FormState,
  formData: FormData,
): Promise<FormState> {
  await requireAdmin();
  const display = Object.fromEntries(
    displayKeys.map((key) => [key, formData.get(key) === "on"]),
  );

  getDb()
    .prepare(
      "INSERT INTO site_settings (id, display) VALUES (1, ?) ON CONFLICT(id) DO UPDATE SET display = excluded.display",
    )
    .run(JSON.stringify(display));

  refreshPortfolio();
  return { success: "Homepage and menu settings saved." };
}

export async function updateExtrasAction(
  _state: FormState,
  formData: FormData,
): Promise<FormState> {
  await requireAdmin();
  const certifications = String(formData.get("certifications") || "")
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);
  const languages = String(formData.get("languages") || "")
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);

  getDb()
    .prepare(
      "INSERT INTO profile_extras (id, certifications, languages) VALUES (1, ?, ?) ON CONFLICT(id) DO UPDATE SET certifications = excluded.certifications, languages = excluded.languages",
    )
    .run(JSON.stringify(certifications), JSON.stringify(languages));

  refreshPortfolio();
  return { success: "Certifications and languages saved." };
}

export async function markMessageReadAction(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get("id"));
  if (!id) return;
  getDb().prepare("UPDATE messages SET read = 1 WHERE id = ?").run(id);
}

export async function deleteMessageAction(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get("id"));
  if (!id) return;
  getDb().prepare("DELETE FROM messages WHERE id = ?").run(id);
}
