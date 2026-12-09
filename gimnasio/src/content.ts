// Todo el contenido de la página vive aquí. Para un cliente real, cambia este archivo y las fotos de public/img.
// Busca "PENDIENTE" para ver lo que hay que reemplazar antes de publicar.
// Precios en pesos chilenos, como número (sin puntos).

export const business = {
  name: 'Gymstar',
  kind: 'Gimnasio de barrio',
  tagline: 'Gimnasio de barrio en Quilicura: sala de máquinas, peso libre y clases, con profe en la sala.',
  // PENDIENTE: es el WhatsApp de PromoWebs (Cris) mientras el sitio es de ejemplo; con un cliente real, su número
  // con código de país y sin "+" ni espacios.
  whatsapp: '56954118478',
  phoneLabel: '+56 9 5411 8478',
  instagram: { label: '@gymstar.quilicura', url: 'https://instagram.com/' }, // PENDIENTE
  // PENDIENTE: dirección de ejemplo (negocio ficticio).
  address: 'Av. Lo Campino 1650',
  locality: 'Quilicura',
  region: 'Región Metropolitana',
  // PENDIENTE: enlaces de la ficha real de Google Maps del cliente.
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Av.+Lo+Campino+1650,+Quilicura',
  reviewsUrl: 'https://www.google.com/maps/search/?api=1&query=Av.+Lo+Campino+1650,+Quilicura',
  url: 'https://gymstar.cl', // PENDIENTE
}

export const seo = {
  title: 'Gymstar · Gimnasio de barrio en Quilicura',
  description:
    'Gimnasio de barrio en Quilicura: sala de máquinas, peso libre, funcional, baile y core. Planes de 3 días, 5 días o libre, día de prueba y evaluación. Sin matrícula.',
}

// day: 0 = domingo … 6 = sábado. Sin entrada = cerrado.
export const hours = {
  timeZone: 'America/Santiago',
  days: [
    { day: 1, open: '06:30', close: '22:30' },
    { day: 2, open: '06:30', close: '22:30' },
    { day: 3, open: '06:30', close: '22:30' },
    { day: 4, open: '06:30', close: '22:30' },
    { day: 5, open: '06:30', close: '22:30' },
    { day: 6, open: '09:00', close: '14:00' },
  ] as { day: number; open: string; close: string }[],
  short: 'Lun a vie 6:30 a 22:30 · Sáb 9 a 14',
}

export const nav = [
  { href: '#planes', label: 'Planes' },
  { href: '#clases', label: 'Clases' },
  { href: '#sala', label: 'La sala' },
  { href: '#como-llegar', label: 'Cómo llegar' },
]

export const hero = {
  sentence: 'Gimnasio de barrio en Quilicura. Máquinas, peso libre y clases, con un profe siempre en la sala.',
  cta: 'Agenda tu día de prueba',
  ctaMessage: 'Hola, Gymstar. Quiero ir un día de prueba ($4.000). ¿Qué día me recomiendan?',
  drag: 'Arrastra la mancuerna para girarla',
  poster: { src: 'img/mancuerna.webp', alt: 'Mancuerna de discos negros de goma con mango metálico' },
  // Render propio: scripts/hex-render.html (abrir con npm run dev y guardar el lienzo).
  peek: { src: 'img/mancuerna-asoma.webp', alt: 'Cabeza hexagonal de una mancuerna de 20 kg asomándose por el borde' },
}

