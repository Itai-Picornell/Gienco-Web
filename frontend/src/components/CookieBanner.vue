<template>
  <!--
    Solo aparece mientras el usuario no haya decidido (consent === null). Cubre
    el contenido de terceros (Spotify), conforme al art. 22.2 de la LSSI.
    Rechazar y aceptar tienen el mismo peso visual, como pide la AEPD.
  -->
  <Transition name="cookie">
    <section
      v-if="consent === null"
      class="panel fixed inset-x-3 bottom-3 z-40 mx-auto flex max-w-4xl flex-col gap-3 p-4 shadow-2xl sm:flex-row sm:items-center sm:gap-6 sm:p-5"
      aria-label="Aviso de cookies"
    >
      <p class="flex-1 text-sm leading-normal text-neutral-300">
        Usamos cookies técnicas necesarias para que la web funcione. Con tu permiso, también
        cargamos contenido de terceros (reproductor de Spotify) que puede instalar sus propias
        cookies. Puedes consultar más en la
        <router-link to="/privacidad" class="link">política de privacidad</router-link>.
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
