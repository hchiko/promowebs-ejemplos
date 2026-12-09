// Todo el contenido de la página vive aquí. Para un cliente real, cambia este archivo y las fotos de public/img.
// Busca "PENDIENTE" para ver lo que hay que reemplazar antes de publicar.
// Precios en pesos chilenos, como número (sin puntos).

export const business = {
  name: 'Tres Piedras',
  kind: 'Barbería',
  // El titular, una línea por elemento (máximo 2).
  titleLines: ['Tres Piedras', 'Barbería'],
  tagline:
    'Corte, barba y afeitado con navaja en Quilicura. Elige tus servicios, reserva tu hora por WhatsApp y llega directo al sillón.',
  // PENDIENTE: es el WhatsApp de PromoWebs (Cris) mientras el sitio es de ejemplo; con un cliente real, su número
  // con código de país y sin "+" ni espacios.
  whatsapp: '56954118478',
  phoneLabel: '+56 9 5411 8478',
  instagram: { label: '@trespiedras.barberia', url: 'https://instagram.com/' }, // PENDIENTE
  // PENDIENTE: dirección de ejemplo (negocio ficticio).
  address: 'Av. Manuel Antonio Matta 1180',
  locality: 'Quilicura',
  region: 'Región Metropolitana',
  reference: 'A pasos del metro Lo Cruzat (Línea 3).',
  // PENDIENTE: enlaces de la ficha real de Google Maps del cliente.
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Av.+Manuel+Antonio+Matta+1180,+Quilicura',
  reviewsUrl: 'https://www.google.com/maps/search/?api=1&query=Av.+Manuel+Antonio+Matta+1180,+Quilicura',
  mapEmbed: 'https://www.google.com/maps?q=Av.+Manuel+Antonio+Matta+1180,+Quilicura&output=embed',
  url: 'https://trespiedras.cl', // PENDIENTE
}

export const seo = {
  title: 'Tres Piedras Barbería · Corte y barba en Quilicura',
  description:
    'Barbería en Quilicura: corte, degradado, barba y afeitado con navaja. Revisa precios y horarios y reserva tu hora por WhatsApp.',
}

// day: 0 = domingo … 6 = sábado. Sin entrada = cerrado.
export const hours = {
  title: 'Horario',
  timeZone: 'America/Santiago',
  days: [
    { day: 2, open: '10:00', close: '20:00' },
    { day: 3, open: '10:00', close: '20:00' },
    { day: 4, open: '10:00', close: '20:00' },
    { day: 5, open: '10:00', close: '20:00' },
    { day: 6, open: '09:30', close: '19:00' },
    { day: 0, open: '10:00', close: '14:00' },
  ],
  // Cómo se muestra el horario en texto (en orden).
  lines: [
    { label: 'Martes a viernes', value: '10:00 a 20:00' },
    { label: 'Sábado', value: '9:30 a 19:00' },
    { label: 'Domingo', value: '10:00 a 14:00' },
    { label: 'Lunes', value: 'Cerrado' },
  ],
}

export type Service = { id: string; name: string; note: string; minutes: number; price: number }

export const prices = {
  title: 'Precios',
  note: 'Toca lo que quieras y lo sumamos a tu reserva.',
  addLabel: 'Agregar',
  addedLabel: 'Agregado',
  groups: [
    {
      name: 'Cortes',
      items: [
        { id: 'clasico', name: 'Corte clásico', note: 'Tijera y máquina, lavado y peinado', minutes: 40, price: 9000 },
        { id: 'degradado', name: 'Degradado', note: 'Fade bajo, medio o alto, terminado a navaja', minutes: 45, price: 10000 },
        { id: 'nino', name: 'Corte niño', note: 'Hasta 12 años', minutes: 30, price: 7000 },
        { id: 'maquina', name: 'Rapado a máquina', note: 'Un solo número, con contorno', minutes: 20, price: 6000 },
      ],
    },
    {
      name: 'Barba y navaja',
      items: [
        { id: 'perfilado', name: 'Perfilado de barba', note: 'Forma, largo y contorno a navaja', minutes: 20, price: 6000 },
        { id: 'afeitado', name: 'Afeitado clásico', note: 'Toalla caliente, brocha y navaja', minutes: 30, price: 8000 },
        { id: 'corte-barba', name: 'Corte y barba', note: 'Cualquier corte más perfilado', minutes: 60, price: 14000 },
      ],
    },
    {
      name: 'Detalles',
      items: [
        { id: 'diseno', name: 'Diseño o líneas', note: 'Sobre cualquier corte', minutes: 15, price: 2000 },
        { id: 'cejas', name: 'Cejas', note: 'Con navaja o pinza', minutes: 10, price: 3000 },
        { id: 'lavado', name: 'Lavado y masaje capilar', note: 'Con toalla caliente', minutes: 15, price: 3000 },
      ],
    },
  ] satisfies { name: string; items: Service[] }[],
  payment: 'Efectivo, débito, crédito y transferencia.',
  // PENDIENTE: foto de archivo abierto; reemplazar por una del local (créditos en public/img/credits.json).
  photo: { src: 'img/corte-maquina.jpg', alt: 'Barbero con barba pasando la máquina por la nuca de un cliente', w: 960, h: 1200, position: '50% 50%' },
}

