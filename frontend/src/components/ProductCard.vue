<template>
  <article class="panel flex flex-col overflow-hidden">
    <!-- 9/8 recorta un poco arriba y abajo: las fotos de las camisetas traen ahí una franja de otro tono -->
    <img
      :src="product.image"
      :alt="product.name"
      width="600"
      height="600"
      class="aspect-[9/8] w-full object-cover"
    />

    <div class="flex flex-1 flex-col gap-4 p-5">
      <div class="flex flex-1 items-start justify-between gap-4">
        <h2 class="text-h3">{{ product.name }}</h2>
        <p class="whitespace-nowrap text-lg font-bold tabular-nums">{{ formatPrice(product.price * quantity) }}</p>
      </div>

      <div class="grid grid-cols-2 gap-3">
        <div class="relative">
          <select
            ref="sizeSelect"
            v-model="size"
            class="field appearance-none pr-10 text-sm font-medium uppercase"
            :aria-label="`Talla de ${product.name}`"
          >
            <option :value="null" disabled>Talla</option>
            <option v-for="option in product.sizes" :key="option" :value="option" class="bg-black">{{ option }}</option>
          </select>
          <AppIcon name="expand_more" class="pointer-events-none absolute right-3 top-3" />
        </div>

        <div
          class="flex h-12 items-center rounded-lg border border-white/20"
          role="group"
          :aria-label="`Cantidad de ${product.name}`"
        >
          <button type="button" class="btn-icon" aria-label="Una menos" :disabled="quantity <= 1" @click="setQuantity(quantity - 1)">
            <AppIcon name="remove" class="text-xl" />
          </button>
          <input
            type="text"
            inputmode="numeric"
            class="w-full min-w-0 self-stretch bg-transparent text-center font-medium tabular-nums"
            :value="quantity"
            aria-label="Unidades"
            @change="onQuantityInput"
          />
          <button type="button" class="btn-icon" aria-label="Una más" :disabled="quantity >= available" @click="setQuantity(quantity + 1)">
            <AppIcon name="add" class="text-xl" />
          </button>
        </div>
      </div>

      <button type="button" class="btn btn-primary" :disabled="available === 0" @click="add">
        Añadir al carrito
        <span class="sr-only">: {{ product.name }}</span>
      </button>
    </div>
  </article>
</template>

<script setup>
import { computed, ref, useTemplateRef } from 'vue'
import AppIcon from './AppIcon.vue'
import { useCartStore } from '../stores/cart'
import { formatPrice } from '../utils/format'

const props = defineProps({
  product: { type: Object, required: true }
})
const emit = defineEmits(['notify'])

const cart = useCartStore()
const sizeSelect = useTemplateRef('sizeSelect')
const size = ref(null)
const quantity = ref(1)

/** Unidades que aún se pueden pedir: el límite cuenta todas las tallas del carrito. */
const available = computed(() => Math.max(0, props.product.maxorder - cart.getProductQuantity(props.product.id)))

function setQuantity(value) {
  quantity.value = Math.min(Math.max(1, parseInt(value, 10) || 1), Math.max(1, available.value))
}

function onQuantityInput(event) {
  setQuantity(event.target.value)
  event.target.value = quantity.value
}

let lastAdded = 0

function add() {
  // Un doble clic no añade dos veces
  if (Date.now() - lastAdded < 500) return
  if (!size.value) {
    sizeSelect.value.focus()
    return emit('notify', 'Selecciona una talla primero', 'error')
  }
  if (quantity.value > available.value) {
    return emit('notify', `Máximo ${props.product.maxorder} unidades.`, 'error')
  }
  try {
    cart.addToCart(props.product, size.value, quantity.value)
    lastAdded = Date.now()
    quantity.value = 1
    size.value = null
    emit('notify', `Añadido: ${props.product.name}`)
  } catch (error) {
    emit('notify', error.message || 'Error al añadir al carrito', 'error')
  }
}
</script>
