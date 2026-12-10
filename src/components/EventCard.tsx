import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, BookOpen, Mic, Users } from "lucide-react";

type EventCardProps = { icon: string; category: string; title: string; description: string; color: string; href?: string };

export default function EventCard({ icon, category, title, description, href = "#" }: EventCardProps) {
  const theme = href === "/essay-competition" ? "essay" : href === "/webinar" ? "webinar" : href === "/riset-pulang-kampus" ? "rpk" : "other";
  const art = { essay: { image: "/images/gallery/card-essay.webp", Icon: BookOpen }, webinar: { image: "/images/gallery/card-webinar.webp", Icon: Mic }, rpk: { image: "/images/gallery/card-rpk.webp", Icon: Users }, other: null }[theme];
  return (
    <Link href={href} className={`orion-event-card event-${theme}`}>
      <div className="event-art">
        {art ? <><Image src={art.image} alt="" fill sizes="(min-width: 83rem) 405px, (min-width: 64rem) calc(33.333vw - 2.333rem), calc(100vw - 3rem)" className="object-cover object-center" /><span className="event-icon"><art.Icon size={25} aria-hidden="true" /></span></> : <span className="event-icon" aria-hidden="true">{icon}</span>}
      </div>
      <div className="event-content"><span className="event-category">{category}</span><h3>{title}</h3><p>{description}</p><span className="event-link">Lihat detail <ArrowUpRight size={18} aria-hidden="true" /></span></div>
    </Link>
  );
}
