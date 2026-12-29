import React from 'react'
import { useState } from 'react'
import Message from "./Message"
import "../styles/ChatWindow.css"

export default function ChatWindow(props) {
  const [nuevoMensaje, setNuevoMensaje] = useState("");



  function enviarMensaje() {
    if (nuevoMensaje.trim() === "") return;

    const mensaje = {
      id: Date.now(),
      texto: nuevoMensaje,
      emisor: "Juan"
    };


    const idContacto = props.contactoSeleccionado.id;
    setConversaciones({
      ...conversaciones,
      [idContacto]: [
        ...(conversaciones[idContacto] || []),
        mensaje
      ]
    });
    setNuevoMensaje("");
  }
  const [conversaciones, setConversaciones] = useState({
    maria: [
      { id: 1, texto: "Hola, como estas?", emisor: "Maria" },
      { id: 2, texto: "Todo bienn", emisor: "Juan" }
    ],
    matias: [
      { id: 3, texto: "Buenas, Todo bien?", emisor: "Matias" }
    ],
    juan: []


  });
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
            <h1 className="nombre-contacto">{props.contactoSeleccionado.nombre} </h1>
          </div>
          <div
            className="chat-mensajes">
            {(conversaciones[props.contactoSeleccionado.id] || []).map((mensaje) =>
              <Message
                key={mensaje.id}
                mensajeWindow={mensaje.texto}
                emisor={mensaje.emisor} />
            )}
          </div>
          <div className="chat-input-contenedor">
            <input type="text"
              className="chat-input"
              placeholder='Escribi un mensaje...'
              value={nuevoMensaje}
              onChange={(e) => setNuevoMensaje(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  enviarMensaje();
                }
              }} />
            <button
              className="chat-boton-enviar"
              onClick={enviarMensaje} >
              Enviar
            </button>
          </div>
        </>)}
    </div>
  )
}