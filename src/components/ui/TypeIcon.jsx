export default function TypeIcon({ type, style }) {
    const typeClass = type + " " + style;
    return (
        <img src={`/icons/${type}.svg`} alt={`Type: ${type}`} className={typeClass}/>
    )
}