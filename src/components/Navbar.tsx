"use client";
import { useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";

const menus = [["Tentang", "about"], ["Program", "events"], ["Timeline", "timeline"], ["Juri", "judges"], ["Pembicara", "speakers"], ["Galeri", "gallery"], ["Pemenang", "winners"], ["Sponsor", "sponsors"]];
export default function Navbar({ version = "6.0" }: { version?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="orion-nav">
      <a className="orion-skip" href="#main-content">Lewati navigasi</a>
      <div className="orion-nav-inner">
        <Link className="orion-brand" href="/" aria-label="ORION Beranda"><span aria-hidden="true">✦</span> ORION <small className="orion-edition">{version}</small></Link>
        <nav className="orion-nav-desktop" aria-label="Navigasi utama">{menus.map(([label,id]) => <a key={id} href={`#${id}`}>{label}</a>)}</nav>
        <a className="orion-btn orion-btn-primary orion-nav-cta" href="#events">Lihat program <ArrowUpRight size={16} aria-hidden="true" /></a>
        <button className="orion-menu-toggle" type="button" aria-expanded={open} aria-controls="orion-mobile-menu" aria-label={open ? "Tutup menu" : "Buka menu"} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
      {open && <nav id="orion-mobile-menu" className="orion-nav-mobile" aria-label="Navigasi seluler">{menus.map(([label,id]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>)}</nav>}
    </header>
  );
}
