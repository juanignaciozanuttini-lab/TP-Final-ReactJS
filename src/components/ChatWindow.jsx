import React from 'react'
import Message from "./Message"
import "../styles/ChatWindow.css"
import ChatItem from "./ChatitemA.jsx"

export default function ChatWindow(props) {
  return (
    <div>
      <Message
      mensajeWindow= "Hola, ¿Como estas?" />
      <div>
        <h1>{props.contactoSeleccionado} </h1>
      </div>
    </div>
  )
}