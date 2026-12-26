"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import Link from "next/link";
import type { MouseEvent, ReactNode } from "react";

export function MagneticButton({
  href,
  children,
  variant = "gold",
}: {
  href: string;
  children: ReactNode;
  variant?: "gold" | "ghost";
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 220, damping: 16 });
  const springY = useSpring(y, { stiffness: 220, damping: 16 });

  const onMove = (event: MouseEvent<HTMLAnchorElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - rect.left - rect.width / 2) * 0.28);
    y.set((event.clientY - rect.top - rect.height / 2) * 0.28);
  };

  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  const styles =
    variant === "gold"
      ? "bg-[var(--gold)] text-[#1a140c] shadow-[0_10px_40px_rgba(224,181,106,0.28)]"
      : "border border-[rgba(246,240,230,0.28)] bg-white/8 text-[var(--ink)]";
  const className = `inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-medium tracking-wide transition ${styles}`;
  const isFile = href.endsWith(".pdf") || href.startsWith("http");

  return (
    <motion.div style={{ x: springX, y: springY }} className="inline-flex">
      {isFile ? (
        <a
          href={href}
          onMouseMove={onMove}
          onMouseLeave={onLeave}
          className={className}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel={href.startsWith("http") ? "noreferrer" : undefined}
          download={href.endsWith(".pdf") ? true : undefined}
        >
          {children}
        </a>
      ) : (
        <Link href={href} onMouseMove={onMove} onMouseLeave={onLeave} className={className}>
          {children}
        </Link>
      )}
    </motion.div>
  );
}
