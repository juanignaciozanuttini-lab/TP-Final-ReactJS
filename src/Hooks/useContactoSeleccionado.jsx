import React from 'react'
import { useState } from "react";

export default function useContactoSeleccionado() {

    const [contactoSeleccionado, setContactoSeleccionado] = useState(null);

    return {
        contactoSeleccionado, setContactoSeleccionado}
}
