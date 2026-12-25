"use client";

import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import type { MouseEvent } from "react";
import type { Project } from "@/lib/types";

const palettes = [
  "from-[#c48a3a] via-[#7a4b1d] to-[#2a1840]",
  "from-[#6d4dff] via-[#4b2d86] to-[#1a1230]",
  "from-[#2bb3b0] via-[#1f6f78] to-[#102028]",
  "from-[#d46578] via-[#8a3a4a] to-[#241018]",
];

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-40, 40], [10, -10]), { stiffness: 180, damping: 18 });
  const rotateY = useSpring(useTransform(x, [-40, 40], [-12, 12]), { stiffness: 180, damping: 18 });

  const onMove = (event: MouseEvent<HTMLAnchorElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    x.set(event.clientX - rect.left - rect.width / 2);
    y.set(event.clientY - rect.top - rect.height / 2);
  };

  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}>
      <Link
        href={`/projects/${project.slug}`}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        className="glass group block overflow-hidden rounded-[28px]"
      >
        <div
          className={`relative h-56 bg-gradient-to-br ${palettes[index % palettes.length]}`}
          style={
            project.coverUrl
              ? {
                  backgroundImage: `url(${project.coverUrl})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }
              : undefined
          }
        >
          <div className="absolute inset-0 bg-black/20 transition group-hover:bg-black/5" />
          <span className="absolute top-4 left-4 rounded-full bg-black/35 px-3 py-1 text-xs tracking-[0.2em] uppercase">
            {project.year}
          </span>
        </div>
        <div className="space-y-3 p-6">
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span key={tag} className="rounded-full border border-[var(--line)] px-3 py-1 text-xs text-[var(--muted)]">
                {tag}
              </span>
            ))}
          </div>
          <h3 className="display text-3xl">{project.title}</h3>
          <p className="text-sm leading-6 text-[var(--muted)]">{project.summary}</p>
        </div>
      </Link>
    </motion.div>
  );
}
