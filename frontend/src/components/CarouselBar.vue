<template>
  <div class="flex">
    <button
      v-for="n in count"
      :key="n"
      type="button"
      class="flex h-11 flex-1 items-center px-0.75"
      :aria-label="`Ver la foto ${n} de ${count}`"
      :aria-current="n - 1 === current"
      @click="emit('go', n - 1)"
    >
      <span class="h-0.75 w-full overflow-hidden rounded-full bg-white/35">
        <span
          v-if="n - 1 === current"
          class="block size-full origin-left bg-gold"
          :class="{ 'is-filling': duration }"
          :style="{ animationDuration: `${duration}ms` }"
        ></span>
      </span>
    </button>
  </div>
</template>

<script setup>
/** Barra de un carrusel: una parte por foto, con la actual en dorado. */
defineProps({
  count: { type: Number, required: true },
  current: { type: Number, required: true },
  /** Milisegundos que tarda en llenarse la foto actual; 0 si no pasan solas. */
  duration: { type: Number, default: 0 }
})
const emit = defineEmits(['go'])
</script>

<style scoped>
.is-filling {
  animation: fill linear;
}
@keyframes fill {
  from { transform: scaleX(0); }
}
</style>
