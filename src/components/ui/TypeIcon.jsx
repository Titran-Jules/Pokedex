export default function TypeIcon({ type }) {
    return (
        <img src={`/icons/${type}.svg`} alt={`Type: ${type}`} className={type}/>
    )
}