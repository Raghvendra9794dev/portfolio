import type { Metadata } from "next";
import { Reveal } from "@/components/site/reveal";
import { getPortfolio } from "@/lib/queries";

export const metadata: Metadata = {
  title: "About",
  description: "Learn more about Raghvendra, experience, education, and creative practice.",
};

export default async function AboutPage() {
  const { profile, skills, experiences, education } = await getPortfolio();
  const categories = [...new Set(skills.map((skill) => skill.category))];

  return (
    <div className="mx-auto max-w-6xl px-6 pt-36 pb-24">
      <Reveal>
        <p className="text-sm tracking-[0.3em] text-[var(--gold)] uppercase">About</p>
        <h1 className="display mt-4 max-w-4xl text-6xl md:text-7xl">{profile.title}</h1>
        <p className="mt-6 max-w-3xl whitespace-pre-line text-lg leading-8 text-[var(--muted)]">
          {profile.about}
        </p>
      </Reveal>

      <div className="mt-16 grid gap-8 md:grid-cols-2">
        {categories.map((category, index) => (
          <Reveal key={category} delay={index * 0.08}>
            <div className="glass rounded-[28px] p-7">
              <h2 className="display text-4xl">{category}</h2>
              <div className="mt-6 space-y-4">
                {skills
                  .filter((skill) => skill.category === category)
                  .map((skill) => (
                    <div key={skill.id}>
                      <div className="mb-2 flex justify-between text-sm">
                        <span>{skill.name}</span>
                        <span className="text-[var(--muted)]">{skill.level}%</span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[var(--gold)] to-[var(--violet)]"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-16 grid gap-8 md:grid-cols-2">
        <Reveal>
          <h2 className="display text-4xl">Experience</h2>
          <div className="mt-6 space-y-6">
            {experiences.map((item) => (
              <div key={item.id} className="border-l border-[var(--gold)] pl-5">
                <p className="text-sm text-[var(--gold)]">{item.period}</p>
                <p className="mt-1 text-xl">{item.role}</p>
                <p className="text-[var(--muted)]">{item.organization}</p>
                <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{item.description}</p>
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="display text-4xl">Education</h2>
          <div className="mt-6 space-y-6">
            {education.map((item) => (
              <div key={item.id} className="glass rounded-[24px] p-6">
                <p className="text-sm text-[var(--gold)]">{item.period}</p>
                <p className="mt-2 text-xl">{item.degree}</p>
                <p className="text-[var(--muted)]">{item.school}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </div>
  );
}
