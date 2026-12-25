"use client";

import { useActionState } from "react";
import { sendMessageAction, type ContactState } from "@/lib/actions/contact";

export function ContactForm() {
  const [state, action, pending] = useActionState<ContactState, FormData>(
    sendMessageAction,
    undefined,
  );

  return (
    <form action={action} className="glass space-y-5 rounded-[28px] p-6 md:p-8">
      <input type="text" name="company" className="hidden" tabIndex={-1} autoComplete="off" />
      <div className="grid gap-5 md:grid-cols-2">
        <label className="block">
          <span className="admin-label">Name</span>
          <input className="admin-input" name="name" required />
        </label>
        <label className="block">
          <span className="admin-label">Email</span>
          <input className="admin-input" name="email" type="email" required />
        </label>
      </div>
      <label className="block">
        <span className="admin-label">Subject</span>
        <input className="admin-input" name="subject" required />
      </label>
      <label className="block">
        <span className="admin-label">Message</span>
        <textarea className="admin-input min-h-36" name="body" required />
      </label>
      {state?.error ? <p className="text-sm text-red-300">{state.error}</p> : null}
      {state?.success ? <p className="text-sm text-[var(--gold)]">{state.success}</p> : null}
      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-[var(--gold)] px-6 py-3 text-sm font-medium text-[#1a140c] disabled:opacity-60"
      >
        {pending ? "Sending..." : "Send message"}
      </button>
    </form>
  );
}
