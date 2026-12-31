import { useState } from "react"
import "../styles/sideBar.css"
import NuevoChat from "./NuevoChat.jsx"
import ChatList from "./ChatList.jsx"
import BusquedaChats from "../bonus/busquedaChats.jsx"

export default function SideBar(props) {
  const [busqueda, setBusqueda] = useState("");

  const contactosFiltrados = props.contactos.filter((contacto) =>
    contacto.nombre.toLowerCase().includes(busqueda.toLocaleLowerCase()));
  return (
    <div className="sidebar-contenido">
      <BusquedaChats
        busqueda={busqueda}
        setBusqueda={setBusqueda}
      />
      <NuevoChat crearContacto={props.crearContacto} />
      <h2 className="title-chats">Chats</h2>
      <ChatList
        contactosFiltrados={contactosFiltrados}
        conversaciones={props.conversaciones}
        seleccionarContacto={props.seleccionarContacto}
      />
    </div>
  )
}