export const letter = {
  title: 'Por qué Tres Piedras',
  // PENDIENTE: carta de ejemplo; con un cliente real, escríbela con sus palabras.
  paragraphs: [
    'Quilicura, en mapudungun, quiere decir tres piedras. Cuando abrimos la barbería en la Matta teníamos tres sillones, y el nombre terminó poniéndose solo.',
    'Cortes profesionales en tu barrio, con el cuidado y la atención que merecen. ',
    'Atendemos con hora para que no esperes, pero si pasas y hay un sillón libre, te sientas. Escríbenos por WhatsApp con el servicio y la hora que te acomoda, y te confirmamos a la brevedad.',
    'Si es tu primera vez, cuéntanos cómo te gusta y tráenos una foto si gustas. Lo que no te convenza, se arregla en el momento. Sin excepciones',
  ],
  // PENDIENTE: foto de archivo abierto (créditos en public/img/credits.json).
  photo: { src: 'img/poste.jpg', alt: 'Poste de barbería a rayas junto a la puerta de una barbería antigua', w: 1108, h: 1600, caption: '' },
  signature: 'Mario Neta',
  role: 'Barbero y dueño',
}

export type Photo = { src: string; alt: string; w: number; h: number; caption: string; position?: string }

export const craft = {
  title: 'El oficio, de cerca',
  // PENDIENTE: fotos de archivos abiertos (no del local). Reemplazar por fotos propias y sus trabajos (créditos en public/img/credits.json).
  photos: [
    { src: 'img/degradado-tupe.jpg', alt: 'Cliente de perfil con degradado bajo y tupé, en el sillón', w: 1080, h: 1080, caption: 'Degradado con tupé', position: '45% 50%' },
    { src: 'img/corte-peineta.jpg', alt: 'Barbero pasando la máquina sobre la peineta en la nuca de un cliente', w: 1068, h: 1600, caption: 'Máquina y peineta' },
    { src: 'img/degradado-perfil.jpg', alt: 'Hombre de perfil con un degradado alto recién terminado', w: 1125, h: 1104, caption: 'Degradado alto', position: '62% 50%' },
    { src: 'img/meson.jpg', alt: 'Mesón de barbería con máquinas, brochas y productos', w: 1230, h: 1600, caption: 'El mesón' },
    { src: 'img/corte-conico.jpg', alt: 'Cliente con capa frente al aro de luz, con un corte cónico alto', w: 1139, h: 1600, caption: 'Iluminación', position: '50% 55%' },
    { src: 'img/fade-diseno.jpg', alt: 'Degradado alto con un diseño en zigzag rapado a un costado de la cabeza', w: 1002, h: 1600, caption: 'Degradado con diseño' },
    { src: 'img/barberia-partido.jpg', alt: 'Interior de una barbería con sillones, productos y el partido en la tele', w: 1200, h: 1600, caption: 'Con el partido puesto' },
    { src: 'img/metro-lo-cruzat.jpg', alt: 'Letrero de la estación Lo Cruzat de la Línea 3 del metro', w: 1600, h: 1200, caption: 'A pasos del metro Lo Cruzat', position: '40% 50%' },
  ] satisfies Photo[],
}

