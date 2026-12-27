<template>
  <!-- Sobre la foto, solo una sombra para que se lea; al bajar, fondo oscuro -->
  <header
    class="sticky top-0 z-50 border-b transition-colors duration-300"
    :class="isScrolled ? 'border-line bg-black/80 backdrop-blur-md' : 'border-transparent bg-linear-to-b from-black/80 to-transparent bg-no-repeat'"
  >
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

      <nav class="hidden lg:flex" aria-label="Principal">
        <router-link
          v-for="item in NAV_ITEMS"
          :key="item.to"
          :to="item.to"
          class="nav-link"
          exact-active-class="is-current"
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

    <!-- Menú de móvil: una foto por sección, a pantalla completa -->
    <BaseDialog
      :open="isMenuOpen"
      label="Menú"
      class="m-0 h-dvh max-h-none w-full max-w-none bg-black text-white"
      @close="isMenuOpen = false"
    >
      <div class="flex min-h-full flex-col">
        <div class="page-container flex h-18 shrink-0 items-center justify-between">
          <img :src="logo.items[0].url" alt="" width="125" height="40" class="h-10 w-auto" />
          <button type="button" class="btn-icon -mr-2" aria-label="Cerrar menú" @click="isMenuOpen = false">
            <AppIcon name="close" class="text-3xl" />
          </button>
        </div>

        <nav class="flex flex-1 flex-col gap-1 landscape:flex-row" aria-label="Principal">
          <router-link
            v-for="(item, index) in NAV_ITEMS"
            :key="item.to"
            :to="item.to"
            class="menu-photo"
            :style="{ animationDelay: `${index * 70}ms` }"
            exact-active-class="is-current"
            @click="isMenuOpen = false"
          >
            <img :src="item.photo" alt="" class="absolute inset-0 -z-10 size-full object-cover" width="900" height="580" />
            {{ item.label }}
          </router-link>
        </nav>

        <div class="page-container shrink-0 py-5">
          <div v-if="auth.isAuthenticated" class="flex items-center justify-between gap-4">
            <div class="min-w-0">
              <p class="truncate font-medium">{{ userName }}</p>
              <p class="truncate text-sm text-text-muted">{{ userEmail }}</p>
            </div>
            <button type="button" class="btn btn-secondary flex-none" @click="logout">Cerrar sesión</button>
          </div>
          <router-link v-else to="/login" class="btn btn-secondary w-full" @click="isMenuOpen = false">
            <AppIcon name="person" class="text-xl" />
            Iniciar sesión
          </router-link>
        </div>
      </div>
    </BaseDialog>
  </header>
</template>

<script setup>
/**
 * Cabecera de todas las páginas. En escritorio, la navegación y la cuenta; en
 * móvil, el carrito y un menú a pantalla completa. En los dos, la página actual
 * es la que está iluminada: un foco en escritorio, la foto a plena luz en móvil.
 * El logo se gestiona desde el panel (sección "logos").
 */
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AppIcon from './AppIcon.vue'
import BaseDialog from './BaseDialog.vue'
import { useGallery } from '../composables/useGallery'
import { useAuthStore } from '../stores/auth'
import { useCartStore } from '../stores/cart'
import { formatItems } from '../utils/format'
import { cdnImage } from '../utils/images'
import bandPhoto from '../assets/photos/banda-escenario.webp'
import stagePhoto from '../assets/photos/concierto-luces.webp'
import shirtPhoto from '../assets/photos/guitarrista-camiseta.webp'

const NAV_ITEMS = [
  { to: '/', label: 'Inicio', photo: stagePhoto },
  { to: '/about', label: 'Banda', photo: bandPhoto },
  { to: '/products', label: 'Tienda', photo: shirtPhoto }
]

const auth = useAuthStore()
const cart = useCartStore()
const route = useRoute()
const router = useRouter()

const logo = useGallery('logos', [cdnImage('/images/logos/logo-gienco-official-gold.webp')])

const isMenuOpen = ref(false)
const isUserMenuOpen = ref(false)
const isScrolled = ref(false)

function onScroll() {
  isScrolled.value = window.scrollY > 8
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))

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

<style scoped>
@reference "../index.css";

.nav-link {
  @apply relative isolate flex h-18 items-center px-7 font-display text-2xl uppercase tracking-wide transition-colors;
}
/* El foco del escenario: un haz que cae desde el borde de arriba sobre la palabra */
.nav-link::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  background: conic-gradient(from 146deg at 50% -35%, transparent, var(--beam) 34deg, transparent 68deg);
  mask-image: linear-gradient(#000 15%, transparent);
  opacity: 0;
  transition: opacity 0.3s ease-out;
  --beam: rgb(255 255 255 / 0.35);
}
.nav-link:hover::before,
.nav-link.is-current::before {
  opacity: 1;
}
.nav-link.is-current {
  @apply text-gold;
}
.nav-link.is-current::before {
  --beam: rgb(212 175 55 / 0.5);
}

.menu-photo {
  @apply relative isolate flex flex-1 items-center justify-center overflow-hidden font-display text-[clamp(4.5rem,21vw,7rem)] leading-none uppercase;
  animation: open-photo 0.45s cubic-bezier(0.16, 1, 0.3, 1) backwards;
}
.menu-photo img {
  filter: brightness(0.35);
  transition: filter 0.2s ease-out;
}
.menu-photo.is-current {
  @apply text-gold;
}
.menu-photo.is-current img,
.menu-photo:active img {
  filter: brightness(0.5);
}
@keyframes open-photo {
  from { clip-path: inset(0 50%); }
  to { clip-path: inset(0); }
}
</style>
