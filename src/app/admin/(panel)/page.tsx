import Link from "next/link";
import { getAdminPortfolio, getUnreadMessageCount } from "@/lib/queries";

export default async function AdminHomePage() {
  const data = getAdminPortfolio();
  const unread = getUnreadMessageCount();

  const cards = [
    { label: "Projects", value: data.projects.length, href: "/admin/projects" },
    { label: "Skills", value: data.skills.length, href: "/admin/skills" },
    { label: "Experience", value: data.experiences.length, href: "/admin/experience" },
    { label: "Unread messages", value: unread, href: "/admin/messages" },
  ];

  return (
    <div>
      <h1 className="display text-5xl">Dashboard</h1>
      <p className="mt-3 text-[var(--muted)]">
        Update portfolio content here. Changes appear on the public site after save.
      </p>
      <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <Link key={card.label} href={card.href} className="glass rounded-[24px] p-6">
            <p className="text-sm text-[var(--muted)]">{card.label}</p>
            <p className="display mt-3 text-5xl">{card.value}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
