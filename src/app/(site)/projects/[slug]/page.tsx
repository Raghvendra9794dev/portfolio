import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Reveal } from "@/components/site/reveal";
import { getPortfolio, getProjectBySlug } from "@/lib/queries";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const { projects } = await getPortfolio();
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) {
    return { title: "Project" };
  }
  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: project.title,
      description: project.summary,
    },
  };
}

export default function ProjectDetailPage({ params }: Props) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-5xl px-6 pt-36 pb-24 text-[var(--muted)]">Loading project…</div>
      }
    >
      <ProjectDetail params={params} />
    </Suspense>
  );
}

async function ProjectDetail({ params }: Props) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <div className="mx-auto max-w-5xl px-6 pt-36 pb-24">
      <Reveal>
        <Link href="/projects" className="text-sm tracking-[0.2em] text-[var(--gold)] uppercase">
          Back to work
        </Link>
        <p className="mt-8 text-sm tracking-[0.25em] text-[var(--muted)] uppercase">{project.year}</p>
        <h1 className="display mt-3 text-6xl md:text-7xl">{project.title}</h1>
        <p className="mt-5 max-w-3xl text-xl text-[var(--muted)]">{project.summary}</p>
      </Reveal>
      <Reveal delay={0.1}>
        <div
          className="mt-10 h-[420px] rounded-[32px] bg-gradient-to-br from-[#c48a3a] via-[#4b2d86] to-[#120d1d]"
          style={
            project.coverUrl
              ? {
                  backgroundImage: `url(${project.coverUrl})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }
              : undefined
          }
        />
      </Reveal>
      <Reveal delay={0.15}>
        <div className="mt-10 grid gap-10 md:grid-cols-[1.4fr_0.6fr]">
          <p className="whitespace-pre-line text-lg leading-8 text-[var(--muted)]">{project.description}</p>
          <div className="glass h-fit rounded-[24px] p-6">
            <p className="admin-label">Focus</p>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span key={tag} className="rounded-full border border-[var(--line)] px-3 py-1 text-sm">
                  {tag}
                </span>
              ))}
            </div>
            <div className="mt-6 space-y-3 text-sm">
              {project.liveUrl ? (
                <a href={project.liveUrl} className="block text-[var(--gold)]" target="_blank" rel="noreferrer">
                  View live project
                </a>
              ) : null}
              {project.repoUrl ? (
                <a href={project.repoUrl} className="block text-[var(--gold)]" target="_blank" rel="noreferrer">
                  View repository
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
