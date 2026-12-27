<template>
  <div class="flex min-h-svh flex-col">
    <a
      href="#contenido"
      class="btn btn-primary sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60]"
      @click.prevent="main.focus()"
    >
      Saltar al contenido
    </a>

    <Navbar />

    <main id="contenido" ref="main" tabindex="-1" class="flex flex-1 flex-col outline-none">
      <router-view />
    </main>

    <Footer />
    <NotificationModal />
    <CookieBanner />
  </div>
</template>

<script setup>
import { onMounted, useTemplateRef, watch } from 'vue'
import { useRoute } from 'vue-router'
import Navbar from './components/Navbar.vue'
import Footer from './components/Footer.vue'
import NotificationModal from './components/NotificationModal.vue'
import CookieBanner from './components/CookieBanner.vue'
import { useAuthStore } from './stores/auth'

const route = useRoute()
const authStore = useAuthStore()
const main = useTemplateRef('main')

// Al cambiar de página, el foco va al contenido: el teclado y los lectores de
// pantalla siguen desde ahí. La primera carga (from.name vacío) no cuenta.
watch(
  () => route.name,
  (name, previous) => {
    if (previous) main.value.focus({ preventScroll: true })
  },
  { flush: 'post' }
)

// Recupera la sesión, si la hay.
onMounted(() => authStore.checkAuth())
</script>
