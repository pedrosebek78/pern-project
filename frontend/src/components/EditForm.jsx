import { api } from "../services/api"
import { useContext, useState } from "react"
import { GlobalStateContext } from "../pages/Products"

export default function EditForm({ id, setPanel }) {

    const [name, setName] = useState('')
    const [img, setImg] = useState('')
    const [price, setPrice] = useState('')
    const [description, setDescription] = useState('')
    const { setRefresh } = useContext(GlobalStateContext)

    return (
        <div className="bg-yellow-200 row-start-2 row-end-8">
            <form className='grid grid-cols-2 grid-rows-8 h-full w-full gap-1 p-1' onSubmit={(event) => {
                event.preventDefault();
                api.editProduct(id, name, img, description, price)
                setPanel(prev => !prev)
                setRefresh(prev => !prev)
            }}>
                <input type="text" placeholder="Name:" onChange={(event) => {setName(event.target.value)}}
                className='col-start-1 col-end-2 row-start-1 row-end-4 w-full bg-yellow-500 p-3'/>
                <input type="text" placeholder="Image:" onChange={(event) => {setImg(event.target.value)}}
                className="bg-yellow-500 col-start-1 row-start-5 row-end-8 p-3 w-full p-3"/>
                <input type="text" placeholder="Description:" onChange={(event) => {setDescription(event.target.value)}}
                className="bg-yellow-500 col-start-2 row-start-1 row-end-4 w-full p-3"/>
                <input type="text" placeholder="Price:" onChange={(event) => {setPrice(event.target.value)}}
                className="bg-yellow-500 col-start-2 row-start-5 row-end-8 w-full p-3"/>
                <button className='bg-green-400 rounded-full row-start-9 col-start-1 col-end-3' type="submit">Submit</button>
            </form>
        </div>
    )
}