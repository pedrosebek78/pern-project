import { useState } from "react";

export default function Button() {
    let [count, setCount] = useState(true);
    function handleClick() {
        setCount(!count)
        console.log(count)
    }
    return (
        <button className="bob" onClick={handleClick}>Click me!</button>
    )
}