"use client";

import { motion } from "framer-motion";
import { MagneticButton } from "@/components/site/magnetic-button";
import type { Profile } from "@/lib/types";

export function Hero({ profile }: { profile: Profile }) {
  const letters = profile.name.split("");

  return (
    <section className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 pt-28 pb-16">
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-5 text-sm tracking-[0.35em] text-[var(--gold)] uppercase"
      >
        {profile.availability}
      </motion.p>
      <h1 className="display text-[18vw] leading-[0.85] font-medium md:text-[8.4rem]">
        {letters.map((letter, index) => (
          <motion.span
            key={`${letter}-${index}`}
            initial={{ opacity: 0, y: 50, rotateX: 40 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ delay: 0.08 * index, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="inline-block gold-text"
          >
            {letter === " " ? "\u00A0" : letter}
          </motion.span>
        ))}
      </h1>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="mt-6 max-w-2xl text-xl text-[var(--muted)] md:text-2xl"
      >
        {profile.title}. {profile.tagline}
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
        className="mt-10 flex flex-wrap gap-4"
      >
        <MagneticButton href="/projects">View selected work</MagneticButton>
        <MagneticButton href="/contact" variant="ghost">
          Start a conversation
        </MagneticButton>
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="mt-16 flex items-center gap-4 text-xs tracking-[0.3em] text-[var(--muted)] uppercase"
      >
        <span className="h-px w-16 bg-[var(--gold)]" />
        Scroll to explore
      </motion.div>
    </section>
  );
}
