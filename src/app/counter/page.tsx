"use client"

import {useState} from "react";

export default function CounterPage(){
    const [count,setCount] = useState(0)

    return (
        <>
        <h1>Contador: {count}</h1>
        <button onClick={()=>{setCount(count + 1)}}> + </button>
        <button onClick={()=>{setCount(count - 1)}}> - </button>
        
        </>
    )

}