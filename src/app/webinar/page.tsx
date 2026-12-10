export const dynamic = "force-dynamic";

import { webinarSpeakersQuery } from "@/lib/webinar-speakers-query";
import { registrationUrl } from "@/lib/registration-url.mjs";
import ProgramNavbar from "@/components/program/ProgramNavbar";
import WebinarHero from "@/components/webinar/WebinarHero";
import WebinarInfo from "@/components/webinar/WebinarInfo";
import WebinarPricing from "@/components/webinar/WebinarPricing";
import WebinarSpeakers from "@/components/webinar/WebinarSpeakers";
import WebinarBenefits from "@/components/webinar/WebinarBenefits";
import WebinarPayment from "@/components/webinar/WebinarPayment";
import WebinarContact from "@/components/webinar/WebinarContact";
import WebinarCTA from "@/components/webinar/WebinarCTA";
import Footer from "@/components/Footer";
import { client } from "@/sanity/lib/client";
import { getSiteSettings } from "@/lib/site-settings";
import { pageMetadata } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";

export async function generateMetadata() {
  const settings = await getSiteSettings();
  return pageMetadata("webinar", settings?.version);
}

async function getWebinarPage() {
  const data = await client.withConfig({ useCdn: false }).fetch(`{
    "hero": coalesce(*[_type == "webinarHero"][0], *[_type == "webinar"][0].hero),
    "info": coalesce(*[_type == "webinarInfo"][0], *[_type == "webinar"][0].info),
    "pricing": coalesce(*[_type == "webinarPricing"][0], *[_type == "webinar"][0].pricing),
    "benefits": coalesce(*[_type == "webinarBenefits"][0], *[_type == "webinar"][0].benefits),
    "payment": coalesce(*[_type == "webinarPayment"][0], *[_type == "webinar"][0].payment),
    "contact": coalesce(*[_type == "webinarContact"][0], *[_type == "webinar"][0].contact),
    "cta": coalesce(*[_type == "webinarCta"][0], *[_type == "webinar"][0].cta),
    "speakers": ${webinarSpeakersQuery},
    "registrationLink": *[_type == "webinarLinks"][0].webinarRegistrationLink
  }`, {}, { cache: "no-store" });
  const registrationLink = registrationUrl(data?.registrationLink);
  return { ...data, hero: { ...data?.hero, registrationLink }, cta: { ...data?.cta, buttonLink: registrationLink } };
}

export default async function WebinarPage() {
  const [settings, webinar] = await Promise.all([getSiteSettings(), getWebinarPage()]);

  return (
    <>
      <JsonLd route="webinar" version={settings?.version} />
      <ProgramNavbar
        theme="webinar"
        version={settings?.version ?? "6.0"}
        ctaLink={webinar?.hero?.registrationLink}
      />

      <main id="main-content" tabIndex={-1} className="orion-public orion-webinar">

        <WebinarHero data={webinar} version={settings?.version ?? "6.0"} />
        <WebinarInfo data={webinar} />
        <WebinarPricing data={webinar} />

        <WebinarSpeakers data={webinar} version={settings?.version ?? "6.0"} />

        <WebinarBenefits data={webinar} />
        <WebinarPayment data={webinar} />

        <div id="contact">
          <WebinarContact data={webinar} />
        </div>

        <WebinarCTA data={webinar} />
        <Footer version={settings?.version} taglineLine1={settings?.taglineLine1} taglineLine2={settings?.taglineLine2} copyrightYear={settings?.copyrightYear} />
      </main>
    </>
  );
}
