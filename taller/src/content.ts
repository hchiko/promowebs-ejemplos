// Todo el contenido de la página vive aquí. Para un cliente real, cambia este archivo y las fotos de public/img.
// Busca "PENDIENTE" para ver lo que hay que reemplazar antes de publicar.
// Precios en pesos chilenos, como número (sin puntos).

export const business = {
  name: 'Taller Pizarro',
  kind: 'Mecánica, desabolladura y pintura',
  tagline: 'Mecánica, desabolladura y pintura en Quilicura. Te decimos qué tiene tu auto y cuánto cuesta antes de tocarlo.',
  // PENDIENTE: es el WhatsApp de PromoWebs (Cris) mientras el sitio es de ejemplo; con un cliente real, su número
  // con código de país y sin "+" ni espacios.
  whatsapp: '56954118478',
  phoneLabel: '+56 9 5411 8478',
  instagram: { label: '@tallerpizarro', url: 'https://instagram.com/' }, // PENDIENTE
  // PENDIENTE: dirección de ejemplo (negocio ficticio).
  address: 'Av. Lo Marcoleta 1240',
  locality: 'Quilicura',
  region: 'Región Metropolitana',
  reference: 'Portón rojo. Hay espacio para dejar el auto adentro mientras esperas el presupuesto.',
  // PENDIENTE: enlaces de la ficha real de Google Maps del cliente.
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Av.+Lo+Marcoleta+1240,+Quilicura',
  reviewsUrl: 'https://www.google.com/maps/search/?api=1&query=Av.+Lo+Marcoleta+1240,+Quilicura',
  mapEmbed: 'https://www.google.com/maps?q=Av.+Lo+Marcoleta+1240,+Quilicura&z=16&output=embed',
  url: 'https://tallerpizarro.cl', // PENDIENTE
}

export const seo = {
  title: 'Taller Pizarro · Mecánica, desabolladura y pintura en Quilicura',
  description:
    'Taller de barrio en Quilicura: mantenciones, frenos, embrague, scanner, pre-revisión técnica, desabolladura y pintura. Precios desde, presupuesto por WhatsApp y hora en el día.',
}

// day: 0 = domingo … 6 = sábado. Sin entrada = cerrado.
export const hours = {
  timeZone: 'America/Santiago',
  days: [
    { day: 1, open: '09:00', close: '18:30' },
    { day: 2, open: '09:00', close: '18:30' },
    { day: 3, open: '09:00', close: '18:30' },
    { day: 4, open: '09:00', close: '18:30' },
    { day: 5, open: '09:00', close: '18:30' },
    { day: 6, open: '09:00', close: '14:00' },
  ] as { day: number; open: string; close: string }[],
  lines: [
    { label: 'Lunes a viernes', value: '9:00 a 18:30' },
    { label: 'Sábado', value: '9:00 a 14:00' },
    { label: 'Domingo', value: 'Cerrado' },
  ],
}

export const nav = [
  { href: '#servicios', label: 'Servicios' },
  { href: '#agendar', label: 'Agendar' },
  { href: '#preguntas', label: 'Preguntas' },
  { href: '#como-llegar', label: 'Cómo llegar' },
]

export const hero = {
  cta: 'Agendar hora',
  photos: [
    { src: 'img/motor.webp', alt: 'Mecánico ajustando el motor de un auto con el capó abierto', caption: 'Motor y mantención' },
    { src: 'img/pintura.webp', alt: 'Auto tapado con papel y cinta, listo para pintar, con la puerta en color antióxido', caption: 'Desabolladura y pintura' },
  ],
}

