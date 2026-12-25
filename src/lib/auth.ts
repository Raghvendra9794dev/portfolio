import "server-only";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";

export async function requireAdmin() {
  const session = await getSession();
  if (!session.userId || !session.username) {
    redirect("/admin/login");
  }
  return { userId: session.userId, username: session.username };
}

export async function getAdminSession() {
  const session = await getSession();
  if (!session.userId || !session.username) {
    return null;
  }
  return { userId: session.userId, username: session.username };
}
