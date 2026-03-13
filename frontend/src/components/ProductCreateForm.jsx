import { useState } from "react"
import { api } from "../services/api"


export default function ProductForm() {

    const [name, setName] = useState('');
    const [img, setImg] = useState('');
    const [price, setPrice] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        api.postProduct(name,img, price);
    }

    return (
        <div>
            <form className='bg-orange-400 w-fit p-4 rounded-md flex justify-evenly gap-10' onSubmit={handleSubmit}>
                <input className="bg-amber-600 p-3 font-bold rounded-md"
                    type="text" 
                    placeholder='Name:' 
                    value={name}
                    onChange={(event) => setName(event.target.value)}    
                />
                <input className="bg-amber-600 p-3 font-bold rounded-md"
                    type="text" 
                    placeholder='Image:' 
                    value={img}
                    onChange={(event) => setImg(event.target.value)}    
                />
                <input className="bg-amber-600 p-3 font-bold rounded-md"
                    type="number" 
                    placeholder='Price:' 
                    value={price}
                    onChange={(event) => setPrice(event.target.value)}    
                />
                <button className="bg-amber-600 p-3 rounded-md font-bold hover:opacity-70 transition-opacity duration-500" 
                type='submit'>Submit</button>
            </form>
        </div>
    )
}