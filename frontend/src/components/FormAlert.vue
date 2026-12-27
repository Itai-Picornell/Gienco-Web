<template>
  <!-- El contenedor existe siempre: así el lector de pantalla anuncia el mensaje cuando aparece.
       Vacío no ocupa: -mt-6 compensa el gap-6 de los formularios. -->
  <div role="alert" class="empty:-mt-6">
    <p
      v-if="message"
      class="flex items-start gap-3 rounded-lg border p-3 text-sm font-medium"
      :class="type === 'error'
        ? 'border-red-500/50 bg-red-500/10 text-red-300'
        : 'border-emerald-500/50 bg-emerald-500/10 text-emerald-300'"
    >
      <AppIcon :name="type === 'error' ? 'error' : 'check_circle'" class="text-xl" />
      <span>{{ message }}</span>
    </p>
  </div>
</template>

<script setup>
import AppIcon from './AppIcon.vue'

defineProps({
  message: { type: String, default: '' },
  type: { type: String, default: 'error' }
})
</script>
