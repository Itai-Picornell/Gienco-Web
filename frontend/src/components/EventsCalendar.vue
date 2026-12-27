<template>
  <div>
    <div v-if="isLoading" class="divide-y divide-line" aria-busy="true">
      <span class="sr-only" role="status">Cargando conciertos</span>
      <div v-for="i in 3" :key="i" class="flex animate-pulse items-center gap-6 py-6">
        <div class="h-20 w-16 rounded bg-white/10"></div>
        <div class="flex-1 space-y-3">
          <div class="h-5 w-1/2 rounded bg-white/10"></div>
          <div class="h-4 w-1/3 rounded bg-white/10"></div>
        </div>
      </div>
    </div>

    <ul v-else-if="processedEvents.length > 0" class="divide-y divide-line border-y border-line">
      <li
        v-for="event in processedEvents"
        :key="event.id"
        class="grid grid-cols-[4rem_1fr] items-center gap-x-6 gap-y-4 py-6 md:grid-cols-[4rem_1fr_auto]"
      >
        <time :datetime="event.datetime" class="text-center font-display uppercase leading-none">
          <span class="block text-lg text-gold">{{ formatDate(event.datetime).month }}</span>
          <span class="block text-5xl">{{ formatDate(event.datetime).day }}</span>
          <span class="block text-lg text-text-muted">{{ formatDate(event.datetime).year }}</span>
        </time>

        <div class="min-w-0">
          <h3>{{ event.venue.name }}</h3>
          <p class="text-text-muted">
            {{ event.venue.city }}, {{ event.venue.country }} · {{ formatTime(event.datetime) }}
            <template v-if="event.ends_at"> - {{ formatTime(event.ends_at) }}</template>
          </p>
          <p v-if="event.description" class="mt-1 line-clamp-2 max-w-prose text-sm text-text-muted">
            {{ event.description }}
          </p>
        </div>

        <div class="col-span-full flex items-center gap-2 md:col-auto">
          <span v-if="!event.free && isSoldOut(event)" class="px-5 font-semibold text-text-muted">Sold out</span>
          <a
            v-else-if="isValidUrl(event.offers?.[0]?.url)"
            :href="event.offers[0].url"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-primary flex-1 md:flex-none"
          >
            {{ event.free ? 'Entrada gratuita' : event.offers[0].type || 'Entradas' }}
          </a>
          <span v-else-if="event.free" class="px-5 font-semibold text-emerald-400">Entrada gratuita</span>

          <a
            v-if="event.id"
            :href="reminderUrl(event.id)"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-icon"
            :aria-label="`Recuérdame el concierto de ${event.venue.name}`"
          >
            <svg class="size-6" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              <path d="M8.43262 12.636C8.57118 12.3755 8.87692 12.2868 9.11572 12.4378C9.35459 12.589 9.43592 12.923 9.29736 13.1836C9.16551 13.4316 8.97621 13.6373 8.74854 13.7803C8.52083 13.9234 8.26278 13.9988 8 13.9988C7.73723 13.9988 7.47917 13.9234 7.25147 13.7803C7.0238 13.6373 6.83449 13.4316 6.70264 13.1836C6.56408 12.923 6.64541 12.589 6.88428 12.4378C7.12308 12.2868 7.42882 12.3755 7.56738 12.636C7.61134 12.7186 7.67458 12.7875 7.75049 12.8352C7.82637 12.8829 7.91244 12.9077 8 12.9077C8.08756 12.9077 8.17363 12.8829 8.24951 12.8352C8.32542 12.7875 8.38866 12.7186 8.43262 12.636ZM10.5 5.81764C10.5 5.09419 10.2364 4.40058 9.76758 3.88903C9.29874 3.37748 8.66304 3.08988 8 3.08988C7.33696 3.08988 6.70126 3.37748 6.23242 3.88903C5.76358 4.40058 5.5 5.09419 5.5 5.81764C5.5 7.80733 5.10852 9.12642 4.68897 9.96575C4.65083 10.042 4.61186 10.1139 4.57373 10.1821H11.4263C11.3881 10.1139 11.3492 10.042 11.311 9.96575C10.8915 9.12642 10.5 7.80733 10.5 5.81764ZM11.5 5.81764C11.5 7.64669 11.8586 8.78269 12.189 9.44364C12.3548 9.77538 12.5162 9.99316 12.6284 10.1224C12.6847 10.1872 12.7292 10.2298 12.7559 10.254C12.7691 10.2661 12.7779 10.2738 12.7817 10.2769C12.7812 10.2765 12.7805 10.2758 12.7798 10.2753L12.7778 10.2742C12.9608 10.4077 13.0423 10.656 12.9785 10.8858C12.9146 11.1159 12.7203 11.2732 12.5 11.2732H3.5C3.27971 11.2732 3.08537 11.1159 3.02149 10.8858C2.9577 10.656 3.03924 10.4077 3.22217 10.2742L3.22022 10.2753C3.21952 10.2758 3.21878 10.2765 3.21826 10.2769C3.22211 10.2738 3.23086 10.2661 3.24414 10.254C3.27075 10.2298 3.31535 10.1872 3.37158 10.1224C3.48378 9.99316 3.64518 9.77538 3.81104 9.44364C4.14145 8.78269 4.5 7.64669 4.5 5.81764C4.5 4.80481 4.86853 3.83323 5.5249 3.11705C6.18128 2.40088 7.07174 1.99878 8 1.99878C8.92826 1.99878 9.81872 2.40088 10.4751 3.11705C11.1315 3.83323 11.5 4.80481 11.5 5.81764Z" />
            </svg>
          </a>
        </div>
      </li>
    </ul>

    <p v-else class="text-lg text-text-muted">
      {{ hasFailed ? 'No se han podido cargar los conciertos. Puedes verlos en Bandsintown.' : 'No hay conciertos programados próximamente.' }}
    </p>

    <div class="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
      <p class="text-text-muted">Recibe actualizaciones sobre nuevos espectáculos y música</p>
      <a
        :href="`https://www.bandsintown.com/a/15639624-gienco?app_id=${appId}&came_from=267&utm_source=public_api&utm_medium=api&utm_campaign=track&trigger=track&language=es&locale=es&bg-color=%2309090b&text-color=%23ffffff`"
        target="_blank"
        rel="noopener noreferrer"
        class="btn btn-secondary"
        aria-label="Seguir a Gienco en Bandsintown"
      >
        <svg class="size-4.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M18.783 0H24v12h-5.217V0zm-6.261 5h5.217v7h-5.217V5zM6.26 5h5.217v7H6.261V5zM24 24H0V0h5.217v19h13.566v-1H6.26v-5H24v11z" />
        </svg>
        Seguir
      </a>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'

