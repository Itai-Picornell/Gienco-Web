<template>
  <!-- La foto se queda detrás mientras carga el reproductor: nunca hay un hueco vacío -->
  <div class="relative isolate flex h-88 flex-col items-center justify-end gap-5 overflow-hidden rounded-xl p-6 text-center">
    <img
      :src="photo"
      alt=""
      class="absolute inset-0 -z-10 size-full object-cover"
      loading="lazy"
      width="900"
      height="580"
    />
    <div class="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/60 to-transparent" aria-hidden="true"></div>

    <!-- La música es la acción principal; aceptar cookies nunca se destaca (guía de la AEPD) -->
    <div class="flex flex-wrap justify-center gap-3">
      <a
        :href="`https://open.spotify.com/${type}/${spotifyId}`"
        class="btn btn-primary"
        target="_blank"
        rel="noopener noreferrer"
      >
        Abrir en Spotify
      </a>
      <button v-if="consent !== 'accepted'" type="button" class="btn btn-secondary" @click="accept">
        Aceptar cookies
      </button>
    </div>
    <p class="max-w-sm text-sm text-neutral-200" role="status">
      {{ consent === 'accepted' ? 'Cargando el reproductor…' : 'Acepta las cookies para cargar aquí el reproductor de Spotify.' }}
    </p>

    <!-- El reproductor instala cookies de terceros: solo se carga con permiso (art. 22.2 LSSI).
         scheme-light: con el tema oscuro heredado, el navegador le pinta un fondo blanco. -->
    <iframe
      v-if="consent === 'accepted'"
      title="Reproductor de Spotify oficial de Gienco"
      :src="`https://open.spotify.com/embed/${type}/${spotifyId}?utm_source=generator&theme=0`"
      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
      loading="lazy"
      class="absolute inset-0 size-full scheme-light transition-opacity duration-500"
      :class="{ 'opacity-0 pointer-events-none': !isLoaded }"
      @load="isLoaded = true"
    ></iframe>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import photo from '../assets/photos/banda-escenario.webp'
import { useCookieConsent } from '../composables/useCookieConsent'

defineProps({
  spotifyId: { type: String, required: true },
  /** Tipo de contenido de Spotify: artist, album, track o playlist. */
  type: { type: String, required: true }
})

const { consent, accept } = useCookieConsent()
const isLoaded = ref(false)

// Si se retira el permiso y se vuelve a dar, el reproductor se carga de nuevo.
watch(consent, () => { isLoaded.value = false })
</script>
