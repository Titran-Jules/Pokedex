export default function AbilitiesList({ abilities = [] }) {
  if (!abilities.length) return null;

  return (
    <div className="w-full mt-6">
      <span className="font-pixel text-[9px] text-text-muted tracking-wider uppercase block mb-2.5">
        CAPACITIES
      </span>

      <div className="flex flex-wrap gap-2">
        {abilities.map((ability, index) => (
          <span
            key={index}
            className="px-3 py-1 bg-surface border border-border hover:border-border-strong rounded-full text-xs font-sans text-text-secondary capitalize transition-colors"
          >
            {ability}
          </span>
        ))}
      </div>
    </div>
  );
}