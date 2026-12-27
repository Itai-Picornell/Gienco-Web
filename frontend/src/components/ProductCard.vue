<template>
  <article class="relative">
    <!-- 9/8 recorta un poco arriba y abajo: las fotos de las camisetas traen ahí una franja de otro tono -->
    <img
      :src="product.image"
      :alt="product.name"
      width="600"
      height="600"
      class="aspect-[9/8] w-full rounded-xl object-cover"
    />

    <div class="mt-4 flex items-center justify-between gap-4">
      <div>
        <h2 class="text-h3">{{ product.name }}</h2>
        <p class="mt-1 text-lg font-semibold tabular-nums">{{ formatPrice(product.price) }}</p>
      </div>
      <!-- after: toda la tarjeta abre las opciones, no solo el botón -->
      <button
        type="button"
        class="btn btn-secondary flex-none after:absolute after:inset-0"
        aria-haspopup="dialog"
        @click="isOpen = true"
      >
        Elegir talla
        <span class="sr-only">de {{ product.name }}</span>
      </button>
    </div>

    <!-- Las opciones salen solo al elegir una camiseta: panel desde abajo en móvil, ventana en escritorio -->
    <BaseDialog
      :open="isOpen"
      :label="product.name"
      class="sheet panel-float mx-auto mb-0 mt-auto max-h-[92dvh] w-full max-w-lg rounded-b-none text-white max-sm:border-x-0 max-sm:border-b-0 backdrop:bg-black/75 sm:mb-auto sm:rounded-b-xl md:max-w-4xl"
      @close="isOpen = false"
    >
      <div class="md:grid md:grid-cols-2">
        <div class="overflow-hidden">
        <!-- scale-110: deja fuera las franjas de la foto cuando se ve cuadrada -->
        <img
          :src="product.image"
          alt=""
          width="600"
          height="600"
          class="aspect-[4/3] max-h-[38dvh] w-full object-cover object-[50%_25%] md:aspect-auto md:h-full md:max-h-none md:scale-110 md:object-center"
        />
      </div>

        <div class="flex flex-col gap-6 p-5 md:p-8">
          <div class="flex items-start justify-between gap-4">
            <div>
              <h2 class="text-h2">{{ product.name }}</h2>
              <!-- El precio es el de una unidad y no cambia con la cantidad: el total se ve en el carrito -->
              <p class="mt-1 text-xl font-semibold tabular-nums">{{ formatPrice(product.price) }}</p>
            </div>
            <button type="button" class="btn-icon -mr-2.5 -mt-1.5" aria-label="Cerrar" @click="isOpen = false">
              <AppIcon name="close" />
            </button>
          </div>

          <fieldset ref="sizes">
            <legend class="field-label">Talla</legend>
            <div class="mt-2 grid grid-cols-[repeat(auto-fit,minmax(2.75rem,1fr))] gap-2">
              <label v-for="option in product.sizes" :key="option" class="relative cursor-pointer">
                <input v-model="size" type="radio" class="peer sr-only" :name="`size-${product.id}`" :value="option" />
                <span
                  class="flex h-12 items-center justify-center rounded-lg border border-control text-sm font-medium uppercase transition-colors hover:border-white peer-checked:border-gold peer-checked:bg-gold peer-checked:text-black peer-focus-visible:outline-2 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-gold"
                >
                  {{ option }}
                </span>
              </label>
            </div>
          </fieldset>

          <div class="flex items-center justify-between gap-4">
            <span class="field-label" aria-hidden="true">Unidades</span>
            <QuantityField v-model="quantity" :max="available" :label="`Cantidad de ${product.name}`" />
          </div>

          <FormAlert :message="error" />

          <button type="button" class="btn btn-primary w-full" :disabled="available === 0" @click="add">
            Añadir al carrito
          </button>
        </div>
      </div>
    </BaseDialog>
  </article>
</template>

<script setup>
import { computed, ref, useTemplateRef, watch } from 'vue'
import AppIcon from './AppIcon.vue'
import BaseDialog from './BaseDialog.vue'
import FormAlert from './FormAlert.vue'
import QuantityField from './QuantityField.vue'
import { useCartStore } from '../stores/cart'
import { formatPrice } from '../utils/format'

const props = defineProps({
  product: { type: Object, required: true }
})
const emit = defineEmits(['added'])

const cart = useCartStore()
const sizes = useTemplateRef('sizes')
const size = ref(null)
const quantity = ref(1)
const isOpen = ref(false)
const error = ref('')

/** Unidades que aún se pueden pedir: el límite cuenta todas las tallas del carrito. */
const available = computed(() => Math.max(0, props.product.maxorder - cart.getProductQuantity(props.product.id)))

watch([size, quantity, isOpen], () => { error.value = '' })

function add() {
  if (!size.value) {
    sizes.value.querySelector('input')?.focus()
    error.value = 'Selecciona una talla primero'
    return
  }
  if (quantity.value > available.value) {
    error.value = `Máximo ${props.product.maxorder} unidades.`
    return
  }
  try {
    cart.addToCart(props.product, size.value, quantity.value)
    quantity.value = 1
    size.value = null
    isOpen.value = false
    emit('added')
  } catch (cause) {
    error.value = cause.message || 'Error al añadir al carrito'
  }
}
</script>

<style scoped>
.sheet[open] {
  animation: rise 0.35s cubic-bezier(0.16, 1, 0.3, 1);
}
@keyframes rise {
  from { transform: translateY(3rem); opacity: 0; }
}
</style>
