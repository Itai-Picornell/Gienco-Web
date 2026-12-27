<template>
  <div class="page-container py-12 md:py-16">
    <h1 class="text-hero">{{ content.fields.hero_title }}</h1>
    <p class="mt-3 text-lg text-text-muted">{{ content.fields.hero_subtitle }}</p>

    <div v-if="isLoading" class="mt-10" :class="ROWS" aria-busy="true">
      <span class="sr-only" role="status">Cargando productos</span>
      <div v-for="n in 3" :key="n" class="panel aspect-[9/14] animate-pulse" :class="CARD"></div>
    </div>

    <div v-else-if="hasFailed" class="py-16" role="alert">
      <p class="text-lg">No se pudieron cargar los productos en este momento.</p>
      <button type="button" class="btn btn-secondary mt-6" @click="fetchProducts">Reintentar</button>
    </div>

    <p v-else-if="products.length === 0" class="py-16 text-lg text-text-muted">{{ content.fields.empty_message }}</p>

    <div v-else class="mt-10" :class="ROWS">
      <ProductCard v-for="product in products" :key="product.id" :class="CARD" :product="product" @notify="showToast" />
    </div>

    <!-- Aviso al añadir. El contenedor existe siempre para que el lector de pantalla lo anuncie. -->
    <div class="pointer-events-none fixed inset-x-4 top-22 z-40 flex justify-center" role="status">
      <Transition name="toast">
        <div
          v-if="toast"
          class="panel-float pointer-events-auto flex min-h-12 items-center gap-3 px-4 py-2 text-sm font-medium"
        >
          <AppIcon
            :name="toast.type === 'error' ? 'error' : 'check_circle'"
            :class="toast.type === 'error' ? 'text-red-300' : 'text-emerald-400'"
          />
          {{ toast.message }}
          <router-link v-if="toast.type !== 'error'" to="/cart" class="link whitespace-nowrap py-2">Ver carrito</router-link>
        </div>
      </Transition>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref, watch } from 'vue'
import AppIcon from '../components/AppIcon.vue'
import ProductCard from '../components/ProductCard.vue'
import { useContent } from '../composables/useContent'
import { cdnUrl } from '../utils/cdn'
import { sanitizeImagePath } from '../utils/security'

// Flex y no grid: la última fila queda centrada aunque no esté completa
const ROWS = 'flex flex-wrap justify-center gap-x-6 gap-y-14 lg:gap-x-8'
const CARD = 'w-full sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-4rem)/3)]'

/** Textos editables desde el panel admin (sección "products"). */
const content = useContent('products', {
  hero_title: 'MERCHANDISING',
  hero_subtitle: 'Viste nuestra música',
  empty_message: 'No hay productos disponibles en este momento.'
})

const products = ref([])
const isLoading = ref(true)
const hasFailed = ref(false)
const toast = ref(null)

/** Pasa un producto de la API al formato de la web. Vue ya escapa los textos al pintarlos. */
const toProduct = (raw) => ({
  id: String(raw.productId),
  name: String(raw.nombre || 'Producto sin nombre'),
  price: Math.max(0, Number(raw.precio) || 0),
  image: `${cdnUrl}/images/merch/${sanitizeImagePath(raw.imagen)}`,
  maxorder: Math.min(100, Math.max(1, Number(raw.maxorder) || 50)),
  sizes: Array.isArray(raw.tallas) ? raw.tallas.map(String).slice(0, 20) : []
})

async function fetchProducts() {
  isLoading.value = true
  hasFailed.value = false
  try {
    const response = await fetch(`${import.meta.env.VITE_API_URL}/products`, {
      signal: AbortSignal.timeout(10000),
      headers: { Accept: 'application/json' }
    })
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    products.value = (await response.json()).map(toProduct)
  } catch (error) {
    hasFailed.value = true
    if (import.meta.env.DEV) console.error('[fetchProducts]:', error)
  } finally {
    isLoading.value = false
  }
}

function showToast(message, type = 'success') {
  toast.value = { message, type }
}

watch(toast, (value, _, onCleanup) => {
  if (!value) return
  const timer = setTimeout(() => { toast.value = null }, 5000)
  onCleanup(() => clearTimeout(timer))
})

onMounted(fetchProducts)
</script>

<style scoped>
.toast-enter-active,
.toast-leave-active {
  transition: opacity 0.2s ease-out, transform 0.2s ease-out;
}
.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateY(-0.75rem);
}
</style>
