<template>
  <!--
    Solo aparece mientras el usuario no haya decidido (consent === null). Cubre
    el contenido de terceros (Spotify), conforme al art. 22.2 de la LSSI.
    Rechazar y aceptar tienen el mismo peso visual, como pide la AEPD.
  -->
  <Transition name="cookie">
    <section
      v-if="consent === null"
      class="panel-float fixed inset-x-3 bottom-3 z-40 mx-auto flex max-w-4xl flex-col gap-3 p-4 sm:flex-row sm:items-center sm:gap-6 sm:p-5"
      aria-label="Aviso de cookies"
    >
      <p class="flex-1 text-sm leading-normal text-neutral-300">
        Guardamos en tu navegador lo necesario para que la web funcione. Con tu permiso, también
        cargamos el reproductor de Spotify, que instala sus propias cookies para reconocer tu
        navegador. Tienes el detalle en la
        <router-link to="/privacidad#cookies" class="link">política de cookies</router-link>.
      </p>
      <div class="grid grid-cols-2 gap-3">
        <button type="button" class="btn btn-secondary min-h-11" @click="reject">Rechazar</button>
        <button type="button" class="btn btn-secondary min-h-11" @click="accept">Aceptar</button>
      </div>
    </section>
  </Transition>
</template>

<script setup>
import { useCookieConsent } from '../composables/useCookieConsent'

const { consent, accept, reject } = useCookieConsent()
</script>

<style scoped>
.cookie-enter-active,
.cookie-leave-active {
  transition: opacity 0.2s ease-out, transform 0.2s ease-out;
}
.cookie-enter-from,
.cookie-leave-to {
  opacity: 0;
  transform: translateY(1rem);
}
</style>
