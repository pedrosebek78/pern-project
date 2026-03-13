import { useState, useEffect } from "react";
import { LampIcon }  from "lucide-react";

export default function ThemeToggler() {
    const [dark, setDarkMode] = useState(
        localStorage.getItem('theme') === 'dark'
    )

    useEffect(() => {
        console.log(localStorage.getItem('theme'))
        if(dark) {
            localStorage.setItem('theme', 'dark')
            document.documentElement.classList.add('dark')
        } else {
            document.documentElement.classList.remove('dark')
            localStorage.setItem('theme', 'light')
        }
    }, [dark])

    return (
        <div>
            <LampIcon className=" size-5 hover:opacity-80 transition-opacity duration-500 dark:text-white" 
            onClick={() => {
                setDarkMode(!dark)
            }}/>
        </div>
    )
}