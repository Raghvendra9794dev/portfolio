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

    CREATE TABLE IF NOT EXISTS content_meta (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      version INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS site_settings (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      display TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS profile_extras (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      certifications TEXT NOT NULL,
      languages TEXT NOT NULL
    );
  `);

  const educationColumns = db.prepare("PRAGMA table_info(education)").all() as { name: string }[];
  if (!educationColumns.some((column) => column.name === "score")) {
    db.exec("ALTER TABLE education ADD COLUMN score TEXT NOT NULL DEFAULT ''");
  }
}

const CONTENT_VERSION = 3;

function applyPortfolioContent(db: DatabaseSync) {
  db.prepare(
    `UPDATE profile SET
      name = ?, title = ?, tagline = ?, bio = ?, about = ?, email = ?, phone = ?,
      location = ?, resume_url = ?, avatar_url = ?, availability = ?, socials = ?, seo = ?
    WHERE id = 1`,
  ).run(
    "Raghvendra Yadav",
    "AI Automation & Full-Stack Developer",
    "I build REST APIs, automation workflows, and full-stack products that connect business systems.",
    "Technical analyst and automation developer with about 2 years of experience building backend services, secure APIs, and workflow automation.",
    "I am an AI automation and full-stack developer. I build REST APIs, backend services, and workflow automation, and I work across Python, Node.js, React, React Native, Java, and QA. The sections on this site cover the rest of the CV once: skills, experience, education, projects, certifications, and languages.",
    "raghvendrayadav9794@gmail.com",
    "+91-7084856168",
    "Lucknow / Faizabad (Ayodhya), Uttar Pradesh, India",
    "/resume.pdf",
    "",
    "Open to developer and automation roles",
    JSON.stringify({
      github: "https://github.com/Raghvendra9794dev",
      linkedin: "https://www.linkedin.com/in/your-profile",
      instagram: "",
      twitter: "",
      website: "",
    }),
    JSON.stringify({
      title: "Raghvendra Yadav — AI Automation & Full-Stack Developer",
      description:
        "Portfolio of Raghvendra Yadav, an AI automation and full-stack developer working with Python, Node.js, REST APIs, React, and workflow integrations.",
      keywords:
        "Raghvendra Yadav, full-stack developer, automation developer, Python, FastAPI, Node.js, REST APIs, React, portfolio",
    }),
  );

  db.exec("DELETE FROM skills; DELETE FROM projects; DELETE FROM experiences; DELETE FROM education;");

  const skills = [
    ["Python / FastAPI", "Backend", 88, 1],
    ["Node.js", "Backend", 86, 2],
    ["REST APIs & Webhooks", "Backend", 90, 3],
    ["Java", "Backend", 78, 4],
    ["React.js", "Frontend", 80, 5],
    ["React Native", "Frontend", 76, 6],
    ["JavaScript", "Frontend", 82, 7],
    ["MySQL", "Data & DevOps", 84, 8],
    ["MongoDB", "Data & DevOps", 78, 9],
    ["Docker", "Data & DevOps", 74, 10],
    ["Git / GitHub", "Data & DevOps", 86, 11],
    ["Zoho Deluge", "Automation", 82, 12],
    ["Brevo Integrations", "Automation", 80, 13],
    ["Postman API Testing", "QA", 88, 14],
    ["Functional & UI Testing", "QA", 84, 15],
  ] as const;

  const insertSkill = db.prepare(
    "INSERT INTO skills (name, category, level, sort_order) VALUES (?, ?, ?, ?)",
  );
  for (const skill of skills) {
    insertSkill.run(...skill);
  }

  const projects = [
    [
      "cleaning-on-demand-app",
      "Cleaning On-Demand Application",
      "A full-stack mobile service app with auth, APIs, and live data.",
      "Cross-platform cleaning service application built with React Native, Node.js, and MongoDB. It includes secure authentication, REST APIs, real-time data persistence, and separate flows for users, cleaners, and admin operations.\n\nDummy links are included so live and repository URLs can be replaced later from the admin panel.",
      "",
      JSON.stringify(["React Native", "Node.js", "MongoDB"]),
      "https://example.com/cleaning-app",
      "https://github.com/Raghvendra9794dev/cleaning-on-demand-app",
      1,
      "2025",
      1,
    ],
    [
      "toll-tax-management",
      "Automated Toll Tax Management System",
      "A Java and MySQL system for vehicle transit records and admin control.",
      "Desktop application that tracks, logs, and processes vehicle toll records using Java and MySQL. It includes registration, login, toll charging, search, validation, and an admin dashboard.\n\nReplace the dummy project links from the admin panel when the repository is ready.",
      "",
      JSON.stringify(["Java", "MySQL", "Dashboard"]),
      "https://example.com/toll-tax-system",
      "https://github.com/Raghvendra9794dev/toll-tax-management",
      1,
      "2024",
      2,
    ],
    [
      "vehicle-identification",
      "Vehicle Identification System",
      "A Python computer-vision tool that reads license plates from images.",
      "Image-processing application that captures visual input and recognizes vehicle license plate strings. Built in Python as a computer vision project.\n\nDummy demo and repository links can be updated later.",
      "",
      JSON.stringify(["Python", "Computer Vision", "OCR"]),
      "https://example.com/vehicle-identification",
      "https://github.com/Raghvendra9794dev/vehicle-identification",
      1,
      "2024",
      3,
    ],
    [
      "library-management-system",
      "Library Management System",
      "A Java Swing and MySQL desktop app for student and library records.",
      "Desktop application for managing student and library data with Java Swing and MySQL. Features include validation, search, and record management.\n\nThis entry uses dummy links until a public repository is added.",
      "",
      JSON.stringify(["Java", "MySQL", "Swing"]),
      "https://example.com/library-management",
      "https://github.com/Raghvendra9794dev/library-management-system",
      0,
      "2023",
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
      "Technical Analyst & Automation Developer",
      "Neurologix Technologies, Lucknow",
      "September 2024 — Present",
      "Promoted from Graduate IT Intern to full-time. Built a Node.js webhook connecting business systems with Brevo, automated workflows with Python FastAPI and Deluge, customized Zoho apps, tested APIs in Postman, and processed 5,000+ scraped directory records into relational databases.",
      1,
    ],
    [
      "QA Line Tester (Contract)",
      "Padget Electronics",
      "July 2021 — July 2022",
      "Performed high-volume quality and functionality testing on mobile phone units, isolated faulty hardware, and supported production after cross-training on PCB soldering operations.",
      2,
    ],
  ] as const;

  const insertExperience = db.prepare(
    "INSERT INTO experiences (role, organization, period, description, sort_order) VALUES (?, ?, ?, ?, ?)",
  );
  for (const item of experiences) {
    insertExperience.run(...item);
  }

  const education = [
    [
      "B.N. College of Engineering and Technology, Lucknow",
      "B.Tech in Information Technology, AKTU",
      "2022 — 2025",
      1,
    ],
    [
      "B.N. College of Engineering and Technology, Lucknow",
      "Diploma in Electronics Engineering, BTEUP",
      "2021",
      2,
    ],
    ["Anil Saraswati Vidya Mandir, Faizabad", "Senior Secondary (Class XII), CBSE", "2018", 3],
    ["Anil Saraswati Vidya Mandir, Faizabad", "High School (Class X), CBSE", "2016", 4],
  ] as const;

  const insertEducation = db.prepare(
    "INSERT INTO education (school, degree, period, sort_order) VALUES (?, ?, ?, ?)",
  );
  for (const item of education) {
    insertEducation.run(...item);
  }

  db.prepare(
    "INSERT INTO content_meta (id, version) VALUES (1, ?) ON CONFLICT(id) DO UPDATE SET version = excluded.version",
  ).run(CONTENT_VERSION);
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

  if (profileCount.count === 0) {
    db.prepare(
      `INSERT INTO profile (
        id, name, title, tagline, bio, about, email, phone, location,
        resume_url, avatar_url, availability, socials, seo
      ) VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    ).run("", "", "", "", "", "", "", "", "", "", "", "", "{}", "{}");
  }

  const meta = db.prepare("SELECT version FROM content_meta WHERE id = 1").get() as
    | { version: number }
    | undefined;

  if (!meta || meta.version < CONTENT_VERSION) {
    applyPortfolioContent(db);
  }

  const settingsCount = db.prepare("SELECT COUNT(*) AS count FROM site_settings").get() as {
    count: number;
  };

  if (settingsCount.count === 0) {
    db.prepare("INSERT INTO site_settings (id, display) VALUES (1, ?)").run(
      JSON.stringify({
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
      }),
    );
  }

  ensureUniqueCvDetails(db);
}

