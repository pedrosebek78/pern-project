import { useState, useEffect, createContext, useContext } from "react"
import { api } from "../services/api"
import ProductCard from "../components/ProductCard";
import UpdateButton from "../components/UpdateButton";
import AddBtn from "../components/AddBtn";

export const GlobalStateContext = createContext();

export default function Products() {

    const [data, setData] = useState([]);
    const [refresh, setRefresh] = useState(false);

    useEffect(() => {
        api.getProducts(setData)
    }, [refresh])

    const productCard = data.map(item => {
        return (
            <ProductCard
                key={item.id}
                product={item}
                setRefresh={setRefresh}
            />
        )
    })

    return (
        <GlobalStateContext.Provider value={{refresh, setRefresh}}>
            <main className='mr-30 mb-10'>
                <div className="flex justify-between">
                    <AddBtn />
                    <UpdateButton/>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
                    <div className="bg-gray-500">hello</div>
                    <div className="grid col-start-2 col-end-7 grid-cols-1 lg:grid-cols-2 xl:grid-cols-2 2xl:grid-cols-3 w-full">
                        {data.map(item => {
                            return <ProductCard
                                key={item.id}
                                product={item}
                            />
                        })}
                    </div>
                </div>
            </main>
        </GlobalStateContext.Provider>
    )
}