<template>
  <!-- <dialog> nativo: el navegador se encarga del foco, de la tecla Escape y de bloquear el fondo. -->
  <!-- autofocus: el foco va a la ventana y no a su primer botón, que en Safari se veía marcado al abrir. -->
  <dialog
    ref="dialog"
    autofocus
    class="outline-none"
    :aria-label="label"
    @cancel.prevent="emit('close')"
    @click.self="emit('close')"
  >
    <slot v-if="open" />
  </dialog>
</template>

<script setup>
import { onMounted, useTemplateRef, watch } from 'vue'

const props = defineProps({
  open: { type: Boolean, required: true },
  label: { type: String, required: true }
})
const emit = defineEmits(['close'])

const dialog = useTemplateRef('dialog')

function sync() {
  if (props.open) dialog.value.showModal()
  else dialog.value.close()
}

watch(() => props.open, sync, { flush: 'post' })
onMounted(() => {
  if (props.open) sync()
})
</script>