// La revisión técnica de autos particulares según el último dígito de la patente (calendario del Ministerio de Transportes).
// Meses: 1 = enero … 12 = noviembre. Marzo y diciembre no tienen dígito.
export const rt = {
  title: '¿Cuándo te toca la revisión técnica?',
  label: 'Tu patente',
  placeholder: 'KJTR45',
  months: { 9: 1, 0: 2, 1: 4, 2: 5, 3: 6, 4: 7, 5: 8, 6: 9, 7: 10, 8: 11 } as Record<number, number>,
  hint: 'Escribe tu patente, por ejemplo KJTR45 o BB1234.',
  invalid: 'No parece una patente chilena. Revisa las letras y los números.',
  soon: 'Agenda una pre-revisión para no llevarte sorpresas en la planta.',
  newCars: 'Los autos nuevos tienen su primera revisión según el año: consulta la tuya en',
  officialLabel: 'ChileAtiende',
  officialUrl: 'https://www.chileatiende.gob.cl/', // PENDIENTE: revisar que siga siendo el enlace de la consulta oficial
}

export type Service = { id: string; name: string; price: number; note?: string }
export type Group = { id: string; name: string; bodywork?: boolean; text?: string; items: Service[] }

export const services = {
  title: 'Servicios y precios',
  intro: 'Toca lo que necesitas y se suma a tu orden de trabajo.',
  // PENDIENTE: precios de ejemplo (no reales); con un cliente real, los suyos.
  disclaimer:
    'Precios de ejemplo: esta página es una muestra y los valores no son reales. Son precios desde, según el modelo del auto; los repuestos se cotizan aparte salvo donde se indica.',
  groups: [
    {
      id: 'mantencion',
      name: 'Mantención',
      items: [
        { id: 'aceite', name: 'Cambio de aceite y filtro', price: 40000, note: 'Aceite incluido, hasta 4 litros' },
        { id: 'km', name: 'Mantención por kilometraje', price: 75000, note: '10.000, 20.000, 30.000 km…' },
        { id: 'bateria', name: 'Cambio de batería', price: 8000, note: 'Con prueba de alternador' },
      ],
    },
    {
      id: 'frenos',
      name: 'Frenos y suspensión',
      items: [
        { id: 'pastillas', name: 'Pastillas de freno delanteras', price: 60000, note: 'Con pastillas' },
        { id: 'discos', name: 'Rectificado de discos', price: 30000, note: 'Por eje' },
        { id: 'alineacion', name: 'Alineación y balanceo', price: 25000 },
        { id: 'amortiguadores', name: 'Cambio de amortiguadores', price: 50000, note: 'Mano de obra, por par' },
      ],
    },
    {
      id: 'motor',
      name: 'Motor y embrague',
      items: [
        { id: 'scanner', name: 'Scanner y diagnóstico', price: 20000 },
        { id: 'distribucion', name: 'Kit de distribución', price: 140000, note: 'Mano de obra' },
        { id: 'embrague', name: 'Kit de embrague', price: 160000, note: 'Mano de obra' },
      ],
    },
    {
      id: 'revision',
      name: 'Revisión técnica',
      text: 'Antes de ir a la planta revisamos lo que más se rechaza. Si algo no pasa, lo arreglamos aquí y vas una sola vez.',
      items: [{ id: 'prerevision', name: 'Pre-revisión técnica', price: 15000, note: 'Luces, frenos, gases y holguras' }],
    },
    {
      id: 'carroceria',
      name: 'Desabolladura y pintura',
      bodywork: true,
      items: [
        { id: 'pieza', name: 'Desabolladura y pintura por pieza', price: 90000, note: 'Puerta, tapabarro o parachoques' },
        { id: 'parachoques', name: 'Pintura de parachoques', price: 70000, note: 'Sin desabollar' },
        { id: 'pulido', name: 'Pulido y abrillantado', price: 60000, note: 'Auto completo' },
      ],
    },
  ] as Group[],
  photo: { src: 'img/frenos.jpg', alt: 'Llave de dados soltando los pernos de la pinza de freno de un auto' },
  orderTile: (n: number, total: string) => `${n} ${n === 1 ? 'servicio' : 'servicios'} en tu orden · desde ${total}`,
  orderLink: 'Completar la orden',
  bodyworkNote: 'Para desabolladura y pintura, el precio final depende del golpe: mándanos fotos y te respondemos con el presupuesto.',
}

