import { useState } from 'react'
import SideBar from './components/sideBar'

function App() {
  return (
    <div className="app">
      <aside className="sidebar">
        <SideBar/>
      </aside>
      <main className="chat-principal">
      </main>
    </div>
  )
}

export default App