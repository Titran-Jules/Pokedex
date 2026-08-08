export default function QuickStats({ height, weight, baseExp, statTotal }) {
  const stats = [
    { label: "HEIGHT", value: `${height || 0} m` },
    { label: "WEIGHT", value: `${weight || 0} kg` },
    { label: "BASE XP", value: baseExp || "-" },
    { label: "TOTAL STAT", value: statTotal || 0, isHighlight: true },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 w-full mb-6">
      {stats.map((item) => (
        <div
          key={item.label}
          className="bg-surface-hover border border-border rounded-(--radius-sm) p-3 flex flex-col justify-between"
        >
          <span className="font-sans font-semibold text-[9px] text-text-muted tracking-wider uppercase">
            {item.label}
          </span>
          <span
            className={`font-display font-bold text-base mt-1 ${
              item.isHighlight ? "text-amber-400" : "text-text-primary"
            }`}
          >
            {item.value}
          </span>
        </div>
      ))}
    </div>
  );
}