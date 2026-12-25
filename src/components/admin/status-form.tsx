"use client";

import { useActionState } from "react";
import type { FormState } from "@/lib/actions/content";

export function StatusForm({
  action,
  children,
  submitLabel = "Save",
}: {
  action: (state: FormState, formData: FormData) => Promise<FormState>;
  children: React.ReactNode;
  submitLabel?: string;
}) {
  const [state, formAction, pending] = useActionState(action, undefined);

  return (
    <form action={formAction} className="space-y-5">
      {children}
      {state?.error ? <p className="text-sm text-red-300">{state.error}</p> : null}
      {state?.success ? <p className="text-sm text-[var(--gold)]">{state.success}</p> : null}
      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-[var(--gold)] px-5 py-2.5 text-sm font-medium text-[#1a140c] disabled:opacity-60"
      >
        {pending ? "Saving..." : submitLabel}
      </button>
    </form>
  );
}
