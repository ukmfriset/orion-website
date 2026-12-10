import ProgramAction from "@/components/program/ProgramAction";
import Image from "next/image";
import { urlFor, type CmsImage } from "@/sanity/lib/image";

type EssayHeroProps = {
  version?: string;
  data?: {
    hero?: {
      title?: string;
      description?: string;
      registrationLink?: string;
      uploadLink?: string;
      guidebookLink?: string;
      category?: string;
      level?: string;
      theme?: string;
      poster?: CmsImage;
    };
  };
};

export default function EssayHero({ data, version = "6.0" }: EssayHeroProps) {
  const hero = data?.hero;

  return (
    <section className="orion-program-hero relative z-10 overflow-hidden px-6 pb-32 pt-[160px] md:pt-[200px]">
      <div className="absolute left-0 top-0 h-[500px] w-[500px] rounded-full bg-cyan-500/10 blur-[180px]" />
      <div className="absolute right-0 bottom-0 h-[500px] w-[500px] rounded-full bg-indigo-500/10 blur-[180px]" />

      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* LEFT */}
          <div>
            <p className="mb-6 uppercase tracking-[0.4em] text-cyan-400">
              ORION {version} PRESENTS
            </p>

            <h1 className="text-5xl font-black leading-none sm:text-6xl md:text-8xl">
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-500 bg-clip-text text-transparent">
                {hero?.title ?? "National Essay Competition"}
              </span>
            </h1>

            <p className="mt-8 max-w-2xl text-xl text-gray-300">
              {hero?.description ??
                "Gagasan Kritis dan Inovatif untuk Mendukung Pencapaian Sustainable Development Goals (SDGs) 2030."}
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <ProgramAction href={hero?.registrationLink} className="rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 px-8 py-4 font-bold text-white transition hover:scale-105">
                Daftar Sekarang
              </ProgramAction>

              <ProgramAction href={hero?.uploadLink ?? "#"} className="rounded-full border border-white/20 px-8 py-4 transition hover:bg-white/10">
                Upload Karya
              </ProgramAction>

              <ProgramAction href={hero?.guidebookLink ?? "#"} className="rounded-full border border-white/20 px-8 py-4 transition hover:bg-white/10">
                Buku Panduan
              </ProgramAction>
            </div>

            <div className="mt-12 flex flex-wrap gap-8">
              <div>
                <p className="text-sm text-gray-500">Kategori</p>
                <p className="font-semibold text-cyan-400">
                  {hero?.category ?? "SMA & Perguruan Tinggi"}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Tingkat</p>
                <p className="font-semibold text-cyan-400">
                  {hero?.level ?? "Nasional"}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Tema</p>
                <p className="font-semibold text-cyan-400">
                  {hero?.theme ?? "SDGs 2030"}
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div className="orion-poster-column">
            <div className="orion-poster-frame">
                <Image
                  src={
                    hero?.poster?.asset
                      ? urlFor(hero.poster).width(1200).url()
                      : "/images/poster/poster-essay.webp"
                  }
                  alt={hero?.poster?.alt ?? "Poster Essay Competition"}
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