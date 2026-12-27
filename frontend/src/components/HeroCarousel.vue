<template>
  <!-- -mt-18: la foto empieza debajo de la cabecera, que es translúcida -->
  <section
    class="relative -mt-18 h-[75svh] md:h-[88svh]"
    aria-roledescription="carrusel"
    aria-label="Fotos de Gienco"
    @mouseenter="hovered = true"
    @mouseleave="hovered = false"
    @focusin="hovered = true"
    @focusout="hovered = false"
  >
    <div
      ref="track"
      class="hide-scrollbar flex h-full snap-x snap-mandatory overflow-x-auto scroll-smooth"
      @scrollend="syncSlide"
      @scroll.passive="syncSlide"
    >
      <div v-for="(slide, index) in gallery.items" :key="slide.filename" class="h-full w-full flex-none snap-center">
        <!-- Cada foto se descarga cuando se ve la anterior: la primera no compite con las demás -->
        <img
          v-if="index <= loadUpTo"
          :src="slide.url"
          :alt="filenameToAlt(slide.filename)"
          class="size-full object-cover"
          :fetchpriority="index === 0 ? 'high' : 'low'"
          width="1920"
          height="1280"
          @load="index === 0 && (loadUpTo = Math.max(loadUpTo, 1))"
        />
      </div>
    </div>

    <div
      class="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/10 via-50% to-black/40"
      aria-hidden="true"
    ></div>

    <div v-if="count > 1" class="absolute inset-x-0 bottom-4">
      <div class="page-container flex items-center justify-between">
        <div class="-ml-1 flex">
          <button
            v-for="(slide, index) in gallery.items"
            :key="slide.filename"
            type="button"
            class="flex size-11 items-center justify-center"
            :aria-label="`Ver la foto ${index + 1} de ${count}`"
            :aria-current="index === current"
            @click="goTo(index)"
          >
            <span
              class="h-1 rounded-full transition-all duration-300"
              :class="index === current ? 'w-9 bg-white' : 'w-6 bg-white/45'"
            ></span>
          </button>
        </div>
        <div class="-mr-2.5 flex">
          <button type="button" class="btn-icon" :aria-label="playing ? 'Pausar las fotos' : 'Reanudar las fotos'" @click="playing = !playing">
            <AppIcon :name="playing ? 'pause' : 'play_arrow'" />
          </button>
          <button type="button" class="btn-icon" aria-label="Foto anterior" @click="goTo(current - 1)">
            <AppIcon name="arrow_back" />
          </button>
          <button type="button" class="btn-icon" aria-label="Foto siguiente" @click="goTo(current + 1)">
            <AppIcon name="arrow_forward" />
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
/**
 * Fotos de portada, editables desde el panel (sección "home"). Pasan solas cada
 * 5 segundos; se paran con el ratón o el foco encima, con el botón de pausa y
 * si el visitante pide menos movimiento en su sistema (WCAG 2.2.2).
 */
import { computed, ref, useTemplateRef, watch } from 'vue'
import AppIcon from './AppIcon.vue'
import { useGallery } from '../composables/useGallery'
import { ROUTE_META } from '../router/routeMeta'
import { cdnImage, filenameToAlt } from '../utils/images'

const AUTOPLAY_DELAY = 5000

const gallery = useGallery('home', [
  cdnImage(ROUTE_META['/'].hero),
  cdnImage('/images/backgrounds/home/gienco-fondo-concierto-home.webp')
])
const count = computed(() => gallery.items.length)

const track = useTemplateRef('track')
const current = ref(0)
const loadUpTo = ref(0)
const hovered = ref(false)
const playing = ref(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)

function goTo(index) {
  const target = (index + count.value) % count.value
  track.value.scrollTo({ left: target * track.value.clientWidth })
}

function syncSlide() {
  current.value = Math.round(track.value.scrollLeft / track.value.clientWidth)
}

watch(current, (index) => {
  loadUpTo.value = Math.max(loadUpTo.value, index + 1)
})

// Se reinicia con cada foto, así una foto elegida a mano también dura 5 segundos.
watch(
  [current, playing, hovered, count],
  (_, __, onCleanup) => {
    if (!playing.value || hovered.value || count.value < 2) return
    const timer = setTimeout(() => goTo(current.value + 1), AUTOPLAY_DELAY)
    onCleanup(() => clearTimeout(timer))
  },
  { immediate: true }
)
</script>
