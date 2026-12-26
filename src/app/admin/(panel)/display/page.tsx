import { StatusForm } from "@/components/admin/status-form";
import { updateDisplayAction } from "@/lib/actions/content";
import { getAdminPortfolio } from "@/lib/queries";
import type { SiteDisplay } from "@/lib/types";

const menuOptions: { key: keyof SiteDisplay; label: string; hint: string }[] = [
  { key: "menuAbout", label: "About", hint: "Show the About page in the site menu." },
  { key: "menuWork", label: "Work", hint: "Show the Work page in the site menu." },
  { key: "menuContact", label: "Contact", hint: "Show the Contact page in the site menu." },
];

const homeOptions: { key: keyof SiteDisplay; label: string; hint: string }[] = [
  { key: "homeSkills", label: "Skills", hint: "Show skills on the homepage." },
  { key: "homeAbout", label: "About", hint: "Show the about story on the homepage." },
  { key: "homeExperience", label: "Experience", hint: "Show experience on the homepage." },
  { key: "homeEducation", label: "Education", hint: "Show education on the homepage." },
  { key: "homeHighlights", label: "Certifications & languages", hint: "Show certifications and languages on the homepage." },
  { key: "homeWork", label: "Work", hint: "Show projects on the homepage." },
  { key: "homeResume", label: "Resume", hint: "Show resume download on the homepage." },
  { key: "homeContact", label: "Contact", hint: "Show the contact form on the homepage." },
];

export default function AdminDisplayPage() {
  const { display } = getAdminPortfolio();

  return (
    <div>
      <h1 className="display text-5xl">Homepage & menu</h1>
      <p className="mt-3 mb-8 max-w-2xl text-[var(--muted)]">
        Dedicated pages stay available. Use these checks to choose what also appears on the homepage, and which pages stay in the menu.
      </p>
      <StatusForm action={updateDisplayAction} submitLabel="Save display settings">
        <section className="glass rounded-[24px] p-6">
          <h2 className="display text-3xl">Menu pages</h2>
          <div className="mt-5 space-y-4">
            {menuOptions.map((option) => (
              <Toggle key={option.key} option={option} checked={display[option.key]} />
            ))}
          </div>
        </section>
        <section className="glass rounded-[24px] p-6">
          <h2 className="display text-3xl">Homepage sections</h2>
          <div className="mt-5 space-y-4">
            {homeOptions.map((option) => (
              <Toggle key={option.key} option={option} checked={display[option.key]} />
            ))}
          </div>
        </section>
      </StatusForm>
    </div>
  );
}

function Toggle({
  option,
  checked,
}: {
  option: { key: keyof SiteDisplay; label: string; hint: string };
  checked: boolean;
}) {
  return (
    <label className="flex items-start gap-3">
      <input
        type="checkbox"
        name={option.key}
        defaultChecked={checked}
        className="mt-1 h-4 w-4 accent-[var(--gold)]"
      />
      <span>
        <span className="block">{option.label}</span>
        <span className="text-sm text-[var(--muted)]">{option.hint}</span>
      </span>
    </label>
  );
}
