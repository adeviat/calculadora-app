import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'  // ← Importa tu App

const container = document.getElementById('root')
const root = createRoot(container)
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)