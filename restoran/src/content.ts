// Todo el contenido de la página vive aquí. Para un cliente real, cambia este archivo y las fotos de public/img.
// Busca "PENDIENTE" para ver lo que hay que reemplazar antes de publicar.
// Precios en pesos chilenos, como número (sin puntos).

export const business = {
  name: 'Donde Gladys',
  kind: 'Cocinería',
  tagline: 'Cocinería de barrio en Quilicura: colación casera de lunes a viernes, para comer aquí o llevar.',
  // PENDIENTE: es el WhatsApp de PromoWebs (Cris) mientras el sitio es de ejemplo; con un cliente real, su número
  // con código de país y sin "+" ni espacios.
  whatsapp: '56954118478',
  phoneLabel: '+56 9 5411 8478',
  instagram: { label: '@dondegladys.quilicura', url: 'https://instagram.com/' }, // PENDIENTE
  // PENDIENTE: dirección de ejemplo (negocio ficticio).
  address: 'Pablo Burchard 450',
  locality: 'Quilicura',
  region: 'Región Metropolitana',
  reference: '',
  // PENDIENTE: enlaces de la ficha real de Google Maps del cliente.
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Pablo+Burchard+450,+Quilicura',
  reviewsUrl: 'https://www.google.com/maps/search/?api=1&query=Pablo+Burchard+450,+Quilicura',
  mapEmbed: 'https://www.google.com/maps?q=Pablo+Burchard+450,+Quilicura&z=16&output=embed',
  url: 'https://dondegladys.cl', // PENDIENTE
}

export const seo = {
  title: 'Donde Gladys · Colaciónes casera en Quilicura',
  description:
    'Cocinería de barrio en Quilicura: menú del día de lunes a viernes con entrada, fondo, postre y jugo. Revisa el menú de la semana y pide para llevar por WhatsApp.',
}

// day: 0 = domingo … 6 = sábado. Sin entrada = cerrado. `lunch` = horario de la colación (menú del día).
export const hours = {
  timeZone: 'America/Santiago',
  days: [
    { day: 1, open: '08:00', close: '17:00', lunch: ['12:30', '16:00'] },
    { day: 2, open: '08:00', close: '17:00', lunch: ['12:30', '16:00'] },
    { day: 3, open: '08:00', close: '17:00', lunch: ['12:30', '16:00'] },
    { day: 4, open: '08:00', close: '17:00', lunch: ['12:30', '16:00'] },
    { day: 5, open: '08:00', close: '17:00', lunch: ['12:30', '16:00'] },
    { day: 6, open: '09:00', close: '15:00' },
  ] as { day: number; open: string; close: string; lunch?: [string, string] }[],
  // Cómo se muestra el horario en texto (en orden).
  lines: [
    { label: 'Lunes a viernes', value: '8:00 a 17:00' },
    { label: 'Colación', value: '12:30 a 16:00' },
    { label: 'Sábado', value: '9:00 a 15:00' },
    { label: 'Domingo', value: 'Cerrado' },
  ],
}

export type DayMenu = { day: number; name: string; starter: string; mains: [string, string]; dessert: string }

export const menu = {
  title: 'Menú de la semana',
  price: 5900,
  includes: 'Entrada, fondo a elegir, postre y jugo natural.',
  takeaway: 300, // envase para llevar, por menú
  takeawayNote: 'Para llevar, $300 más por el envase.',
  // PENDIENTE: menú de ejemplo; con un cliente real, el suyo (se puede cambiar cada semana aquí).
  week: [
    { day: 1, name: 'Lunes', starter: 'Ensalada chilena', mains: ['Cazuela de vacuno', 'Charquicán con huevo'], dessert: 'Jalea' },
    { day: 2, name: 'Martes', starter: 'Ensalada de repollo', mains: ['Porotos con riendas', 'Pollo asado con arroz'], dessert: 'Leche asada' },
    { day: 3, name: 'Miércoles', starter: 'Ensalada chilena', mains: ['Lentejas con longaniza', 'Pastel de papas'], dessert: 'Sémola con leche' },
    { day: 4, name: 'Jueves', starter: 'Ensalada de betarraga', mains: ['Plateada con puré', 'Merluza frita con puré'], dessert: 'Jalea' },
    { day: 5, name: 'Viernes', starter: 'Ensalada chilena', mains: ['Pastel de choclo', 'Reineta con papas fritas'], dessert: 'Mote con huesillos' },
  ] satisfies DayMenu[],
  labels: { starter: 'Entrada', mains: 'Fondo, a elegir', dessert: 'Postre', or: 'o' },
}

