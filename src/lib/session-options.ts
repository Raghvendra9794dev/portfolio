import type { SessionOptions } from "iron-session";

export type SessionData = {
  userId?: number;
  username?: string;
};

export const sessionOptions: SessionOptions = {
  password: process.env.SESSION_PASSWORD || "dev-only-session-password-change-me-32",
  cookieName: "raghvendra_admin_session",
  cookieOptions: {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  },
};
