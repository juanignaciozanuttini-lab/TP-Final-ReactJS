import { useState } from "react";


export default function useConversaciones() {
    const [conversaciones, setConversaciones] = useState({
        maria: [
            { id: 1, texto: "Hola, como estas?", emisor: "Maria" },
            { id: 2, texto: "Todo bienn", emisor: "Juan" }
        ],
        matias: [
            { id: 3, texto: "Buenas, Todo bien?", emisor: "Matias" }
        ],
        juan: []
    });
    return {conversaciones,setConversaciones};
}
    return (
        <></>
    )

