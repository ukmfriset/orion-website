import type { Metadata } from "next";
import { Noto_Sans } from "next/font/google";
import "./globals.css";
import { client } from "@/sanity/lib/client";
import ScrollToTop from "@/components/ScrollToTop";

const notoSans = Noto_Sans({
  subsets: ["latin"],
  variable: "--font-noto-sans",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const settings = await client.fetch(`*[_type == "siteSettings"][0]{
    version,
    taglineLine1,
    taglineLine2
  }`);

  const version = settings?.version ?? "6.0";
  const tagline =
    [settings?.taglineLine1, settings?.taglineLine2]
      .filter(Boolean)
      .join(" ") || "Let's Collaborate and Shine Brighter";

  return {
    title: `ORION ${version}`,
    description: tagline,
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body
        className={`${notoSans.variable} orion-body`}
      >
        {children}
        <ScrollToTop />
      </body>
    </html>
  );
}