import { ArrowDownLeftFromSquareIcon } from 'lucide-react'

export default function EditBtn({setPanel}) {
    return (
        <button onClick={() => {
            setPanel(prev => !prev)
        }}><ArrowDownLeftFromSquareIcon 
            className='dark:text-white'
        /></button>
    )
}