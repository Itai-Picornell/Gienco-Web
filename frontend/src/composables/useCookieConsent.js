/**
 * @file useCookieConsent.js
 * @description Estado global de consentimiento de cookies de terceros.
 *
 * Las cookies técnicas necesarias no requieren consentimiento. El contenido
 * embebido de terceros (Spotify) sí puede instalar cookies, así que el
 * art. 22.2 de la LSSI exige consentimiento previo: no se carga hasta que el
 * usuario acepta en el banner.
 *
 * El estado es un singleton (definido a nivel de módulo) para que el banner y
 * el reproductor compartan la misma decisión, y se guarda en localStorage con
 * su fecha: pasados 24 meses se vuelve a preguntar, como recomienda la AEPD.
 */
import { ref } from 'vue'

const STORAGE_KEY = 'gienco_cookie_consent'
const MAX_AGE = 730 * 24 * 60 * 60 * 1000

/**
 * Lee la decisión guardada. Devuelve 'accepted', 'rejected' o null.
 * El try/catch cubre el modo privado y las decisiones antiguas, sin fecha: se preguntan otra vez.
 */
function readStored() {
    try {
        const { value, date } = JSON.parse(localStorage.getItem(STORAGE_KEY))
        return ['accepted', 'rejected'].includes(value) && Date.now() - date < MAX_AGE ? value : null
    } catch {
        return null
    }
}

// Singleton: se evalúa una sola vez al importar el módulo.
const consent = ref(readStored())

function persist(value) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ value, date: Date.now() }))
    } catch {
        // Sin persistencia (modo privado / bloqueado): la decisión vale para esta sesión.
    }
}

export function useCookieConsent() {
    const accept = () => {
        consent.value = 'accepted'
        persist('accepted')
    }
    const reject = () => {
        consent.value = 'rejected'
        persist('rejected')
    }
    // Reabre el banner para permitir cambiar la decisión.
    const reset = () => {
        consent.value = null
        try {
            localStorage.removeItem(STORAGE_KEY)
        } catch {
            // no-op
        }
    }

    return { consent, accept, reject, reset }
}
