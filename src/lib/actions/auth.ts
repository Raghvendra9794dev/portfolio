"use server";

import bcrypt from "bcryptjs";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth";
import { findAdminByUsername, updateAdminPassword } from "@/lib/queries";
import { rateLimit } from "@/lib/rate-limit";
import { getSession } from "@/lib/session";

const loginSchema = z.object({
  username: z.string().trim().min(2),
  password: z.string().min(8),
});

const passwordSchema = z.object({
  currentPassword: z.string().min(8),
  nextPassword: z
    .string()
    .min(10, "Use at least 10 characters.")
    .regex(/[A-Z]/, "Include an uppercase letter.")
    .regex(/[a-z]/, "Include a lowercase letter.")
    .regex(/[0-9]/, "Include a number."),
});

export type AuthState = { error?: string; success?: string } | undefined;

export async function loginAction(_state: AuthState, formData: FormData): Promise<AuthState> {
  const headerStore = await headers();
  const ip = headerStore.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const limited = rateLimit(`login:${ip}`, 8, 15 * 60 * 1000);
  if (!limited.ok) {
    return { error: "Too many login attempts. Try again later." };
  }

  const parsed = loginSchema.safeParse({
    username: formData.get("username"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return { error: "Enter a valid username and password." };
  }

  const user = findAdminByUsername(parsed.data.username);
  if (!user) {
    return { error: "Invalid username or password." };
  }

  const matches = await bcrypt.compare(parsed.data.password, user.password_hash);
  if (!matches) {
    return { error: "Invalid username or password." };
  }

  const session = await getSession();
  session.userId = user.id;
  session.username = user.username;
  await session.save();
  redirect("/admin");
}

export async function logoutAction() {
  const session = await getSession();
  session.destroy();
  redirect("/admin/login");
}

export async function changePasswordAction(
  _state: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const admin = await requireAdmin();
  const parsed = passwordSchema.safeParse({
    currentPassword: formData.get("currentPassword"),
    nextPassword: formData.get("nextPassword"),
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message || "Invalid password." };
  }

  const user = findAdminByUsername(admin.username);
  if (!user) {
    return { error: "Account not found." };
  }

  const matches = await bcrypt.compare(parsed.data.currentPassword, user.password_hash);
  if (!matches) {
    return { error: "Current password is incorrect." };
  }

  const passwordHash = await bcrypt.hash(parsed.data.nextPassword, 12);
  updateAdminPassword(user.id, passwordHash);
  return { success: "Password updated." };
}
