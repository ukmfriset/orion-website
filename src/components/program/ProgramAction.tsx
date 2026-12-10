import type { ReactNode } from "react";

import { eventLink } from "@/lib/event-link.mjs";

export default function ProgramAction({ href, children, className = "", unavailable = "Tautan belum tersedia" }: { href?: string | null; children: ReactNode; className?: string; unavailable?: string }) {
  const link = eventLink(href);
  if (!link) return <span className="orion-action-unavailable" aria-disabled="true" title={unavailable}>{children} <small>{unavailable}</small></span>;
  const external = /^https?:\/\//i.test(link);
  return <a href={link} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined} className={className}>{children}</a>;
}
