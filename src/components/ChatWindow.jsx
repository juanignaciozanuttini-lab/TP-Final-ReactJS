import React from 'react'
import { useState } from 'react'
import "../styles/ChatWindow.css"
import ChatMessages from './ChatMessages'
import ChatInput from './ChatInput'
import ChatHeader from './ChatHeader'
import ChatEmptyState from './ChatEmptyState.jsx'

export default function ChatWindow(props) {
  const [nuevoMensaje, setNuevoMensaje] = useState("");

  const respuestas = [
    "Hola, Como estas?",
    "JAJAJAJA mall",
    "Todo bien gracias a dios",
    "Ustedes que hacen?",
    "De unaa",
    "Buen dale, despues hablamos",
    "Nooo, mortall",
    "Postaaa?"

  ]

  function enviarMensaje() {
    if (nuevoMensaje.trim() === "") return;

    const mensaje = {
      id: Date.now(),
      texto: nuevoMensaje,
      emisor: "Yo"
    };


    const idContacto = props.contactoSeleccionado.id;
    props.setConversaciones({
      ...props.conversaciones,
      [idContacto]: [
        ...(props.conversaciones[idContacto] || []),
        mensaje
      ]
    });
    const nombre = props.contactoSeleccionado.nombre;
    setNuevoMensaje("");

    const respuestaAleatoria = respuestas[
      Math.floor(Math.random() * respuestas.length)
    ];
    setTimeout(() => {
      const respuesta = {
        id: Date.now(),
        texto: respuestaAleatoria,
        emisor: nombre
      };
      console.log("Emisor de respuesta:", props.contactoSeleccionado.nombre);

      props.setConversaciones((conversacionesActuales) => ({
        ...conversacionesActuales,
        [idContacto]: [
          ...(conversacionesActuales[idContacto] || []),
          respuesta
        ]
      }));
    }, 1500);
  };
  return (
    <div className="chat-window-contenido">
      {!props.contactoSeleccionado ? (
        <ChatEmptyState/>
      ) : (
        <>
        <ChatHeader
        contactoSeleccionado={props.contactoSeleccionado}
        volverAContactos={props.volverAContactos} />

          <ChatMessages
            conversaciones={props.conversaciones}
            contactoSeleccionado={props.contactoSeleccionado}
          />

          <ChatInput
            nuevoMensaje={nuevoMensaje}
            setNuevoMensaje={setNuevoMensaje}
            enviarMensaje={enviarMensaje}
          />
        </>
      )}
      </div>
  )
}