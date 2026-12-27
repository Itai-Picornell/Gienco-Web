<template>
  <LegalPage
    title="TÉRMINOS Y CONDICIONES"
    subtitle="Condiciones de uso del sitio web de Gienco"
    updated="6 de mayo de 2026"
    :sections="sections"
    :related="{ to: '/privacidad', label: 'Ver Política de Privacidad' }"
  />
</template>

<script setup>
import LegalPage from '../components/LegalPage.vue'

/**
 * Vista de Términos y Condiciones de Uso
 * Contenido redactado conforme al RGPD (UE 2016/679) y la LSSI-CE.
 */
const sections = [
  {
    id: 'identificacion',
    title: 'Identificación del Responsable',
    content: `
      <p>En cumplimiento del deber de información recogido en el artículo 10 de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y del Comercio Electrónico (LSSI-CE), le informamos que el presente sitio web es titularidad de:</p>
      <ul class="list-disc list-inside mt-3 space-y-1 text-gray-400">
        <li><strong class="text-gray-300">Titular:</strong> Gienco (proyecto musical)</li>
        <li><strong class="text-gray-300">Responsable legal:</strong> [Nombre completo del titular]</li>
        <li><strong class="text-gray-300">NIF/DNI:</strong> [Número de identificación fiscal]</li>
        <li><strong class="text-gray-300">Domicilio a efectos de notificaciones:</strong> [Dirección postal]</li>
        <li><strong class="text-gray-300">Email de contacto:</strong> giencoband@gmail.com</li>
        <li><strong class="text-gray-300">Sitio web:</strong> giencoband.com</li>
      </ul>
      <p class="mt-3 text-xs text-gray-500">[Datos pendientes de completar por el titular antes de la publicación oficial.]</p>
    `
  },
  {
    id: 'objeto',
    title: 'Objeto y Aceptación',
    content: `
      <p>Los presentes Términos y Condiciones regulan el acceso y uso del sitio web de Gienco (en adelante, "el Sitio Web"), así como la relación entre el Sitio Web y sus usuarios.</p>
      <p>El acceso al Sitio Web y/o la utilización de cualquiera de sus servicios implica la aceptación plena y sin reservas de todas y cada una de las presentes condiciones. Si no estás de acuerdo con alguna de estas condiciones, te rogamos que no utilices el Sitio Web.</p>
      <p>Gienco se reserva el derecho a modificar en cualquier momento los presentes Términos y Condiciones, siendo la versión publicada en cada momento la que regirá la relación con los usuarios.</p>
    `
  },
  {
    id: 'registro',
    title: 'Registro y Cuenta de Usuario',
    content: `
      <p>Para acceder a determinados servicios del Sitio Web (como la compra de merchandising), el usuario deberá crear una cuenta proporcionando los siguientes datos:</p>
      <ul class="list-disc list-inside mt-3 space-y-1 text-gray-400">
        <li><strong class="text-gray-300">Nombre</strong></li>
        <li><strong class="text-gray-300">Correo electrónico</strong></li>
        <li><strong class="text-gray-300">Contraseña</strong></li>
      </ul>
      <p class="mt-3">El usuario se compromete a:</p>
      <ul class="list-disc list-inside mt-2 space-y-1 text-gray-400">
        <li>Proporcionar información veraz, exacta y actualizada.</li>
        <li>Mantener la confidencialidad de sus credenciales de acceso.</li>
        <li>Notificar inmediatamente cualquier uso no autorizado de su cuenta.</li>
        <li>Ser mayor de 16 años o contar con el consentimiento de un tutor legal.</li>
      </ul>
      <p class="mt-3">Gienco se reserva el derecho a suspender o eliminar cuentas que incumplan estos términos o que muestren actividad fraudulenta.</p>
    `
  },
  {
    id: 'uso',
    title: 'Condiciones de Uso',
    content: `
      <p>El usuario se compromete a utilizar el Sitio Web de conformidad con la ley, las buenas costumbres y el orden público. Queda expresamente prohibido:</p>
      <ul class="list-disc list-inside mt-3 space-y-1 text-gray-400">
        <li>Utilizar el Sitio Web con fines ilícitos o contrarios a estos Términos.</li>
        <li>Intentar acceder de forma no autorizada a sistemas o datos del Sitio Web.</li>
        <li>Realizar ingeniería inversa o intentar descompilar cualquier componente del Sitio Web.</li>
        <li>Utilizar bots, scrapers u otros medios automatizados sin autorización.</li>
        <li>Difundir contenido ofensivo, difamatorio o que vulnere derechos de terceros.</li>
        <li>Suplantar la identidad de otro usuario o persona.</li>
      </ul>
    `
  },
  {
    id: 'propiedad-intelectual',
    title: 'Propiedad Intelectual e Industrial',
    content: `
      <p>Todos los contenidos del Sitio Web, incluyendo pero no limitándose a textos, imágenes, fotografías, logotipos, marcas, composiciones musicales, diseño gráfico, código fuente y software, están protegidos por las leyes de propiedad intelectual e industrial vigentes.</p>
      <p class="mt-3"><strong class="text-gray-300">Gienco</strong> es titular o licenciataria de todos los derechos de propiedad intelectual e industrial sobre los contenidos del Sitio Web.</p>
      <p class="mt-3">Queda terminantemente prohibida la reproducción, distribución, comunicación pública, transformación o cualquier otra forma de explotación de los contenidos del Sitio Web sin la autorización expresa y por escrito de Gienco.</p>
      <p class="mt-3">El uso del Sitio Web no otorga al usuario ningún derecho sobre la propiedad intelectual de los contenidos.</p>
    `
  },
  {
    id: 'compras',
    title: 'Compras y Merchandising',
    content: `
      <p>El Sitio Web ofrece la venta de productos de merchandising oficial de Gienco bajo un modelo de <strong class="text-gray-300">producción bajo demanda (print-on-demand)</strong>: cada pedido se confecciona expresamente para el comprador una vez confirmado el pago. No se mantiene stock previo.</p>

      <h3 class="text-gray-300 font-semibold mt-4 mb-2">Precios y disponibilidad</h3>
      <ul class="list-disc list-inside space-y-1 text-gray-400">
        <li>Los precios mostrados están expresados en euros (€) e incluyen los impuestos aplicables.</li>
        <li>Gienco se reserva el derecho a modificar precios sin previo aviso; los pedidos ya confirmados se respetarán al precio vigente en el momento de la compra.</li>
        <li>La validación final de precio y disponibilidad de tallas se realiza en el servidor en el momento de tramitar el pedido.</li>
      </ul>

      <h3 class="text-gray-300 font-semibold mt-4 mb-2">Medio de pago: Bizum</h3>
      <p>El pago se realiza mediante <strong class="text-gray-300">Bizum</strong> al número y nombre indicados en el correo electrónico de confirmación del pedido. Es <strong class="text-gray-300">imprescindible incluir el número de pedido en el concepto del Bizum</strong> para que podamos identificarlo.</p>
      <ul class="list-disc list-inside mt-2 space-y-1 text-gray-400">
        <li>El plazo máximo para completar el pago es de <strong class="text-gray-300">48 horas</strong> desde la confirmación del pedido.</li>
        <li>Transcurrido ese plazo sin recibir el Bizum, el pedido se cancelará automáticamente y deberá iniciarse de nuevo el proceso.</li>
        <li>La confirmación del pago es <strong class="text-gray-300">manual</strong>: tras verificar la recepción del Bizum, recibirás un correo confirmando que el pedido se ha enviado a producción.</li>
      </ul>

      <h3 class="text-gray-300 font-semibold mt-4 mb-2">Entrega: recogida en mano</h3>
      <p>Por tratarse de un proyecto musical de cercanía, <strong class="text-gray-300">Gienco no realiza envíos postales</strong>. La entrega se efectúa siempre <strong class="text-gray-300">en persona</strong>, en un lugar y horario coordinado entre las partes:</p>
      <ul class="list-disc list-inside mt-2 space-y-1 text-gray-400">
        <li>Una vez el pedido esté listo, Gienco contactará por <strong class="text-gray-300">WhatsApp</strong> al número de teléfono facilitado por el comprador para acordar la recogida.</li>
        <li>El comprador deberá recoger el pedido en un plazo razonable desde la notificación. Si no fuera posible la entrega tras varios intentos, Gienco se reserva el derecho a cancelar la operación previa comunicación al comprador.</li>
      </ul>

      <h3 class="text-gray-300 font-semibold mt-4 mb-2">Derecho de desistimiento</h3>
      <p>Conforme al artículo 102 del Real Decreto Legislativo 1/2007 (LGDCU), el comprador dispone, con carácter general, de <strong class="text-gray-300">14 días naturales</strong> desde la recepción del producto para desistir de la compra sin necesidad de justificar la decisión.</p>
      <p class="mt-2"><strong class="text-gray-300">Excepción aplicable:</strong> al tratarse de productos confeccionados conforme a las especificaciones del consumidor o claramente personalizados (talla y diseño elegidos), <strong class="text-gray-300">el derecho de desistimiento NO resulta de aplicación</strong>, según el artículo 103.c de la misma norma. No se admitirán por tanto devoluciones por arrepentimiento del comprador.</p>
      <p class="mt-2">Lo anterior no afecta a las garantías legales sobre productos defectuosos: si el artículo recibido presenta un defecto de fabricación o no se corresponde con lo pedido, contacta con nosotros y procederemos a su sustitución o reembolso conforme a la normativa vigente.</p>

      <p class="mt-4">Para cualquier incidencia con tu pedido, puedes contactarnos en <strong class="text-gray-300">giencoband@gmail.com</strong>.</p>
    `
  },
  {
    id: 'responsabilidad',
    title: 'Limitación de Responsabilidad',
    content: `
      <p>Gienco no se hace responsable de:</p>
      <ul class="list-disc list-inside mt-3 space-y-1 text-gray-400">
        <li>Interrupciones, errores o fallos técnicos en el Sitio Web, ya sean de origen interno o externo.</li>
        <li>Daños derivados del uso indebido del Sitio Web por parte del usuario.</li>
        <li>Contenidos de sitios web de terceros a los que se pueda acceder desde enlaces del Sitio Web.</li>
        <li>Virus o programas maliciosos que pudieran afectar al equipo del usuario como consecuencia del acceso al Sitio Web.</li>
      </ul>
      <p class="mt-3">Gienco se esfuerza por mantener la información del Sitio Web actualizada y libre de errores, pero no garantiza su integridad, exactitud o actualización permanente.</p>
    `
  },
  {
    id: 'enlaces',
    title: 'Enlaces a Terceros',
    content: `
      <p>El Sitio Web puede contener enlaces a plataformas de terceros como Spotify, Instagram, YouTube y Bandsintown. Estos enlaces se proporcionan únicamente para conveniencia del usuario.</p>
      <p class="mt-3">Gienco no controla ni se responsabiliza del contenido, las políticas de privacidad ni las prácticas de estos sitios web de terceros. Recomendamos revisar los términos y condiciones y la política de privacidad de cada sitio web de terceros que visites.</p>
    `
  },
  {
    id: 'legislacion',
    title: 'Legislación Aplicable y Jurisdicción',
    content: `
      <p>Los presentes Términos y Condiciones se rigen por la legislación española y, en particular, por:</p>
      <ul class="list-disc list-inside mt-3 space-y-1 text-gray-400">
        <li><strong class="text-gray-300">Reglamento (UE) 2016/679</strong> (RGPD) — Reglamento General de Protección de Datos.</li>
        <li><strong class="text-gray-300">Ley Orgánica 3/2018</strong> (LOPDGDD) — Ley de Protección de Datos Personales y garantía de los derechos digitales.</li>
        <li><strong class="text-gray-300">Ley 34/2002</strong> (LSSI-CE) — Ley de Servicios de la Sociedad de la Información y del Comercio Electrónico.</li>
        <li><strong class="text-gray-300">Real Decreto Legislativo 1/2007</strong> (LGDCU) — Texto refundido de la Ley General para la Defensa de los Consumidores y Usuarios.</li>
      </ul>
      <p class="mt-3">Para la resolución de cualquier controversia, las partes se someterán a la jurisdicción y competencia de los juzgados y tribunales del domicilio del usuario, conforme a la legislación vigente en materia de consumidores y usuarios.</p>
    `
  },
  {
    id: 'resolucion-litigios',
    title: 'Resolución de Litigios',
    content: `
      <p>Si tienes una reclamación, te pedimos que primero contactes con nosotros en <strong class="text-gray-300">giencoband@gmail.com</strong> para intentar resolverla de forma amistosa.</p>
      <p class="mt-3">La antigua plataforma europea de resolución de litigios en línea (ODR), prevista en el Reglamento (UE) 524/2013, <strong class="text-gray-300">dejó de estar operativa el 20 de julio de 2025</strong>, por lo que ya no es posible acudir a ella.</p>
      <p class="mt-3">Como vía extrajudicial, puedes presentar tu reclamación ante los <strong class="text-gray-300">organismos de consumo de tu Comunidad Autónoma</strong> o ante la <strong class="text-gray-300">Junta Arbitral de Consumo</strong> correspondiente. Ello sin perjuicio de tu derecho a acudir a los tribunales competentes.</p>
    `
  },
  {
    id: 'modificaciones',
    title: 'Modificaciones',
    content: `
      <p>Gienco se reserva el derecho a modificar los presentes Términos y Condiciones en cualquier momento. Las modificaciones serán efectivas desde su publicación en el Sitio Web.</p>
      <p class="mt-3">Se recomienda al usuario revisar periódicamente estos Términos. El uso continuado del Sitio Web tras la publicación de cambios constituirá la aceptación de dichas modificaciones.</p>
      <p class="mt-3">En caso de cambios sustanciales, se notificará a los usuarios registrados a través del correo electrónico asociado a su cuenta.</p>
    `
  },
  {
    id: 'contacto',
    title: 'Contacto',
    content: `
      <p>Para cualquier consulta sobre estos Términos y Condiciones, puedes contactar con nosotros en:</p>
      <ul class="list-disc list-inside mt-3 space-y-1 text-gray-400">
        <li><strong class="text-gray-300">Email:</strong> giencoband@gmail.com</li>
      </ul>
    `
  }
]
</script>
