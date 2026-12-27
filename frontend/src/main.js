/**
 * @file main.js
 * @description Punto de entrada principal de la aplicación Vue.js.
 * Se encarga de la inicialización de plugins (Pinia, Router) y del montaje de la
 * aplicación en el DOM.
 */
import './index.css'
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'

const pinia = createPinia()
const app = createApp(App)

// Si hay una versión nueva publicada, los archivos de la anterior ya no existen: recarga.
// Como mucho una vez cada 10 segundos, para no entrar en bucle si falla por otro motivo.
window.addEventListener('vite:preloadError', () => {
  if (Date.now() - Number(sessionStorage.getItem('gienco_reload')) < 10000) return
  sessionStorage.setItem('gienco_reload', Date.now())
  window.location.reload()
})

// --- Montaje de la Aplicación ---
app.use(pinia)  // Inicializa Pinia para gestión de estado global
app.use(router) // Inicializa Vue Router para manejo de rutas
app.mount('#app') // Monta la aplicación en el elemento #app del DOM