export const booking = {
  title: 'Reserva tu hora',
  text: 'Arma tu mensaje y se abre WhatsApp con todo escrito. Te confirmamos la hora por ahí.',
  nameLabel: 'Tu nombre',
  dayLabel: 'Día',
  timeLabel: 'Hora',
  servicesLabel: 'Servicios',
  noServices: 'Elige en la lista de precios, o cuéntanos en el chat',
  choose: 'Elige',
  submit: 'Enviar por WhatsApp',
  plainLink: 'O escríbenos directo',
  message: (o: { name: string; services: string[]; day: string; time: string }) =>
    [
      `Hola, quiero reservar en ${business.name}.`,
      o.services.length ? `Servicios: ${o.services.join(', ')}.` : '',
      o.day ? `Día: ${o.day}${o.time ? `, a las ${o.time}` : ''}.` : '',
      o.name ? `Mi nombre es ${o.name}.` : '',
    ]
      .filter(Boolean)
      .join('\n'),
  defaultMessage: `Hola, quiero reservar una hora en Tres Piedras.`,
}

export const location = {
  title: 'Cómo llegar',
  directions: 'Abrir en Google Maps',
  reviews: 'Ver reseñas en Google',
  mapTitle: 'Mapa de Tres Piedras Barbería en Quilicura',
  write: 'Escríbenos',
}

// Aviso flotante de página de ejemplo. Con un cliente real, borra este bloque y <Notice /> en App.tsx.
export const notice = {
  label: 'Página de ejemplo',
  text: 'Este negocio no existe: los precios, horarios y datos son ficticios. Página hecha por PromoWebs para mostrar su trabajo.',
  open: 'Ver aviso: página de ejemplo',
}

export const footer = {
  signOff: 'Nos vemos en el sillón.',
  message: 'Reserva por WhatsApp, pasa a vernos por la Matta o escríbenos por Instagram si quieres ver los últimos cortes.',
  imprint: 'NEGOCIO FICTICIO: sitio de ejemplo hecho por PromoWebs.',
  creditsLabel: 'Fotos',
  call: 'Llamar',
}

// Créditos de las fotos (licencias abiertas con uso comercial). Se muestran en el pie.
export const credits = [
  { what: 'Máquina', by: 'Nick Demou', license: 'CC0', url: 'https://stocksnap.io/photo/barber-cutting-O6KYUCUFY4' },
  { what: 'Degradado con tupé', by: 'Hair Spies', license: 'CC BY 2.0', url: "https://commons.wikimedia.org/wiki/File:Men%27s_haircut_(51210139991).jpg" },
  { what: 'Máquina y peineta', by: 'Nenad Stojkovic', license: 'CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:Barber_cutting_hair_with_comb._Back_view_of_young_man_in_barber_shop.jpg' },
  { what: 'Degradado alto', by: 'Truth678', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Fade_Hair_Cut.jpg' },
  { what: 'Mesón', by: 'Joseenc', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Barber%C3%ADa_de_JAVAO_Barber.jpg' },
  { what: 'Corte cónico', by: 'Bekham.o', license: 'CC BY 4.0', url: 'https://commons.wikimedia.org/wiki/File:High_Tapered_Cut.jpg' },
  { what: 'Degradado con diseño', by: 'Classic Barbers', license: 'CC0', url: 'https://commons.wikimedia.org/wiki/File:Mid-fade_06.jpg' },
  { what: 'Barbería con el partido', by: 'Valerychavez11', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/w/index.php?curid=119326643' },
  { what: 'Poste', by: 'John Margolies, Biblioteca del Congreso de EE.UU.', license: 'dominio público', url: 'https://commons.wikimedia.org/wiki/File:Barber_pole,_Canton,_Illinois_LCCN2017706848.tif' },
  { what: 'Metro Lo Cruzat', by: 'Sfs90', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Estacion_Lo_Cruzat_-_letrero_acceso.jpg' },
]

export const hero = {
  cta: 'Reservar por WhatsApp',
  secondary: 'Ver precios',
}

export const nav = [
  { href: '#precios', label: 'Precios' },
  { href: '#reserva', label: 'Reserva' },
  { href: '#como-llegar', label: 'Cómo llegar' },
]

export const waUrl = (text = booking.defaultMessage) =>
  `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(text)}`

export const clp = (n: number) => '$' + n.toLocaleString('es-CL')
