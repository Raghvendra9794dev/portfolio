import { ContactForm } from "@/components/site/contact-form";
import { Hero } from "@/components/site/hero";
import { MagneticButton } from "@/components/site/magnetic-button";
import { ProjectCard } from "@/components/site/project-card";
import { Reveal } from "@/components/site/reveal";
import { getPortfolio } from "@/lib/queries";
import { defaultDisplay } from "@/lib/types";

export default async function HomePage() {
  const {
    profile,
    skills,
    projects,
    experiences,
    education,
    extras = { certifications: [], languages: [] },
    display = defaultDisplay,
  } = await getPortfolio();
  const categories = [...new Set(skills.map((skill) => skill.category))];

  return (
    <>
      <Hero profile={profile} workHref={display.homeWork ? "/#work" : "/projects"} />

      {display.homeAbout ? (
        <section id="about" className="mx-auto max-w-6xl px-6 py-24">
          <Reveal>
            <p className="text-sm tracking-[0.3em] text-[var(--gold)] uppercase">About</p>
            <h2 className="display mt-3 text-5xl md:text-6xl">APIs, automation, and full-stack delivery.</h2>
            <p className="mt-6 max-w-3xl whitespace-pre-line text-lg leading-8 text-[var(--muted)]">
              {profile.about}
            </p>
          </Reveal>
        </section>
      ) : null}

      {display.homeSkills ? (
        <section id="skills" className="mx-auto max-w-6xl px-6 pb-10">
          <Reveal>
            <p className="text-sm tracking-[0.3em] text-[var(--gold)] uppercase">Skills</p>
            <h2 className="display mt-3 text-5xl">Tools I use to ship.</h2>
          </Reveal>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {categories.map((category, index) => (
              <Reveal key={category} delay={index * 0.08}>
                <div className="glass rounded-[28px] p-7">
                  <h3 className="display text-4xl">{category}</h3>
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
        </section>
      ) : null}

      {display.homeExperience || display.homeEducation ? (
        <section className="mx-auto grid max-w-6xl gap-10 px-6 py-24 md:grid-cols-2">
          {display.homeExperience ? (
            <Reveal>
              <p className="text-sm tracking-[0.3em] text-[var(--gold)] uppercase">Experience</p>
              <h2 className="display mt-3 text-5xl">Where I have worked.</h2>
              <div className="mt-8 space-y-6">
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
          ) : null}
          {display.homeEducation ? (
            <Reveal delay={0.1}>
              <p className="text-sm tracking-[0.3em] text-[var(--gold)] uppercase">Education</p>
              <h2 className="display mt-3 text-5xl">Study and training.</h2>
              <div className="mt-8 space-y-6">
                {education.map((item) => (
                  <div key={item.id} className="glass rounded-[24px] p-6">
                    <p className="text-sm text-[var(--gold)]">{item.period}</p>
                    <p className="mt-2 text-xl">{item.degree}</p>
                    <p className="text-[var(--muted)]">{item.school}</p>
                    {item.score ? <p className="mt-1 text-sm text-[var(--muted)]">{item.score}</p> : null}
                  </div>
                ))}
              </div>
            </Reveal>
          ) : null}
        </section>
      ) : null}

      {display.homeHighlights ? (
        <section id="highlights" className="mx-auto grid max-w-6xl gap-8 px-6 pb-10 md:grid-cols-2">
          <Reveal>
            <div className="glass rounded-[28px] p-7">
              <p className="text-sm tracking-[0.3em] text-[var(--gold)] uppercase">Certifications</p>
              <ul className="mt-5 space-y-3 text-[var(--muted)]">
                {extras.certifications.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="glass rounded-[28px] p-7">
              <p className="text-sm tracking-[0.3em] text-[var(--gold)] uppercase">Languages</p>
              <ul className="mt-5 space-y-3 text-[var(--muted)]">
                {extras.languages.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        </section>
      ) : null}

      {display.homeWork ? (
        <section id="work" className="mx-auto max-w-6xl px-6 py-24">
          <Reveal>
            <p className="text-sm tracking-[0.3em] text-[var(--gold)] uppercase">Work</p>
            <h2 className="display mt-3 text-5xl md:text-6xl">Selected engineering work.</h2>
          </Reveal>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {projects.map((project, index) => (
              <Reveal key={project.id} delay={index * 0.05}>
                <ProjectCard project={project} index={index} />
              </Reveal>
            ))}
          </div>
          {display.menuWork ? (
            <div className="mt-10">
              <MagneticButton href="/projects" variant="ghost">
                Open the work page
              </MagneticButton>
            </div>
          ) : null}
        </section>
      ) : null}

      {display.homeResume ? (
        <section id="resume" className="mx-auto max-w-6xl px-6 py-10">
          <Reveal>
            <div className="glass rounded-[32px] px-8 py-12 md:px-12">
              <p className="text-sm tracking-[0.3em] text-[var(--gold)] uppercase">Resume</p>
              <h2 className="display mt-3 text-5xl">Download the official CV.</h2>
              <p className="mt-4 max-w-2xl text-lg text-[var(--muted)]">
                The PDF is the formal resume. The sections above already list the same CV details once.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                {profile.resumeUrl ? (
                  <MagneticButton href={profile.resumeUrl}>Download resume</MagneticButton>
                ) : null}
              </div>
            </div>
          </Reveal>
        </section>
      ) : null}

      {display.homeContact ? (
        <section id="contact" className="mx-auto grid max-w-6xl gap-10 px-6 py-24 md:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <p className="text-sm tracking-[0.3em] text-[var(--gold)] uppercase">Contact</p>
            <h2 className="display mt-3 text-5xl">Let&apos;s build the next system.</h2>
            <p className="mt-5 text-lg leading-8 text-[var(--muted)]">
              Share a role, a project brief, or a question. Messages arrive in the admin inbox.
            </p>
            <div className="mt-8 space-y-3 text-[var(--muted)]">
              <p>{profile.email}</p>
              {profile.phone ? <p>{profile.phone}</p> : null}
              <p>{profile.location}</p>
            </div>
            {display.menuContact ? (
              <div className="mt-8">
                <MagneticButton href="/contact" variant="ghost">
                  Open the contact page
                </MagneticButton>
              </div>
            ) : null}
          </Reveal>
          <Reveal delay={0.1}>
            <ContactForm />
          </Reveal>
        </section>
      ) : (
        <section className="mx-auto max-w-6xl px-6 py-24">
          <Reveal>
            <div className="glass overflow-hidden rounded-[36px] px-8 py-16 text-center md:px-16">
              <p className="text-sm tracking-[0.3em] text-[var(--gold)] uppercase">Let&apos;s collaborate</p>
              <h2 className="display mx-auto mt-4 max-w-3xl text-5xl md:text-6xl">
                Looking for a developer who can ship APIs and automation?
              </h2>
              <div className="mt-8 flex justify-center">
                <MagneticButton href="/contact">Write to {profile.name}</MagneticButton>
              </div>
            </div>
          </Reveal>
        </section>
      )}
    </>
  );
}
