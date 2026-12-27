<template>
  <section class="page-container pb-16 md:pb-24" aria-labelledby="carousel-heading">
    <h2 id="carousel-heading" class="text-h1">{{ content.fields.section_heading }}</h2>

    <!-- En móvil se desliza con el dedo; con más ancho se ven todas a la vez, sin nada que mover -->
    <ul
      ref="track"
      class="hide-scrollbar -mx-4 mt-6 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto scroll-smooth px-4 md:mx-0 md:flex-wrap md:overflow-visible md:px-0"
      @scroll.passive="syncPhoto"
    >
      <li v-for="photo in gallery.items" :key="photo.filename" :class="PHOTO">
        <img
          :src="photo.url"
          :alt="filenameToAlt(photo.filename)"
          class="aspect-[4/5] w-full rounded-xl bg-card object-cover md:aspect-auto md:h-full"
          loading="lazy"
          decoding="async"
          width="1920"
          height="1280"
        />
      </li>
    </ul>
    <CarouselBar class="mt-3 md:hidden" :count="gallery.items.length" :current="current" @go="goTo" />
  </section>
</template>

<script setup>
import { ref, useTemplateRef } from 'vue'
import CarouselBar from './CarouselBar.vue'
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

// Con ancho, filas de dos (tableta) o tres (escritorio) con una foto más ancha.
// Las fotos crecen hasta llenar su fila, sean cuantas sean.
const PHOTO = [
  'w-[85%] flex-none snap-start',
  'md:h-64 md:w-auto md:flex-auto md:basis-[35%] md:nth-[6n+1]:basis-[55%] md:nth-[6n]:basis-[55%]',
  'lg:h-80 lg:basis-[24%] lg:nth-[6n+1]:basis-[44%] lg:nth-[6n]:basis-[44%]'
]

const track = useTemplateRef('track')
const current = ref(0)

const photoAt = (index) => track.value.children[index]

function goTo(index) {
  track.value.scrollTo({ left: photoAt(index).offsetLeft - photoAt(0).offsetLeft })
}

function syncPhoto() {
  const { scrollLeft, children } = track.value
  current.value = Math.min(children.length - 1, Math.round(scrollLeft / photoAt(0).offsetWidth))
}
</script>
