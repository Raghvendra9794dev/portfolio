import type { Metadata } from "next";
import { ProjectCard } from "@/components/site/project-card";
import { Reveal } from "@/components/site/reveal";
import { getPortfolio } from "@/lib/queries";

export const metadata: Metadata = {
  title: "Work",
  description: "Selected full-stack, automation, and backend projects by Raghvendra Yadav.",
};

export default async function ProjectsPage() {
  const { projects } = await getPortfolio();

  return (
    <div className="mx-auto max-w-6xl px-6 pt-36 pb-24">
      <Reveal>
        <p className="text-sm tracking-[0.3em] text-[var(--gold)] uppercase">Work</p>
        <h1 className="display mt-4 text-6xl md:text-7xl">Selected projects</h1>
        <p className="mt-5 max-w-2xl text-lg text-[var(--muted)]">
          Full-stack apps, automation systems, and backend tools. Dummy live and repository links can be replaced from the admin panel.
        </p>
      </Reveal>
      <div className="mt-12 grid gap-8 md:grid-cols-2">
        {projects.map((project, index) => (
          <Reveal key={project.id} delay={index * 0.05}>
            <ProjectCard project={project} index={index} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}
