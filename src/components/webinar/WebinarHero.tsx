import ProgramAction from "@/components/program/ProgramAction";
import Image from "next/image";
import { urlFor, type CmsImage } from "@/sanity/lib/image";

type WebinarHeroProps = {
  version?: string;
  data?: {
    hero?: {
      title?: string;
      subtitle?: string;
      description?: string;
      registrationLink?: string;
      poster?: CmsImage;
    };
  };
};

export default function WebinarHero({ data, version = "6.0" }: WebinarHeroProps) {
  const hero = data?.hero;

  return (
    <section className="orion-program-hero relative z-10 overflow-hidden px-6 pb-32 pt-[160px] md:pt-[200px]">
      <div className="absolute left-0 top-0 h-[600px] w-[600px] rounded-full bg-orange-500/10 blur-[180px]" />
      <div className="absolute right-0 top-0 h-[500px] w-[500px] rounded-full bg-amber-500/10 blur-[180px]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* LEFT */}
          <div>
            <p className="mb-4 uppercase tracking-[0.3em] text-orange-400">
              ORION {version} PRESENTS
            </p>

            <h1 className="bg-gradient-to-r from-orange-400 via-amber-300 to-rose-400 bg-clip-text text-5xl font-black text-transparent sm:text-6xl md:text-7xl">
              {hero?.title ?? "Webinar Nasional"}
            </h1>

            {(hero?.subtitle) && (
              <p className="mt-8 text-2xl font-semibold text-white">
                {hero.subtitle}
              </p>
            )}

            <p className="mt-3 max-w-2xl text-lg leading-relaxed text-gray-400">
              {hero?.description ??
                "Mastering Content Writing and Copywriting for Your Digital Career"}
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <ProgramAction href={hero?.registrationLink} className="rounded-full bg-gradient-to-r from-orange-500 to-rose-500 px-8 py-4 font-bold text-white transition hover:scale-105">
                Daftar Sekarang
              </ProgramAction>
            </div>
          </div>

          {/* RIGHT */}
          <div className="orion-poster-column">
            <div className="orion-poster-frame">
                <Image
                  src={
                    hero?.poster?.asset
                      ? urlFor(hero.poster).width(1200).url()
                      : "/images/poster/poster-webinar.webp"
                  }
                  alt={hero?.poster?.alt ?? "Poster Webinar Nasional"}
                  width={1200}
                  height={1500}
                  priority
                  className="orion-poster-image"
                  sizes="(max-width: 1024px) 90vw, 45vw"
                />
            </div>
          </div>
        </div>
      </div>
      <div className="program-campus-landscape" aria-hidden="true" />
    </section>
  );
}