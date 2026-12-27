import React from 'react'
import { useState } from 'react'
import Message from "./Message"
import "../styles/ChatWindow.css"

export default function ChatWindow(props) {
  return (
    <div className="chat-window-contenido">
      {!props.contactoSeleccionado ? (
        <div className="sin-chat">
          <h2 className="titulo-sin-chat">No hay ningún chat seleccionado</h2>
          <p className="descripcion-sin-chat">Selecciona un contacto o crea uno nuevo</p>
        </div>
      ) : (
        <>
          <div className="chat-header">
            <h1 className="nombre-contacto">{props.contactoSeleccionado} </h1>
          </div>
          <div
            className="chat-mensajes">
            <Message
              mensajeWindow="Hola, ¿Como estas?" />
          </div>
        </>)}
    </div>
  )
}