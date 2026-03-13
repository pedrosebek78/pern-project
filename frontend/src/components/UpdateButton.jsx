import { CornerDownLeftIcon } from "lucide-react";
import { useContext } from "react";
import { GlobalStateContext } from "../pages/Products";

export default function UpdateButton() {

    const {setRefresh} = useContext(GlobalStateContext); 

    return (
        <button onClick={() => {setRefresh(prev => !prev)}}>
            <CornerDownLeftIcon
                className="dark:text-white"
            />
        </button>
    )
}