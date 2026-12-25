import { ImageUpload } from "@/components/admin/image-upload";
import { StatusForm } from "@/components/admin/status-form";
import { deleteProjectAction, saveProjectAction } from "@/lib/actions/content";
import { getAdminPortfolio } from "@/lib/queries";
import type { Project } from "@/lib/types";

export default async function AdminProjectsPage() {
  const { projects } = getAdminPortfolio();

  return (
    <div className="space-y-10">
      <div>
        <h1 className="display text-5xl">Projects</h1>
        <p className="mt-3 text-[var(--muted)]">Add, edit, or remove portfolio work.</p>
      </div>
      <section className="glass rounded-[28px] p-6">
        <h2 className="display mb-5 text-3xl">New project</h2>
        <ProjectForm />
      </section>
      {projects.map((project) => (
        <section key={project.id} className="glass rounded-[28px] p-6">
          <div className="mb-5 flex items-center justify-between gap-4">
            <h2 className="display text-3xl">{project.title}</h2>
            <form action={deleteProjectAction}>
              <input type="hidden" name="id" value={project.id} />
              <button type="submit" className="text-sm text-red-300">
                Delete
              </button>
            </form>
          </div>
          <ProjectForm project={project} />
        </section>
      ))}
    </div>
  );
}

function ProjectForm({ project }: { project?: Project }) {
  return (
    <StatusForm action={saveProjectAction} submitLabel={project ? "Update project" : "Add project"}>
      {project ? <input type="hidden" name="id" value={project.id} /> : null}
      <div className="grid gap-5 md:grid-cols-2">
        <Field name="title" label="Title" defaultValue={project?.title} />
        <Field name="slug" label="Slug" defaultValue={project?.slug} />
        <Field name="year" label="Year" defaultValue={project?.year || "2026"} />
        <Field name="sortOrder" label="Sort order" defaultValue={String(project?.sortOrder ?? 0)} />
        <Field name="liveUrl" label="Live URL" defaultValue={project?.liveUrl} />
        <Field name="repoUrl" label="Repo URL" defaultValue={project?.repoUrl} />
      </div>
      <Field name="tags" label="Tags, comma separated" defaultValue={project?.tags.join(", ")} />
      <ImageUpload name="coverUrl" label="Cover image" defaultValue={project?.coverUrl} />
      <Area name="summary" label="Summary" defaultValue={project?.summary} />
      <Area name="description" label="Description" defaultValue={project?.description} />
      <label className="flex items-center gap-3 text-sm">
        <input type="checkbox" name="featured" defaultChecked={project?.featured} />
        Featured on homepage
      </label>
    </StatusForm>
  );
}

function Field({
  name,
  label,
  defaultValue = "",
}: {
  name: string;
  label: string;
  defaultValue?: string;
}) {
  return (
    <label className="block">
      <span className="admin-label">{label}</span>
      <input className="admin-input" name={name} defaultValue={defaultValue} />
    </label>
  );
}

function Area({
  name,
  label,
  defaultValue = "",
}: {
  name: string;
  label: string;
  defaultValue?: string;
}) {
  return (
    <label className="block">
      <span className="admin-label">{label}</span>
      <textarea className="admin-input min-h-28" name={name} defaultValue={defaultValue} />
    </label>
  );
}
