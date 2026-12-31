import React from 'react'
import { useState } from 'react'
import Message from "./Message"
import "../styles/ChatWindow.css"
import ChatMessages from './ChatMessages'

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
      Math.floor(Math.random()* respuestas.length)
    ];
    setTimeout(() => {
      const respuesta = {
        id:Date.now(),
        texto: respuestaAleatoria,
        emisor: nombre
      };
      console.log("Emisor de respuesta:", props.contactoSeleccionado.nombre);

      props.setConversaciones((conversacionesActuales)=> ({
        ...conversacionesActuales,
        [idContacto] : [
          ...(conversacionesActuales[idContacto] || []),
          respuesta
        ]
      }));
    }, 1500);
};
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
            {(props.conversaciones[props.contactoSeleccionado.id] || []).map((mensaje) =>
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