<template>
  <div class="relative isolate flex flex-1 items-center justify-center px-4 py-12 md:py-20">
    <!-- Foto de fondo, editable desde el panel. Decorativa: alt vacío. -->
    <img
      v-if="gallery.items[0]"
      :src="gallery.items[0].url"
      alt=""
      class="absolute inset-0 -z-10 size-full object-cover opacity-45"
      fetchpriority="high"
      width="1920"
      height="1280"
    />
    <div class="panel w-full max-w-md p-6 shadow-2xl sm:p-8">
      <h1>{{ title }}</h1>
      <p v-if="subtitle" class="mt-3 whitespace-pre-line text-text-muted">{{ subtitle }}</p>
      <div class="mt-8">
        <slot />
      </div>
    </div>
  </div>
</template>

<script setup>
import { useGallery } from '../composables/useGallery'
import { cdnImage } from '../utils/images'

const props = defineProps({
  title: { type: String, required: true },
  subtitle: { type: String, default: '' },
  /** Sección de la galería del panel. */
  section: { type: String, required: true },
  /** Ruta en el CDN de la foto que se usa si la API no responde. */
  fallback: { type: String, required: true }
})

const gallery = useGallery(props.section, [cdnImage(props.fallback)])
</script>
