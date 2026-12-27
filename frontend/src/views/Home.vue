<template>
  <h1 class="sr-only">Gienco - Banda Oficial de Música</h1>

  <HeroCarousel />

  <section class="page-container py-16 md:py-24" aria-labelledby="releases">
    <div class="grid items-center gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
      <div>
        <p class="font-display text-xl uppercase tracking-widest text-gold">{{ content.fields.releases_kicker }}</p>
        <h2 id="releases" class="mt-3 text-h1">{{ content.fields.releases_heading }}</h2>
        <p class="mt-5 max-w-prose whitespace-pre-line text-lg text-text-muted">{{ content.fields.releases_body }}</p>
      </div>
      <SpotifyPlayer spotify-id="2SuZxiVemUNCCrzzXZVJg3" type="artist" />
    </div>
  </section>

  <section class="border-t border-white/10" aria-labelledby="events">
    <div class="page-container py-16 md:py-24">
      <h2 id="events" class="text-h1">{{ content.fields.events_heading }}</h2>
      <EventsCalendar class="mt-8" />
    </div>
  </section>
</template>

<script setup>
import HeroCarousel from '../components/HeroCarousel.vue'
import SpotifyPlayer from '../components/SpotifyPlayer.vue'
import EventsCalendar from '../components/EventsCalendar.vue'
import { useContent } from '../composables/useContent'

/**
 * Textos editables desde el panel admin (sección "home").
 * Los valores de aquí se ven mientras carga la API o si falla: mantenerlos
 * iguales a los publicados para que el texto no cambie a la vista.
 */
const content = useContent('home', {
  releases_kicker: 'Nuevo Lanzamiento',
  releases_heading: 'Nuestros Proyectos:',
  releases_body: 'Estamos muy contentos de anunciaros nuestro primer álbum "Manifiesto" el cual YA ESTÁ DISPONIBLE en todas las plataformas.',
  events_heading: 'Próximos Eventos'
})
</script>
