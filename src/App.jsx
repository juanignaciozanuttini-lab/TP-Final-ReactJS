import { useState } from 'react'
import SideBar from './components/sideBar.jsx'
import ChatWindow from './components/ChatWindow.jsx'

function App() {
    const [contactoSeleccionado, setContactoSeleccionado] = useState(null);

  const seleccionarContacto = (contacto) => {
  setContactoSeleccionado(contacto);
};
  return (

    <div className="app">
      <aside className="sidebar">
        <SideBar/>
      </aside>
      <main className="chat-principal">
        <ChatWindow/>
      </main>
    </div>
  )
}

export default App