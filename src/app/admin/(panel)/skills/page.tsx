import { StatusForm } from "@/components/admin/status-form";
import { deleteSkillAction, saveSkillAction } from "@/lib/actions/content";
import { getAdminPortfolio } from "@/lib/queries";
import type { Skill } from "@/lib/types";

export default async function AdminSkillsPage() {
  const { skills } = getAdminPortfolio();

  return (
    <div className="space-y-10">
      <div>
        <h1 className="display text-5xl">Skills</h1>
        <p className="mt-3 text-[var(--muted)]">Keep the skill list current as your practice grows.</p>
      </div>
      <section className="glass rounded-[28px] p-6">
        <h2 className="display mb-5 text-3xl">New skill</h2>
        <SkillForm />
      </section>
      {skills.map((skill) => (
        <section key={skill.id} className="glass rounded-[28px] p-6">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-xl">{skill.name}</h2>
            <form action={deleteSkillAction}>
              <input type="hidden" name="id" value={skill.id} />
              <button className="text-sm text-red-300" type="submit">
                Delete
              </button>
            </form>
          </div>
          <SkillForm skill={skill} />
        </section>
      ))}
    </div>
  );
}

function SkillForm({ skill }: { skill?: Skill }) {
  return (
    <StatusForm action={saveSkillAction} submitLabel={skill ? "Update skill" : "Add skill"}>
      {skill ? <input type="hidden" name="id" value={skill.id} /> : null}
      <div className="grid gap-5 md:grid-cols-2">
        <Field name="name" label="Name" defaultValue={skill?.name} />
        <Field name="category" label="Category" defaultValue={skill?.category || "Design"} />
        <Field name="level" label="Level" defaultValue={String(skill?.level ?? 80)} />
        <Field name="sortOrder" label="Sort order" defaultValue={String(skill?.sortOrder ?? 0)} />
      </div>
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
