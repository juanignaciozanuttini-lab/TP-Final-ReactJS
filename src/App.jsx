import useConversaciones from "./Hooks/useConversaciones.jsx"
import SideBar from './components/sideBar.jsx'
import ChatWindow from './components/ChatWindow.jsx'
import useContactoSeleccionado from "./Hooks/useContactoSeleccionado.jsx"

function App() {
  const { contactoSeleccionado, setContactoSeleccionado } =
    useContactoSeleccionado();

  const { conversaciones, setConversaciones, contactos, setContactos } = useConversaciones();

  function crearContacto(nombre) {
    const nuevoContacto ={
      id: crypto.randomUUID(),
      nombre: nombre,
      estado: Math.random() < 0.5 ? "En linea" : "Desconectado"
    };

    setContactos([...contactos, nuevoContacto]);

    setConversaciones({
      ...conversaciones,
      [nuevoContacto.id] : []
    });
  }

  const seleccionarContacto = (contacto) => {
    setContactoSeleccionado(contacto);
  };

  return (

    <div className={`app ${contactoSeleccionado ? "chat-abierto" : "lista-abierta"}`}>
      <aside className="sidebar">
        <SideBar seleccionarContacto={seleccionarContacto}
        conversaciones={conversaciones}
        contactos ={contactos}
        crearContacto={crearContacto}
        />
      </aside>
      <main className="chat-principal">
        <ChatWindow
          contactoSeleccionado={contactoSeleccionado}
          conversaciones={conversaciones}
          setConversaciones={setConversaciones}
          volverAContactos={() => setContactoSeleccionado(null)}
           />
      </main>
    </div>
  )
}

export default App

