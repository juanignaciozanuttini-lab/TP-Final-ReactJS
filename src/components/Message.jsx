import React from 'react'
import "../styles/Message.css"
import "../bonus/animaciones.css"

export default function Message(props) {
  return (
    <div className={`mensaje-contenedor ${props.emisor === "Yo" ? "mensaje-enviado"
      : "mensaje-recibido"
      }`}>
      <p className="mensaje-window">{props.mensajeWindow} </p>
    </div>
  )
}