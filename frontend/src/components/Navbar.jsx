import { ShoppingCart, ShoppingBagIcon } from "lucide-react"
import { useEffect, useState } from "react";
import { Link, useResolvedPath } from "react-router-dom"
import { api } from "../services/api";
import ThemeToggler from "./ThemeToggler";


export default function Navbar() {

    const [products, setProducts] = useState([]);

    useEffect(() => {
        api.getProducts(setProducts)
    }, [])

    const {pathname} = useResolvedPath();
    const isHome = pathname === '/'

    return <div className='backdrop-blur-lg border-b sticky top-0'>
        <div className="max-w-7xl mx-auto">
            <div className="flex justify-between align-center p-0.5 px-4 my-2 min-h-4 max-w-full">
                {/* LOGO */}

                <div className="flex-1 lg:flex-none">
                    <Link to='/' className='hover:opacity-80 transition-opacity'>
                        <div className="flex items-center gap-2">
                            <ShoppingCart className="size-9"/>
                            <span className="font-semibold font-mono tracking-widest
                            text-2xl bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-pink-400
                            ">PEDROSTORE</span>
                        </div>
                    </Link>
                </div>

                {/* ICONS */}


                <div className="flex items-center gap-4">
                        <ThemeToggler />
                    {isHome && (
                         <div className='relative inline-flex w-max gap-3'>
                            <div className="flex">
                                <ShoppingBagIcon className='size-5'/>
                                <div className="bg-green-700 dark:bg-purple-900 rounded-full">
                                    <span className="bg-white bg-clip-text text-transparent m-2 font-bold">{products.length}</span>
                                </div>
                            </div>
                        </div>
                    )}

                </div>

            </div>
        </div>
    </div>
}