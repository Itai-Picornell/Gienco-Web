<template>
  <LegalPage
    title="POLÍTICA DE PRIVACIDAD"
    subtitle="Cómo protegemos y tratamos tus datos personales"
    updated="28 de diciembre de 2026"
    :sections="sections"
    :related="{ to: '/terminos', label: 'Ver Términos y Condiciones' }"
  >
    <h2 class="text-h3">Tu privacidad es nuestra prioridad</h2>
    <p class="mt-2 text-text-muted">
      En cumplimiento del <strong class="text-white">Reglamento (UE) 2016/679 (RGPD)</strong> y la
      <strong class="text-white">Ley Orgánica 3/2018 (LOPDGDD)</strong>, te informamos de forma transparente sobre cómo
      recogemos, usamos y protegemos tus datos personales.
    </p>
  </LegalPage>
</template>

<script setup>
import LegalPage from '../components/LegalPage.vue'

/**
 * Vista de Política de Privacidad
 * Contenido redactado conforme al RGPD (UE 2016/679),
 * la LOPDGDD (LO 3/2018) y la LSSI-CE (Ley 34/2002).
 */
const sections = [
  {
    id: 'responsable',
    title: 'Responsable del Tratamiento',
    content: `
      <p>En cumplimiento de los artículos 13 y 14 del <strong class="text-gray-300">Reglamento (UE) 2016/679</strong> (RGPD), te informamos de que el responsable del tratamiento de tus datos personales es:</p>
      <ul class="list-disc list-inside mt-3 space-y-1 text-gray-400">
        <li><strong class="text-gray-300">Titular:</strong> Gienco (proyecto musical)</li>
        <li><strong class="text-gray-300">Responsable legal:</strong> [Nombre completo del titular]</li>
        <li><strong class="text-gray-300">NIF/DNI:</strong> [Número de identificación fiscal]</li>
        <li><strong class="text-gray-300">Domicilio:</strong> [Dirección postal]</li>
        <li><strong class="text-gray-300">Email de contacto:</strong> giencoband@gmail.com</li>
        <li><strong class="text-gray-300">Sitio web:</strong> giencoband.com</li>
      </ul>
      <p class="mt-3 text-xs text-gray-500">[Datos pendientes de completar por el titular antes de la publicación oficial.]</p>
    `
  },
  {
    id: 'datos-recogidos',
    title: 'Datos Personales que Recogemos',
    content: `
      <p>Recogemos los siguientes datos personales en función de la actividad que realices en el Sitio Web:</p>

      <h3 class="text-gray-300 font-semibold mt-4 mb-2">Al registrarte</h3>
      <div class="overflow-x-auto">
        <table class="w-full text-sm border-collapse">
          <thead>
            <tr class="border-b border-line">
              <th class="text-left py-2 pr-4 text-gray-300 font-semibold">Dato</th>
              <th class="text-left py-2 pr-4 text-gray-300 font-semibold">Finalidad</th>
              <th class="text-left py-2 text-gray-300 font-semibold">Obligatorio</th>
            </tr>
          </thead>
          <tbody>
            <tr class="border-b border-line">
              <td class="py-2 pr-4">Nombre</td>
              <td class="py-2 pr-4">Identificación y personalización</td>
              <td class="py-2">Sí</td>
            </tr>
            <tr class="border-b border-line">
              <td class="py-2 pr-4">Correo electrónico</td>
              <td class="py-2 pr-4">Identificación de cuenta y comunicaciones transaccionales</td>
              <td class="py-2">Sí</td>
            </tr>
            <tr>
              <td class="py-2 pr-4">Contraseña</td>
              <td class="py-2 pr-4">Seguridad de la cuenta (almacenada cifrada en AWS Cognito)</td>
              <td class="py-2">Sí</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 class="text-gray-300 font-semibold mt-5 mb-2">Al realizar un pedido</h3>
      <div class="overflow-x-auto">
        <table class="w-full text-sm border-collapse">
          <thead>
            <tr class="border-b border-line">
              <th class="text-left py-2 pr-4 text-gray-300 font-semibold">Dato</th>
              <th class="text-left py-2 pr-4 text-gray-300 font-semibold">Finalidad</th>
              <th class="text-left py-2 text-gray-300 font-semibold">Obligatorio</th>
            </tr>
          </thead>
          <tbody>
            <tr class="border-b border-line">
              <td class="py-2 pr-4">Teléfono móvil</td>
              <td class="py-2 pr-4">Coordinar la recogida en mano del pedido vía WhatsApp</td>
              <td class="py-2">Sí</td>
            </tr>
            <tr class="border-b border-line">
              <td class="py-2 pr-4">Notas del pedido</td>
              <td class="py-2 pr-4">Recoger preferencias o indicaciones del comprador</td>
              <td class="py-2">No</td>
            </tr>
            <tr class="border-b border-line">
              <td class="py-2 pr-4">Datos de la transacción</td>
              <td class="py-2 pr-4">Productos, tallas, cantidades, importe, fecha y estado del pedido</td>
              <td class="py-2">Sí</td>
            </tr>
            <tr>
              <td class="py-2 pr-4">Identificador del pago</td>
              <td class="py-2 pr-4">Cotejar el Bizum recibido con tu pedido (concepto y remitente del pago)</td>
              <td class="py-2">Sí</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p class="mt-4">La contraseña se almacena de forma cifrada en AWS Cognito y <strong class="text-gray-300">nunca es accesible en texto plano</strong>, ni siquiera por los administradores del Sitio Web. Los datos de la transacción se conservan conforme a la legislación mercantil y fiscal vigente (5 años).</p>

      <p class="mt-3">Aplicamos el principio de minimización: <strong class="text-gray-300">los pedidos no completados se eliminan automáticamente a las 48 horas</strong> mediante un mecanismo de expiración (TTL) de la base de datos.</p>
    `
  },
  {
    id: 'finalidad',
    title: 'Finalidad del Tratamiento',
    content: `
      <p>Tus datos personales serán tratados con las siguientes finalidades:</p>
      <ul class="list-disc list-inside mt-3 space-y-2 text-gray-400">
        <li><strong class="text-gray-300">Gestión de la cuenta de usuario:</strong> Crear y administrar tu cuenta personal en el Sitio Web.</li>
        <li><strong class="text-gray-300">Procesamiento de pedidos:</strong> Recibir, validar, producir y entregar el merchandising adquirido. Incluye la conservación de los datos fiscales y contables del pedido.</li>
        <li><strong class="text-gray-300">Verificación del pago por Bizum:</strong> Cotejar manualmente la recepción del Bizum con el pedido correspondiente y confirmar el cobro al comprador.</li>
        <li><strong class="text-gray-300">Coordinación de la recogida en mano:</strong> Contactar contigo por WhatsApp en el número facilitado para acordar el lugar y momento de la entrega del pedido.</li>
        <li><strong class="text-gray-300">Comunicaciones transaccionales:</strong> Enviarte confirmaciones de registro, verificación de cuenta, confirmaciones de pedido, cambios de estado del pedido (pagado, listo, entregado, cancelado) y otros avisos esenciales del servicio.</li>
        <li><strong class="text-gray-300">Seguridad y prevención del fraude:</strong> Proteger la integridad de las cuentas, los pedidos y la propia plataforma.</li>
        <li><strong class="text-gray-300">Cumplimiento de obligaciones legales:</strong> Conservación de información de facturación durante el plazo legalmente exigido.</li>
      </ul>
      <p class="mt-3"><strong class="text-gray-300">No realizamos perfiles automatizados ni tomamos decisiones automatizadas con efectos jurídicos</strong> basadas en tus datos personales. Todas las confirmaciones de pago y cambios de estado son revisadas manualmente por un administrador.</p>
      <p class="mt-3"><strong class="text-gray-300">No utilizamos tus datos para enviar publicidad, newsletters ni comunicaciones comerciales</strong> de ningún tipo.</p>
    `
  },
  {
    id: 'base-juridica',
    title: 'Base Jurídica del Tratamiento',
    content: `
      <p>El tratamiento de tus datos se fundamenta en las siguientes bases jurídicas conforme al artículo 6 del RGPD:</p>
      <ul class="list-disc list-inside mt-3 space-y-2 text-gray-400">
        <li><strong class="text-gray-300">Consentimiento (art. 6.1.a RGPD):</strong> Al registrarte y aceptar estos términos, otorgas tu consentimiento explícito, libre, informado e inequívoco para el tratamiento de tus datos.</li>
        <li><strong class="text-gray-300">Ejecución de contrato (art. 6.1.b RGPD):</strong> El tratamiento es necesario para la ejecución de la relación contractual cuando realizas una compra de merchandising.</li>
        <li><strong class="text-gray-300">Interés legítimo (art. 6.1.f RGPD):</strong> La seguridad de la plataforma y la prevención de fraude.</li>
      </ul>
    `
  },
  {
    id: 'destinatarios',
    title: 'Destinatarios y Encargados del Tratamiento',
    content: `
      <p>Tus datos personales pueden ser comunicados o accedidos por los siguientes terceros, exclusivamente para las finalidades indicadas. Todos ellos actúan como <strong class="text-gray-300">encargados del tratamiento</strong> conforme al artículo 28 del RGPD o reciben los datos por necesidad operativa del servicio:</p>
      <div class="overflow-x-auto mt-3">
        <table class="w-full text-sm border-collapse">
          <thead>
            <tr class="border-b border-line">
              <th class="text-left py-2 pr-4 text-gray-300 font-semibold">Tercero</th>
              <th class="text-left py-2 pr-4 text-gray-300 font-semibold">Finalidad</th>
              <th class="text-left py-2 text-gray-300 font-semibold">Ubicación</th>
            </tr>
          </thead>
          <tbody>
            <tr class="border-b border-line">
              <td class="py-2 pr-4 align-top"><strong class="text-gray-300">Amazon Web Services EMEA SARL</strong> (AWS Cognito, DynamoDB, Lambda, API Gateway)</td>
              <td class="py-2 pr-4 align-top">Autenticación, almacenamiento y procesamiento de datos.</td>
              <td class="py-2 align-top">eu-south-2 (España)</td>
            </tr>
            <tr class="border-b border-line">
              <td class="py-2 pr-4 align-top"><strong class="text-gray-300">Amazon Web Services EMEA SARL</strong> (AWS SES — envío de emails)</td>
              <td class="py-2 pr-4 align-top">Envío de correos transaccionales (confirmaciones, cambios de estado, cancelaciones).</td>
              <td class="py-2 align-top">eu-west-3 (Francia)</td>
            </tr>
            <tr class="border-b border-line">
              <td class="py-2 pr-4 align-top"><strong class="text-gray-300">Sociedad de Procedimientos de Pago, S.L.</strong> (Bizum) y entidades bancarias del comprador y del vendedor</td>
              <td class="py-2 pr-4 align-top">Tramitación del pago. Gienco no recibe ni almacena datos bancarios — solo el concepto del Bizum, el remitente y el importe que muestre la app del banco.</td>
              <td class="py-2 align-top">España (UE)</td>
            </tr>
            <tr class="border-b border-line">
              <td class="py-2 pr-4 align-top"><strong class="text-gray-300">WhatsApp Ireland Limited</strong> (Meta Platforms)</td>
              <td class="py-2 pr-4 align-top">Coordinación de la recogida del pedido. Cuando el administrador inicia un chat de WhatsApp con el comprador, el número de teléfono y el mensaje quedan en los servidores de Meta conforme a la política de WhatsApp.</td>
              <td class="py-2 align-top">Irlanda (UE) y eventualmente fuera del EEE</td>
            </tr>
            <tr>
              <td class="py-2 pr-4 align-top"><strong class="text-gray-300">Fuerzas y cuerpos de seguridad y autoridades fiscales</strong></td>
              <td class="py-2 pr-4 align-top">Cuando una norma o una resolución judicial nos obligue a facilitar la información.</td>
              <td class="py-2 align-top">España</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p class="mt-4"><strong class="text-gray-300">No vendemos ni cedemos tus datos personales a terceros</strong> con fines comerciales o publicitarios.</p>
    `
  },
  {
    id: 'conservacion',
    title: 'Plazo de Conservación',
    content: `
      <p>Tus datos personales se conservarán mientras se mantenga la relación de servicio (tu cuenta de usuario esté activa).</p>
      <p class="mt-3">Una vez solicites la supresión de tu cuenta:</p>
      <ul class="list-disc list-inside mt-3 space-y-1 text-gray-400">
        <li>Los datos se eliminarán en un plazo máximo de <strong class="text-gray-300">30 días</strong>.</li>
        <li>Se mantendrán bloqueados durante el plazo legalmente establecido cuando existan obligaciones fiscales o legales (por ejemplo, datos de facturación durante <strong class="text-gray-300">5 años</strong> según legislación mercantil).</li>
      </ul>
    `
  },
  {
    id: 'derechos',
    title: 'Tus Derechos (Derechos ARCO+)',
    content: `
      <p>Conforme al RGPD y la LOPDGDD, dispones de los siguientes derechos sobre tus datos personales:</p>
      <div class="overflow-x-auto mt-3">
        <table class="w-full text-sm border-collapse">
          <thead>
            <tr class="border-b border-line">
              <th class="text-left py-2 pr-4 text-gray-300 font-semibold">Derecho</th>
              <th class="text-left py-2 text-gray-300 font-semibold">Descripción</th>
            </tr>
          </thead>
          <tbody>
            <tr class="border-b border-line">
              <td class="py-2 pr-4 font-medium text-gray-300">Acceso</td>
              <td class="py-2">Conocer qué datos tenemos sobre ti y cómo los tratamos.</td>
            </tr>
            <tr class="border-b border-line">
              <td class="py-2 pr-4 font-medium text-gray-300">Rectificación</td>
              <td class="py-2">Corregir datos inexactos o completar datos incompletos.</td>
            </tr>
            <tr class="border-b border-line">
              <td class="py-2 pr-4 font-medium text-gray-300">Supresión</td>
              <td class="py-2">Solicitar la eliminación de tus datos ("derecho al olvido").</td>
            </tr>
            <tr class="border-b border-line">
              <td class="py-2 pr-4 font-medium text-gray-300">Oposición</td>
              <td class="py-2">Oponerte al tratamiento de tus datos para determinadas finalidades.</td>
            </tr>
            <tr class="border-b border-line">
              <td class="py-2 pr-4 font-medium text-gray-300">Limitación</td>
              <td class="py-2">Solicitar la limitación del tratamiento en determinadas circunstancias.</td>
            </tr>
            <tr>
              <td class="py-2 pr-4 font-medium text-gray-300">Portabilidad</td>
              <td class="py-2">Recibir tus datos en un formato estructurado y de uso común.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p class="mt-4">Para ejercer cualquiera de estos derechos, envía un correo a <strong class="text-gray-300">giencoband@gmail.com</strong> indicando:</p>
      <ul class="list-disc list-inside mt-2 space-y-1 text-gray-400">
        <li>Nombre completo y correo electrónico de tu cuenta.</li>
        <li>El derecho que deseas ejercer.</li>
        <li>Documentación que acredite tu identidad (copia de DNI/NIE/Pasaporte).</li>
      </ul>
      <p class="mt-3">Responderemos a tu solicitud en el plazo máximo de <strong class="text-gray-300">1 mes</strong> desde su recepción.</p>
      <p class="mt-3">Asimismo, tienes derecho a presentar una reclamación ante la <strong class="text-gray-300">Agencia Española de Protección de Datos (AEPD)</strong> en <a href="https://www.aepd.es" target="_blank" rel="noopener noreferrer" class="text-white hover:bg-white hover:text-black px-1 rounded transition-colors font-medium">www.aepd.es</a> si consideras que tus derechos no han sido atendidos correctamente.</p>
    `
  },
  {
    id: 'cookies',
    title: 'Cookies y Tecnologías Similares',
    content: `
      <p>El Sitio Web no instala cookies propias, ni de seguimiento ni publicitarias. Para funcionar, guarda en el almacenamiento de tu navegador solo lo necesario, que no requiere tu consentimiento:</p>
      <ul class="list-disc list-inside mt-3 space-y-1 text-gray-400">
        <li><strong class="text-gray-300">Tu carrito:</strong> hasta que lo vacías o terminas el pedido.</li>
        <li><strong class="text-gray-300">Tu sesión</strong>, si inicias sesión: hasta que la cierras o caduca.</li>
        <li><strong class="text-gray-300">Los datos de tu último pedido:</strong> hasta que sales de la página de confirmación o cierras la pestaña.</li>
        <li><strong class="text-gray-300">Tu elección sobre las cookies:</strong> 24 meses. Después te volvemos a preguntar.</li>
        <li><strong class="text-gray-300">Una copia de los textos y fotos de la web</strong>, para que cargue más rápido.</li>
      </ul>
      <p class="mt-3">La lista de próximos conciertos se pide a Bandsintown, que recibe tu dirección IP al responder, pero no instala cookies en nuestra web.</p>
      <h3 class="mt-4">Cookies de terceros: Spotify</h3>
      <p>El reproductor de Spotify <strong class="text-gray-300">solo se carga si aceptas las cookies</strong>. Si las rechazas, no se carga y el resto de la web funciona igual. Al cargarlo, Spotify instala en su propio dominio:</p>
      <ul class="list-disc list-inside mt-3 space-y-1 text-gray-400">
        <li><strong class="text-gray-300">sp_t:</strong> identifica tu navegador. Dura 1 año.</li>
        <li><strong class="text-gray-300">sp_landing:</strong> guarda la página de entrada. Dura 1 día.</li>
      </ul>
      <p class="mt-3">Spotify puede instalar otras si usas el reproductor o tienes la sesión abierta. Las finalidades y las transferencias de datos a otros países están en su <a href="https://www.spotify.com/legal/cookies-policy/" target="_blank" rel="noopener noreferrer" class="text-white hover:bg-white hover:text-black px-1 rounded transition-colors font-medium">política de cookies</a>.</p>
      <h3 class="mt-4">Cambiar de opinión</h3>
      <p>Puedes aceptar o rechazar cuando quieras en «Preferencias de cookies», al pie de todas las páginas. Si ya las habías aceptado, Spotify deja de cargarse, pero las cookies que instaló debes borrarlas desde la configuración de tu navegador.</p>
    `
  },
  {
    id: 'seguridad',
    title: 'Seguridad de los Datos',
    content: `
      <p>Gienco implementa medidas técnicas y organizativas adecuadas para proteger tus datos personales frente a accesos no autorizados, alteración, divulgación o destrucción. Entre ellas:</p>
      <ul class="list-disc list-inside mt-3 space-y-1 text-gray-400">
        <li>Cifrado de contraseñas mediante algoritmos seguros (gestión delegada en AWS Cognito).</li>
        <li>Comunicaciones cifradas mediante protocolo HTTPS/TLS.</li>
        <li>Infraestructura alojada en AWS con certificaciones de seguridad internacionales (ISO 27001, SOC 2).</li>
        <li>Acceso restringido a los datos personales exclusivamente al personal autorizado.</li>
        <li>Validación y sanitización de todas las entradas de usuario para prevenir ataques XSS e inyección.</li>
      </ul>
    `
  },
  {
    id: 'menores',
    title: 'Protección de Menores',
    content: `
      <p>El Sitio Web no está dirigido a menores de 16 años. Conforme al artículo 8 del RGPD y al artículo 7 de la LOPDGDD:</p>
      <ul class="list-disc list-inside mt-3 space-y-1 text-gray-400">
        <li>No recopilamos intencionadamente datos de menores de 16 años.</li>
        <li>Los menores de 16 años necesitan el consentimiento de su padre, madre o tutor legal para registrarse.</li>
        <li>Si detectamos que se han recogido datos de un menor sin consentimiento parental, procederemos a su eliminación inmediata.</li>
      </ul>
    `
  },
  {
    id: 'transferencias',
    title: 'Transferencias Internacionales',
    content: `
      <p>Tus datos se alojan principalmente en servidores de <strong class="text-gray-300">Amazon Web Services</strong> dentro de la <strong class="text-gray-300">Unión Europea</strong>:</p>
      <ul class="list-disc list-inside mt-3 space-y-1 text-gray-400">
        <li><strong class="text-gray-300">eu-south-2 (España):</strong> base de datos de pedidos, autenticación, lógica de negocio.</li>
        <li><strong class="text-gray-300">eu-west-3 (Francia):</strong> servicio de envío de emails transaccionales (AWS SES).</li>
      </ul>
      <p class="mt-3">El servicio de WhatsApp (operado por Meta Platforms) puede implicar transferencias de datos fuera del Espacio Económico Europeo. Meta declara basarse en cláusulas contractuales tipo aprobadas por la Comisión Europea para legitimar dichas transferencias.</p>
      <p class="mt-3">Cualquier transferencia internacional de datos fuera del EEE se realiza únicamente bajo las garantías adecuadas establecidas en el RGPD:</p>
      <ul class="list-disc list-inside mt-3 space-y-1 text-gray-400">
        <li>Decisión de adecuación de la Comisión Europea.</li>
        <li>Cláusulas contractuales tipo aprobadas por la Comisión Europea.</li>
      </ul>
    `
  },
  {
    id: 'modificaciones',
    title: 'Modificaciones de esta Política',
    content: `
      <p>Gienco se reserva el derecho a modificar la presente Política de Privacidad en cualquier momento para adaptarla a novedades legislativas o cambios en nuestras prácticas de tratamiento de datos.</p>
      <p class="mt-3">La fecha de la última actualización siempre estará visible en la cabecera de esta página. En caso de cambios sustanciales, se notificará a los usuarios registrados por correo electrónico.</p>
      <p class="mt-3">Te recomendamos revisar esta Política periódicamente.</p>
    `
  },
  {
    id: 'contacto',
    title: 'Contacto',
    content: `
      <p>Para cualquier cuestión relativa a la protección de tus datos personales o para ejercer tus derechos, puedes contactar con nosotros en:</p>
      <ul class="list-disc list-inside mt-3 space-y-1 text-gray-400">
        <li><strong class="text-gray-300">Email:</strong> giencoband@gmail.com</li>
      </ul>
      <p class="mt-3">Nos comprometemos a responder a tu solicitud en el menor tiempo posible y, en todo caso, dentro del plazo legal de un mes.</p>
    `
  }
]
</script>