export const steps = {
  title: 'Cómo trabajamos',
  items: [
    { name: 'Primero, el presupuesto', text: 'Revisamos el auto y te mandamos por WhatsApp qué tiene y cuánto cuesta. Sin tu visto bueno no tocamos nada.', src: 'img/scanner.webp', alt: 'Mecánico revisando un motor con un computador de diagnóstico al lado' },
    { name: 'Después, el arreglo', text: 'Con repuesto original o alternativo: tú eliges. Si al desarmar aparece otra falla, te avisamos antes de seguir.', src: 'img/bajo-el-auto.jpg', alt: 'Mecánico trabajando acostado en una camilla bajo un vehículo' },
    { name: 'Al final, la entrega', text: 'Te entregamos el auto con la boleta y la pieza que cambiamos en la mano, para que veas por qué se cambió.', src: 'img/aceite.jpg', alt: 'Aceite usado cayendo desde un auto en el elevador a un recipiente' },
  ],
}

export const order = {
  title: 'Tu orden de trabajo',
  intro: 'Llénala y se abre WhatsApp con todo escrito. Te respondemos con la hora y el presupuesto.',
  fields: {
    plate: 'Patente',
    car: 'Marca, modelo y año',
    carPlaceholder: 'Toyota Yaris 2015',
    services: 'Servicios',
    noServices: 'Elige servicios arriba o cuéntanos qué le pasa.',
    problem: '¿Qué le pasa al auto?',
    problemPlaceholder: 'Suena al frenar, se prende una luz…',
    day: 'Día que prefieres',
    name: 'Tu nombre',
  },
  preview: 'Así llega el mensaje',
  submit: 'Enviar por WhatsApp',
  message: (o: { plate: string; car: string; services: string[]; problem: string; day: string; name: string; bodywork: boolean }) =>
    [
      'Hola, Taller Pizarro. Quiero agendar una hora.',
      o.plate ? `Patente: ${o.plate}` : '',
      o.car ? `Auto: ${o.car}` : '',
      o.services.length ? `Servicios: ${o.services.join(', ')}` : '',
      o.problem ? `Lo que le pasa: ${o.problem}` : '',
      o.day ? `Día: ${o.day}` : '',
      o.name ? `Mi nombre es ${o.name}.` : '',
      o.bodywork ? 'Les mando fotos del golpe para el presupuesto.' : '',
    ]
      .filter(Boolean)
      .join('\n'),
}

export const gallery = {
  title: 'El taller',
  statement: 'Mecánica en un lado, carrocería y pintura en el otro. Un solo lugar para el auto que no parte y para el que chocaron.',
  photos: [
    { src: 'img/carroceria.jpg', alt: 'Auto antiguo con la carrocería a medio reparar, con masilla gris', caption: 'Carrocería, masilla y lija' },
    { src: 'img/motor.webp', alt: 'Mecánico ajustando el motor de un auto', caption: 'Motor, con el capó abierto' },
    { src: 'img/desabolladura.jpg', alt: 'Mano marcando con una herramienta la abolladura en la chapa roja de un auto', caption: 'Desabolladura a mano' },
    { src: 'img/aceite.jpg', alt: 'Aceite usado cayendo desde un auto en el elevador', caption: 'Cambio de aceite, en el elevador' },
    { src: 'img/pintura.webp', alt: 'Auto tapado con papel y cinta para pintar', caption: 'Listo para pintar' },
    { src: 'img/scanner.webp', alt: 'Mecánico con el computador de diagnóstico', caption: 'Scanner y diagnóstico' },
    { src: 'img/frenos.jpg', alt: 'Llave en la pinza de freno', caption: 'Frenos' },
    { src: 'img/bajo-el-auto.jpg', alt: 'Mecánico acostado bajo un vehículo', caption: 'Bajo el auto' },
  ],
}

