import { useContext, useState } from "react"
import DelBtn from "./DelBtn";
import EditBtn from "./EditBtn";
import EditForm from "./EditForm";

export default function ProductCard({ product }) {

    const [isSetPanel, setPanel] = useState(false)

    return (
        <div className="grid grid-rows-2 h-110 w-110">
            <div className="bg-[#F1E9E9] w-full h-full rounded-t-3xl overflow-hidden border-b-0">
                <img src={product.image} className='w-full h-full object-cover' alt="" />
            </div>
            <div className="bg-[#e4e4e4] dark:bg-[#0b0c27] rounded-b-3xl p-7">
                <div className="grid grid-rows-10 w-full h-full">
                    <div className=" h-full w-full border-b-1 row-start-1 row-end-2 flex items-end">
                        <h2 className='font-bold font-mono tracking-wide dark:bg-clip-text dark:text-white'>{product.name}</h2>
                    </div>

                    {!isSetPanel && (
                        <div className="bg-transparent row-start-2 row-end-8 p-3 flex justify-center items-center">
                            <span className='font-mono dark:text-white'>{product.description}</span>
                        </div>

                    )}

                    {isSetPanel && (
                        <EditForm
                            id={product.id}
                            setPanel={setPanel}
                        />

                    )}

                    <div className='h-full w-full row-start-8 row-end-10 flex justify-between border-t-1'>
                        <div className="flex items-end"><span className="font-black font-serif dark:text-white">${product.price}</span></div>
                        <div className="flex items-end gap-2">
                            <EditBtn
                                setPanel={setPanel}
                            />
                            <DelBtn
                                productId={product.id}
                            />
                        </div>

                    </div>
                </div>
            </div>
        </div>
    )
}