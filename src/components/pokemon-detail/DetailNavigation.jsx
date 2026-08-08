import { ChevronLeft, ChevronRight } from "lucide-react";

export default function DetailNavigation({ onPrev, onNext, hasPrev = true, hasNext = true }) {
  return (
    <div className="flex items-center justify-between w-full mb-6 pb-2 border-b border-border">
      <button
        type="button"
        onClick={onPrev}
        disabled={!hasPrev}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-text-secondary bg-surface hover:bg-surface-hover hover:text-text-primary disabled:opacity-30 disabled:cursor-not-allowed border border-border transition-all cursor-pointer"
      >
        <ChevronLeft className="w-4 h-4" />
        <span>Prev</span>
      </button>

      <span className="font-pixel text-[9px] text-text-muted tracking-widest uppercase">
        Dex Laptop
      </span>

      <button
        type="button"
        onClick={onNext}
        disabled={!hasNext}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-text-secondary bg-surface hover:bg-surface-hover hover:text-text-primary disabled:opacity-30 disabled:cursor-not-allowed border border-border transition-all cursor-pointer"
      >
        <span>Next</span>
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
}