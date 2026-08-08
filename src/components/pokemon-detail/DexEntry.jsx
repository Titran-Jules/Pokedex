export default function DexEntry({ description }) {
  if (!description) return null;

  return (
    <div className="w-full bg-surface-hover border border-border/80 rounded-(--radius-sm) p-3.5 mb-5 relative">
      <span className="font-pixel text-[9px] text-amber-500 tracking-wider uppercase block mb-1">
        DEX
      </span>
      <p className="font-sans italic text-xs text-text-secondary leading-relaxed">
        "{description}"
      </p>
    </div>
  );
}