import React from 'react'
import Message from './Message'

export default function ChatMessages(props) {
    return (
        <div className='chat-mensajes'>
            {(props.conversaciones[props.contactoSeleccionado.id] || []).map((mensaje) => (
                <Message
                    key={mensaje.id}
                    mensajeWindow={mensaje.texto}
                    emisor={mensaje.emisor} />
            ))}
        </div>
    )
}
