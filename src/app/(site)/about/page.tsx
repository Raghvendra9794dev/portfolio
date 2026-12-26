import type { Metadata } from "next";
import { MagneticButton } from "@/components/site/magnetic-button";
import { Reveal } from "@/components/site/reveal";
import { getPortfolio } from "@/lib/queries";

export const metadata: Metadata = {
  title: "About",
  description: "A short summary of Raghvendra Yadav, an AI automation and full-stack developer.",
};

export default async function AboutPage() {
  const { profile } = await getPortfolio();

  return (
    <div className="mx-auto max-w-4xl px-6 pt-36 pb-24">
      <Reveal>
        <p className="text-sm tracking-[0.3em] text-[var(--gold)] uppercase">About</p>
        <h1 className="display mt-4 max-w-4xl text-6xl md:text-7xl">{profile.title}</h1>
        <p className="mt-6 whitespace-pre-line text-lg leading-8 text-[var(--muted)]">{profile.about}</p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <MagneticButton href="/#skills" variant="ghost">
            See skills
          </MagneticButton>
          <MagneticButton href="/#work" variant="ghost">
            See projects
          </MagneticButton>
          {profile.resumeUrl ? (
            <MagneticButton href={profile.resumeUrl} variant="ghost">
              Download resume
            </MagneticButton>
          ) : null}
        </div>
      </Reveal>
    </div>
  );
}