// plates: discos por lado que carga la mancuerna 3D al elegir el plan (1 a 4).
export const plans = {
  heading: 'Elige tu plan',
  intro: 'Sin matrícula ni contrato. A más días, más discos.',
  per: { day: 'un día', month: 'al mes' },
  items: [
    {
      id: 'prueba',
      name: 'Prueba',
      price: 4000,
      per: 'day',
      plates: 1,
      lines: ['Un día completo en la sala', 'La clase que toque ese día', 'Te mostramos cada máquina'],
    },
    {
      id: 'tres',
      name: '3 días',
      price: 25000,
      per: 'month',
      plates: 2,
      lines: ['3 días a la semana, los que elijas', 'Sala de máquinas y peso libre', 'Las tres clases', 'Rutina armada por el profe'],
    },
    {
      id: 'cinco',
      name: '5 días',
      price: 38000,
      per: 'month',
      plates: 3,
      lines: ['5 días a la semana', 'Sala de máquinas y peso libre', 'Las tres clases', 'Rutina armada por el profe', 'Rutina nueva cada mes'],
    },
    {
      id: 'libre',
      name: 'Libre',
      price: 42000,
      per: 'month',
      plates: 4,
      lines: ['Todos los días del horario', 'Sala de máquinas y peso libre', 'Las tres clases', 'Rutina armada por el profe', 'Rutina nueva cada mes', 'Congelas el plan hasta 30 días al año'],
    },
  ] as { id: string; name: string; price: number; per: 'day' | 'month'; plates: number; lines: string[] }[],
  evaluation: { name: 'Evaluación', price: 5000, text: 'Peso, medidas, objetivos y una rutina de inicio con el profe.', add: 'Sumar evaluación' },
  choose: 'Elegir',
  chosen: 'Elegido',
  cta: 'Inscribirme por WhatsApp',
  disclaimer: 'Precios de ejemplo: esta página es una muestra y el gimnasio no existe.',
}

// Mensaje de WhatsApp con el plan elegido.
export const planMessage = (plan: (typeof plans.items)[number], withEval: boolean) =>
  [
    `Hola, Gymstar. Quiero ${plan.per === 'day' ? 'ir un día de prueba' : `inscribirme en el plan ${plan.name}`} (${clp(plan.price)}${plan.per === 'month' ? ' al mes' : ''}).`,
    withEval ? `También quiero la evaluación (${clp(plans.evaluation.price)}).` : '',
  ]
    .filter(Boolean)
    .join(' ')

// slots: día (0 = domingo) y hora de inicio; minutes: lo que dura.
export const classes = {
  heading: 'Tres clases a la semana',
  intro: 'Grupos de hasta 12 personas, incluidas en todos los planes mensuales.',
  ask: 'Pedir cupo',
  items: [
    {
      name: 'Funcional',
      what: 'Circuito con peso corporal, kettlebells y cajones. Cada ejercicio tiene una versión más fácil.',
      minutes: 45,
      slots: [
        { day: 1, time: '19:30' },
        { day: 3, time: '19:30' },
        { day: 5, time: '19:30' },
      ],
    },
    {
      name: 'Baile',
      what: 'Ritmos latinos y pasos simples, sin coreografías difíciles.',
      minutes: 50,
      slots: [
        { day: 2, time: '20:00' },
        { day: 4, time: '20:00' },
      ],
    },
    {
      name: 'Core',
      what: 'Abdomen, espalda y estiramiento. Suave, para empezar o volver después de una lesión.',
      minutes: 45,
      slots: [{ day: 6, time: '10:00' }],
    },
  ],
}

export const classMessage = (name: string, when: string) => `Hola, Gymstar. Quiero un cupo para ${name} ${when}.`

// La sala: lo típico de un gimnasio chico. Cada zona con su foto.
export const gym = {
  heading: 'La sala',
  intro: 'Un solo piso, todo a la vista: peso libre al fondo, máquinas al medio y cardio junto a la ventana.',
  zones: [
    {
      name: 'Peso libre',
      photo: { src: 'img/peso-libre.webp', alt: 'Barras con discos negros sobre el piso de goma de un gimnasio' },
      items: [
        'Mancuernas de 2 a 30 kg, en pares',
        'Mancuernas hexagonales de goma para el suelo',
        '2 barras olímpicas, barra Z y barras fijas de 10 a 30 kg',
        'Discos de 1,25 a 20 kg',
        'Rack de sentadilla, banco plano, banco inclinado y 2 bancos ajustables',
      ],
    },
    {
      name: 'Máquinas',
      photo: { src: 'img/cardio.webp', alt: 'Máquina multiestación con asiento y respaldo frente a un ventanal' },
      items: [
        'Prensa de piernas',
        'Extensión de cuádriceps y curl femoral',
        'Máquina de glúteo y aductores',
        'Polea doble para cruces, jalón al pecho y remo sentado',
        'Multipress (máquina Smith)',
      ],
    },
    {
      name: 'Cardio y funcional',
      photo: { src: 'img/maquinas.webp', alt: 'Sala de gimnasio con racks, bancos y máquinas de cardio al fondo' },
      items: [
        '4 trotadoras y 2 bicicletas estáticas',
        '1 elíptica y 1 máquina de remo',
        'Kettlebells de 8 a 24 kg',
        'Cajones, balones medicinales, TRX y colchonetas',
      ],
    },
  ],
}

