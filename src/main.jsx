import React from 'react'
import { createRoot } from 'react-dom/client'
import './style.css'

function App() {
  return (
    <main className="game-shell">
      <iframe
        className="game-frame"
        src={`${import.meta.env.BASE_URL}game.html`}
        title="Alyssa et Karimou : le jeu"
        allow="fullscreen"
      />
    </main>
  )
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)