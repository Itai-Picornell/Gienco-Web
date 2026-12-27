<template>
  <BaseDialog
    :open="store.showModal"
    :label="store.modalTitle"
    class="panel m-auto w-[calc(100%-2rem)] max-w-md p-6 text-white shadow-2xl backdrop:bg-black/75 sm:p-8"
    @close="store.closeModal(!isConfirm)"
  >
    <h2 class="text-h3">{{ store.modalTitle }}</h2>
    <p class="mt-3 whitespace-pre-line text-text-muted">{{ store.modalMessage }}</p>
    <div class="mt-8 flex flex-wrap justify-end gap-3">
      <button v-if="isConfirm" type="button" class="btn btn-secondary" @click="store.closeModal(false)">
        Cancelar
      </button>
      <button type="button" class="btn btn-primary" @click="store.closeModal(true)">
        {{ isConfirm ? 'Confirmar' : 'Aceptar' }}
      </button>
    </div>
  </BaseDialog>
</template>

<script setup>
import { computed } from 'vue'
import BaseDialog from './BaseDialog.vue'
import { useNotificationStore } from '../stores/notification'

const store = useNotificationStore()
const isConfirm = computed(() => store.modalType === 'confirm')
</script>
