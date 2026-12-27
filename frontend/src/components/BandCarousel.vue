<template>
  <section class="page-container pb-16 md:pb-24" aria-labelledby="carousel-heading">
    <div class="flex items-end justify-between gap-4">
      <h2 id="carousel-heading" class="text-h1">{{ content.fields.section_heading }}</h2>
      <div class="flex gap-2">
        <button type="button" class="btn-icon border border-white/25" aria-label="Fotos anteriores" @click="move(-1)">
          <AppIcon name="arrow_back" />
        </button>
        <button type="button" class="btn-icon border border-white/25" aria-label="Fotos siguientes" @click="move(1)">
          <AppIcon name="arrow_forward" />
        </button>
      </div>
    </div>

    <ul
      ref="track"
      class="hide-scrollbar mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth"
      tabindex="0"
      aria-label="Fotos de conciertos"
    >
      <li
        v-for="photo in gallery.items"
        :key="photo.filename"
        class="w-[85%] flex-none snap-start sm:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-2rem)/3)]"
      >
        <img
          :src="photo.url"
          :alt="filenameToAlt(photo.filename)"
          class="aspect-[4/3] w-full rounded-xl bg-card-dark object-cover"
          loading="lazy"
          decoding="async"
          width="1920"
          height="1440"
        />
      </li>
    </ul>
  </section>
</template>

<script setup>
import { useTemplateRef } from 'vue'
import AppIcon from './AppIcon.vue'
import { useContent } from '../composables/useContent'
import { useGallery } from '../composables/useGallery'
import { cdnImage, filenameToAlt } from '../utils/images'

/** Textos y fotos editables desde el panel admin (sección "band"). */
const content = useContent('band', {
  section_heading: 'Conciertos'
})

const gallery = useGallery('band', [
  cdnImage('/images/band/gienco-bajo-guitarra-banda.webp'),
  cdnImage('/images/band/gienco-concierto-colaborativo-banda.webp'),
  cdnImage('/images/band/gienco-concierto-instrumental-banda.webp'),
  cdnImage('/images/band/gienco-guitarrista-banda.webp'),
  cdnImage('/images/band/gienco-making-of-backstage-banda.webp'),
  cdnImage('/images/band/gienco-saludo-banda.webp')
])

const track = useTemplateRef('track')

/** Avanza o retrocede una pantalla de fotos; en los extremos da la vuelta. */
function move(direction) {
  const { scrollLeft, clientWidth, scrollWidth } = track.value
  const max = scrollWidth - clientWidth
  let left = scrollLeft + direction * clientWidth
  if (direction > 0 && scrollLeft >= max - 10) left = 0
  if (direction < 0 && scrollLeft <= 10) left = max
  track.value.scrollTo({ left })
}
</script>
