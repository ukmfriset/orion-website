export const dynamic = "force-dynamic";

import { essayJudgesQuery } from "@/lib/essay-judges-query";
import { registrationUrl } from "@/lib/registration-url.mjs";
import ProgramNavbar from "@/components/program/ProgramNavbar";
import EssayHero from "@/components/essay/EssayHero";
import EssayInfo from "@/components/essay/EssayInfo";
import EssayTimeline from "@/components/essay/EssayTimeline";
import EssayJudges from "@/components/essay/EssayJudges";
import EssayReward from "@/components/essay/EssayReward";
import EssayPayment from "@/components/essay/EssayPayment";
import EssayUpload from "@/components/essay/EssayUpload";
import EssayContact from "@/components/essay/EssayContact";
import EssayCTA from "@/components/essay/EssayCTA";
import Footer from "@/components/Footer";

import { client } from "@/sanity/lib/client";
import { getSiteSettings } from "@/lib/site-settings";
import { pageMetadata } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";

export async function generateMetadata() {
  const settings = await getSiteSettings();
  return pageMetadata("essay", settings?.version);
}

async function getEssayPage() {
  const data = await client.withConfig({ useCdn: false }).fetch(`{
    "hero": coalesce(*[_type == "essayHero"][0], *[_type == "essay"][0].hero),
    "info": coalesce(*[_type == "essayInfo"][0], *[_type == "essay"][0].info),
    "judges": ${essayJudgesQuery},
    "reward": coalesce(*[_type == "essayReward"][0], *[_type == "essay"][0].reward),
    "payment": coalesce(*[_type == "essayPayment"][0], *[_type == "essay"][0].payment),
    "upload": coalesce(*[_type == "essayUpload"][0], *[_type == "essay"][0].upload),
    "contact": coalesce(*[_type == "essayContact"][0], *[_type == "essay"][0].contact),
    "cta": coalesce(*[_type == "essayCta"][0], *[_type == "essay"][0].cta),
    "timeline": *[_type == "essay"][0].timeline,
    "registrationLink": *[_type == "essayLinks"][0].essayRegistrationLink
  }`, {}, { cache: "no-store" });
  const registrationLink = registrationUrl(data?.registrationLink);
  return { ...data, hero: { ...data?.hero, registrationLink }, cta: { ...data?.cta, buttonLink: registrationLink } };
}

export default async function EssayCompetitionPage() {
  const [settings, essay] = await Promise.all([getSiteSettings(), getEssayPage()]);

  return (
    <>
      <JsonLd route="essay" version={settings?.version} />
      <ProgramNavbar theme="essay" version={settings?.version ?? "6.0"} ctaLink={essay?.hero?.registrationLink} />
      <main id="main-content" tabIndex={-1} className="orion-public orion-essay">

      <EssayHero data={essay} version={settings?.version ?? "6.0"} />

      <EssayInfo data={essay} />

      <EssayTimeline data={essay} />

      <EssayJudges data={essay} />

      <EssayReward data={essay} />

      <EssayPayment data={essay} />

      <EssayUpload data={essay} />

      <div id="contact"><EssayContact data={essay} /></div>

      <EssayCTA data={essay} />

      <Footer version={settings?.version} taglineLine1={settings?.taglineLine1} taglineLine2={settings?.taglineLine2} copyrightYear={settings?.copyrightYear} />
      </main>
    </>
  );
}
