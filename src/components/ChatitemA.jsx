import React from 'react'

export default function Chatitem(props) {
  return (
    <div className="lista-de-chats">
        <img src={props.avatar} alt="" />
        <h1 className="nombre">{props.nombre} </h1>
        <p className="mensaje">{props.mensaje} </p>
    </div>
  )
}

