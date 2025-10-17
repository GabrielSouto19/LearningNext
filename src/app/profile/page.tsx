"use client"

import {useState} from "react"

export default function ProfilePage(){
    const [text,setText] = useState("")

    function mostrarEsconderProfissao(){
        if (text == "Meu nome é Gabriel, sou Desenvolvedor"){
            setText("")
        }else{
            setText("Meu nome é Gabriel, sou Desenvolvedor")
        }

    }


    return (
        <>
            <button onClick={mostrarEsconderProfissao}>Mostrar Perfil</button>
            <h1>{text}</h1>        
        </>
    )
}