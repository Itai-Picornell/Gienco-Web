<template>
  <div class="page-container py-12 md:py-16">
    <h1>Finalizar pedido</h1>
    <p class="mt-3 max-w-prose text-text-muted">
      Confirma tus datos y completa el pago por Bizum una vez recibido el email de confirmación.
    </p>

    <div class="mt-10 grid items-start gap-10 lg:grid-cols-[1fr_22rem]">
      <form class="flex flex-col gap-6" novalidate @submit.prevent="handleSubmit">
        <h2>Datos de contacto</h2>

        <!-- Vienen de la cuenta: informativos, no editables -->
        <dl class="grid gap-4 sm:grid-cols-2">
          <div class="min-w-0">
            <dt class="field-label text-text-muted">Nombre</dt>
            <dd class="mt-1 break-words">{{ displayName || '—' }}</dd>
          </div>
          <div class="min-w-0">
            <dt class="field-label text-text-muted">Email</dt>
            <dd class="mt-1 break-all">{{ userEmail || '—' }}</dd>
          </div>
          <p class="text-sm text-text-muted sm:col-span-2">
            Estos datos vienen de tu cuenta. Si alguno no es correcto, dínoslo en las notas.
          </p>
        </dl>

        <div class="flex flex-col gap-2">
          <label for="phone" class="field-label">Teléfono móvil (obligatorio)</label>
          <div class="relative">
            <span class="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" aria-hidden="true">+34</span>
            <input
              id="phone"
              v-model="form.phoneLocal"
              type="tel"
              inputmode="numeric"
              autocomplete="tel-national"
              maxlength="9"
              placeholder="612345678"
              class="field pl-14"
              aria-describedby="phone-help"
              :disabled="isSubmitting"
              required
              @input="onPhoneInput"
            />
          </div>
          <p id="phone-help" class="text-sm text-text-muted">
            Solo se usa para coordinar la recogida por WhatsApp tras confirmar el pago. España (+34).
          </p>
        </div>

        <div class="flex flex-col gap-2">
          <label for="notes" class="field-label">Notas para el pedido (opcional)</label>
          <textarea
            id="notes"
            v-model="form.notes"
            maxlength="500"
            rows="3"
            placeholder="¿Algo que debamos saber? (preferencias de recogida, comentarios...)"
            class="field h-auto resize-y py-3"
            :disabled="isSubmitting"
          ></textarea>
          <p class="text-sm tabular-nums text-text-muted">{{ form.notes.length }} / 500</p>
        </div>

        <label class="flex cursor-pointer items-start gap-3">
          <input id="terms" v-model="form.termsAccepted" type="checkbox" class="checkbox" :disabled="isSubmitting" required />
          <span class="text-sm text-text-muted">
            He leído y acepto los
            <router-link to="/terminos" target="_blank" class="link">términos del servicio</router-link>
            y la
            <router-link to="/privacidad" target="_blank" class="link">política de privacidad</router-link>.
            Entiendo que el pago se realiza por Bizum y que recibiré un email con las instrucciones.
          </span>
        </label>

        <!-- Junto al botón: en el móvil se ve sin tener que subir -->
        <FormAlert :message="errorMessage" />

        <div class="flex flex-col-reverse gap-3 sm:flex-row">
          <router-link to="/cart" class="btn btn-secondary sm:flex-1">Volver al carrito</router-link>
          <button type="submit" class="btn btn-primary sm:flex-1" :disabled="isSubmitting">
            <AppIcon v-if="isSubmitting" name="refresh" class="animate-spin text-xl" />
            Confirmar pedido
          </button>
        </div>
      </form>

      <section class="panel p-6 lg:sticky lg:top-24" aria-labelledby="summary">
        <h2 id="summary" class="text-h3">Tu pedido</h2>
        <ul class="my-6 divide-y divide-line border-y border-line">
          <li v-for="item in cartStore.items" :key="`${item.id}-${item.size}`" class="flex items-center gap-3 py-3">
            <img :src="item.image" alt="" width="600" height="600" class="aspect-[9/8] w-16 flex-none rounded-lg object-cover" />
            <div class="min-w-0 flex-1 text-sm">
              <p class="font-medium">{{ item.name }}</p>
              <p class="text-text-muted">Talla <span class="uppercase">{{ item.size }}</span> · x{{ item.quantity }}</p>
            </div>
            <p class="text-sm font-semibold tabular-nums">{{ formatPrice(item.price * item.quantity) }}</p>
          </li>
        </ul>
        <OrderTotals />
        <p class="mt-6 text-sm text-text-muted">
          El pago se hace por <strong class="text-white">Bizum</strong> tras confirmar el pedido. Recibirás un email con
          el número y las instrucciones.
        </p>
      </section>
    </div>
  </div>
</template>

<script setup>
/**
 * @file Checkout.vue
 * @description Pantalla de finalización del pedido.
 *
 * Flujo:
 *   1. Con el carrito vacío, volver a /products. La sesión la comprueba el router.
 *   2. Mostrar formulario con teléfono y notas. Nombre/email vienen del JWT
 *      y no son editables aquí.
 *   3. Al enviar, transformar los items del carrito al formato de la API
 *      (productId, variant, unitPrice) y POST al backend.
 *   4. Si éxito, guardar el resultado en sessionStorage y redirigir a
 *      /pedido/exito. El backend envía el email con instrucciones de Bizum.
 *
 * Seguridad:
 *   · El precio se envía pero el backend lo recalcula — el cliente no es
 *     fuente de verdad para importes.
 *   · El email del cliente se extrae del JWT en la Lambda, no del body —
 *     no se puede falsificar identidad aunque manipulen el cliente.
 *   · Toda interpolación usa {{ }} (Vue escapa HTML por defecto). Sin v-html.
 *   · Doble defensa contra envío múltiple: flag isSubmitting + disabled.
 */
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import AppIcon from '../components/AppIcon.vue'
import FormAlert from '../components/FormAlert.vue'
import OrderTotals from '../components/OrderTotals.vue'
import { useCartStore } from '../stores/cart'
import { useAuthStore } from '../stores/auth'
import { useNotificationStore } from '../stores/notification'
import { post } from '../services/api'
import { focusField } from '../utils/forms'
import { formatPrice } from '../utils/format'

