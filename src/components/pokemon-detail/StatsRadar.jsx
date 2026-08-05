export default function StatsRadar({ stats = {} }) {
  const statKeys = [
    { key: "hp", label: "HP" },
    { key: "attack", label: "ATT" },
    { key: "defense", label: "DÉF" },
    { key: "specialDefense", label: "DÉF.S" },
    { key: "specialAttack", label: "ATT.S" },
    { key: "speed", label: "VIT" },
  ];

  const size = 200;
  const center = size / 2;
  const radius = 65;
  const maxStat = 180;

  const getCoordinates = (index, valueRatio) => {
    const angle = (Math.PI / 3) * index - Math.PI / 2;
    const r = radius * valueRatio;
    const x = center + r * Math.cos(angle);
    const y = center + r * Math.sin(angle);
    return { x, y };
  };

  const dataPoints = statKeys.map((s, i) => {
    const val = stats[s.key] || 0;
    const ratio = Math.min(val / maxStat, 1);
    const { x, y } = getCoordinates(i, ratio);
    return `${x},${y}`;
  }).join(" ");

  const gridLevels = [0.33, 0.66, 1];

  return (
    <div className="relative flex flex-col items-center justify-center w-full my-4">
      <svg width={size} height={size} className="overflow-visible">
        {gridLevels.map((level, idx) => {
          const points = statKeys
            .map((_, i) => {
              const { x, y } = getCoordinates(i, level);
              return `${x},${y}`;
            })
            .join(" ");
          return (
            <polygon
              key={idx}
              points={points}
              className="fill-none stroke-border-strong/60"
              strokeWidth="1"
            />
          );
        })}

        {statKeys.map((_, i) => {
          const { x, y } = getCoordinates(i, 1);
          return (
            <line
              key={i}
              x1={center}
              y1={center}
              x2={x}
              y2={y}
              className="stroke-border-strong/60"
              strokeWidth="1"
            />
          );
        })}

        <polygon
          points={dataPoints}
          className="fill-amber-400/30 stroke-amber-400"
          strokeWidth="2"
        />

        {statKeys.map((s, i) => {
          const val = stats[s.key] || 0;
          const ratio = Math.min(val / maxStat, 1);
          const { x, y } = getCoordinates(i, ratio);
          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r="3"
              className="fill-amber-400 stroke-bg-elevated"
              strokeWidth="1.5"
            />
          );
        })}

        {statKeys.map((s, i) => {
          const { x, y } = getCoordinates(i, 1.25);
          return (
            <text
              key={s.key}
              x={x}
              y={y + 3}
              textAnchor="middle"
              className="text-[9px] font-pixel fill-text-muted"
            >
              {s.label}
            </text>
          );
        })}
      </svg>
    </div>
  );
}