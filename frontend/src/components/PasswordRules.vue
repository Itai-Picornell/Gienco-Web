<template>
  <ul class="grid grid-cols-2 gap-x-4 gap-y-1 text-sm" aria-label="Requisitos de la contraseña">
    <li
      v-for="rule in PASSWORD_RULES"
      :key="rule.label"
      class="flex items-center gap-1"
      :class="rule.test(password) ? 'text-emerald-400' : 'text-neutral-400'"
    >
      <AppIcon v-if="rule.test(password)" name="check" class="text-base" />
      <span v-else class="size-1.5 rounded-full border border-current" aria-hidden="true"></span>
      {{ rule.label }}
      <span class="sr-only">{{ rule.test(password) ? '(cumplido)' : '(pendiente)' }}</span>
    </li>
  </ul>
</template>

<script setup>
import AppIcon from './AppIcon.vue'
import { PASSWORD_RULES } from '../utils/password'

defineProps({
  password: { type: String, required: true }
})
</script>
