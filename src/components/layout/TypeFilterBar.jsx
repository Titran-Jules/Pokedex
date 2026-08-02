import { pokemonTypes } from '../../data/pokemon-type';
import { typeMeta } from '../../data/pokemon-type-meta';
import TypeIcon from '../ui/TypeIcon';

const INACTIVE_CLASS =
  'bg-surface border-border text-text-secondary hover:bg-surface-hover';
  
export default function TypeFilterBar({ selectedTypes, onToggleType, onReset }) {
  const isAllActive = selectedTypes.length === 0;

  return (
    <div className="flex gap-3 items-center flex-wrap">
      <span className="text-xs font-medium text-text-muted tracking-wide">
        TYPE
      </span>

      <div className="flex gap-2 flex-wrap">
        <button
          type="button"
          onClick={onReset}
          aria-pressed={isAllActive}
          className={`px-3 py-1.5 rounded-xl border text-sm transition-colors ${
            isAllActive
              ? 'bg-brand/15 border-brand text-brand'
              : INACTIVE_CLASS
          }`}
        >
          All
        </button>

        {pokemonTypes.map((type) => {
          const meta = typeMeta[type];
          const isActive = selectedTypes.includes(type);

          return (
            <button
              key={type}
              type="button"
              onClick={() => onToggleType(type)}
              aria-pressed={isActive}
              className={`flex gap-2 items-center px-3 py-1.5 rounded-xl border text-sm transition-colors ${
                isActive ? meta.activeClass : INACTIVE_CLASS
              }`}
            >
              <TypeIcon type={type} className="w-4 h-4" />
              <span>{meta.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}