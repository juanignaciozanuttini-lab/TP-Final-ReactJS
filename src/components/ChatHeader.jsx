import React from 'react'

export default function ChatHeader(props) {
    return (
        <div className="chat-header">
            <h1 className="nombre-contacto">
                {props.contactoSeleccionado.nombre}
            </h1>
        </div>
    )
}
