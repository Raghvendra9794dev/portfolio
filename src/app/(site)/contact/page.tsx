import type { Metadata } from "next";
import { ContactForm } from "@/components/site/contact-form";
import { Reveal } from "@/components/site/reveal";
import { getPortfolio } from "@/lib/queries";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Raghvendra for collaborations, freelance work, and new projects.",
};

export default async function ContactPage() {
  const { profile } = await getPortfolio();

  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-6 pt-36 pb-24 md:grid-cols-[0.9fr_1.1fr]">
      <Reveal>
        <p className="text-sm tracking-[0.3em] text-[var(--gold)] uppercase">Contact</p>
        <h1 className="display mt-4 text-6xl">Let&apos;s make something luminous.</h1>
        <p className="mt-5 text-lg leading-8 text-[var(--muted)]">
          Share a brief, a collaboration idea, or a question. Messages arrive in the admin inbox.
        </p>
        <div className="mt-8 space-y-3 text-[var(--muted)]">
          <p>{profile.email}</p>
          {profile.phone ? <p>{profile.phone}</p> : null}
          <p>{profile.location}</p>
        </div>
      </Reveal>
      <Reveal delay={0.1}>
        <ContactForm />
      </Reveal>
    </div>
  );
}
