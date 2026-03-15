export default function StatsGrid({ lifespan, size, origin }) {
  const stats = [
    { label: 'LIFESPAN', value: lifespan },
    { label: 'SIZE', value: size },
    { label: 'ORIGIN', value: origin }
  ];

  return (
    <div className="grid grid-cols-3 gap-2 mb-5">
      {stats.map(({ label, value }) => (
        <div key={label} className="bg-paw-bg-secondary dark:bg-paw-dark-bg-secondary rounded-lg p-3">
          <div className="text-[10px] text-paw-text-tertiary dark:text-paw-dark-text-tertiary font-bold tracking-wider mb-0.5">
            {label}
          </div>
          <div className="text-[13px] font-semibold text-paw-text-primary dark:text-paw-dark-text-primary">{value}</div>
        </div>
      ))}
    </div>
  );
}
