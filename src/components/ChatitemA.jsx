import React from 'react'
import "../styles/ChatItems.css"

export default function Chatitem(props) {
  return (
    <div className="lista-de-chats"
      onClick={() => props.seleccionarContacto({
        id: props.id,
        nombre: props.nombre
      })}
    >
      <img src={props.avatar} alt="" className="avatar" />
      <div className="info-contact">
        <h1 className="nombre">{props.nombre} </h1>
        <p className="estado-contacto">{props.estado || "Desconectado"}</p>
        <p className="mensaje">{props.mensaje} </p>
      </div>
    </div>
  )
}