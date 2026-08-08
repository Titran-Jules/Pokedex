import TypeBadge from "../ui/TypeBadge";

const TYPE_SELECTED_STYLES = {
  fire: "bg-type-fire/10 border-type-fire",
  water: "bg-type-water/10 border-type-water",
  grass: "bg-type-grass/10 border-type-grass",
  electric: "bg-type-electric/10 border-type-electric",
  ice: "bg-type-ice/10 border-type-ice",
  fighting: "bg-type-fighting/10 border-type-fighting",
  poison: "bg-type-poison/10 border-type-poison",
  ground: "bg-type-ground/10 border-type-ground",
  flying: "bg-type-flying/10 border-type-flying",
  psychic: "bg-type-psychic/10 border-type-psychic",
  bug: "bg-type-bug/10 border-type-bug",
  rock: "bg-type-rock/10 border-type-rock",
  ghost: "bg-type-ghost/10 border-type-ghost",
  dragon: "bg-type-dragon/10 border-type-dragon",
  dark: "bg-type-dark/10 border-type-dark",
  steel: "bg-type-steel/10 border-type-steel",
  fairy: "bg-type-fairy/10 border-type-fairy",
  normal: "bg-type-normal/10 border-type-normal",
};

export default function PokemonCard(props) {
  const { id, imageUrl, name, types = [], isSelected, onClick, index = 0 } = props;

  const formattedId = String(id).padStart(3, "0");
  const mainType = types[0]?.toLowerCase();
  
  const selectedClass = isSelected 
    ? (TYPE_SELECTED_STYLES[mainType] || "bg-brand/10 border-brand")
    : "border-border";

  return (
    <div
      onClick={onClick}
      style={{ animationDelay: `${(index % 12) * 50}ms` }}
      className={`group flex flex-col items-center p-3 hover:bg-surface-hover border rounded-md cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-lg animate-card-reveal ${selectedClass}`}
    >
      <span className="self-start font-pixel text-text-muted text-[10px]">
        #{formattedId}
      </span>

      <div className="w-16 h-16 sm:w-20 sm:h-20 my-3 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
        <img
          src={imageUrl}
          alt={name}
          loading="lazy"
          className="max-w-full max-h-full object-contain drop-shadow-md"
        />
      </div>

      <span className="font-display font-bold text-text-primary text-sm mb-2 capitalize">
        {name}
      </span>

      <div className="flex flex-wrap justify-center gap-1.5 w-full">
        {types.map((type) => (
          <TypeBadge key={type} type={type} />
        ))}
      </div>
    </div>
  );
}