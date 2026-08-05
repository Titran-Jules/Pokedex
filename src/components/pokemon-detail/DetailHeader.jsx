import TypeBadge from "../ui/TypeBadge";

export default function DetailHeader({ id, name, imageUrl, types = [] }) {
  const formattedId = parseInt(id) >= 100 ? id : parseInt(id) >= 10 ? `0${id}` : `00${id}`;

  return (
    <div className="flex flex-col items-center text-center w-full mb-6">
      <span className="font-pixel text-text-muted text-[11px] tracking-widest mb-1">
        #{formattedId}
      </span>

      <div className="relative w-36 h-36 my-2 flex items-center justify-center">
        <div className="absolute inset-0 bg-brand/5 rounded-full blur-xl -z-10" />
        <img
          src={imageUrl}
          alt={name}
          className="max-w-full max-h-full object-contain drop-shadow-xl hover:scale-105 transition-transform duration-300"
        />
      </div>

      <h2 className="font-display font-extrabold text-2xl text-text-primary capitalize tracking-wide mt-2 mb-3">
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