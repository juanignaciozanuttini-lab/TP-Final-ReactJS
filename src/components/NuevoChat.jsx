import { useState } from 'react'

export default function NuevoChat() {
    const [nombre, setNombre]= useState("");
        
    
    return (
        <div className="nuevo-chat">
            <form>
                <input type="text"
                    placeholder='Nombre del contacto'
                />
                <button type="submit">
                    Crear chat
                </button>
            </form>
        </div>
    )
}

