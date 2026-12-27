<template>
  <AuthLayout :title="content.fields.page_title" section="login" :fallback="ROUTE_META['/login'].hero">
    <form class="flex flex-col gap-6" novalidate @submit.prevent="handleLogin">
      <div class="flex flex-col gap-2">
        <label for="email" class="field-label">Correo electrónico</label>
        <input
          id="email"
          v-model="form.email"
          type="email"
          class="field"
          placeholder="gienco@ejemplo.com"
          autocomplete="username"
          maxlength="254"
          required
        />
      </div>

      <!-- El enlace va detrás del campo: del correo, el tabulador pasa directo a la contraseña -->
      <div class="flex flex-col">
        <PasswordField
          v-model="form.password"
          name="password"
          label="Contraseña"
          placeholder="Ingresa tu contraseña"
          autocomplete="current-password"
        />
        <router-link to="/login/reset" class="link -mb-3 self-end py-3 text-sm">¿Olvidaste tu contraseña?</router-link>
      </div>

      <FormAlert :message="errorMessage" />

      <button type="submit" class="btn btn-primary" :disabled="isLoading">
        <AppIcon v-if="isLoading" name="refresh" class="animate-spin text-xl" />
        Iniciar sesión
      </button>
    </form>

    <p class="mt-6 text-text-muted">
      ¿No tienes cuenta?
      <router-link to="/signup" class="link inline-block py-2">Regístrate gratis</router-link>
    </p>
  </AuthLayout>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AppIcon from '../components/AppIcon.vue'
import AuthLayout from '../components/AuthLayout.vue'
import FormAlert from '../components/FormAlert.vue'
import PasswordField from '../components/PasswordField.vue'
import { useContent } from '../composables/useContent'
import { ROUTE_META } from '../router/routeMeta'
import { useAuthStore } from '../stores/auth'
import { focusField } from '../utils/forms'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

/** Textos editables desde el panel admin (sección "login"). */
const content = useContent('login', {
  page_title: 'INICIAR SESIÓN'
})

const form = ref({ email: '', password: '' })
const errorMessage = ref('')
const isLoading = ref(false)

/**
 * SEGURIDAD: solo permite volver a rutas de esta web.
 * Previene Open Redirect: ?redirect=https://phishing.com
 */
function getSafeRedirectPath(path) {
  if (typeof path !== 'string') return '/'
  try {
    const url = new URL(path, window.location.origin)
    return url.origin === window.location.origin ? url.pathname + url.search + url.hash : '/'
  } catch {
    return '/'
  }
}

// Al entrar, o si ya había una sesión abierta, vuelve a la página de la que venía.
watch(
  () => authStore.isAuthenticated,
  (isAuthenticated) => {
    if (isAuthenticated) router.replace(getSafeRedirectPath(route.query.redirect))
  },
  { immediate: true }
)

async function handleLogin(event) {
  errorMessage.value = ''
  const email = form.value.email.trim().toLowerCase()

  if (!email || !form.value.password) {
    errorMessage.value = 'Por favor completa todos los campos.'
    return focusField(event, email ? 'password' : 'email')
  }

  isLoading.value = true
  const result = await authStore.login(email, form.value.password)
  isLoading.value = false

  if (result === 'unverified') {
    // Cuenta creada pero sin confirmar: otro código y a la pantalla donde se escribe
    await authStore.resendCode(email)
    router.push({ path: '/signup', state: { verifyEmail: email } })
  } else if (!result) {
    errorMessage.value = authStore.authError
    form.value.password = ''
    focusField(event, 'password')
  }
}
</script>
