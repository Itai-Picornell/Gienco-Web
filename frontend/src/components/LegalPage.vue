<template>
  <div class="page-container py-12 md:py-16">
    <h1>{{ title }}</h1>
    <p class="mt-3 text-lg text-text-muted">{{ subtitle }}</p>
    <p class="mt-2 text-sm text-text-muted">Última actualización: {{ updated }}</p>

    <div class="mt-8 max-w-prose"><slot /></div>

    <div class="mt-10 grid items-start gap-10 lg:grid-cols-[16rem_1fr] lg:gap-16">
      <!-- En móvil los propios apartados, cerrados, hacen de índice -->
      <nav class="hidden lg:sticky lg:top-24 lg:block" aria-labelledby="index">
        <h2 id="index" class="text-h3">Índice</h2>
        <ol class="mt-3 text-sm">
          <li v-for="section in sections" :key="section.id">
            <router-link
              :to="{ hash: `#${section.id}` }"
              class="flex min-h-9 items-center text-text-muted transition-colors hover:text-white"
              @click="openSection(section.id)"
            >
              {{ section.title }}
            </router-link>
          </li>
        </ol>
      </nav>

      <div class="min-w-0 divide-y divide-line border-y border-line">
        <details v-for="section in sections" :id="section.id" :key="section.id" class="group">
          <summary class="flex list-none items-center justify-between gap-4 py-5 [&::-webkit-details-marker]:hidden">
            <h2 class="text-h3">{{ section.title }}</h2>
            <AppIcon name="expand_more" class="transition-transform group-open:rotate-180" />
          </summary>
          <div class="legal-content max-w-[70ch] space-y-4 pb-8 text-text-muted" v-html="section.content"></div>
        </details>
      </div>
    </div>

    <div class="mt-10 flex flex-wrap gap-3">
      <router-link :to="related.to" class="btn btn-secondary">{{ related.label }}</router-link>
      <router-link to="/" class="btn btn-secondary">Volver al inicio</router-link>
    </div>
  </div>
</template>

<script setup>
/**
 * Plantilla de las páginas legales. `sections` es texto fijo escrito en el
 * código de cada vista, nunca datos de usuarios: por eso v-html es seguro aquí.
 */
import { onMounted } from 'vue'
import { useRoute } from 'vue-router'
import AppIcon from './AppIcon.vue'

defineProps({
  title: { type: String, required: true },
  subtitle: { type: String, required: true },
  updated: { type: String, required: true },
  sections: { type: Array, required: true },
  related: { type: Object, required: true }
})

const route = useRoute()

function openSection(id) {
  const section = document.getElementById(id)
  if (section) section.open = true
}

// Enlace directo a un apartado: /terminos#compras
onMounted(() => openSection(route.hash.slice(1)))
</script>

<style scoped>
.legal-content :deep(h3) {
  font-family: var(--font-sans);
  font-size: 1rem;
  font-weight: 700;
  letter-spacing: 0;
  color: #fff;
}
.legal-content :deep(strong) {
  font-weight: 600;
  color: #fff;
}
.legal-content :deep(ul) {
  list-style-position: outside;
  padding-left: 1.25rem;
  color: inherit;
}
.legal-content :deep(a) {
  padding-inline: 0;
  text-decoration: underline;
  text-underline-offset: 4px;
}
</style>
