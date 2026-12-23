import React from "react"
import Chatitem from "./ChatitemA.jsx"
import "../styles/sideBar.css"

export default function SideBar() {
  return (
    <div className="sidebar-contenido">
        <input type="text" className="buscar-chat" placeholder='Search'/>
        <br />
        <button className="new-chat">+ Nuevo chat</button>
        <h2 className="title-chats">Chats</h2>
        < Chatitem
        avatar="/avatar wsp REACTJS.avif"
        nombre="Juan"
        mensaje="Hola, Como estas?"        
        />
                < Chatitem
        avatar="/avatar wsp REACTJS.avif"
        nombre="Juan"
        mensaje="Hola, Como estas?"        
        />
                < Chatitem
        avatar="/avatar wsp REACTJS.avif"
        nombre="Juan"
        mensaje="Hola, Como estas?" 
        />
    </div>
    )
}
