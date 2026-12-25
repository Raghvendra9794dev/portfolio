import { LoginForm } from "@/components/admin/login-form";

export const instant = false;

export default function AdminLoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center px-6">
      <LoginForm />
    </div>
  );
}
