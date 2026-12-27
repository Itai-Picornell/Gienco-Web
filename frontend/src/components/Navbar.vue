<template>
  <header class="sticky top-0 z-50 border-b border-line bg-black/75 backdrop-blur-md">
    <div class="page-container flex h-18 items-center justify-between gap-4 lg:grid lg:grid-cols-[1fr_auto_1fr]">
      <router-link to="/" class="shrink-0 justify-self-start" aria-label="Gienco, ir al inicio">
        <img
          :src="logo.items[0].url"
          alt=""
          width="125"
          height="40"
          fetchpriority="high"
          class="h-10 w-auto"
        />
      </router-link>

      <nav class="hidden gap-8 lg:flex" aria-label="Principal">
        <router-link
          v-for="item in NAV_ITEMS"
          :key="item.to"
          :to="item.to"
          class="border-b-2 border-transparent pb-1.5 pt-2.5 font-display text-xl uppercase tracking-wide transition-colors hover:text-gold"
          exact-active-class="border-gold! text-gold"
        >
          {{ item.label }}
        </router-link>
      </nav>

      <div class="-mr-2.5 flex items-center gap-1 justify-self-end">
        <router-link to="/cart" class="btn-icon relative" :aria-label="cartLabel">
          <AppIcon name="shopping_cart" />
          <span
            v-if="cart.totalItems > 0"
            class="absolute right-0 top-0 flex h-5 min-w-5 items-center justify-center rounded-full bg-gold px-1 text-xs font-bold tabular-nums text-black"
            aria-hidden="true"
          >
            {{ cart.totalItems }}
          </span>
        </router-link>

        <!-- Cuenta: en móvil está dentro del menú -->
        <div v-click-outside="closeUserMenu" class="relative hidden lg:block" @keydown.esc="closeUserMenu">
          <router-link v-if="!auth.isAuthenticated" to="/login" class="btn-icon" aria-label="Iniciar sesión">
            <AppIcon name="person" />
          </router-link>
          <template v-else>
            <button
              type="button"
              class="btn-icon"
              aria-label="Tu cuenta"
              :aria-expanded="isUserMenuOpen"
              @click="isUserMenuOpen = !isUserMenuOpen"
            >
              <AppIcon name="person" />
            </button>
            <div v-if="isUserMenuOpen" class="panel-float absolute right-0 top-14 w-72 p-2">
              <div class="border-b border-line px-3 pb-3 pt-2">
                <p class="truncate font-medium">{{ userName }}</p>
                <p class="truncate text-sm text-text-muted">{{ userEmail }}</p>
              </div>
              <button
                type="button"
                class="mt-2 flex min-h-11 w-full items-center gap-3 rounded-lg px-3 text-sm font-medium transition-colors hover:bg-white/10"
                @click="logout"
              >
                <AppIcon name="logout" class="text-xl" />
                Cerrar sesión
              </button>
            </div>
          </template>
        </div>

        <button
          type="button"
          class="btn-icon lg:hidden"
          aria-label="Abrir menú"
          aria-haspopup="dialog"
          @click="isMenuOpen = true"
        >
          <AppIcon name="menu" class="text-3xl" />
        </button>
      </div>
    </div>

    <!-- Menú de móvil a pantalla completa -->
    <BaseDialog
      :open="isMenuOpen"
      label="Menú"
      class="m-0 h-dvh max-h-none w-full max-w-none bg-black text-white"
      @close="isMenuOpen = false"
    >
      <div class="flex min-h-full flex-col">
        <div class="page-container flex h-18 shrink-0 items-center justify-between border-b border-line">
          <img :src="logo.items[0].url" alt="" width="125" height="40" class="h-10 w-auto" />
          <button type="button" class="btn-icon -mr-2" aria-label="Cerrar menú" @click="isMenuOpen = false">
            <AppIcon name="close" class="text-3xl" />
          </button>
        </div>

        <nav class="page-container flex flex-1 flex-col justify-center gap-2 py-8 text-center" aria-label="Principal">
          <router-link
            v-for="item in NAV_ITEMS"
            :key="item.to"
            :to="item.to"
            class="py-2 font-display text-hero uppercase transition-colors active:text-gold"
            exact-active-class="text-gold"
            @click="isMenuOpen = false"
          >
            {{ item.label }}
          </router-link>
        </nav>

        <div class="page-container border-t border-line py-6">
          <template v-if="auth.isAuthenticated">
            <p class="truncate font-medium">{{ userName }}</p>
            <p class="truncate text-sm text-text-muted">{{ userEmail }}</p>
            <button type="button" class="btn btn-secondary mt-4 w-full" @click="logout">
              <AppIcon name="logout" class="text-xl" />
              Cerrar sesión
            </button>
          </template>
          <router-link v-else to="/login" class="btn btn-primary w-full" @click="isMenuOpen = false">
            <AppIcon name="login" class="text-xl" />
            Iniciar sesión
          </router-link>
        </div>
      </div>
    </BaseDialog>
  </header>
</template>

<script setup>
/**
 * Cabecera de todas las páginas. En escritorio muestra la navegación y la
 * cuenta; en móvil, el carrito y un menú a pantalla completa.
 * El logo se gestiona desde el panel (sección "logos").
 */
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AppIcon from './AppIcon.vue'
import BaseDialog from './BaseDialog.vue'
import { useGallery } from '../composables/useGallery'
import { useAuthStore } from '../stores/auth'
import { useCartStore } from '../stores/cart'
import { formatItems } from '../utils/format'
import { cdnImage } from '../utils/images'

const NAV_ITEMS = [
  { to: '/', label: 'Inicio' },
  { to: '/about', label: 'Banda' },
  { to: '/products', label: 'Tienda' }
]

const auth = useAuthStore()
const cart = useCartStore()
const route = useRoute()
const router = useRouter()

const logo = useGallery('logos', [cdnImage('/images/logos/logo-gienco-official-gold.webp')])

const isMenuOpen = ref(false)
const isUserMenuOpen = ref(false)

const cartLabel = computed(() => `Carrito, ${formatItems(cart.totalItems)}`)

const userEmail = computed(() => auth.userAttributes?.email || auth.user?.signInDetails?.loginId || '')
const userName = computed(() => {
  const { given_name, name, family_name } = auth.userAttributes ?? {}
  return [given_name || name, family_name].filter(Boolean).join(' ') || userEmail.value || 'Usuario'
})

function closeUserMenu() {
  isUserMenuOpen.value = false
}

async function logout() {
  await auth.logout()
  isMenuOpen.value = false
  closeUserMenu()
  router.push('/')
}

// Cubre también el botón "atrás" del navegador con el menú abierto.
watch(
  () => route.path,
  () => {
    isMenuOpen.value = false
    closeUserMenu()
  }
)

/** Cierra el menú de la cuenta al pulsar fuera de él. */
const vClickOutside = {
  mounted(el, { value }) {
    el.onOutsideClick = (event) => {
      if (!el.contains(event.target)) value()
    }
    document.addEventListener('click', el.onOutsideClick)
  },
  unmounted(el) {
    document.removeEventListener('click', el.onOutsideClick)
  }
}
</script>
