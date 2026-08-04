import TypeBadge from "../ui/TypeBadge";

export default function PokemonCard(props) {
    const {id, imageUrl, name, types} = props;

    return (
        <>
            <div>
                <span>#{parseInt(id) >= 100 ? `${id}` : parseInt(id) >= 10 ? `0${id}` : `00${id}`}</span>
                <div>
                    <img src="imageUrl" alt={name} />
                </div>
                <span>{name}</span>
                <div className="flex flex-wrap">
                    {
                        types.map((type) => {
                            <TypeBadge type={type}/>
                        })
                    }
                </div>
            </div>
        </>
    )
}