const router = useRouter()
const cartStore = useCartStore()
const authStore = useAuthStore()
const notificationStore = useNotificationStore()

const API_URL = import.meta.env.VITE_API_URL || ''
const ORDERS_ENDPOINT = `${API_URL}/orders`

// ─── Estado del formulario ───────────────────────────────────────────────────

const form = ref({
  phoneLocal: '',     // Solo los 9 dígitos nacionales (España)
  notes: '',
  termsAccepted: false
})

const isSubmitting = ref(false)
const errorMessage = ref('')

// ─── Datos del usuario (informativos) ────────────────────────────────────────

const userEmail = computed(() =>
  authStore.userAttributes?.email ||
  authStore.user?.signInDetails?.loginId ||
  ''
)

const displayName = computed(() => {
  const given  = (authStore.userAttributes?.given_name || '').trim()
  const family = (authStore.userAttributes?.family_name || '').trim()
  const full   = `${given} ${family}`.trim()
  if (full) return full
  return (authStore.userAttributes?.name || '').trim()
})

// ─── Helpers ─────────────────────────────────────────────────────────────────

/**
 * Filtra todo lo que no sea un dígito mientras el usuario escribe el teléfono.
 * Evita pegar texto con espacios, guiones o el prefijo +34 al inicio.
 *
 * @param {Event} e
 */
function onPhoneInput(e) {
  const digits = (e.target.value || '').replace(/\D/g, '').slice(0, 9)
  form.value.phoneLocal = digits
}

/**
 * Valida los campos del formulario antes de enviar.
 *
 * @returns {string[]} Mensaje de error y campo que hay que corregir (si es uno), o vacío si está todo OK.
 */
function validateForm() {
  if (cartStore.items.length === 0) {
    return ['Tu carrito está vacío.']
  }
  if (!userEmail.value) {
    return ['No se pudo verificar tu email. Cierra sesión e inicia sesión de nuevo.']
  }
  if (!displayName.value) {
    return ['Tu cuenta no tiene un nombre asociado. Escríbenos a giencoband@gmail.com y lo arreglamos.']
  }
  if (!/^\d{9}$/.test(form.value.phoneLocal)) {
    return ['Introduce un teléfono móvil válido de 9 dígitos.', 'phone']
  }
  if (!form.value.termsAccepted) {
    return ['Debes aceptar los términos del servicio para continuar.', 'terms']
  }
  if (form.value.notes.length > 500) {
    return ['Las notas no pueden exceder 500 caracteres.', 'notes']
  }
  return []
}

// ─── Submit ──────────────────────────────────────────────────────────────────

async function handleSubmit(event) {
  if (isSubmitting.value) return
  errorMessage.value = ''

  const [error, field] = validateForm()
  if (error) {
    errorMessage.value = error
    return focusField(event, field)
  }

  if (!API_URL) {
    errorMessage.value = 'El servicio de pedidos no está configurado. Contacta con soporte.'
    return
  }

  isSubmitting.value = true

  try {
    // Transformamos los items al formato que espera la Lambda
    const items = cartStore.items.map(item => ({
      productId: item.id,
      name:      item.name,
      variant:   item.size,
      quantity:  Number(item.quantity),
      unitPrice: Number(item.price)
    }))

    // Mandamos email y nombre porque el access token de Cognito no los incluye.
    // La Lambda los acepta como fallback (sigue confiando en el `sub` del JWT
    // como identidad real, así que no se puede impersonar a otro usuario).
    const payload = {
      customerEmail: userEmail.value,
      customerName:  displayName.value,
      customerPhone: `34${form.value.phoneLocal.trim()}`,
      customerNotes: form.value.notes.trim(),
      items
    }

    const result = await post(ORDERS_ENDPOINT, payload)

    if (!result?.orderId) {
      throw new Error('Respuesta del servidor inválida.')
    }

    // Guardamos los datos del pedido en sessionStorage para mostrarlos en
    // la página de éxito. sessionStorage se limpia al cerrar la pestaña,
    // así que no quedan rastros del pedido si el usuario se va.
    try {
      sessionStorage.setItem('gienco-last-order', JSON.stringify({
        orderId:     result.orderId,
        totalAmount: result.totalAmount,
        status:      result.status || 'pending_payment',
        customerEmail: userEmail.value,
        createdAt:   new Date().toISOString()
      }))
    } catch {
      // Si sessionStorage falla (modo privado, etc.) no es crítico
    }

    cartStore.clearCart()
    router.push('/pedido/exito')

  } catch (error) {
    errorMessage.value = error?.message || 'No se pudo procesar el pedido. Inténtalo de nuevo.'
    if (import.meta.env.DEV) console.error('[Checkout] Error:', error)
  } finally {
    isSubmitting.value = false
  }
}

// ─── Guardas de entrada ──────────────────────────────────────────────────────

// La sesión ya la comprueba el router (requiresAuth).
onMounted(() => {
  if (cartStore.items.length === 0) {
    notificationStore.alert('Tu carrito está vacío.', 'Carrito Vacío')
    router.replace('/products')
  }
})
</script>
