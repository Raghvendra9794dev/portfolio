import "server-only";
import { getIronSession } from "iron-session";
import { cookies } from "next/headers";
import { connection } from "next/server";
import { sessionOptions, type SessionData } from "@/lib/session-options";

export type { SessionData };
export { sessionOptions };

export async function getSession() {
  await connection();
  return getIronSession<SessionData>(await cookies(), sessionOptions);
}
