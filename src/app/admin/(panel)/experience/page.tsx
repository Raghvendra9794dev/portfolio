import { StatusForm } from "@/components/admin/status-form";
import {
  deleteEducationAction,
  deleteExperienceAction,
  saveEducationAction,
  saveExperienceAction,
} from "@/lib/actions/content";
import { getAdminPortfolio } from "@/lib/queries";
import type { Education, Experience } from "@/lib/types";

export default async function AdminExperiencePage() {
  const { experiences, education } = getAdminPortfolio();

  return (
    <div className="space-y-12">
      <div>
        <h1 className="display text-5xl">Experience</h1>
        <p className="mt-3 text-[var(--muted)]">Roles, collaborations, and education.</p>
      </div>

      <section className="glass rounded-[28px] p-6">
        <h2 className="display mb-5 text-3xl">New experience</h2>
        <ExperienceForm />
      </section>
      {experiences.map((item) => (
        <section key={item.id} className="glass rounded-[28px] p-6">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-xl">{item.role}</h2>
            <form action={deleteExperienceAction}>
              <input type="hidden" name="id" value={item.id} />
              <button className="text-sm text-red-300" type="submit">
                Delete
              </button>
            </form>
          </div>
          <ExperienceForm item={item} />
        </section>
      ))}

      <section className="glass rounded-[28px] p-6">
        <h2 className="display mb-5 text-3xl">New education</h2>
        <EducationForm />
      </section>
      {education.map((item) => (
        <section key={item.id} className="glass rounded-[28px] p-6">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-xl">{item.degree}</h2>
            <form action={deleteEducationAction}>
              <input type="hidden" name="id" value={item.id} />
              <button className="text-sm text-red-300" type="submit">
                Delete
              </button>
            </form>
          </div>
          <EducationForm item={item} />
        </section>
      ))}
    </div>
  );
}

function ExperienceForm({ item }: { item?: Experience }) {
  return (
    <StatusForm action={saveExperienceAction} submitLabel={item ? "Update experience" : "Add experience"}>
      {item ? <input type="hidden" name="id" value={item.id} /> : null}
      <div className="grid gap-5 md:grid-cols-2">
        <Field name="role" label="Role" defaultValue={item?.role} />
        <Field name="organization" label="Organization" defaultValue={item?.organization} />
        <Field name="period" label="Period" defaultValue={item?.period} />
        <Field name="sortOrder" label="Sort order" defaultValue={String(item?.sortOrder ?? 0)} />
      </div>
      <Area name="description" label="Description" defaultValue={item?.description} />
    </StatusForm>
  );
}

function EducationForm({ item }: { item?: Education }) {
  return (
    <StatusForm action={saveEducationAction} submitLabel={item ? "Update education" : "Add education"}>
      {item ? <input type="hidden" name="id" value={item.id} /> : null}
      <div className="grid gap-5 md:grid-cols-2">
        <Field name="school" label="School" defaultValue={item?.school} />
        <Field name="degree" label="Degree" defaultValue={item?.degree} />
        <Field name="period" label="Period" defaultValue={item?.period} />
        <Field name="score" label="Score" defaultValue={item?.score} />
        <Field name="sortOrder" label="Sort order" defaultValue={String(item?.sortOrder ?? 0)} />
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
      <textarea className="admin-input min-h-24" name={name} defaultValue={defaultValue} />
    </label>
  );
}
