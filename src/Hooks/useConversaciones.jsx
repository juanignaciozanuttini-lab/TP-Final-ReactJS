import { useState, useEffect } from "react";


export default function useConversaciones() {
    const [conversaciones, setConversaciones] = useState(() => {
        const conversacionesGuardadas = localStorage.getItem("conversaciones");

        if (conversacionesGuardadas) {
            return JSON.parse(conversacionesGuardadas)
        }



        return {
            maria: [
                { id: 1, texto: "Hola, como estas?", emisor: "Maria" },
                { id: 2, texto: "Todo bienn", emisor: "Yo" }],
            matias: [{ id: 3, texto: "Buenas, Todo bien?", emisor: "Matias" }],
            juan: []
        };
    });

    const [contactos, setContactos] = useState (() => {
        const contactosGuardados = localStorage.getItem("contactos");

        if(contactosGuardados){
            return JSON.parse(contactosGuardados).map((contactos) => ({
                ...contactos,
                estado: Math.random() < 0.5 ? "En linea" : "Desconectado"
            }))
    }
    return [
        {id:"juan", nombre: "Juan", estado:"En línea"},
        {id:"matias", nombre: "Matias", estado:"Desconectado"},
        {id:"maria", nombre: "Maria", estado:"En línea"}
    ];
});

    useEffect(() =>{
        localStorage.setItem("conversaciones", JSON.stringify(conversaciones));
        
    },
    [conversaciones]);

    useEffect (() => {
        localStorage.setItem("contactos", JSON.stringify(contactos));
    }, [contactos]);

    return {
        conversaciones,
        setConversaciones,
        contactos,
        setContactos
    };
}