import "server-only";
import { DatabaseSync } from "node:sqlite";
import fs from "node:fs";
import path from "node:path";
import bcrypt from "bcryptjs";

const dataDir = path.join(process.cwd(), "data");
const dbPath = path.join(dataDir, "portfolio.db");

let database: DatabaseSync | null = null;

function migrate(db: DatabaseSync) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS admin_users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS profile (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      name TEXT NOT NULL,
      title TEXT NOT NULL,
      tagline TEXT NOT NULL,
      bio TEXT NOT NULL,
      about TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL,
      location TEXT NOT NULL,
      resume_url TEXT NOT NULL,
      avatar_url TEXT NOT NULL,
      availability TEXT NOT NULL,
      socials TEXT NOT NULL,
      seo TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS skills (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      category TEXT NOT NULL,
      level INTEGER NOT NULL,
      sort_order INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS projects (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT NOT NULL UNIQUE,
      title TEXT NOT NULL,
      summary TEXT NOT NULL,
      description TEXT NOT NULL,
      cover_url TEXT NOT NULL,
      tags TEXT NOT NULL,
      live_url TEXT NOT NULL,
      repo_url TEXT NOT NULL,
      featured INTEGER NOT NULL DEFAULT 0,
      year TEXT NOT NULL,
      sort_order INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS experiences (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      role TEXT NOT NULL,
      organization TEXT NOT NULL,
      period TEXT NOT NULL,
      description TEXT NOT NULL,
      sort_order INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS education (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      school TEXT NOT NULL,
      degree TEXT NOT NULL,
      period TEXT NOT NULL,
      sort_order INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      subject TEXT NOT NULL,
      body TEXT NOT NULL,
      created_at TEXT NOT NULL,
      read INTEGER NOT NULL DEFAULT 0
    );
  `);
}

function seedIfEmpty(db: DatabaseSync) {
  const userCount = db.prepare("SELECT COUNT(*) AS count FROM admin_users").get() as {
    count: number;
  };

  if (userCount.count === 0) {
    const username = process.env.ADMIN_USERNAME || "raghvendra";
    const password = process.env.ADMIN_PASSWORD || "Raghvendra@Admin2026";
    const passwordHash = bcrypt.hashSync(password, 12);
    db.prepare("INSERT INTO admin_users (username, password_hash) VALUES (?, ?)").run(
      username,
      passwordHash,
    );
  }

  const profileCount = db.prepare("SELECT COUNT(*) AS count FROM profile").get() as {
    count: number;
  };

  if (profileCount.count > 0) {
    return;
  }

  db.prepare(
    `INSERT INTO profile (
      id, name, title, tagline, bio, about, email, phone, location,
      resume_url, avatar_url, availability, socials, seo
    ) VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
  ).run(
    "Raghvendra",
    "Creative Developer & Designer",
    "I craft cinematic digital experiences with motion, clarity, and intent.",
    "A multidisciplinary creator focused on premium websites, product interfaces, and visual storytelling.",
    "I design and build digital products that feel alive. My work sits at the intersection of visual design, interaction, and engineering — from first sketch to a polished, high-performing website.\n\nThis portfolio is fully editable from a secure admin panel, so projects, skills, and story can grow over time.",
    "hello@raghvendra.studio",
    "",
    "India",
    "",
    "",
    "Available for select projects",
    JSON.stringify({
      github: "",
      linkedin: "",
      instagram: "",
      twitter: "",
      website: "",
    }),
    JSON.stringify({
      title: "Raghvendra — Portfolio",
      description:
        "Portfolio of Raghvendra, a creative developer and designer building cinematic websites, product interfaces, and visual experiences.",
      keywords:
        "Raghvendra, portfolio, designer, developer, creative developer, web design, UI UX",
    }),
  );

  const skills = [
    ["Visual Design", "Design", 92, 1],
    ["UI / UX", "Design", 90, 2],
    ["Motion Design", "Design", 86, 3],
    ["Brand Systems", "Design", 84, 4],
    ["React / Next.js", "Development", 88, 5],
    ["TypeScript", "Development", 84, 6],
    ["Creative Coding", "Development", 80, 7],
    ["SEO & Performance", "Development", 82, 8],
  ] as const;

  const insertSkill = db.prepare(
    "INSERT INTO skills (name, category, level, sort_order) VALUES (?, ?, ?, ?)",
  );
  for (const skill of skills) {
    insertSkill.run(...skill);
  }

  const projects = [
    [
      "aurora-studio",
      "Aurora Studio",
      "A luminous brand site with scroll-driven storytelling.",
      "Aurora Studio is a concept brand experience built around light, depth, and paced motion. The interface uses layered gradients, kinetic type, and editorial layouts to make a studio feel premium from the first frame.",
      "",
      JSON.stringify(["Brand", "Motion", "Web"]),
      "",
      "",
      1,
      "2026",
      1,
    ],
    [
      "nova-commerce",
      "Nova Commerce",
      "A high-conversion storefront with cinematic product focus.",
      "Nova Commerce explores how luxury retail can feel fast and immersive. Product storytelling, refined typography, and a calm checkout path keep the experience both beautiful and usable.",
      "",
      JSON.stringify(["E-commerce", "UI", "Frontend"]),
      "",
      "",
      1,
      "2025",
      2,
    ],
    [
      "pulse-dashboard",
      "Pulse Dashboard",
      "An analytics workspace with live visual rhythm.",
      "Pulse Dashboard turns dense data into a readable command center. Charts, status states, and motion cues help operators scan, investigate, and act without visual noise.",
      "",
      JSON.stringify(["Dashboard", "Product", "Data"]),
      "",
      "",
      1,
      "2025",
      3,
    ],
    [
      "lumen-mobile",
      "Lumen Mobile",
      "A mobile concept for calm, focused daily rituals.",
      "Lumen Mobile is a wellness product concept with soft light, generous spacing, and micro-interactions that reward attention rather than demand it.",
      "",
      JSON.stringify(["Mobile", "UX", "Prototype"]),
      "",
      "",
      0,
      "2024",
      4,
    ],
  ] as const;

  const insertProject = db.prepare(
    `INSERT INTO projects (
      slug, title, summary, description, cover_url, tags, live_url, repo_url, featured, year, sort_order
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
  );
  for (const project of projects) {
    insertProject.run(...project);
  }

  const experiences = [
    [
      "Independent Creative Developer",
      "Studio Practice",
      "2024 — Present",
      "Designing and building portfolio sites, product interfaces, and motion-led brand experiences.",
      1,
    ],
    [
      "Product Designer",
      "Freelance Collaborations",
      "2022 — 2024",
      "Partnered with founders and teams on visual systems, landing pages, and interactive prototypes.",
      2,
    ],
  ] as const;

  const insertExperience = db.prepare(
    "INSERT INTO experiences (role, organization, period, description, sort_order) VALUES (?, ?, ?, ?, ?)",
  );
  for (const item of experiences) {
    insertExperience.run(...item);
  }

  db.prepare(
    "INSERT INTO education (school, degree, period, sort_order) VALUES (?, ?, ?, ?)",
  ).run("Your University", "Design & Technology", "2019 — 2023", 1);
}

export function getDb() {
  if (database) {
    return database;
  }

  fs.mkdirSync(dataDir, { recursive: true });
  fs.mkdirSync(path.join(process.cwd(), "public", "uploads"), { recursive: true });

  database = new DatabaseSync(dbPath);
  database.exec("PRAGMA journal_mode = WAL;");
  database.exec("PRAGMA foreign_keys = ON;");
  migrate(database);
  seedIfEmpty(database);
  return database;
}
