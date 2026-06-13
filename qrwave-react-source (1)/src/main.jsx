import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { updatePopupLayout } from './popupViewport.js'

updatePopupLayout()
window.addEventListener('resize', updatePopupLayout)

const rootEl = document.getElementById('root')

ReactDOM.createRoot(rootEl).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)

requestAnimationFrame(() => {
  updatePopupLayout()
  setTimeout(updatePopupLayout, 100)
  setTimeout(updatePopupLayout, 400)
  if (rootEl && typeof ResizeObserver !== 'undefined') {
    new ResizeObserver(() => updatePopupLayout()).observe(rootEl)
  }
})
