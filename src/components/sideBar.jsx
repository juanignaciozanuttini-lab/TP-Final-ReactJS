import { useState } from "react"
import Chatitem from "./ChatitemA.jsx"
import "../styles/sideBar.css"
import Message from "./Message.jsx"
import NuevoChat from "./NuevoChat.jsx"
import ChatList from "./ChatList.jsx"

export default function SideBar(props) {
  const [busqueda, setBusqueda] = useState("");

  const contactosFiltrados = props.contactos.filter((contacto) =>
    contacto.nombre.toLowerCase().includes(busqueda.toLocaleLowerCase()));
  return (
    <div className="sidebar-contenido">
      <input type="text"
        className="buscar-chat"
        placeholder='Search'
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)} />
      <NuevoChat crearContacto={props.crearContacto} />
      <h2 className="title-chats">Chats</h2>
      <div
        className="lista-chats">
        {contactosFiltrados.map((contacto) => (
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
          />
        ))}
      </div>
    </div>
  )
}