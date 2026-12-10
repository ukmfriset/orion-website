"use client";
import { useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { eventLink } from "@/lib/event-link.mjs";

type ProgramNavbarProps = { theme: "essay" | "webinar" | "rpk"; version?: string; ctaLink?: string };
const programs = [{ key: "essay", label: "Essay Competition", href: "/essay-competition" }, { key: "webinar", label: "Webinar Nasional", href: "/webinar" }, { key: "rpk", label: "Riset Pulang Kampus", href: "/riset-pulang-kampus" }] as const;

export default function ProgramNavbar({ theme, version = "6.0", ctaLink }: ProgramNavbarProps) {
  const [open, setOpen] = useState(false);
  const registration = eventLink(ctaLink);
  const external = /^https?:\/\//i.test(registration ?? "");
  const label = "Daftar Sekarang";
  return <header className={`orion-nav orion-program-header orion-${theme}`}>
    <a className="orion-skip" href="#main-content">Lewati navigasi</a>
    <div className="orion-nav-inner">
      <Link className="orion-brand" href="/"><span aria-hidden="true">✦</span> ORION <small className="orion-edition">{version}</small></Link>
      <nav className="orion-nav-desktop" aria-label="Navigasi program"><Link href="/">Beranda</Link>{programs.map(p => <Link key={p.key} href={p.href} aria-current={theme === p.key ? "page" : undefined}>{p.label}</Link>)}</nav>
      {registration ? <a className="orion-btn orion-btn-primary orion-nav-cta" href={registration} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}>{label}<ArrowUpRight size={16} aria-hidden="true" /></a> : <button type="button" disabled title="Tautan pendaftaran belum tersedia" className="orion-btn orion-btn-primary orion-nav-cta orion-registration-disabled">{label}</button>}
      <button className="orion-menu-toggle" type="button" aria-expanded={open} aria-controls="program-mobile-menu" aria-label={open ? "Tutup menu" : "Buka menu"} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    </div>
    {open && <nav id="program-mobile-menu" className="orion-nav-mobile" aria-label="Navigasi program seluler"><Link href="/" onClick={() => setOpen(false)}>Beranda</Link>{programs.map(p => <Link key={p.key} href={p.href} aria-current={theme === p.key ? "page" : undefined} onClick={() => setOpen(false)}>{p.label}</Link>)}{registration ? <a href={registration} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined} onClick={() => setOpen(false)}>{label}</a> : <button type="button" disabled className="orion-btn orion-btn-primary orion-registration-disabled" title="Tautan pendaftaran belum tersedia">{label}</button>}</nav>}
  </header>;
}
