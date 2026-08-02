import { pokemonTypes } from '../../data/pokemon-type.js';
import TypeIcon from '../ui/TypeIcon.jsx';

export default function TypeFilterBar() {
    return (
        <>
            <div className='flex gap-3 items-center'>
                <div>
                    <h1 className='text-text-muted'>TYPE</h1>
                </div>
                <div className='flex gap-4'>
                    {pokemonTypes.map((type) => (
                        <div key={type} className='flex gap-2 items-center border-[0.5px] border-gray-400 rounded-xl p-1 bg-gray-200'>
                            <TypeIcon type={type} style={"w-4 h-4 p-1"}/>
                            <span className='text-text-secondary'>{type}</span>
                        </div>
                    ))}
                </div>

            </div>
        </>
    )
}