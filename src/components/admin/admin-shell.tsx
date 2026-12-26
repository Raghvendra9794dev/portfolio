import Link from "next/link";
import { logoutAction } from "@/lib/actions/auth";

const links = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/profile", label: "Profile & SEO" },
  { href: "/admin/display", label: "Homepage & menu" },
  { href: "/admin/projects", label: "Projects" },
  { href: "/admin/skills", label: "Skills" },
  { href: "/admin/experience", label: "Experience" },
  { href: "/admin/messages", label: "Messages" },
  { href: "/admin/settings", label: "Security" },
];

export function AdminShell({
  username,
  children,
}: {
  username: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#09080e] text-[var(--ink)]">
      <div className="mx-auto grid min-h-screen max-w-7xl md:grid-cols-[240px_1fr]">
        <aside className="border-b border-[var(--line)] p-6 md:border-r md:border-b-0">
          <p className="display text-3xl">Admin</p>
          <p className="mt-1 text-sm text-[var(--muted)]">Signed in as {username}</p>
          <nav className="mt-8 flex flex-col gap-2">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-xl px-3 py-2 text-sm text-[var(--muted)] hover:bg-white/5 hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="mt-8 flex flex-col gap-3">
            <Link href="/" className="text-sm text-[var(--gold)]">
              View website
            </Link>
            <form action={logoutAction}>
              <button type="submit" className="text-sm text-[var(--muted)] hover:text-white">
                Log out
              </button>
            </form>
          </div>
        </aside>
        <div className="p-6 md:p-10">{children}</div>
      </div>
    </div>
  );
}
