"use client"

import {useState} from "react"
import { useParams }  from "next/navigation"


export default function ProfilePage(){
    const [text,setText] = useState("")

    const params = useParams()
    const name = params.name

    function mostrarEsconderProfissao(){
        if (text == `Este é o perfil de ${name}`){
            setText("")
        }else{
            setText(`Este é o perfil de ${name}`)
        }

    }


    return (
        <>
            <button onClick={mostrarEsconderProfissao}>Mostrar Perfil</button>
            <h1>{text}</h1>        
        </>
    )
}