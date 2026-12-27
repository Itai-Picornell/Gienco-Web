<template>
  <article class="flex flex-col">
    <!-- 9/8 recorta un poco arriba y abajo: las fotos de las camisetas traen ahí una franja de otro tono -->
    <img
      :src="product.image"
      :alt="product.name"
      width="600"
      height="600"
      class="aspect-[9/8] w-full rounded-xl object-cover"
    />

    <!-- El precio es el de una unidad y no cambia con la cantidad: el total se ve en el carrito -->
    <div class="mt-4 flex flex-1 items-start justify-between gap-4">
      <h2 class="text-h3">{{ product.name }}</h2>
      <p class="whitespace-nowrap text-lg font-semibold tabular-nums">{{ formatPrice(product.price) }}</p>
    </div>

    <fieldset ref="sizes" class="mt-4">
      <legend class="field-label">Talla<span class="sr-only"> de {{ product.name }}</span></legend>
      <div class="mt-2 grid grid-cols-[repeat(auto-fit,minmax(2.75rem,1fr))] gap-2">
        <label v-for="option in product.sizes" :key="option" class="relative cursor-pointer">
          <input v-model="size" type="radio" class="peer sr-only" :name="`size-${product.id}`" :value="option" />
          <span
            class="flex h-11 items-center justify-center rounded-lg border border-control text-sm font-medium uppercase transition-colors hover:border-white peer-checked:border-gold peer-checked:bg-gold peer-checked:text-black peer-focus-visible:outline-2 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-gold"
          >
            {{ option }}
          </span>
        </label>
      </div>
    </fieldset>

    <div class="mt-4 flex gap-3">
      <QuantityField v-model="quantity" :max="available" :label="`Cantidad de ${product.name}`" />
      <button type="button" class="btn btn-primary flex-1 px-3" :disabled="available === 0" @click="add">
        Añadir al carrito
        <span class="sr-only">: {{ product.name }}</span>
      </button>
    </div>
  </article>
</template>

<script setup>
import { computed, ref, useTemplateRef } from 'vue'
import QuantityField from './QuantityField.vue'
import { useCartStore } from '../stores/cart'
import { formatPrice } from '../utils/format'

const props = defineProps({
  product: { type: Object, required: true }
})
const emit = defineEmits(['notify'])

const cart = useCartStore()
const sizes = useTemplateRef('sizes')
const size = ref(null)
const quantity = ref(1)

/** Unidades que aún se pueden pedir: el límite cuenta todas las tallas del carrito. */
const available = computed(() => Math.max(0, props.product.maxorder - cart.getProductQuantity(props.product.id)))

let lastAdded = 0

function add() {
  // Un doble clic no añade dos veces
  if (Date.now() - lastAdded < 500) return
  if (!size.value) {
    sizes.value.querySelector('input')?.focus()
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
