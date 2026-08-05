import TypeBadge from "../ui/TypeBadge";

export default function PokemonCard(props) {
    const { id, imageUrl, name, types } = props;

    const formattedId = parseInt(id) >= 100 ? id : parseInt(id) >= 10 ? `0${id}` : `00${id}`;

    return (
        <div className="group flex flex-col items-center p-3 bg-surface hover:bg-surface-hover border border-border rounded-md cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
            <span className="self-start font-pixel text-text-muted text-[10px]">
                #{formattedId}
            </span>
            
            <div className="w-16 h-16 sm:w-20 sm:h-20 my-3 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                <img src={imageUrl} alt={name} className="max-w-full max-h-full object-contain drop-shadow-md" />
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