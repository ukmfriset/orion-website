import Image from "next/image";
import {
  FaInstagram,
  FaTiktok,
  FaYoutube,
  FaFacebook,
  FaLinkedin,
  FaWhatsapp,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";

type FooterProps = {
  version?: string;
  taglineLine1?: string;
  taglineLine2?: string;
  copyrightYear?: string;
};

const socialLinks = [
  {
    icon: FaInstagram,
    label: "Instagram UKM-F RISET",
    href: "https://www.instagram.com/ukmfriset",
  },
  {
    icon: FaXTwitter,
    label: "X UKM-F RISET",
    href: "https://www.x.com/ukmfriset",
  },
  {
    icon: FaTiktok,
    label: "TikTok UKM-F RISET",
    href: "https://www.tiktok.com/@ukmfriset",
  },
  {
    icon: FaYoutube,
    label: "YouTube UKM-F RISET",
    href: "https://www.youtube.com/@ukmfriset",
  },
  {
    icon: FaFacebook,
    label: "Facebook UKM-F RISET",
    href: "https://www.facebook.com/ukmfriset",
  },
  {
    icon: FaLinkedin,
    label: "LinkedIn UKM-F RISET",
    href: "https://www.linkedin.com/company/ukmfriset",
  },
];

const programLinks = [
  { label: "Essay Competition", href: "/essay-competition" },
  { label: "Webinar Nasional", href: "/webinar" },
  { label: "Riset Pulang Kampus", href: "/riset-pulang-kampus" },
];

export default function Footer({
  version = "6.0",
  taglineLine1 = "Let's Collaborate and",
  taglineLine2 = "Shine Brighter",
  copyrightYear = "2026",
}: FooterProps) {
  return (
    <footer className="orion-compact-footer">
      <div className="orion-footer-inner">
        <h2 className="sr-only">Informasi dan tautan ORION</h2>
        <div className="orion-footer-grid">
          <div className="orion-footer-brand">
          <a
            href="https://ukmfriset.or.id/"
            className="orion-footer-logo"
            aria-label="Website UKM-F RISET FISIB UTM"
          >
            <Image
              src="/images/sponsors/semangat-berkarya.png"
              alt="Logo UKM-F RISET"
              width={350}
              height={350}
              className="object-contain"
            />
          </a>
          <p>ORION (On Birthday RISET Goes On) merupakan acara tahunan peringatan HUT UKM-F RISET yang mewadahi kolaborasi, inovasi, dan pengembangan potensi generasi muda melalui kegiatan akademik dan nonakademik.</p>
          </div>
          <div className="orion-footer-group">
            <h3>Kontak</h3>
            <a href="https://wa.me/6285161153723" target="_blank" rel="noopener noreferrer">
              <FaWhatsapp aria-hidden="true" /> +62 851-6115-3723
            </a>
            <a href="mailto:halo@ukmfriset.or.id">
              <MdEmail aria-hidden="true" /> halo@ukmfriset.or.id
            </a>
          </div>
          <div className="orion-footer-group">
            <h3>Sekretariat</h3>
            <p>
              Sekretariat Bersama FISIB UTM
              <br />
              Jl. Raya Telang PO BOX 2
              <br />
              Kamal – Bangkalan, Jawa Timur
            </p>
          </div>
          <div className="orion-footer-group orion-footer-programs">
            <h3>Program ORION</h3>
            {programLinks.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </div>
          <div className="orion-footer-group">
            <h3>Media Sosial</h3>
            <div className="orion-footer-social">
              {socialLinks.map(({ icon: Icon, label, href }) => (
                <a key={href} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}>
                  <Icon aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="orion-footer-bottom">
          <p className="orion-footer-tagline">{[taglineLine1, taglineLine2].filter(Boolean).join(" ")}</p>
          <p>© {copyrightYear} ORION {version} • Departemen Komunikasi dan Informasi</p>
        </div>
      </div>
    </footer>
  );
}
