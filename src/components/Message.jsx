import React from 'react'
import "../styles/Message.css"

export default function Message(props) {
  return (
    <div>
      <p className="mensaje-window">{props.mensajeWindow} </p>
    </div>
  )
}
