<template>
  <!-- El reproductor instala cookies de terceros: solo se carga con permiso (art. 22.2 LSSI). -->
  <iframe
    v-if="consent === 'accepted'"
    title="Reproductor de Spotify oficial de Gienco"
    :src="`https://open.spotify.com/embed/${type}/${spotifyId}?utm_source=generator&theme=0`"
    height="352"
    allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
    loading="lazy"
    class="block w-full rounded-xl"
  ></iframe>

  <div
    v-else
    class="panel flex h-88 flex-col items-center justify-center gap-6 px-6 text-center"
  >
    <AppIcon name="music_note" class="text-5xl text-gold" />
    <p class="max-w-xs text-text-muted">Acepta las cookies para cargar el reproductor de Spotify.</p>
    <div class="flex flex-wrap justify-center gap-3">
      <button type="button" class="btn btn-primary" @click="accept">Aceptar cookies</button>
      <a
        :href="`https://open.spotify.com/${type}/${spotifyId}`"
        class="btn btn-secondary"
        target="_blank"
        rel="noopener noreferrer"
      >
        Abrir en Spotify
      </a>
    </div>
  </div>
</template>

<script setup>
import AppIcon from './AppIcon.vue'
import { useCookieConsent } from '../composables/useCookieConsent'

defineProps({
  spotifyId: { type: String, required: true },
  /** Tipo de contenido de Spotify: artist, album, track o playlist. */
  type: { type: String, required: true }
})

const { consent, accept } = useCookieConsent()
</script>
