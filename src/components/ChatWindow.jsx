import React from 'react'
import Message from "./Message"
import "../styles/ChatWindow.css"
import ChatItem from "./ChatitemA.jsx"

export default function ChatWindow(props) {
  return (  
    <div> 
      {!props.contactoSeleccionado ?(
        <div class="sin-chat">
          <h2>No hay ningún chat seleccionado</h2>
          <p>Selecciona un contacto o crea uno nuevo</p>
        </div>
      ) : (
          <>
      <div className="chat-header">
        <h1 className="nombre-contacto">{props.contactoSeleccionado} </h1>
        </div>
    <div
    className="chat-mensajes">
      <Message
      mensajeWindow= "Hola, ¿Como estas?" />
    </div> 
  </>)}
  </div>
  )
}