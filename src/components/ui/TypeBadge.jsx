import { typeMeta } from "../../data/pokemon-type-meta";
import TypeIcon from "./TypeIcon";

export default function TypeBadge({ type }) {
    return (
        <div className={`flex items-center gap-1.5 bg-type-${type}/15 border border-type-${type}/30 px-2 py-1 rounded-full`}>
            <div className="flex items-center justify-center">
                <TypeIcon type={type} style="w-3.5 h-3.5" />
            </div>
            
            <span className={`text-type-${type} font-sans font-semibold text-[9px] uppercase tracking-wider`}>
                {typeMeta[type]?.label || type}
            </span>
        </div>
    );
}