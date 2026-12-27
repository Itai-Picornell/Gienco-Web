<template>
  <div class="page-container py-12 md:py-16">
    <h1 class="text-hero">{{ content.fields.page_title }}</h1>

    <div v-if="cartStore.items.length === 0" class="mt-10 max-w-md">
      <h2>{{ content.fields.empty_heading }}</h2>
      <p class="mt-3 whitespace-pre-line text-text-muted">{{ content.fields.empty_body }}</p>
      <router-link to="/products" class="btn btn-primary mt-8">
        <AppIcon name="storefront" class="text-xl" />
        {{ content.fields.empty_cta }}
      </router-link>
    </div>

    <template v-else>
      <p class="mt-3 text-text-muted" role="status">{{ formatItems(cartStore.totalItems) }} en tu carrito</p>

      <div class="mt-10 grid items-start gap-10 lg:grid-cols-[1fr_22rem]">
        <ul class="divide-y divide-border-dark border-y border-border-dark">
          <li v-for="item in cartStore.items" :key="`${item.id}-${item.size}`" class="flex gap-4 py-6 sm:gap-6">
            <img :src="item.image" :alt="item.name" width="600" height="600" class="aspect-[9/8] w-24 flex-none self-start rounded-lg object-cover sm:w-36" />

            <div class="flex min-w-0 flex-1 flex-col justify-between gap-4">
              <div class="flex flex-wrap items-start justify-between gap-x-4 gap-y-1">
                <div>
                  <h2 class="text-h3">{{ item.name }}</h2>
                  <p class="mt-1 text-sm text-text-muted">
                    Talla: <span class="uppercase">{{ item.size }}</span> · {{ formatPrice(item.price) }}
                  </p>
                </div>
                <p class="text-lg font-bold tabular-nums">{{ formatPrice(item.price * item.quantity) }}</p>
              </div>

              <div class="flex items-center justify-between">
                <div
                  class="flex items-center rounded-lg border border-white/20"
                  role="group"
                  :aria-label="`Cantidad de ${item.name}`"
                >
                  <button type="button" class="btn-icon" aria-label="Una menos" :disabled="item.quantity <= 1" @click="setQuantity(item, item.quantity - 1)">
                    <AppIcon name="remove" class="text-xl" />
                  </button>
                  <span class="min-w-8 text-center font-medium tabular-nums">{{ item.quantity }}</span>
                  <button type="button" class="btn-icon" aria-label="Una más" :disabled="item.quantity >= item.maxorder" @click="setQuantity(item, item.quantity + 1)">
                    <AppIcon name="add" class="text-xl" />
                  </button>
                </div>
                <button
                  type="button"
                  class="btn-icon -mr-2.5"
                  :aria-label="`Quitar ${item.name}, talla ${item.size}`"
                  @click="cartStore.removeFromCart(item.id, item.size)"
                >
                  <AppIcon name="delete" />
                </button>
              </div>
            </div>
          </li>
        </ul>

        <section class="panel p-6 lg:sticky lg:top-24" aria-labelledby="summary">
          <h2 id="summary" class="mb-6 text-h3">Resumen del Pedido</h2>
          <OrderTotals />
          <button type="button" class="btn btn-primary mt-6 w-full" :disabled="isProcessingCheckout" @click="handleCheckout">
            <AppIcon :name="isProcessingCheckout ? 'refresh' : 'shopping_bag'" class="text-xl" :class="{ 'animate-spin': isProcessingCheckout }" />
            Pagar
          </button>
          <router-link to="/products" class="btn btn-secondary mt-3 w-full">Seguir Comprando</router-link>
          <button type="button" class="mt-3 min-h-11 w-full text-sm font-medium text-text-muted transition-colors hover:text-white" @click="clearCart">
            Vaciar Carrito
          </button>
        </section>
      </div>
    </template>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import AppIcon from '../components/AppIcon.vue'
import OrderTotals from '../components/OrderTotals.vue'
import { useCartStore } from '../stores/cart'
import { useAuthStore } from '../stores/auth'
import { useNotificationStore } from '../stores/notification'
import { useContent } from '../composables/useContent'
import { formatItems, formatPrice } from '../utils/format'

const router = useRouter()
const cartStore = useCartStore()
const authStore = useAuthStore()
const notificationStore = useNotificationStore()

/** Textos editables desde el panel admin (sección "cart"). */
const content = useContent('cart', {
  page_title: 'Carrito de Compra',
  empty_heading: 'Tu carrito está vacío',
  empty_body: '¡Añade merchandising increíble para comenzar!',
  empty_cta: 'Ver Productos'
})

/** Estado para prevenir doble-click mientras se navega al checkout. */
const isProcessingCheckout = ref(false)

const setQuantity = (item, quantity) => cartStore.updateQuantity(item.id, item.size, quantity)

const clearCart = async () => {
  const confirmed = await notificationStore.confirm(
    '¿Estás seguro de que quieres vaciar tu carrito?',
    'Vaciar Carrito'
  )
  if (confirmed) cartStore.clearCart()
}

/**
 * Lleva al usuario a la pantalla de checkout.
 *
 * El flujo de creación del pedido (validación, envío al backend, confirmación)
 * vive ahora en /checkout — esta vista solo verifica precondiciones básicas
 * (autenticación y carrito no vacío) y redirige.
 *
 * @async
 * @returns {Promise<void>}
 */
const handleCheckout = async () => {
  if (isProcessingCheckout.value) return
  isProcessingCheckout.value = true

  try {
    if (cartStore.items.length === 0) {
      await notificationStore.alert('Tu carrito está vacío.', 'Carrito Vacío')
      return
    }

    // Comprobamos sesión activa antes de redirigir — si no, vamos a login
    // con redirect=/checkout para que vuelva al sitio correcto al iniciar sesión.
    await authStore.checkAuth()
    if (!authStore.isAuthenticated) {
      router.push({ path: '/login', query: { redirect: '/checkout' } })
      return
    }

    router.push('/checkout')
  } catch (error) {
    if (import.meta.env.DEV) console.error('[Cart] Error iniciando checkout:', error)
    await notificationStore.alert(
      'No se pudo iniciar el proceso de pedido. Inténtalo de nuevo.',
      'Error'
    )
  } finally {
    isProcessingCheckout.value = false
  }
}
</script>
