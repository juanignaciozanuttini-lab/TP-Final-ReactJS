import React from 'react'

export default function ChatInput(props) {
    return (
        <div className='chat-input-contenedor'>
            <input type="text"
                className="chat-input"
                placeholder='Escribi un mensaje...'
                value={props.nuevoMensaje}
                onChange={(e) => props.setNuevoMensaje(e.target.value)}
                onKeyDown={(e) => {
                    if (e.key === "Enter") {
                        props.enviarMensaje();
                    }
                }} />
            <button
                className="chat-boton-enviar"
                onClick={props.enviarMensaje} >
                Enviar
            </button>
        </div>
    )
}
