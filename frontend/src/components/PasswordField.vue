<template>
  <div class="flex flex-col gap-2">
    <div class="flex items-center justify-between gap-4">
      <label :for="id" class="field-label">{{ label }}</label>
      <slot name="action" />
    </div>
    <div class="relative">
      <input
        :id="id"
        v-model="password"
        :type="visible ? 'text' : 'password'"
        class="field pr-12"
        maxlength="128"
        required
        v-bind="$attrs"
      />
      <button
        type="button"
        class="btn-icon absolute right-0.5 top-0.5 text-neutral-400"
        :aria-label="`${visible ? 'Ocultar' : 'Mostrar'} contraseña`"
        :aria-pressed="visible"
        @click="visible = !visible"
      >
        <AppIcon :name="visible ? 'visibility_off' : 'visibility'" class="text-xl" />
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, useId } from 'vue'
import AppIcon from './AppIcon.vue'

defineOptions({ inheritAttrs: false })
defineProps({
  label: { type: String, required: true }
})

const password = defineModel({ type: String, required: true })
const visible = ref(false)
const id = useId()
</script>
