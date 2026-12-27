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
    class="relative isolate flex h-88 flex-col items-center justify-end gap-5 overflow-hidden rounded-xl p-6 text-center"
  >
    <img
      :src="cdnImage(ROUTE_META['/about'].hero).url"
      alt=""
      class="absolute inset-0 -z-10 size-full object-cover object-top"
      loading="lazy"
      fetchpriority="low"
      width="1920"
      height="1283"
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
      <button type="button" class="btn btn-secondary" @click="accept">Aceptar cookies</button>
    </div>
    <p class="max-w-sm text-sm text-neutral-200">Acepta las cookies para cargar aquí el reproductor de Spotify.</p>
  </div>
</template>

<script setup>
import { useCookieConsent } from '../composables/useCookieConsent'
import { ROUTE_META } from '../router/routeMeta'
import { cdnImage } from '../utils/images'

defineProps({
  spotifyId: { type: String, required: true },
  /** Tipo de contenido de Spotify: artist, album, track o playlist. */
  type: { type: String, required: true }
})

const { consent, accept } = useCookieConsent()
</script>