export const faq = {
  title: 'Preguntas frecuentes',
  // PENDIENTE: respuestas de ejemplo; con un cliente real, las suyas.
  items: [
    { q: '¿Tengo que dejar el auto?', a: 'Para mantenciones y frenos, no: si llegas en la mañana, te lo llevas en el día. Desabolladura y pintura toman de 2 a 5 días, según las piezas.' },
    { q: '¿Me cobran por el presupuesto?', a: 'No. Solo el scanner tiene costo, y se descuenta si haces el arreglo con nosotros.' },
    { q: '¿Puedo traer mis repuestos?', a: 'Sí. Te cobramos la mano de obra y la garantía cubre el trabajo, no la pieza.' },
    { q: '¿Cómo pago?', a: 'Efectivo, transferencia, débito y crédito. Te damos boleta o factura.' },
    { q: '¿Hay garantía?', a: 'Tres meses o 5.000 km en el trabajo mecánico, y un año en la pintura.' },
    { q: '¿Y si aparece otra falla?', a: 'Paramos y te mandamos una foto y el precio por WhatsApp. Seguimos solo si nos dices que sí.' },
  ],
}

export const location = {
  title: 'Cómo llegar',
  directions: 'Abrir en Google Maps',
  reviews: 'Ver reseñas en Google',
  mapTitle: 'Mapa del Taller Pizarro en Quilicura',
  hoursTitle: 'Horario',
}

// Aviso flotante de página de ejemplo. Con un cliente real, borra este bloque y <Notice /> en App.tsx.
export const notice = {
  label: 'Página de ejemplo',
  text: 'Este negocio no existe: los precios, horarios y datos son ficticios. Página hecha por PromoWebs para mostrar su trabajo.',
  open: 'Ver aviso: página de ejemplo',
}

export const footer = {
  call: 'Llamar',
  imprint: 'NEGOCIO FICTICIO: sitio de ejemplo hecho por PromoWebs.',
  creditsLabel: 'Fotos',
}

// Créditos de las fotos (licencias abiertas con uso comercial). Se muestran en el pie.
export const credits = [
  { what: 'Scanner', by: 'rawpixel', license: 'CC0', url: 'https://www.rawpixel.com/image/9658224/image-person-public-domain-2022' },
  { what: 'Motor', by: 'rawpixel', license: 'CC0', url: 'https://www.rawpixel.com/image/9659059/image-person-fire-public-domain' },
  { what: 'Bajo el auto', by: 'U.S. Department of Defense, vía rawpixel', license: 'CC0', url: 'https://www.rawpixel.com/image/3317673/free-photo-image-341-341st-missile-wing-afgsc' },
  { what: 'Cambio de aceite', by: 'Makarand Mane', license: 'CC0', url: 'https://wordpress.org/photos/photo/8176637703/' },
  { what: 'Frenos', by: 'dave_7', license: 'CC BY 2.0', url: 'https://www.flickr.com/photos/21612624@N00/5049987998' },
  { what: 'Desabolladura', by: 'Leeroy', license: 'CC0', url: 'https://stocksnap.io/photo/car-garage-D3AFE4D6F8' },
  { what: 'Carrocería', by: 'aresauburn', license: 'CC BY-SA 2.0', url: 'https://www.flickr.com/photos/9993075@N06/4646772090' },
  { what: 'Pintura', by: 'rawpixel', license: 'CC0', url: 'https://www.rawpixel.com/image/5941610/free-public-domain-cc0-photo' },
]

export const waUrl = (text = 'Hola, Taller Pizarro. Quiero agendar una hora.') =>
  `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(text)}`

export const clp = (n: number) => '$' + n.toLocaleString('es-CL')