export type Photo = { src: string; alt: string; w: number; h: number; position?: string }
// `side`: la colación trae un agregado a elección (de la lista de Agregados).
export type Dish = { name: string; note: string; price: number; photo?: Photo; side?: boolean }

// PENDIENTE: fotos de archivos abiertos (no del local). Reemplazar por fotos propias (créditos en public/img/credits.json).
const photos = {
  cazuelaVacuno: { src: 'img/cazuela-vacuno.jpg', alt: 'Cazuela de vacuno con papa, zapallo y choclo en un plato hondo', w: 1600, h: 1200, position: '50% 50%' },
  cazuelaPollo: { src: 'img/cazuela-pollo.jpg', alt: 'Cazuela de pollo con choclo, zapallo y arroz en un plato con borde azul', w: 1600, h: 1198, position: '48% 50%' },
  pastel: { src: 'img/pastel-choclo.jpg', alt: 'Porción de pastel de choclo dorado en un plato blanco', w: 800, h: 598, position: '52% 50%' },
  porotos: { src: 'img/porotos-granados.jpg', alt: 'Porotos granados en una paila de greda, junto a una ensalada chilena con palta', w: 1600, h: 1200, position: '30% 50%' },
  plateada: { src: 'img/plateada.jpg', alt: 'Plateada con salsa y puré en un plato blanco', w: 1600, h: 1196, position: '45% 60%' },
  charquican: { src: 'img/charquican.jpg', alt: 'Charquicán con un huevo frito encima, en una fuente blanca', w: 960, h: 720, position: '52% 50%' },
  empanada: { src: 'img/empanada.jpg', alt: 'Empanada de pino al horno', w: 1600, h: 959, position: '50% 50%' },
  sopaipillas: { src: 'img/sopaipillas.jpg', alt: 'Sopaipillas recién fritas sobre una tabla', w: 1600, h: 1200, position: '60% 55%' },
  humitas: { src: 'img/humitas.jpg', alt: 'Humita en su hoja de choclo, en un plato sobre un mantel de cuadros', w: 1600, h: 1200, position: '45% 70%' },
  mote: { src: 'img/mote-huesillos.jpg', alt: 'Vaso grande de mote con huesillos', w: 1024, h: 768, position: '35% 50%' },
} satisfies Record<string, Photo>

