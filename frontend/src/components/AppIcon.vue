<template>
  <!-- Decorativo siempre: el nombre accesible lo pone el botón o el enlace que lo contiene. -->
  <span class="app-icon" translate="no" aria-hidden="true">{{ name }}</span>
</template>

<script setup>
defineProps({
  name: { type: String, required: true }
})
</script>
