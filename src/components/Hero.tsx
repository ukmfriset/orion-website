import { ArrowUpRight, ArrowDown, Sparkles } from "lucide-react";

type HeroProps = { version?: string; taglineLine1?: string; taglineLine2?: string };

export default function Hero({ version = "6.0", taglineLine1 = "Let's Collaborate and", taglineLine2 = "Shine Brighter" }: HeroProps) {
  return (
    <section className="orion-hero orion-campus-hero" aria-labelledby="orion-title">
      <link rel="preload" as="image" href="/images/illustrations/orion-campus.svg" fetchPriority="high" />
      <div className="campus-sky" aria-hidden="true">
        <svg viewBox="0 0 1440 320" preserveAspectRatio="xMidYMid slice" focusable="false">
          {Array.from({ length: 65 }, (_, i) => <circle key={i} cx={(i * 137 + 19) % 1440} cy={(i * 71 + 11) % 320} r={i % 5 === 0 ? 2 : 1} fill="#fff" opacity=".8" />)}
          <g transform="translate(170 110) rotate(-23)"><circle r="34" fill="#d5c7eb"/><path d="M-28 -17Q0 0 29 -12M-32 8Q0 22 31 12" stroke="#b2a1df" strokeWidth="4" fill="none"/><ellipse rx="57" ry="13" fill="none" stroke="#fff4d9" strokeWidth="3"/></g>
          <g transform="translate(1230 91) rotate(-30)"><ellipse rx="75" ry="28" fill="#e9d4f5" opacity=".7"/><ellipse rx="49" ry="15" stroke="#fff4df" strokeWidth="3" fill="none"/><path d="M-75 2Q-10 -48 28 -5T-40 23" stroke="#f5e5ff" strokeWidth="5" fill="none"/><circle r="8" fill="#fff5d7"/></g>
          <g stroke="#fff" strokeWidth="1.5" fill="#fff"><path d="M310 42l42 36 32-19 24 50M1090 48l-40 33 52 27" fill="none"/>{[[310,42],[352,78],[384,59],[408,109],[1090,48],[1050,81],[1102,108]].map(([x,y])=><circle key={x} cx={x} cy={y} r="3"/>)}</g>
          {[[75,60],[260,155],[1155,168],[1360,58]].map(([x,y])=><path key={x} d={`M${x} ${y-9}l2 7 7 2-7 2-2 7-2-7-7-2 7-2Z`} fill="#fff4cf"/>)}
        </svg>
      </div>
      <div className="campus-copy">
        <p className="hero-kicker"><Sparkles size={16} aria-hidden="true" /> Annual Event of UKM-F RISET</p>
        <h1 id="orion-title">ORION <span>{version}</span></h1>
        <h2>{taglineLine1}<br className="campus-tagline-break" /> <strong>{taglineLine2}</strong></h2>
        <p className="hero-description">ORION hadir sebagai ruang kolaborasi, pengembangan kapasitas, dan lahirnya inovasi generasi muda melalui kompetisi, webinar nasional, serta jejaring alumni yang inspiratif.</p>
        <div className="hero-actions">
          <a href="#events" className="orion-btn orion-btn-primary">Explore Program <ArrowUpRight size={19} aria-hidden="true" /></a>
          <a href="#timeline" className="orion-btn orion-btn-outline">Lihat Timeline <ArrowDown size={17} aria-hidden="true" /></a>
        </div>
        <a className="campus-scroll" href="#events" aria-label="Scroll ke program"><span className="campus-mouse" aria-hidden="true"><span /></span><span>Scroll ke bawah</span></a>
      </div>
      <div className="hero-illustration campus-landscape" aria-hidden="true" />
    </section>
  );
}