export const carta = {
  title: 'La carta',
  note: 'Todos los días que abrimos, aparte del menú.',
  count: (n: number) => `${n} opciones`,
  side: '+ agregado',
  // Todo lo que se vende. `col` = columna en escritorio (0 izquierda, 1 derecha).
  // Cada plato del menú de la semana tiene que estar aquí, o ser una colación "con" uno de los agregados (lo revisa scripts/check.ts).
  groups: [
    {
      name: 'Especialidades',
      col: 0,
      items: [
        { name: 'Cazuela de vacuno', note: 'Con papa, zapallo, choclo y arroz', price: 6500, photo: photos.cazuelaVacuno },
        { name: 'Cazuela de pollo', note: 'Con papa, zapallo, choclo y arroz', price: 6200, photo: photos.cazuelaPollo },
        { name: 'Pastel de choclo', note: 'En temporada, de diciembre a marzo', price: 7500, photo: photos.pastel },
        { name: 'Porotos granados', note: 'En temporada, con ensalada chilena', price: 6200, photo: photos.porotos },
        { name: 'Plateada con puré', note: 'Cocida lento, con su jugo', price: 7900, photo: photos.plateada },
        { name: 'Charquicán con huevo', note: 'Con huevo frito encima', price: 5500, photo: photos.charquican },
      ],
    },
    {
      name: 'Colaciones',
      col: 0,
      items: [
        { name: 'Pollo asado', note: 'Trutro entero', price: 5900, side: true },
        { name: 'Bistec', note: '', price: 6500, side: true },
        { name: 'Chuleta de cerdo', note: '', price: 6500, side: true },
        { name: 'Milanesa de vacuno', note: '', price: 6200, side: true },
        { name: 'Merluza frita', note: '', price: 6500, side: true },
        { name: 'Reineta', note: 'Frita o a la plancha', price: 7500, side: true },
        { name: 'Bistec a lo pobre', note: 'Con papas fritas, cebolla y huevo frito', price: 7900 },
        { name: 'Porotos con riendas', note: 'Con tallarines y zapallo', price: 5500 },
        { name: 'Lentejas con longaniza', note: 'Con arroz', price: 5500 },
        { name: 'Pastel de papas', note: 'Pino de carne y puré gratinado', price: 6200 },
        { name: 'Tallarines con salsa', note: 'Salsa de carne', price: 5200 },
      ],
    },
    {
      name: 'Agregados',
      col: 1,
      chips: true,
      note: 'Las colaciones que dicen “+ agregado” traen uno incluido: elige entre estos. Agregado extra, $1.500; huevo frito, $800.',
      items: [
        { name: 'Arroz', note: 'Graneado', price: 1500 },
        { name: 'Puré', note: 'De papas', price: 1500 },
        { name: 'Papas fritas', note: 'Cortadas en casa', price: 1500 },
        { name: 'Fideos', note: 'Con mantequilla', price: 1500 },
        { name: 'Ensalada chilena', note: 'Tomate y cebolla', price: 1500 },
        { name: 'Ensalada de lechuga', note: 'Con limón', price: 1500 },
        { name: 'Ensalada de repollo', note: 'Con zanahoria', price: 1500 },
        { name: 'Ensalada de betarraga', note: 'Con cebolla', price: 1500 },
        { name: 'Huevo frito', note: 'Para sumar a cualquier plato', price: 800 },
      ],
    },
    {
      name: 'Para picar',
      col: 1,
      items: [
        { name: 'Empanada de pino', note: 'Al horno, solo los sábados', price: 2500, photo: photos.empanada },
        { name: 'Sopaipillas', note: 'Porción de 4 sopaipillas, aderezos a gusto', price: 1200, photo: photos.sopaipillas },
        { name: 'Humitas', note: 'Porción de dos, en temporada', price: 3500, photo: photos.humitas },
      ],
    },
    {
      name: 'Postres',
      col: 1,
      items: [
        { name: 'Mote con huesillos', note: 'Vaso grande', price: 2000, photo: photos.mote },
        { name: 'Leche asada', note: 'Hecha en casa', price: 1800 },
        { name: 'Sémola con leche', note: 'Con caramelo', price: 1500 },
        { name: 'Jalea', note: 'De frambuesa o frutilla', price: 1000 },
      ],
    },
    {
      name: 'Desayunos',
      col: 1,
      items: [
        { name: 'Café o té con pan con palta', note: 'De 8:00 a 11:00', price: 2800 },
        { name: 'Café o té con pan con huevo', note: 'Huevo revuelto o frito', price: 2800 },
        { name: 'Paila de huevos', note: 'Con pan amasado', price: 3500 },
      ],
    },
    {
      name: 'Bebidas',
      col: 0,
      items: [
        { name: 'Jugo natural', note: 'Frutas rotativas, consultar', price: 1800 },
        { name: 'Bebida en lata', note: '350 ml', price: 1200 },
        { name: 'Agua mineral', note: '500 ml, con o sin gas', price: 1000 },
        { name: 'Café o té', note: 'Taza', price: 1200 },
      ],
    },
  ] satisfies { name: string; col: 0 | 1; note?: string; chips?: boolean; items: Dish[] }[],
}

export const order = {
  title: 'Pide para llevar',
  text: 'Arma tu pedido y se abre WhatsApp con todo escrito. Te confirmamos y lo pasas a buscar a la hora que elijas.',
  stub: 'Vale de colación',
  forDay: (label: string) => `Para ${label}`,
  nameLabel: 'Tu nombre',
  timeLabel: 'Hora de retiro',
  choose: 'Elige',
  noteLabel: 'Algo más (sin cebolla, una bebida…)',
  qtyLess: 'Uno menos de',
  qtyMore: 'Uno más de',
  totalLabel: 'Total',
  empty: 'Suma al menos un menú',
  submit: 'Enviar pedido por WhatsApp',
  plainLink: 'O escríbenos directo',
  delivery: 'Desde 5 colaciones te las llevamos dentro de Quilicura.',
  message: (o: { day: string; items: string[]; time: string; name: string; note: string }) =>
    [
      `Hola Gladys, quiero pedir para llevar ${o.day}.`,
      ...o.items.map((i) => `- ${i}`),
      o.time ? `Lo paso a buscar a las ${o.time}.` : '',
      o.note ? `Nota: ${o.note}.` : '',
      o.name ? `Mi nombre es ${o.name}.` : '',
    ]
      .filter(Boolean)
      .join('\n'),
  defaultMessage: 'Hola Gladys, quiero hacer un pedido para llevar.',
}

export const location = {
  title: 'Cómo llegar',
  hoursTitle: 'Horario',
  directions: 'Abrir en Google Maps',
  reviews: 'Ver reseñas en Google',
  mapTitle: 'Mapa de Donde Gladys en Quilicura',
}

