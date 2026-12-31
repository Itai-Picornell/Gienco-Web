<template>
  <!-- -mt-18: la foto empieza debajo de la cabecera. touch-pan-y: el gesto lateral es del carrusel. -->
  <section
    class="relative -mt-18 h-[75svh] touch-pan-y overflow-hidden md:h-svh"
    aria-roledescription="carrusel"
    aria-label="Fotos de Gienco"
    @focusin="hasFocus = $event.target.matches(':focus-visible')"
    @focusout="hasFocus = false"
    @touchstart.passive="touchStart = $event.changedTouches[0].clientX"
    @touchend.passive="onTouchEnd"
  >
    <template v-for="(slide, index) in gallery.items" :key="slide.filename">
      <!-- Cada foto se descarga cuando se ve la anterior: la primera no compite con las demás -->
      <img
        v-if="index <= loadUpTo"
        :src="slide.url"
        :alt="filenameToAlt(slide.filename)"
        :aria-hidden="index !== current"
        class="absolute inset-0 size-full object-cover transition-opacity duration-1000"
        :class="{ 'opacity-0': index !== current }"
        :fetchpriority="index === 0 ? 'high' : 'low'"
        draggable="false"
        width="1920"
        height="1280"
        @load="index === 0 && (loadUpTo = Math.max(loadUpTo, 1))"
      />
    </template>

    <div
      class="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,#000,rgb(0_0_0/.4)_50%,rgb(0_0_0/.1)_80%,rgb(0_0_0/.7))]"
      aria-hidden="true"
    ></div>

    <div v-if="count > 1" class="page-container absolute inset-x-0 bottom-8 flex items-center gap-3 md:bottom-6">
      <CarouselBar class="flex-1" :count="count" :current="current" :duration="isRunning ? AUTOPLAY_DELAY : 0" @go="goTo" />
      <button
        type="button"
        class="btn-icon -mr-2.5"
        :aria-label="playing ? 'Pausar las fotos' : 'Reanudar las fotos'"
        @click="playing = !playing"
      >
        <AppIcon :name="playing ? 'pause' : 'play_arrow'" />
      </button>
    </div>
  </section>
</template>

<script setup>
/**
 * Fotos de portada, editables desde el panel (sección "home"). Se funden una en
 * otra cada 5 segundos; se paran con el botón de pausa, con el foco del teclado
 * dentro y si el visitante pide menos movimiento en su sistema (WCAG 2.2.2).
 */
import { computed, ref, watch } from 'vue'
import AppIcon from './AppIcon.vue'
import CarouselBar from './CarouselBar.vue'
import { useGallery } from '../composables/useGallery'
import { ROUTE_META } from '../router/routeMeta'
import { cdnImage, filenameToAlt } from '../utils/images'

const AUTOPLAY_DELAY = 5000
const SWIPE_DISTANCE = 40

const gallery = useGallery('home', [
  cdnImage(ROUTE_META['/'].hero),
  cdnImage('/images/backgrounds/home/gienco-fondo-concierto-home.webp')
])
const count = computed(() => gallery.items.length)

const current = ref(0)
const loadUpTo = ref(0)
const hasFocus = ref(false)
const playing = ref(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)
const isRunning = computed(() => playing.value && !hasFocus.value && count.value > 1)

function goTo(index) {
  current.value = (index + count.value) % count.value
}

let touchStart = 0

function onTouchEnd(event) {
  const distance = event.changedTouches[0].clientX - touchStart
  if (Math.abs(distance) >= SWIPE_DISTANCE) goTo(current.value - Math.sign(distance))
}

watch(current, (index) => {
  loadUpTo.value = Math.max(loadUpTo.value, index + 1)
})

// Se reinicia con cada foto, así una foto elegida a mano también dura 5 segundos.
watch(
  [current, isRunning],
  (_, __, onCleanup) => {
    if (!isRunning.value) return
    const timer = setTimeout(() => goTo(current.value + 1), AUTOPLAY_DELAY)
    onCleanup(() => clearTimeout(timer))
  },
  { immediate: true }
)
</script>
