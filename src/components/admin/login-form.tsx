"use client";

import { useActionState } from "react";
import { loginAction, type AuthState } from "@/lib/actions/auth";

export function LoginForm() {
  const [state, action, pending] = useActionState<AuthState, FormData>(loginAction, undefined);

  return (
    <form action={action} className="glass w-full max-w-md space-y-5 rounded-[28px] p-8">
      <div>
        <p className="text-sm tracking-[0.3em] text-[var(--gold)] uppercase">Admin</p>
        <h1 className="display mt-2 text-4xl">Welcome back</h1>
      </div>
      <label className="block">
        <span className="admin-label">Username</span>
        <input className="admin-input" name="username" autoComplete="username" required />
      </label>
      <label className="block">
        <span className="admin-label">Password</span>
        <input
          className="admin-input"
          name="password"
          type="password"
          autoComplete="current-password"
          required
        />
      </label>
      {state?.error ? <p className="text-sm text-red-300">{state.error}</p> : null}
      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-full bg-[var(--gold)] px-5 py-3 text-sm font-medium text-[#1a140c] disabled:opacity-60"
      >
        {pending ? "Signing in..." : "Sign in"}
      </button>
    </form>
  );
}
