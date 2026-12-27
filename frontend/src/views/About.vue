<template>
  <section class="relative isolate -mt-18 flex min-h-[70svh] items-end" aria-labelledby="about-heading">
    <img
      v-if="gallery.items[0]"
      :src="gallery.items[0].url"
      :alt="filenameToAlt(gallery.items[0].filename)"
      class="absolute inset-0 -z-10 size-full object-cover object-[45%_center]"
      fetchpriority="high"
      width="1920"
      height="1283"
    />
    <div class="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/30 to-black/40" aria-hidden="true"></div>
    <div class="page-container pb-10 pt-32">
      <h1 id="about-heading" class="text-hero">{{ content.fields.intro_heading }}</h1>
    </div>
  </section>

  <section class="page-container py-16 md:py-24" aria-labelledby="history-title">
    <h2 id="history-title" class="text-h1">{{ content.fields.history_heading }}</h2>
    <div class="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-16">
      <p class="max-w-prose whitespace-pre-line text-lg text-neutral-200">{{ content.fields.history_body }}</p>
      <div>
        <blockquote class="font-display text-h2 text-gold">“{{ content.fields.description_quote }}”</blockquote>
        <p class="mt-5 max-w-prose whitespace-pre-line text-lg text-text-muted">{{ content.fields.description_body }}</p>
      </div>
    </div>
  </section>

  <BandCarousel />
</template>

<script setup>
import BandCarousel from '../components/BandCarousel.vue'
import { useContent } from '../composables/useContent'
import { useGallery } from '../composables/useGallery'
import { ROUTE_META } from '../router/routeMeta'
import { cdnImage, filenameToAlt } from '../utils/images'

/** Textos editables desde el panel admin (sección "about"). Los de aquí se ven si la API falla. */
const content = useContent('about', {
  intro_heading: 'Somos Gienco',
  history_heading: 'La Historia',
  history_body: 'La banda se forma en Agosto 2021 cuando Itai (Batería), Elías (Bajo y violín) y Joan (Guitarra y voz) deciden llevar a cabo el proyecto musical...',
  description_quote: 'Rock n\' Roll desde nuestros corazones.',
  description_body: 'Somos un grupo de cuatro jóvenes a los que les apasiona la música... Sobre el escenario ofrecemos un directo muy enérgico y auténtico.'
})

/** Foto principal, editable desde el panel. Si hay varias, sale la primera por orden alfabético. */
const gallery = useGallery('about', [cdnImage(ROUTE_META['/about'].hero)])
</script>
