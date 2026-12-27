<template>
  <div class="flex h-12 w-32 flex-none items-center rounded-lg border border-control" role="group" :aria-label="label">
    <button type="button" class="btn-icon" aria-label="Una menos" :disabled="quantity <= 1" @click="set(quantity - 1)">
      <AppIcon name="remove" class="text-xl" />
    </button>
    <input
      type="text"
      inputmode="numeric"
      class="w-full min-w-0 self-stretch bg-transparent text-center font-medium tabular-nums"
      :value="quantity"
      aria-label="Unidades"
      @change="onInput"
    />
    <button type="button" class="btn-icon" aria-label="Una más" :disabled="quantity >= max" @click="set(quantity + 1)">
      <AppIcon name="add" class="text-xl" />
    </button>
  </div>
</template>

<script setup>
import { nextTick } from 'vue'
import AppIcon from './AppIcon.vue'

const props = defineProps({
  label: { type: String, required: true },
  max: { type: Number, required: true }
})
const quantity = defineModel({ type: Number, required: true })

/** Siempre entre 1 y el máximo, aunque se escriba otra cosa. */
function set(value) {
  quantity.value = Math.min(Math.max(1, parseInt(value, 10) || 1), Math.max(1, props.max))
}

async function onInput(event) {
  set(event.target.value)
  await nextTick()
  event.target.value = quantity.value
}
</script>
