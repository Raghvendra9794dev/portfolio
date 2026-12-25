import { PasswordForm } from "@/components/admin/password-form";

export default function AdminSettingsPage() {
  return (
    <div>
      <h1 className="display text-5xl">Security</h1>
      <p className="mt-3 mb-8 text-[var(--muted)]">
        Change the admin password after the first login. Use a unique password with upper and lowercase letters and a number.
      </p>
      <PasswordForm />
    </div>
  );
}
