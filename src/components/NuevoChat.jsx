import { useState } from 'react'

export default function NuevoChat(props) {
    const [nombre, setNombre] = useState("");


    return (
        <div className="nuevo-chat">
            <form>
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