const appId = import.meta.env.VITE_BANDSINTOWN_APP_ID || ''
const events = ref([])
const isLoading = ref(true)
const hasFailed = ref(false)

// Validar que la URL es segura y existe
const isValidUrl = (url) => {
  if (!url) return false
  return url.startsWith('http://') || url.startsWith('https://')
}

// Lógica Computada: Filtra eventos caducados y los ordena cronológicamente
const processedEvents = computed(() => {
  const now = new Date()
  
  return events.value
    .filter(event => {
      if (event.ends_at) {
        return new Date(event.ends_at) > now
      }
      const expiryDate = new Date(event.datetime)
      expiryDate.setHours(24, 0, 0, 0)
      return expiryDate > now
    })
    .sort((a, b) => new Date(a.datetime) - new Date(b.datetime))
    .slice(0, 5)
})

/** Aviso de Bandsintown para un concierto (la campana). */
const reminderUrl = (id) =>
  `https://www.bandsintown.com/e/${id}?app_id=${appId}&came_from=267&utm_medium=api&utm_source=public_api&utm_campaign=rsvp&trigger=rsvp_going&language=es&locale=es&bg-color=%2309090b&text-color=%23ffffff`

const isSoldOut = (event) => event.sold_out || event.offers?.[0]?.status?.toLowerCase() === 'sold out'

// Formateadores de UI
const formatDate = (datetimeString) => {
  if (!datetimeString) return { month: '', day: '', year: '' }
  const date = new Date(datetimeString)
  const month = date.toLocaleString('es-ES', { month: 'short' }).replace('.', '').toUpperCase() + '.'
  return { month, day: date.getDate().toString().padStart(2, '0'), year: date.getFullYear() }
}

const formatTime = (datetimeString) => {
  if (!datetimeString) return ''
  const date = new Date(datetimeString)
  return `${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}h`
}

// Petición Inicial
onMounted(async () => {
  try {
    const timestamp = new Date().getTime()
    const endpoint = `https://rest.bandsintown.com/artists/Gienco/events?app_id=${appId}&date=upcoming&nocache=${timestamp}`
    
    const response = await fetch(endpoint, { cache: 'no-store' })
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`)
    
    const data = await response.json()
    events.value = Array.isArray(data) ? data : []
  } catch (error) {
    if (import.meta.env.DEV) console.error('[EventsCalendar] Fetch error:', error)
    hasFailed.value = true
  } finally {
    isLoading.value = false
  }
})
</script>
