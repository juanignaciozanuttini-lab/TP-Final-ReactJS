 import React from "react"
import Chatitem from "./ChatitemA.jsx"
import "../styles/sideBar.css"
import Message from "./Message.jsx"

export default function SideBar(props) {
  return (
    <div className="sidebar-contenido">
        <input type="text" className="buscar-chat" placeholder='Search'/>
        <button className="new-chat">+ Nuevo chat</button>
        <h2 className="title-chats">Chats</h2>
        <div
        className="lista-chats">
                <Chatitem 
                id="juan"
                avatar="avatar wsp REACTJS.avif"
                nombre="Juan"
                mensaje={props.conversaciones.juan.at(-1)?.texto || "No hay mensajes"}
                seleccionarContacto={props.seleccionarContacto} />

                <Chatitem 
                id="matias"
                avatar="avatar wsp REACTJS.avif"
                nombre="matias"
                mensaje={props.conversaciones.matias.at(-1)?.texto || "No hay mensajes"}
                seleccionarContacto={props.seleccionarContacto} />

                <Chatitem 
                id="maria"
                avatar="avatar wsp REACTJS.avif"
                nombre="Maria"
                mensaje={props.conversaciones.maria.at(-1)?.texto || "No hay mensajes"}
                seleccionarContacto={props.seleccionarContacto} />                
        </div>
    </div>
    )
}