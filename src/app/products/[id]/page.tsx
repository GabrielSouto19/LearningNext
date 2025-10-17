"use client"
import { useParams } from "next/navigation"
import { use } from "react"

export default function (){
    const params = useParams()
    const id = params.id 


    return(
        <>
            <h1>Produto {id}</h1>
        </>
    )

}