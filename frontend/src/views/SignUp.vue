<template>
  <AuthLayout
    :title="isVerifying ? 'Verifica tu correo' : content.fields.page_title"
    :subtitle="isVerifying ? `Hemos enviado un código a ${form.email}` : content.fields.page_subtitle"
    section="sign_up"
    :fallback="ROUTE_META['/signup'].hero"
  >
    <!-- Paso 1: datos de la cuenta -->
    <form v-if="!isVerifying" class="flex flex-col gap-6" novalidate @submit.prevent="handleSignUp">
      <div class="flex flex-col gap-2">
        <label for="name" class="field-label">Nombre</label>
        <input id="name" v-model="form.name" type="text" class="field" placeholder="Pepito Grillo" autocomplete="name" maxlength="100" required />
      </div>

      <div class="flex flex-col gap-2">
        <label for="email" class="field-label">Correo electrónico</label>
        <input id="email" v-model="form.email" type="email" class="field" placeholder="gienco@ejemplo.com" autocomplete="email" maxlength="254" required />
      </div>

      <div class="flex flex-col gap-3">
        <PasswordField v-model="form.password" name="password" label="Contraseña" placeholder="Ingresa tu contraseña" autocomplete="new-password" />
        <PasswordRules :password="form.password" />
      </div>

      <PasswordField v-model="form.confirmPassword" name="confirmPassword" label="Confirmar contraseña" placeholder="Confirma tu contraseña" autocomplete="new-password" />

      <label class="flex cursor-pointer items-start gap-3">
        <input id="terms" v-model="form.agreeToTerms" type="checkbox" class="checkbox" required />
        <span class="text-sm text-text-muted">
          He leído y acepto los
          <router-link to="/terminos" target="_blank" class="link">Términos y Condiciones</router-link>
          y la
          <router-link to="/privacidad" target="_blank" class="link">Política de Privacidad</router-link>
        </span>
      </label>

      <FormAlert :message="errorMessage" />

      <button type="submit" class="btn btn-primary" :disabled="isLoading">
        <AppIcon v-if="isLoading" name="refresh" class="animate-spin text-xl" />
        Crear cuenta
      </button>

      <p class="text-text-muted">
        ¿Ya tienes cuenta?
        <router-link to="/login" class="link inline-block py-2">Iniciar sesión</router-link>
      </p>
    </form>

    <!-- Paso 2: código del correo -->
    <form v-else class="flex flex-col gap-6" novalidate @submit.prevent="handleVerification">
      <div class="flex flex-col gap-2">
        <label for="code" class="field-label">Código de verificación</label>
        <input
          id="code"
          v-model.trim="verificationCode"
          v-focus
          type="text"
          inputmode="numeric"
          class="field text-center text-xl tracking-widest"
          placeholder="123456"
          autocomplete="one-time-code"
          maxlength="6"
          required
        />
      </div>

      <FormAlert :message="errorMessage" />

      <button type="submit" class="btn btn-primary" :disabled="isLoading">
        <AppIcon v-if="isLoading" name="refresh" class="animate-spin text-xl" />
        Confirmar cuenta
      </button>
      <button type="button" class="btn btn-secondary" :disabled="isLoading" @click="handleResendCode">Reenviar código</button>
      <button type="button" class="min-h-11 text-sm font-medium text-text-muted transition-colors hover:text-white" @click="backToForm">
        ¿Correo incorrecto? Volver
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
import { useContent } from '../composables/useContent'
import { ROUTE_META } from '../router/routeMeta'
import { useAuthStore } from '../stores/auth'
import { useNotificationStore } from '../stores/notification'
import { focusField, vFocus } from '../utils/forms'
import { passwordError } from '../utils/password'

const router = useRouter()
const authStore = useAuthStore()
const notificationStore = useNotificationStore()

/** Textos editables desde el panel admin (sección "sign_up"). */
const content = useContent('sign_up', {
  page_title: 'REGISTRARSE',
  page_subtitle: 'Crea tu cuenta y forma parte de este gran proyecto.'
})

// Lo manda el login cuando la cuenta existe pero falta confirmar el correo
const pendingEmail = window.history.state?.verifyEmail || ''

const form = ref({
  name: '',
  email: pendingEmail,
  password: '',
  confirmPassword: '',
  agreeToTerms: false
})
const verificationCode = ref('')
const isVerifying = ref(Boolean(pendingEmail))
const isLoading = ref(false)
const errorMessage = ref('')

const normalizedEmail = () => form.value.email.trim().toLowerCase()

/** @returns {string[]} Campo que falla y mensaje, o vacío si todo está bien. */
function validate() {
  const { name, password, confirmPassword, agreeToTerms } = form.value
  if (!name.trim()) return ['name', 'Por favor ingresa tu nombre.']
  if (!normalizedEmail()) return ['email', 'Por favor ingresa tu correo electrónico.']
  const error = passwordError(password)
  if (error) return ['password', error]
  if (password !== confirmPassword) return ['confirmPassword', '¡Las contraseñas no coinciden!']
  if (!agreeToTerms) return ['terms', 'Debes aceptar los Términos y Condiciones y la Política de Privacidad para continuar.']
  return []
}

async function handleSignUp(event) {
  const [field, error = ''] = validate()
  errorMessage.value = error
  if (error) return focusField(event, field)

  isLoading.value = true
  const result = await authStore.register(normalizedEmail(), form.value.password, form.value.name.trim())
  isLoading.value = false

  if (!result.success) {
    errorMessage.value = result.error
  } else if (!result.isSignUpComplete) {
    isVerifying.value = true
  } else {
    await notificationStore.alert('¡Cuenta creada exitosamente! Por favor inicia sesión.', 'Registro Exitoso')
    router.push('/login')
  }
}

async function handleVerification(event) {
  errorMessage.value = ''
  if (!/^\d{6}$/.test(verificationCode.value)) {
    errorMessage.value = 'El código debe ser de 6 dígitos numéricos.'
    return focusField(event, 'code')
  }

  isLoading.value = true
  const result = await authStore.confirmRegistration(normalizedEmail(), verificationCode.value)
  isLoading.value = false

  if (result.success) {
    await notificationStore.alert('¡Cuenta verificada correctamente! Ahora puedes iniciar sesión.', 'Verificación Exitosa')
    router.push('/login')
  } else {
    errorMessage.value = result.error
  }
}

async function handleResendCode() {
  errorMessage.value = ''
  isLoading.value = true
  const result = await authStore.resendCode(normalizedEmail())
  isLoading.value = false

  if (result.success) {
    await notificationStore.alert('Código reenviado. Revisa tu bandeja de entrada.', 'Código Enviado')
  } else {
    errorMessage.value = result.error
  }
}

function backToForm() {
  isVerifying.value = false
  errorMessage.value = ''
}
</script>
