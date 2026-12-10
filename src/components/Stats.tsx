type Stat = {
  value: string;
  label: string;
};

type StatsProps = {
  statList?: Stat[];
};

const defaultStats: Stat[] = [
  { value: "6+", label: "Tahun ORION" },
  { value: "1000+", label: "Peserta" },
  { value: "34", label: "Provinsi" },
  { value: "3", label: "Main Events" },
];

export default function Stats({ statList = defaultStats }: StatsProps) {
  return (
    <section className="orion-stats relative px-6 py-12" aria-label="Statistik ORION">
      {/* Statistik dari data website */}
      <div className="orion-stats-inner">
        {statList.map(stat => <div className="orion-stat" key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></div>)}
      </div>
    </section>
  );
}
