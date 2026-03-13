import { api } from "../services/api"
import { TrashIcon } from "lucide-react"
import { useContext } from "react"
import { GlobalStateContext } from "../pages/Products"

export default function DelBtn({ productId }) {

    const {setRefresh} = useContext(GlobalStateContext);

    return (
        <button onClick={() => {
            api.deleteProduct(productId)
            setRefresh(prev => !prev)
        }}><TrashIcon 
            className="dark:text-white"
        /></button>
    )
}