// "Cómo partir", impreso como una boleta.
export const start = {
  heading: 'Cómo partir',
  text: 'No hay matrícula ni contrato. Vienes un día, pruebas y decides.',
  photo: { src: 'img/hexagonales.webp', alt: 'Fila de mancuernas hexagonales con mango moleteado' },
  groups: [
    {
      title: 'El día de prueba',
      rows: [
        ['Te mostramos la sala', '10 min'],
        ['Entrenas con el profe al lado', '50 min'],
        ['Pagas el día', '$4.000'],
      ],
    },
    {
      title: 'Si quieres seguir',
      rows: [
        ['Evaluación: peso, medidas y objetivos', '30 min'],
        ['Tu rutina de inicio', 'el mismo día'],
        ['Eliges tu plan', 'desde $25.000'],
      ],
    },
    {
      title: 'Cada mes',
      rows: [
        ['Revisamos cómo vas', '15 min'],
        ['Rutina nueva', 'incluida'],
      ],
    },
  ],
  result: ['Tu rutina, en papel y en el celular', 'semana 1'],
}

export const faq = {
  heading: 'Preguntas',
  items: [
    { topic: 'Matrícula', q: '¿Hay matrícula o contrato?', a: 'No. Pagas el mes y entrenas; si un mes no vienes, no pagas nada.' },
    { topic: 'Pago', q: '¿Cómo se paga?', a: 'Efectivo, débito, crédito o transferencia. El plan se paga al empezar cada mes.' },
    { topic: 'Congelar', q: '¿Puedo congelar el plan?', a: 'Con el plan Libre, sí: una vez al año y hasta 30 días, por viaje o lesión. Avísanos por WhatsApp.' },
    { topic: 'Profe', q: '¿Hay profe en la sala?', a: 'Siempre. Corrige la técnica, ajusta las máquinas y te arma la rutina según tus objetivos.' },
    { topic: 'Qué llevar', q: '¿Qué tengo que llevar?', a: 'Ropa cómoda, zapatillas limpias, toalla y una botella de agua.' },
    { topic: 'Horario', q: '¿Cuándo hay menos gente?', a: 'Entre las 10:00 y las 17:00 la sala está tranquila. Después de las 19:00 es la hora de más gente.' },
  ],
}

export const contact = {
  greeting: 'Escríbenos',
  greetingLabel: 'Escribir a Gymstar por WhatsApp',
  photo: { src: 'img/discos.webp', alt: 'Discos de fierro de 10, 2,5 y 1,25 kg apilados' },
  reviews: 'Ver reseñas en Google',
}

export const notice = {
  label: 'Página de ejemplo',
  text: 'Este negocio no existe: los precios, horarios y datos son ficticios. Página hecha por PromoWebs para mostrar su trabajo.',
  open: 'Ver aviso: página de ejemplo',
}

export const footer = {
  imprint: 'NEGOCIO FICTICIO: sitio de ejemplo hecho por PromoWebs.',
  creditsLabel: 'Fotos',
  model: 'La mancuerna 3D está hecha para esta página.',
}

// Créditos de las fotos (licencias abiertas con uso comercial). Se muestran en el pie.
export const credits = [
  { what: 'Peso libre', by: 'rawpixel', license: 'CC0', url: 'https://www.rawpixel.com/image/5923091/photo-image-public-domain-free-plates' },
  { what: 'Máquinas', by: 'Topher', license: 'CC0', url: 'https://wordpress.org/photos/photo/274649227f/' },
  { what: 'Sala', by: 'rawpixel', license: 'CC0', url: 'https://www.rawpixel.com/image/9658802/image-public-domain-photo-sports' },
  { what: 'Mancuernas hexagonales', by: 'rawpixel', license: 'CC0', url: 'https://www.rawpixel.com/image/6038067/photo-image-public-domain-free-sport' },
  { what: 'Discos', by: 'rawpixel', license: 'CC0', url: 'https://www.rawpixel.com/image/6029977/photo-image-public-domain-free-plates' },
]

export const waUrl = (text: string) => `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(text)}`

export const clp = (n: number) => '$' + n.toLocaleString('es-CL')
