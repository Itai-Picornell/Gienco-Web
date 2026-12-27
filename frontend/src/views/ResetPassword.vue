<template>
  <AuthLayout
    title="RESTABLECER CONTRASEÑA"
    :subtitle="codeSent ? 'Si el correo está registrado, recibirás un código de verificación.' : ''"
    section="login"
    :fallback="ROUTE_META['/login/reset'].hero"
  >
    <!-- Paso 1: pedir el código -->
    <form v-if="!codeSent" class="flex flex-col gap-6" novalidate @submit.prevent="requestCode">
      <div class="flex flex-col gap-2">
        <label for="email" class="field-label">Correo electrónico</label>
        <input id="email" v-model.trim="email" type="email" class="field" placeholder="gienco@ejemplo.com" autocomplete="email" maxlength="254" required />
      </div>

      <FormAlert :message="errorMessage" />

      <button type="submit" class="btn btn-primary" :disabled="isLoading">
        <AppIcon v-if="isLoading" name="refresh" class="animate-spin text-xl" />
        Enviar código
      </button>
      <router-link to="/login" class="btn btn-secondary">Volver al inicio de sesión</router-link>
    </form>

    <!-- Paso 2: código y contraseña nueva -->
    <form v-else class="flex flex-col gap-6" novalidate @submit.prevent="changePassword">
      <div class="flex flex-col gap-2">
        <label for="code" class="field-label">Código de verificación</label>
        <input
          id="code"
          v-model.trim="code"
          type="text"
          inputmode="numeric"
          class="field text-center text-xl tracking-widest"
          placeholder="123456"
          autocomplete="one-time-code"
          maxlength="6"
          required
        />
      </div>

      <div class="flex flex-col gap-3">
        <PasswordField v-model="password" label="Nueva contraseña" placeholder="Ingresa tu nueva contraseña" autocomplete="new-password" />
        <PasswordRules :password="password" />
      </div>

      <PasswordField v-model="confirmPassword" label="Confirmar nueva contraseña" placeholder="Confirma tu nueva contraseña" autocomplete="new-password" />

      <FormAlert :message="errorMessage" />

      <button type="submit" class="btn btn-primary" :disabled="isLoading">
        <AppIcon v-if="isLoading" name="refresh" class="animate-spin text-xl" />
        Restablecer contraseña
      </button>
      <button type="button" class="btn btn-secondary" :disabled="isLoading" @click="startAgain">
        ¿No recibiste el código?
      </button>
    </form>
  </AuthLayout>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import AppIcon from '../components/AppIcon.vue'
import AuthLayout from '../components/AuthLayout.vue'
import FormAlert from '../components/FormAlert.vue'
import PasswordField from '../components/PasswordField.vue'
import PasswordRules from '../components/PasswordRules.vue'
import { ROUTE_META } from '../router/routeMeta'
import { useAuthStore } from '../stores/auth'
import { useNotificationStore } from '../stores/notification'
import { passwordError } from '../utils/password'

const router = useRouter()
const authStore = useAuthStore()
const notificationStore = useNotificationStore()

const email = ref('')
const code = ref('')
const password = ref('')
const confirmPassword = ref('')
const codeSent = ref(false)
const isLoading = ref(false)
const errorMessage = ref('')

async function requestCode() {
  errorMessage.value = ''
  if (!email.value.includes('@')) {
    errorMessage.value = 'Por favor ingresa tu correo electrónico.'
    return
  }

  isLoading.value = true
  const result = await authStore.forgotPassword(email.value.toLowerCase())
  isLoading.value = false

  if (result.success) codeSent.value = true
  else errorMessage.value = result.error
}

function validate() {
  if (!/^\d{6}$/.test(code.value)) return 'El código debe ser de 6 dígitos numéricos.'
  const error = passwordError(password.value)
  if (error) return error
  if (password.value !== confirmPassword.value) return '¡Las contraseñas no coinciden!'
  return ''
}

async function changePassword() {
  errorMessage.value = validate()
  if (errorMessage.value) return

  isLoading.value = true
  const result = await authStore.confirmForgotPassword(email.value.toLowerCase(), code.value, password.value)
  isLoading.value = false

  if (result.success) {
    await notificationStore.alert('¡Contraseña restablecida correctamente! Ahora puedes iniciar sesión.', 'Contraseña Restablecida')
    router.push('/login')
  } else {
    errorMessage.value = result.error
  }
}

/** Vuelve al paso 1 para revisar el correo y pedir otro código. */
function startAgain() {
  codeSent.value = false
  errorMessage.value = ''
}
</script>
