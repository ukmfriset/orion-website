import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Events from "@/components/Events";
import Stats from "@/components/Stats";
import Timeline from "@/components/Timeline";
import EssayJudges from "@/components/essay/EssayJudges";
import { essayJudgesQuery } from "@/lib/essay-judges-query";
import WebinarSpeakers from "@/components/webinar/WebinarSpeakers";
import { webinarSpeakersQuery } from "@/lib/webinar-speakers-query";
import Gallery from "@/components/Gallery";
import Winners from "@/components/Winners";
import Sponsors from "@/components/Sponsors";
import Footer from "@/components/Footer";
import { client } from "@/sanity/lib/client";
import { getSiteSettings } from "@/lib/site-settings";
import { pageMetadata } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";

export const revalidate = 60;

export async function generateMetadata() {
  const settings = await getSiteSettings();
  return pageMetadata("home", settings?.version);
}

async function getEvents() {
  return await client.fetch(`*[_type == "events"][0]{
    sectionTitle,
    sectionDescription,
    eventList
  }`);
}

async function getSpeakers() {
  return client.fetch(webinarSpeakersQuery);
}

async function getGallery() {
  return await client.fetch(`*[_type == "gallery"][0]{
    sectionTitle,
    sectionDescription,
    galleryList[]{
      image{
        asset->,
        alt
      }
    }
  }`);
}

async function getHomeSections() {
  return client.fetch(`{
    "judges": ${essayJudgesQuery},
    "about": *[_type == "homeAbout"][0],
    "stats": *[_type == "stats"][0],
    "timeline": *[_type == "timeline"][0],
    "winners": *[_type == "winners"][0],
    "sponsors": *[_type == "sponsors"][0]
  }`);
}

export default async function HomePage() {
  const [settings, eventsData, speakersData, galleryData, home] = await Promise.all([
    getSiteSettings(), getEvents(), getSpeakers(), getGallery(), getHomeSections(),
  ]);

  return (
    <>
      <JsonLd route="home" version={settings?.version} />
      <Navbar version={settings?.version ?? "6.0"} />

      <main id="main-content" tabIndex={-1} className="orion-public orion-home">
        <Hero
          version={settings?.version ?? "6.0"}
          taglineLine1={settings?.taglineLine1 ?? "Let's Collaborate and"}
          taglineLine2={settings?.taglineLine2 ?? "Shine Brighter"}
        />

        <Events
          sectionTitle={eventsData?.sectionTitle ?? undefined}
          sectionDescription={eventsData?.sectionDescription ?? undefined}
          eventList={eventsData?.eventList ?? undefined}
        />

        <Stats statList={home?.stats?.statList ?? undefined} />

        <About data={{ about: home?.about ?? undefined }} />

        <Timeline sectionTitle={home?.timeline?.sectionTitle ?? undefined} sectionDescription={home?.timeline?.sectionDescription ?? undefined} timelineList={home?.timeline?.timelineList ?? undefined} />

        <EssayJudges data={{ judges: home?.judges ?? undefined }} />

        <WebinarSpeakers data={{ speakers: speakersData }} version={settings?.version ?? "6.0"} />

        <Gallery
          sectionTitle={galleryData?.sectionTitle ?? undefined}
          sectionDescription={galleryData?.sectionDescription ?? undefined}
          galleryList={galleryData?.galleryList ?? undefined}
        />

        <Winners sectionTitle={home?.winners?.sectionTitle ?? undefined} sectionDescription={home?.winners?.sectionDescription ?? undefined} smaTitle={home?.winners?.smaTitle ?? undefined} universityTitle={home?.winners?.universityTitle ?? undefined} smaWinners={home?.winners?.smaWinners ?? undefined} universityWinners={home?.winners?.universityWinners ?? undefined} />

        <Sponsors sectionTitle={home?.sponsors?.sectionTitle ?? undefined} sectionDescription={home?.sponsors?.sectionDescription ?? undefined} sponsorList={home?.sponsors?.sponsorList ?? undefined} />

        <Footer
          version={settings?.version}
          taglineLine1={settings?.taglineLine1}
          taglineLine2={settings?.taglineLine2}
          copyrightYear={settings?.copyrightYear}
        />
      </main>
    </>
  );
}