const ABOUT_SUMMARY =
  "I am an AI automation and full-stack developer. I build REST APIs, backend services, and workflow automation, and I work across Python, Node.js, React, React Native, Java, and QA. The sections on this site cover the rest of the CV once: skills, experience, education, projects, certifications, and languages.";

function ensureUniqueCvDetails(db: DatabaseSync) {
  const extrasCount = db.prepare("SELECT COUNT(*) AS count FROM profile_extras").get() as {
    count: number;
  };

  if (extrasCount.count === 0) {
    db.prepare(
      "INSERT INTO profile_extras (id, certifications, languages) VALUES (1, ?, ?)",
    ).run(
      JSON.stringify([
        "Java Technology Training — Sunrise Infotech Solution",
        "Digital Productivity — NIIT Foundation",
      ]),
      JSON.stringify(["Hindi — Native", "English — Conversational"]),
    );
  }

  const profile = db.prepare("SELECT about FROM profile WHERE id = 1").get() as
    | { about: string }
    | undefined;
  if (profile?.about.includes("Certifications:") || profile?.about.includes("editable from the admin panel")) {
    db.prepare("UPDATE profile SET about = ? WHERE id = 1").run(ABOUT_SUMMARY);
  }

  const scores: Record<string, string> = {
    "2022 — 2025": "CGPA 6.81/10",
    "2021": "68%",
    "2018": "54%",
    "2016": "CGPA 8.0/10",
  };
  const educationRows = db.prepare("SELECT id, period, score FROM education").all() as {
    id: number;
    period: string;
    score: string;
  }[];
  const updateScore = db.prepare("UPDATE education SET score = ? WHERE id = ?");
  for (const row of educationRows) {
    if (!row.score && scores[row.period]) {
      updateScore.run(scores[row.period], row.id);
    }
  }

  const extraSkills = [
    ["PHP", "Backend", 72, 16],
    ["HTML / CSS", "Frontend", 84, 17],
    ["Bootstrap", "Frontend", 78, 18],
    ["Power BI", "Data & DevOps", 70, 19],
    ["Web scraping", "Data & DevOps", 80, 20],
    ["Manual testing", "QA", 82, 21],
  ] as const;
  const findSkill = db.prepare("SELECT id FROM skills WHERE name = ?");
  const insertSkill = db.prepare(
    "INSERT INTO skills (name, category, level, sort_order) VALUES (?, ?, ?, ?)",
  );
  for (const skill of extraSkills) {
    if (!findSkill.get(skill[0])) {
      insertSkill.run(...skill);
    }
  }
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
