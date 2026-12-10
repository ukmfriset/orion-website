import type { Metadata } from "next";
import { Noto_Sans } from "next/font/google";
import "./globals.css";
import ScrollToTop from "@/components/ScrollToTop";
import { SITE_URL } from "@/lib/seo";

const notoSans = Noto_Sans({
  subsets: ["latin"],
  variable: "--font-noto-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "ORION – On Birthday RISET Goes On",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={`${notoSans.variable} orion-body`}>
        {children}
        <ScrollToTop />
      </body>
    </html>
  );
}
