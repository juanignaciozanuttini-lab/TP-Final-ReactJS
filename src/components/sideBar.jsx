 import React from "react"
import Chatitem from "./ChatitemA.jsx"
import "../styles/sideBar.css"
import Message from "./Message.jsx"

export default function SideBar(props) {
  return (
    <div className="sidebar-contenido">
        <input type="text" className="buscar-chat" placeholder='Search'/>
        <button className="new-chat">+ Nuevo chat</button>
        <h2 className="title-chats">Chats</h2>
        <div
        className="lista-chats">
                < Chatitem
        avatar="/avatar wsp REACTJS.avif"
        nombre="Juan"
        mensaje="Hola, Como estas?"
        seleccionarContacto={props.seleccionarContacto}  
        />
                < Chatitem
        avatar="/avatar wsp REACTJS.avif"
        nombre="Maria"
        mensaje="Hola, Como estas?"
        seleccionarContacto={props.seleccionarContacto}        
        />
                < Chatitem
        avatar="/avatar wsp REACTJS.avif"
        nombre="Matías"
        mensaje="Hola, Como estas?"
        seleccionarContacto={props.seleccionarContacto}
        />
                        < Chatitem
        avatar="/avatar wsp REACTJS.avif"
        nombre="Juan"
        mensaje="Hola, Como estas?"
        seleccionarContacto={props.seleccionarContacto}  
        />
                < Chatitem
        avatar="/avatar wsp REACTJS.avif"
        nombre="Maria"
        mensaje="Hola, Como estas?"
        seleccionarContacto={props.seleccionarContacto}        
        />
                < Chatitem
        avatar="/avatar wsp REACTJS.avif"
        nombre="Matías"
        mensaje="Hola, Como estas?"
        seleccionarContacto={props.seleccionarContacto}
        />                < Chatitem
        avatar="/avatar wsp REACTJS.avif"
        nombre="Juan"
        mensaje="Hola, Como estas?"
        seleccionarContacto={props.seleccionarContacto}  
        />
                < Chatitem
        avatar="/avatar wsp REACTJS.avif"
        nombre="Maria"
        mensaje="Hola, Como estas?"
        seleccionarContacto={props.seleccionarContacto}        
        />
                < Chatitem
        avatar="/avatar wsp REACTJS.avif"
        nombre="Matías"
        mensaje="Hola, Como estas?"
        seleccionarContacto={props.seleccionarContacto}
        />                < Chatitem
        avatar="/avatar wsp REACTJS.avif"
        nombre="Juan"
        mensaje="Hola, Como estas?"
        seleccionarContacto={props.seleccionarContacto}  
        />
                < Chatitem
        avatar="/avatar wsp REACTJS.avif"
        nombre="Maria"
        mensaje="Hola, Como estas?"
        seleccionarContacto={props.seleccionarContacto}        
        />
                < Chatitem
        avatar="/avatar wsp REACTJS.avif"
        nombre="Matías"
        mensaje="Hola, Como estas?"
        seleccionarContacto={props.seleccionarContacto}
        />                < Chatitem
        avatar="/avatar wsp REACTJS.avif"
        nombre="Juan"
        mensaje="Hola, Como estas?"
        seleccionarContacto={props.seleccionarContacto}  
        />
                < Chatitem
        avatar="/avatar wsp REACTJS.avif"
        nombre="Maria"
        mensaje="Hola, Como estas?"
        seleccionarContacto={props.seleccionarContacto}        
        />
                < Chatitem
        avatar="/avatar wsp REACTJS.avif"
        nombre="Matías"
        mensaje="Hola, Como estas?"
        seleccionarContacto={props.seleccionarContacto}
        />
        </div>
    </div>
    )
}