import { useState } from 'react'
import "../styles/NuevoChat.css"

export default function NuevoChat(props) {
    const [nombre, setNombre] = useState("");

    function crearChat(event) {
        event.preventDefault();
        if (nombre.trim() === "") return;

        props.crearContacto(nombre.trim());
        setNombre("");
    }
    return (
        <div className="nuevo-chat">
            <form
            onSubmit={crearChat}>
                <input type="text"
                    placeholder='Nombre del contacto'
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                />
                <button type="submit">
                    Crear chat
                </button>
            </form>
        </div>
    )
}

