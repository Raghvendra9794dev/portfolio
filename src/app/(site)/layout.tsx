import { CustomCursor } from "@/components/site/custom-cursor";
import { ParticleField } from "@/components/site/particle-field";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { PersonJsonLd } from "@/components/site/json-ld";
import { getPortfolio } from "@/lib/queries";
import { defaultDisplay } from "@/lib/types";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const { profile, display = defaultDisplay } = await getPortfolio();
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <div className="grain" />
      <ParticleField />
      <CustomCursor />
      <PersonJsonLd profile={profile} url={siteUrl} />
      <SiteHeader name={profile.name} display={display} />
      <main className="relative z-10">{children}</main>
      <SiteFooter profile={profile} />
    </div>
  );
}
