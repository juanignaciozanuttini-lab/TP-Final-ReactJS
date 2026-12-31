import React from 'react'

export default function BusquedaChats(props) {
  return (
    <input type="text"
    className='buscar-chat'
    placeholder='Search'
    value={props.busqueda}
    onChange={(e) => props.setBusqueda(e.target.value)} />
  )
}
