"use server";

import { headers } from "next/headers";
import { z } from "zod";
import { getDb } from "@/lib/db";
import { rateLimit } from "@/lib/rate-limit";

const contactSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(120),
  subject: z.string().trim().min(3).max(120),
  body: z.string().trim().min(10).max(4000),
});

export type ContactState = { error?: string; success?: string } | undefined;

export async function sendMessageAction(
  _state: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const honeypot = String(formData.get("company") || "");
  if (honeypot) {
    return { success: "Thanks — your message is on its way." };
  }

  const headerStore = await headers();
  const ip = headerStore.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const limited = rateLimit(`contact:${ip}`, 5, 30 * 60 * 1000);
  if (!limited.ok) {
    return { error: "Too many messages from this network. Please try later." };
  }

  const parsed = contactSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    subject: formData.get("subject"),
    body: formData.get("body"),
  });

  if (!parsed.success) {
    return { error: "Please complete every field with a valid email and a short message." };
  }

  getDb()
    .prepare(
      "INSERT INTO messages (name, email, subject, body, created_at, read) VALUES (?, ?, ?, ?, ?, 0)",
    )
    .run(
      parsed.data.name,
      parsed.data.email,
      parsed.data.subject,
      parsed.data.body,
      new Date().toISOString(),
    );

  return { success: "Thanks — your message is on its way." };
}
