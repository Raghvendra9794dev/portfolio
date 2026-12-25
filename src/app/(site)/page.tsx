import { Hero } from "@/components/site/hero";
import { MagneticButton } from "@/components/site/magnetic-button";
import { ProjectCard } from "@/components/site/project-card";
import { Reveal } from "@/components/site/reveal";
import { SkillMarquee } from "@/components/site/skill-marquee";
import { getPortfolio } from "@/lib/queries";

export default async function HomePage() {
  const { profile, skills, projects, experiences } = await getPortfolio();
  const featured = projects.filter((project) => project.featured).slice(0, 3);

  return (
    <>
      <Hero profile={profile} />
      <SkillMarquee skills={skills} />

      <section className="mx-auto max-w-6xl px-6 py-24">
        <Reveal>
          <p className="text-sm tracking-[0.3em] text-[var(--gold)] uppercase">Selected work</p>
          <h2 className="display mt-3 text-5xl md:text-6xl">Projects with atmosphere.</h2>
        </Reveal>
        <div className="mt-12 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {featured.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.08}>
              <ProjectCard project={project} index={index} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-6 py-10 md:grid-cols-[1.1fr_0.9fr]">
        <Reveal>
          <p className="text-sm tracking-[0.3em] text-[var(--gold)] uppercase">About</p>
          <h2 className="display mt-3 text-5xl">A practice built on craft and motion.</h2>
          <p className="mt-6 whitespace-pre-line text-lg leading-8 text-[var(--muted)]">{profile.bio}</p>
          <div className="mt-8">
            <MagneticButton href="/about" variant="ghost">
              Read the full story
            </MagneticButton>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="glass rounded-[32px] p-8">
            <p className="text-sm tracking-[0.25em] text-[var(--gold)] uppercase">Currently</p>
            <p className="display mt-4 text-4xl">{profile.availability}</p>
            <p className="mt-4 text-[var(--muted)]">{profile.location}</p>
            <div className="mt-8 space-y-4">
              {experiences.slice(0, 2).map((item) => (
                <div key={item.id} className="border-t border-[var(--line)] pt-4">
                  <p className="text-sm text-[var(--gold)]">{item.period}</p>
                  <p className="mt-1 text-lg">{item.role}</p>
                  <p className="text-sm text-[var(--muted)]">{item.organization}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-24">
        <Reveal>
          <div className="glass overflow-hidden rounded-[36px] px-8 py-16 text-center md:px-16">
            <p className="text-sm tracking-[0.3em] text-[var(--gold)] uppercase">Let&apos;s collaborate</p>
            <h2 className="display mx-auto mt-4 max-w-3xl text-5xl md:text-6xl">
              Have a project that deserves a cinematic presence?
            </h2>
            <div className="mt-8 flex justify-center">
              <MagneticButton href="/contact">Write to {profile.name}</MagneticButton>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
