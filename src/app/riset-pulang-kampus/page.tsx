export const dynamic = "force-dynamic";

import { registrationUrl } from "@/lib/registration-url.mjs";
import ProgramNavbar from "@/components/program/ProgramNavbar";
import RPKHero from "@/components/rpk/RPKHero";
import RPKInfo from "@/components/rpk/RPKInfo";
import RPKSchedule from "@/components/rpk/RPKSchedule";
import RPKDresscode from "@/components/rpk/RPKDresscode";
import RPKActivities from "@/components/rpk/RPKActivities";
import RPKGallery from "@/components/rpk/RPKGallery";
import RPKLocation from "@/components/rpk/RPKLocation";
import RPKContact from "@/components/rpk/RPKContact";
import RPKCTA from "@/components/rpk/RPKCTA";
import Footer from "@/components/Footer";
import { client } from "@/sanity/lib/client";
import { getSiteSettings } from "@/lib/site-settings";
import { pageMetadata } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";

export async function generateMetadata() {
  const settings = await getSiteSettings();
  return pageMetadata("rpk", settings?.version);
}

async function getRPKPage() {
  const data = await client.withConfig({ useCdn: false }).fetch(`{
    "hero": coalesce(*[_type == "rpkHero"][0], *[_type == "rpk"][0].hero),
    "info": coalesce(*[_type == "rpkInfo"][0], *[_type == "rpk"][0].info),
    "activities": coalesce(*[_type == "rpkActivities"][0], *[_type == "rpk"][0].activities),
    "dresscode": coalesce(*[_type == "rpkDresscode"][0], *[_type == "rpk"][0].dresscode),
    "gallery": coalesce(*[_type == "rpkGallery"][0], *[_type == "rpk"][0].gallery),
    "location": coalesce(*[_type == "rpkLocation"][0], *[_type == "rpk"][0].location),
    "contact": coalesce(*[_type == "rpkContact"][0], *[_type == "rpk"][0].contact),
    "cta": coalesce(*[_type == "rpkCta"][0], *[_type == "rpk"][0].cta),
    "registrationLink": *[_type == "risetLinks"][0].rpkRegistrationLink
  }`, {}, { cache: "no-store" });
  const registrationLink = registrationUrl(data?.registrationLink);
  return { ...data, hero: { ...data?.hero, registrationLink }, cta: { ...data?.cta, buttonLink: registrationLink } };
}

export default async function RPKPage() {
  const [settings, rpk] = await Promise.all([getSiteSettings(), getRPKPage()]);

  return (
    <>
      <JsonLd route="rpk" version={settings?.version} />
      <ProgramNavbar theme="rpk" version={settings?.version ?? "6.0"} ctaLink={rpk?.hero?.registrationLink} />
      <main id="main-content" tabIndex={-1} className="orion-public orion-rpk">
        <RPKHero data={rpk} version={settings?.version ?? "6.0"} />
        <RPKInfo data={rpk} />
        <RPKSchedule data={rpk} />
        <RPKDresscode data={rpk} />
        <RPKActivities data={rpk} />
        <RPKGallery data={rpk} />
        <RPKLocation data={rpk} />
        <div id="contact"><RPKContact data={rpk} /></div>
        <RPKCTA data={rpk} />
        <Footer version={settings?.version} taglineLine1={settings?.taglineLine1} taglineLine2={settings?.taglineLine2} copyrightYear={settings?.copyrightYear} />
      </main>
    </>
  );
}
