<template>
  <dl class="space-y-3">
    <div class="flex justify-between gap-4 text-text-muted">
      <dt>Subtotal ({{ formatItems(cart.totalItems) }})</dt>
      <dd class="tabular-nums">{{ formatPrice(cart.totalPrice) }}</dd>
    </div>
    <div class="flex justify-between gap-4 text-text-muted">
      <dt>Entrega</dt>
      <dd class="font-medium text-emerald-400">Recogida gratis</dd>
    </div>
    <div class="flex justify-between gap-4 border-t border-border-dark pt-4 text-xl font-bold">
      <dt>Total</dt>
      <dd class="tabular-nums">{{ formatPrice(cart.totalPrice) }}</dd>
    </div>
  </dl>
</template>

<script setup>
import { useCartStore } from '../stores/cart'
import { formatItems, formatPrice } from '../utils/format'

const cart = useCartStore()
</script>
