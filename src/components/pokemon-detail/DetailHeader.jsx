import TypeBadge from "../ui/TypeBadge";

const TYPE_GLOW_MAP = {
  fire: "from-type-fire/30 to-type-fire/5",
  water: "from-type-water/30 to-type-water/5",
  grass: "from-type-grass/30 to-type-grass/5",
  electric: "from-type-electric/30 to-type-electric/5",
  ice: "from-type-ice/30 to-type-ice/5",
  fighting: "from-type-fighting/30 to-type-fighting/5",
  poison: "from-type-poison/30 to-type-poison/5",
  ground: "from-type-ground/30 to-type-ground/5",
  flying: "from-type-flying/30 to-type-flying/5",
  psychic: "from-type-psychic/30 to-type-psychic/5",
  bug: "from-type-bug/30 to-type-bug/5",
  rock: "from-type-rock/30 to-type-rock/5",
  ghost: "from-type-ghost/30 to-type-ghost/5",
  dragon: "from-type-dragon/30 to-type-dragon/5",
  dark: "from-type-dark/30 to-type-dark/5",
  steel: "from-type-steel/30 to-type-steel/5",
  fairy: "from-type-fairy/30 to-type-fairy/5",
  normal: "from-type-normal/30 to-type-normal/5",
};

export default function DetailHeader({ id, name, imageUrl, types = [] }) {
  const formattedId = String(id).padStart(3, "0");
  const mainType = types[0]?.toLowerCase();
  const glowGradient = TYPE_GLOW_MAP[mainType] || "from-brand/20 to-transparent";

  return (
    <div className="flex flex-col items-center text-center w-full mb-6 relative">
      <span className="font-pixel text-text-muted text-[10px] tracking-widest bg-surface px-3 py-1 rounded-full border border-border mb-3">
        #{formattedId}
      </span>

      <div className="relative w-44 h-44 my-1 flex items-center justify-center group">
        <div className={`absolute inset-2 bg-linear-to-b ${glowGradient} rounded-full blur-2xl transition-all duration-500 group-hover:scale-110`} />
        
        <img
          src={imageUrl}
          alt={name}
          className="max-w-full max-h-full object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-300 relative z-10"
        />
      </div>

      <h2 className="font-display font-extrabold text-3xl text-text-primary capitalize tracking-wide mt-2 mb-3">
        {name}
      </h2>

      <div className="flex items-center justify-center gap-2">
        {types.map((type) => (
          <TypeBadge key={type} type={type} />
        ))}
      </div>
    </div>
  );
}