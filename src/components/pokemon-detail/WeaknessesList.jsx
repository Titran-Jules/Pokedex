import TypeBadge from "../ui/TypeBadge";

export default function WeaknessesList({ weaknesses = [] }) {
  if (!weaknesses.length) return null;

  return (
    <div className="w-full mt-6">
      <span className="font-pixel text-[9px] text-text-muted tracking-wider uppercase block mb-2.5">
        WEAKNESSES
      </span>

      <div className="flex flex-wrap gap-1.5">
        {weaknesses.map((type) => (
          <TypeBadge key={type} type={type} />
        ))}
      </div>
    </div>
  );
}