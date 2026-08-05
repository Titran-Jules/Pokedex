export default function StatsBarList({ stats = {} }) {
  const statConfig = [
    { key: "hp", label: "PV", val: stats.hp || 0 },
    { key: "attack", label: "ATT", val: stats.attack || 0 },
    { key: "defense", label: "DÉF", val: stats.defense || 0 },
    { key: "specialAttack", label: "ATT.S", val: stats.specialAttack || 0 },
    { key: "specialDefense", label: "DÉF.S", val: stats.specialDefense || 0 },
    { key: "speed", label: "VIT", val: stats.speed || 0 },
  ];

  const maxStatVal = 180;

  return (
    <div className="w-full space-y-2.5 mt-4">
      {statConfig.map((item) => {
        const percentage = Math.min(Math.round((item.val / maxStatVal) * 100), 100);

        return (
          <div key={item.key} className="flex items-center gap-3 text-xs">
            <span className="w-12 font-pixel text-[9px] text-text-muted uppercase shrink-0">
              {item.label}
            </span>

            <span className="w-7 font-display font-bold text-text-primary text-right shrink-0">
              {item.val}
            </span>

            <div className="flex-1 h-2 bg-surface border border-border/60 rounded-full overflow-hidden">
              <div
                className="h-full bg-amber-400 rounded-full transition-all duration-500"
                style={{ width: `${percentage}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}