import React from "react"
import Chatitem from "./ChatitemA.jsx"
import "../styles/sideBar.css"

export default function SideBar() {
  return (
    <div className="sidebar-contenido">
        <input type="text" className="buscar-chat" placeholder='Search'/>
        <br />
        <br />
        <button>+ Nuevo chat</button>
        <h2>Chats</h2>
        < Chatitem
        avatar="j"
        nombre="Juan"
        mensaje="Hola, Como estas?"        
        />
    </div>
    )
}