export const specials = {
  title: 'Especialidades',
  intro: 'Lo más chileno de la casa, todos los días. Toca un plato para verlo.',
  hint: 'Ver el siguiente',
  // Los platos que pasan por el plato grande: los de la carta que tienen foto, en este orden.
  names: ['Cazuela de vacuno', 'Pastel de choclo', 'Porotos granados', 'Plateada con puré', 'Charquicán con huevo', 'Cazuela de pollo'],
}

export const story = {
  title: 'Quién cocina',
  // PENDIENTE: carta de ejemplo; con un cliente real, escríbela con sus palabras.
  paragraphs: [
    'Empecé vendiendo colaciones por la ventana de mi casa, a los vecinos que salían a trabajar. Después pusimos dos mesas en el living, y el living se nos quedó chico.',
    'Cocino como en mi casa, lo que no está rico, no sale.',
    'Si vienes con poco tiempo, escríbeme antes y te tengo el plato listo cuando llegues.',
  ],
  signature: 'Gladys',
  role: 'Cocinera y dueña',
  cta: 'Escríbele a Gladys',
}

// Aviso flotante de página de ejemplo. Con un cliente real, borra este bloque y <Notice /> en App.tsx.
export const notice = {
  label: 'Página de ejemplo',
  text: 'Este negocio no existe: los precios, horarios y datos son ficticios. Página hecha por PromoWebs para mostrar su trabajo.',
  open: 'Ver aviso: página de ejemplo',
}

export const footer = {
  signOff: 'Te esperamos a la hora de almuerzo.',
  imprint: 'NEGOCIO FICTICIO: sitio de ejemplo hecho por PromoWebs.',
  creditsLabel: 'Fotos',
  call: 'Llamar',
}

// Créditos de las fotos (licencias abiertas con uso comercial). Se muestran en el pie.
export const credits = [
  { what: 'Cazuela de vacuno', by: 'TUTOXIC', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Cazuela_de_Vacuno.jpg' },
  { what: 'Cazuela de pollo', by: 'LuisCG11', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Cazuela_de_pollo_chilena_(2021).jpg' },
  { what: 'Pastel de choclo', by: 'Maria Ignacia18', license: 'CC BY-SA 3.0', url: 'https://commons.wikimedia.org/wiki/File:Pastel_de_choclo_casero.jpg' },
  { what: 'Porotos granados', by: 'Pachanka', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Porotos_granados_and_Chilean_salad.jpg' },
  { what: 'Plateada', by: 'Aeveraal', license: 'CC BY 4.0', url: 'https://commons.wikimedia.org/wiki/File:20250121_Plateada_con_pur%C3%A9.jpg' },
  { what: 'Charquicán', by: 'Fabistyle23', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Charquic%C3%A1n.jpg' },
  { what: 'Empanada', by: 'J B', license: 'CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:Empanada_de_pino.jpg' },
  { what: 'Sopaipillas', by: 'Warko', license: 'CC BY-SA 3.0', url: 'https://commons.wikimedia.org/wiki/File:Sopaipillas_en_Curarrehue.JPG' },
  { what: 'Humitas', by: 'Tomás J. Sepúlveda', license: 'CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:Humitas_al_almuerzo.jpg' },
  { what: 'Mote con huesillos', by: 'Tom', license: 'CC BY 2.0', url: 'https://www.flickr.com/photos/27635968@N00/6831236501' },
]

export const hero = {
  // Las láminas del plato de la portada (giran al tocarlo o con las flechas).
  slides: {
    label: 'El plato de hoy y datos del local',
    today: 'Hoy',
    hours: 'Horario',
    where: 'Dónde estamos',
    whereLink: 'Ver el mapa',
    takeaway: 'Para llevar',
    takeawayText: 'Pídelo por WhatsApp y lo pasas a buscar a la hora de la colación.',
    prev: 'Anterior',
    next: 'Siguiente',
  },
  cta: 'Pedir para llevar',
  secondary: 'Ver el menú',
  today: 'Hoy',
  priceNote: 'con entrada, postre y jugo',
}

export const nav = [
  { href: '#menu', label: 'Menú' },
  { href: '#carta', label: 'Carta' },
  { href: '#pedir', label: 'Pedir' },
  { href: '#como-llegar', label: 'Cómo llegar' },
]

export const waUrl = (text = order.defaultMessage) => `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(text)}`

export const clp = (n: number) => '$' + n.toLocaleString('es-CL')
