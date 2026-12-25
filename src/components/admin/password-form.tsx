"use client";

import { useActionState } from "react";
import { changePasswordAction, type AuthState } from "@/lib/actions/auth";

export function PasswordForm() {
  const [state, action, pending] = useActionState<AuthState, FormData>(
    changePasswordAction,
    undefined,
  );

  return (
    <form action={action} className="glass max-w-xl space-y-5 rounded-[28px] p-6">
      <label className="block">
        <span className="admin-label">Current password</span>
        <input className="admin-input" type="password" name="currentPassword" required />
      </label>
      <label className="block">
        <span className="admin-label">New password</span>
        <input className="admin-input" type="password" name="nextPassword" required />
      </label>
      {state?.error ? <p className="text-sm text-red-300">{state.error}</p> : null}
      {state?.success ? <p className="text-sm text-[var(--gold)]">{state.success}</p> : null}
      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-[var(--gold)] px-5 py-2.5 text-sm font-medium text-[#1a140c]"
      >
        {pending ? "Updating..." : "Update password"}
      </button>
    </form>
  );
}
