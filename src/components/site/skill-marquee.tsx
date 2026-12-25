"use client";

import type { Skill } from "@/lib/types";

export function SkillMarquee({ skills }: { skills: Skill[] }) {
  const items = [...skills, ...skills];
  return (
    <div className="relative overflow-hidden border-y border-[var(--line)] py-5">
      <div className="marquee flex min-w-max gap-10">
        {items.map((skill, index) => (
          <span key={`${skill.id}-${index}`} className="display text-3xl text-[var(--gold-soft)] md:text-4xl">
            {skill.name}
            <span className="mx-6 text-[var(--violet)]">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
