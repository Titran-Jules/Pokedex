import { pokemonTypes } from '../../data/pokemon-type';
import { typeMeta } from '../../data/pokemon-type-meta';
import TypeIcon from '../ui/TypeIcon';

const INACTIVE_CLASS =
  'bg-surface border-border text-text-secondary hover:bg-surface-hover hover:text-text-primary';

export default function TypeFilterBar({ selectedTypes = [], onToggleType, onReset }) {
  const isAllActive = selectedTypes.length === 0;

  return (
    <div className="flex items-center gap-3 py-3 px-4 md:px-8 overflow-x-auto no-scrollbar border-b border-border/50 bg-bg/50 backdrop-blur-sm sticky top-15 z-40">
      <span className="text-[10px] font-pixel text-text-muted uppercase tracking-wider shrink-0">
        TYPE
      </span>

      <div className="flex items-center gap-2 flex-wrap">
        <button
          type="button"
          onClick={onReset}
          aria-pressed={isAllActive}
          className={`px-3.5 py-1.5 rounded-full border text-xs font-semibold transition-all duration-200 ${
            isAllActive
              ? 'bg-brand/15 border-brand text-brand shadow-sm shadow-brand/10'
              : INACTIVE_CLASS
          }`}
        >
          All
        </button>

        {pokemonTypes.map((type) => {
          const meta = typeMeta[type] || { label: type };
          const isActive = selectedTypes.includes(type);

          return (
            <button
              key={type}
              type="button"
              onClick={() => onToggleType(type)}
              aria-pressed={isActive}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-medium transition-all duration-200 capitalize ${
                isActive
                  ? `bg-type-${type}/20 border-type-${type} text-type-${type} shadow-sm`
                  : INACTIVE_CLASS
              }`}
            >
              <TypeIcon type={type} style="w-4 h-4 p-0.5" />
              <span>{meta.label || type}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}