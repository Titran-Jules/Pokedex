import { typeMeta } from "../../data/pokemon-type-meta";
import TypeIcon from "./TypeIcon";

export default function TypeBadge({ type }) {
    return (
        <div className={`flex items-center gap-1.5 bg-type-${type}/15 border border-type-${type} px-2 py-1 rounded-full`}>
            <div className="flex items-center justify-center">
                <TypeIcon type={type} style="w-4 h-4 p-0.5" />
            </div>
            
            <span className={`text-type-${type} font-sans font-semibold text-[9px] uppercase tracking-wider`}>
                {typeMeta[type]?.label || type}
            </span>
        </div>
    );
}