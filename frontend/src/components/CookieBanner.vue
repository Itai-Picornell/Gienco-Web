<template>
  <!--
    Solo aparece mientras el usuario no haya decidido (consent === null). Cubre
    el contenido de terceros (Spotify), conforme al art. 22.2 de la LSSI.
    Rechazar y aceptar tienen el mismo peso visual, como pide la AEPD.
  -->
  <Transition name="cookie">
    <!-- sticky y no fixed: al llegar al final de la página no tapa el pie -->
    <section
      v-if="consent === null"
      class="sticky bottom-0 z-40 border-t border-line bg-black/90 backdrop-blur-md"
      aria-label="Aviso de cookies"
    >
      <div class="page-container grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 py-4 lg:grid-cols-[auto_1fr_auto] lg:gap-x-10 lg:py-5">
        <p class="font-display text-h2 uppercase">Cookies</p>
        <p class="col-span-2 row-start-2 text-sm leading-normal text-neutral-300 lg:col-span-1 lg:row-start-auto">
          Guardamos lo necesario para que la web funcione. Con tu permiso, también cargamos el
          reproductor de Spotify, que instala sus propias cookies para reconocer tu navegador.
          <router-link to="/privacidad#cookies" class="link max-lg:hidden">Política de cookies</router-link>
        </p>
        <router-link to="/privacidad#cookies" class="link col-start-2 row-start-1 py-2 text-sm lg:hidden">
          Política de cookies
        </router-link>
        <div class="col-span-2 mt-2 grid grid-cols-2 divide-x divide-control rounded-lg border border-control lg:col-span-1 lg:mt-0">
          <button type="button" :class="CHOICE" @click="reject">Rechazar</button>
          <button type="button" :class="CHOICE" @click="accept">Aceptar</button>
        </div>
      </div>
    </section>
  </Transition>
</template>

<script setup>
import { useCookieConsent } from '../composables/useCookieConsent'

const { consent, accept, reject } = useCookieConsent()

// Una sola clase para los dos botones: así ninguno puede destacar más que el otro.
const CHOICE = 'min-h-12 px-7 font-semibold transition-colors first:rounded-l-[7px] last:rounded-r-[7px] hover:bg-white hover:text-black'
</script>

<style scoped>
.cookie-enter-active,
.cookie-leave-active {
  transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
}
.cookie-enter-from,
.cookie-leave-to {
  transform: translateY(100%);
}
</style>
