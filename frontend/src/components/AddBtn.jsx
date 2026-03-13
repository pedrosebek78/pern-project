import { PlusCircle } from "lucide-react"

export default function AddBtn() {
    return (
        <button className="bg-green-600 flex gap-3 px-5 py-4 m-3 rounded-full"
            onClick={() => { }}>
            <PlusCircle />
            <span className="font-semibold">add</span>
        </button>
    )
}