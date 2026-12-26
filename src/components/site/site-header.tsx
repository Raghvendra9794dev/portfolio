"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion } from "framer-motion";
import { defaultDisplay, type SiteDisplay } from "@/lib/types";

export function SiteHeader({
  name,
  display = defaultDisplay,
}: {
  name: string;
  display?: SiteDisplay;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const links = [
    { href: "/", label: "Home" },
    display.menuAbout ? { href: "/about", label: "About" } : null,
    display.menuWork ? { href: "/projects", label: "Work" } : null,
    display.menuContact ? { href: "/contact", label: "Contact" } : null,
  ].filter((link): link is { href: string; label: string } => Boolean(link));

  return (
    <header className="fixed top-0 right-0 left-0 z-50 px-4 py-4 md:px-8">
      <div className="glass mx-auto flex max-w-6xl items-center justify-between rounded-full px-5 py-3">
        <Link href="/" className="display text-2xl tracking-wide">
          {name}
          <span className="text-[var(--gold)]">.</span>
        </Link>
        <nav className="hidden items-center gap-7 md:flex">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm tracking-[0.18em] uppercase ${
                  active ? "text-[var(--gold)]" : "text-[var(--muted)] hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
        <button
          className="md:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      {open ? (
        <motion.nav
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass mx-auto mt-3 flex max-w-6xl flex-col gap-4 rounded-3xl bg-[#12101a] px-5 py-5 md:hidden"
        >
          {links.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </Link>
          ))}
        </motion.nav>
      ) : null}
    </header>
  );
}
