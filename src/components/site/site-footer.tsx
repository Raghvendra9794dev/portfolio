import Link from "next/link";
import type { Profile } from "@/lib/types";

export function SiteFooter({ profile }: { profile: Profile }) {
  const socials = Object.entries(profile.socials).filter(([, url]) => url);

  return (
    <footer className="relative z-10 border-t border-[var(--line)] px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="display text-3xl">{profile.name}</p>
          <p className="mt-2 text-sm text-[var(--muted)]">{profile.tagline}</p>
        </div>
        <div className="flex flex-wrap gap-4 text-sm text-[var(--muted)]">
          {socials.map(([label, url]) => (
            <a key={label} href={url} target="_blank" rel="noreferrer" className="capitalize hover:text-white">
              {label}
            </a>
          ))}
          {profile.resumeUrl ? (
            <a href={profile.resumeUrl} className="hover:text-white">
              Resume
            </a>
          ) : null}
          <Link href="/contact" className="hover:text-white">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}
