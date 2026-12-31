import React from 'react'
import Chatitem from "./ChatitemA"

export default function ChatList(props) {
  return (
    <div className="lista-chats">
        {props.contactosFiltrados.map((contacto) => (
          <Chatitem
            key={contacto.id}
            id={contacto.id}
            avatar="avatar wsp REACTJS.avif"
            nombre={contacto.nombre}
            mensaje={
              props.conversaciones[contacto.id]?.at(-1)?.texto ||
              "No hay mensajes"
            }
            seleccionarContacto={props.seleccionarContacto}
            estado={contacto.estado}
          />
        ))}
    </div>
  )
}
