import { typeMeta } from "../../data/pokemon-type-meta";
import TypeIcon from "./TypeIcon";

export default function TypeBadge(type) {
    return (
        <>
            <div className={`bg-type-${type}/15 rounded-2xl border border-type-${type}/20 px-1 py-0.5`}>
                <div>
                    <TypeIcon type={type} style={"w-4 h-4"}/>
                </div>
                <div>
                    <p className={`text-type-${type} text-[10px]`}>{typeMeta[type].label}</p>
                </div>
            </div>
        </>
    )
}