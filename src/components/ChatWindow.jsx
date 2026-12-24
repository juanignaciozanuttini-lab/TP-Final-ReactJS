import React from 'react'
import Message from "./Message"
import "../styles/ChatWindow.css"
import ChatItem from "./ChatitemA.jsx"

export default function ChatWindow(props) {
  return (      
    <div>     
      <div className="chat-header">
        <h1 className="nombre-contacto">{props.contactoSeleccionado} </h1>
        </div>
    <div
    className="chat-mensajes">
      <Message
      mensajeWindow= "Hola, ¿Como estas?" />
    </div> 
  </div>
  )
}