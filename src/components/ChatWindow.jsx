import React from 'react'
import Message from "./Message"
import "../styles/ChatWindow.css"
import ChatItem from "./ChatitemA.jsx"

export default function ChatWindow() {
  return (
    <div>
      <Message
      mensajeWindow= "Hola, ¿Como estas?" />
      <div>
        <h1></h1>
      </div>
    </div>
  )
}