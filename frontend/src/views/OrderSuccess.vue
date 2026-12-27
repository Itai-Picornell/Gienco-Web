<template>
  <div class="page-container py-12 md:py-16">
    <!-- Sin datos del pedido (se cerró la pestaña o se entró por la dirección) -->
    <div v-if="!order" class="max-w-xl">
      <h1>No hay información reciente del pedido</h1>
      <p class="mt-4 text-text-muted">
        Si acabas de hacer un pedido, revisa tu correo electrónico: te hemos enviado todos los detalles.
      </p>
      <router-link to="/products" class="btn btn-primary mt-8">
        <AppIcon name="storefront" class="text-xl" />
        Volver a la tienda
      </router-link>
    </div>

    <template v-else>
      <AppIcon name="check_circle" class="text-6xl text-emerald-400" />
      <h1 class="mt-4 text-hero">¡Pedido recibido!</h1>
      <p class="mt-4 max-w-prose text-lg text-text-muted">
        Hemos registrado tu pedido. Para confirmarlo, completa el pago por <strong class="text-white">Bizum</strong>
        siguiendo las instrucciones que te hemos enviado por email.
      </p>

      <div class="mt-10 grid items-start gap-10 lg:grid-cols-[1fr_22rem]">
        <section aria-labelledby="next-steps">
          <h2 id="next-steps">¿Y ahora qué?</h2>
          <ol class="mt-6 divide-y divide-border-dark border-y border-border-dark">
            <li v-for="(step, index) in STEPS" :key="step.title" class="flex gap-5 py-5">
              <span class="font-display text-h2 text-gold" aria-hidden="true">{{ index + 1 }}</span>
              <div>
                <h3 class="font-sans text-base font-bold tracking-normal">{{ step.title }}</h3>
                <p class="mt-1 max-w-prose text-text-muted">{{ step.text }}</p>
                <p v-if="index === 0" class="mt-2 max-w-prose font-medium">
                  Es imprescindible incluir el número de pedido {{ order.orderId }} en el concepto para que podamos
                  identificar tu pago.
                </p>
              </div>
            </li>
          </ol>
        </section>

        <section class="panel p-6" aria-label="Datos del pedido">
          <dl class="space-y-5">
            <div>
              <dt class="text-sm text-text-muted">Número de pedido</dt>
              <dd class="mt-1 break-all text-xl font-bold">{{ order.orderId }}</dd>
            </div>
            <div>
              <dt class="text-sm text-text-muted">Total</dt>
              <dd class="mt-1 text-xl font-bold tabular-nums">{{ formatPrice(order.totalAmount) }}</dd>
            </div>
            <div>
              <dt class="text-sm text-text-muted">Plazo de pago</dt>
              <dd class="mt-1 font-bold">48 horas</dd>
              <dd class="mt-1 text-sm text-text-muted">
                Si no recibimos el Bizum en 48 horas, el pedido se cancelará automáticamente y tendrás que repetir el
                proceso.
              </dd>
            </div>
            <div>
              <dt class="text-sm text-text-muted">Email de confirmación enviado</dt>
              <dd class="mt-1 break-all font-medium">{{ order.customerEmail }}</dd>
              <dd class="mt-1 text-sm text-text-muted">
                Si no lo encuentras, revisa también la carpeta de spam o promociones.
              </dd>
            </div>
          </dl>
        </section>
      </div>

      <div class="mt-10 flex flex-col gap-3 sm:flex-row">
        <router-link to="/products" class="btn btn-primary">Seguir comprando</router-link>
        <router-link to="/" class="btn btn-secondary">Volver al inicio</router-link>
      </div>
    </template>
  </div>
</template>

<script setup>
/**
 * @file OrderSuccess.vue
 * @description Pantalla de confirmación tras crear un pedido.
 *
 * Lee los datos del último pedido desde sessionStorage (escritos por
 * Checkout.vue al recibir respuesta del backend). Es deliberadamente
 * "sin endpoint público": no consultamos al backend por orderId para evitar
 * exponer datos del pedido a cualquiera con la URL.
 *
 * Si no hay datos en sessionStorage (refresco tras cerrar pestaña, llegada
 * directa por URL...) se muestra un mensaje neutral indicando que la info
 * está en el correo. El email es la fuente de verdad para el cliente.
 */
import { ref, onMounted, onBeforeUnmount } from 'vue'
import AppIcon from '../components/AppIcon.vue'
import { formatPrice } from '../utils/format'

const STEPS = [
  {
    title: 'Realiza el pago por Bizum',
    text: 'Abre la app Bizum de tu banco e introduce los datos que aparecen en el email.'
  },
  {
    title: 'Confirmación del pago',
    text: 'En cuanto recibamos el Bizum te enviaremos un email confirmando que estamos preparando tu pedido. Suele tardar pocas horas en horario habitual.'
  },
  {
    title: 'Recogida en mano',
    text: 'Cuando esté listo, nos pondremos en contacto contigo por WhatsApp para coordinar la recogida. Sin envíos: la entrega es siempre en persona.'
  }
]

const order = ref(null)

/**
 * Lee el último pedido de sessionStorage y valida sus campos.
 * Solo aceptamos datos con la forma esperada — descartamos cualquier
 * cosa rara que pudiera haber sido inyectada por una extensión o un script.
 */
function loadOrder() {
  try {
    const raw = sessionStorage.getItem('gienco-last-order')
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object') return null
    if (typeof parsed.orderId !== 'string' || !parsed.orderId) return null
    return {
      orderId:       String(parsed.orderId).slice(0, 50),
      totalAmount:   Number(parsed.totalAmount) || 0,
      status:        String(parsed.status || 'pending_payment').slice(0, 30),
      customerEmail: String(parsed.customerEmail || '').slice(0, 254),
      createdAt:     String(parsed.createdAt || '').slice(0, 40)
    }
  } catch {
    return null
  }
}

onMounted(() => {
  order.value = loadOrder()
})

onBeforeUnmount(() => {
  // Limpiar el sessionStorage al salir — el dato ya no es necesario
  // y así si el usuario vuelve por error a /pedido/exito ve el estado neutral.
  try {
    sessionStorage.removeItem('gienco-last-order')
  } catch {
    /* noop */
  }
})
</script>
