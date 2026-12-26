import { ImageUpload } from "@/components/admin/image-upload";
import { StatusForm } from "@/components/admin/status-form";
import { updateExtrasAction, updateProfileAction } from "@/lib/actions/content";
import { getAdminPortfolio } from "@/lib/queries";

export default async function AdminProfilePage() {
  const { profile, extras } = getAdminPortfolio();

  return (
    <div>
      <h1 className="display text-5xl">Profile & SEO</h1>
      <p className="mt-3 mb-8 text-[var(--muted)]">These fields power the public site and search metadata.</p>
      <StatusForm action={updateProfileAction}>
        <div className="grid gap-5 md:grid-cols-2">
          <Field name="name" label="Name" defaultValue={profile.name} />
          <Field name="title" label="Title" defaultValue={profile.title} />
          <Field name="email" label="Email" defaultValue={profile.email} />
          <Field name="phone" label="Phone" defaultValue={profile.phone} />
          <Field name="location" label="Location" defaultValue={profile.location} />
          <Field name="availability" label="Availability" defaultValue={profile.availability} />
          <Field name="resumeUrl" label="Resume URL" defaultValue={profile.resumeUrl} />
          <Field name="website" label="Website" defaultValue={profile.socials.website} />
          <Field name="github" label="GitHub" defaultValue={profile.socials.github} />
          <Field name="linkedin" label="LinkedIn" defaultValue={profile.socials.linkedin} />
          <Field name="instagram" label="Instagram" defaultValue={profile.socials.instagram} />
          <Field name="twitter" label="Twitter / X" defaultValue={profile.socials.twitter} />
        </div>
        <ImageUpload name="avatarUrl" label="Portrait" defaultValue={profile.avatarUrl} />
        <Area name="tagline" label="Tagline" defaultValue={profile.tagline} />
        <Area name="bio" label="Short bio" defaultValue={profile.bio} />
        <Area name="about" label="About" defaultValue={profile.about} />
        <Field name="seoTitle" label="SEO title" defaultValue={profile.seo.title} />
        <Area name="seoDescription" label="SEO description" defaultValue={profile.seo.description} />
        <Field name="seoKeywords" label="SEO keywords" defaultValue={profile.seo.keywords} />
      </StatusForm>
      <div className="mt-12">
        <h2 className="display text-4xl">Certifications & languages</h2>
        <p className="mt-3 mb-6 text-[var(--muted)]">One item per line. These appear once on the homepage.</p>
        <StatusForm action={updateExtrasAction} submitLabel="Save extras">
          <Area name="certifications" label="Certifications" defaultValue={extras.certifications.join("\n")} />
          <Area name="languages" label="Languages" defaultValue={extras.languages.join("\n")} />
        </StatusForm>
      </div>
    </div>
  );
}

function Field({
  name,
  label,
  defaultValue,
}: {
  name: string;
  label: string;
  defaultValue: string;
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
  defaultValue,
}: {
  name: string;
  label: string;
  defaultValue: string;
}) {
  return (
    <label className="block">
      <span className="admin-label">{label}</span>
      <textarea className="admin-input min-h-28" name={name} defaultValue={defaultValue} />
    </label>
  );
}
