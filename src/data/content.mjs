// Textos y datos de la landing: todas las cifras (también las de los alt de las
// capturas), testimonios y preguntas frecuentes. Los titulares de sección sin
// cifras están en src/templates/landing.mjs y los textos legales en legal.mjs.
// Cifras: solo las confirmadas (web aasmarketing.com y alt de las capturas).
// Reglas: tuteo, frases cortas, sin guiones largos ni medios y sin emojis.

export const SITE = {
  url: 'https://vsl.aasmarketing.com',
  name: 'AAS Marketing',
  whatsapp: '34695850590',
  whatsappDisplay: '+34 695 850 590',
  email: 'aaswebmarketing@gmail.com',
  instagram: 'https://www.instagram.com/aas_webmarketing/',
  instagramHandle: '@aas_webmarketing',
  updated: 'octubre de 2026',
};

export const CTA = 'Quiero mi plan';
export const RATING = '5,0 en Google';
export const HEADER_CTA = 'Pedir mi plan';

// La oferta: "un plan para tu negocio" (sin hablar de precio en titulares, botones ni metaetiquetas).
export const OFFER = 'Cuéntame tu negocio y te preparo un plan para tus redes: qué cambiar en tu perfil, qué vídeos grabar y cómo usar los anuncios. Te lo mando por WhatsApp en menos de 24 horas, sin llamadas.';

export const META = {
  title: 'Un plan para que tus redes te traigan clientes · AAS',
  description:
    'Cuéntame tu negocio y te preparo un plan para tus redes: qué cambiar en tu perfil, qué vídeos grabar y cómo usar los anuncios. Por WhatsApp en menos de 24 horas.',
  ogTitle: 'Un plan para que tus redes te traigan clientes',
  ogDescription:
    'Para negocios nuevos o que ya tienen clientes y quieren que las redes les traigan más. Te preparo un plan y te lo mando por WhatsApp en menos de 24 horas.',
};

// Todas las capturas de reels se recortan a 4:5 con el mismo encuadre (`crop`,
// en píxeles del original): fuera queda la franja de abajo con el contador de
// Instagram o TikTok, que la página pone igual en todas, y no hay franjas negras.
// Los dos reels principales de Exoneris (cifras del 7 de diciembre de 2026): salen
// en el muro de resultados, en el caso de éxito y en las historias destacadas.
const EXONERIS_REELS = [
  {
    src: 'img/cases/exoneris-de-quien-es-esta-casa.jpg',
    views: '752 mil',
    who: 'Exoneris Consulting',
    alt: 'Reel de Javier Núñez, de Exoneris Consulting, sobre de quién es una casa abandonada, con 752 mil visualizaciones',
    crop: { left: 0, top: 60, width: 405, height: 506 },
  },
  {
    src: 'img/cases/exoneris-pisos-baratos.jpg',
    views: '498 mil',
    who: 'Exoneris Consulting',
    alt: 'Reel de Javier Núñez, de Exoneris Consulting, sobre dónde comprar pisos baratos, con 498 mil visualizaciones',
    crop: { left: 0, top: 60, width: 401, height: 501 },
  },
];

// Cifra exacta de cada captura sacada del alt de index.html del origen. Se ordena
// sola de más a menos visitas.
// "1,1 M" son millones; lo demás, miles.
const num = (views) => parseFloat(views.replace(',', '.')) * (/M/.test(views) ? 1000 : 1);
export const RESULTS = [
  { src: 'img/results/tatuajes-1-1m.webp', views: '1,1 M', who: 'Estudio de tatuajes', alt: 'Reel de un estudio de tatuajes con 1,1 millones de visualizaciones', crop: { left: 0, top: 200, width: 800, height: 1000 } },
  { src: 'img/results/vdn-performance-406mil.webp', views: '406 mil', who: 'VDN Performance', alt: 'Reel de VDN Performance sobre los mejores coches por menos de 3.000 euros, con más de 406 mil visualizaciones', crop: { left: 44, top: 0, width: 712, height: 890 } },
  { src: 'img/results/vdn-performance-307mil.webp', views: '306,9 mil', who: 'VDN Performance', alt: 'Reel de VDN Performance sobre los mejores coches por menos de 5.000 euros, con 306,9 mil visualizaciones', crop: { left: 19, top: 0, width: 762, height: 952 } },
  { src: 'img/results/tatuajes-551mil.webp', views: '551 mil', who: 'Estudio de tatuajes', alt: 'Reel de un estudio de tatuajes sobre las zonas que más duelen al tatuarse, con 551 mil visualizaciones', crop: { left: 0, top: 255, width: 800, height: 1000 } },
  ...EXONERIS_REELS,
  { src: 'img/results/wash-go-detailing-111mil.webp', views: '111 mil', who: 'Wash & Go Detailing', alt: 'Reel de presentación de Wash & Go Detailing con 111 mil visualizaciones', crop: { left: 0, top: 200, width: 800, height: 1000 } },
  { src: 'img/results/michel-tobias-174mil.webp', views: '174 mil', who: 'Míchel Tobías, psicólogo deportivo', alt: 'Reel de Míchel Tobías, psicólogo deportivo, sobre para qué sirve la cinta, con 174 mil visualizaciones', crop: { left: 0, top: 0, width: 800, height: 1000 } },
  { src: 'img/results/vdn-performance-54mil.webp', views: '53,8 mil', who: 'VDN Performance', alt: 'Reel de VDN Performance con 53,8 mil visualizaciones', crop: { left: 29, top: 0, width: 742, height: 927 } },
  { src: 'img/results/wash-go-detailing-54mil.webp', views: '53,8 mil', who: 'Wash & Go Detailing', alt: 'Reel de Wash & Go Detailing con un Volvo XC40, con 53,8 mil visualizaciones', crop: { left: 0, top: 200, width: 800, height: 1000 } },
  { src: 'img/results/psicologia-gloria-38mil.webp', views: '38,3 mil', who: 'Gloria Díaz, psicóloga', alt: 'Reel de la psicóloga Gloria Díaz con 38,3 mil visualizaciones', crop: { left: 0, top: 100, width: 800, height: 1000 } },
  { src: 'img/results/psicologia-37mil.webp', views: '37,4 mil', who: 'Consulta de psicología', alt: 'Reel de una consulta de psicología sobre cuando el enamoramiento acaba, con 37,4 mil visualizaciones', crop: { left: 0, top: 267, width: 800, height: 1000 } },
  // Capturas del 7 de diciembre de 2026 (unos 400 px de ancho).
  { src: 'img/results/animacion-359mil.webp', views: '359 mil', who: 'Vídeo animado', alt: 'Reel animado sobre unas pastillas, con 359 mil visualizaciones', crop: { left: 0, top: 14, width: 398, height: 498 } },
  { src: 'img/results/tatuajes-154mil.webp', views: '153,8 mil', who: 'Estudio de tatuajes', alt: 'Reel de un estudio de tatuajes sobre los mitos de los tatuajes, con 153,8 mil visualizaciones', crop: { left: 62, top: 0, width: 272, height: 340 } },
  { src: 'img/results/michel-tobias-105mil.webp', views: '105 mil', who: 'Míchel Tobías, psicólogo deportivo', alt: 'Reel de Míchel Tobías, psicólogo deportivo, sobre la psicología por posición, con 105 mil visualizaciones', crop: { left: 0, top: 0, width: 398, height: 498 } },
  { src: 'img/results/tatuajes-89mil.webp', views: '88,8 mil', who: 'Estudio de tatuajes', alt: 'Reel de un estudio de tatuajes sobre el spray que calma el dolor, con 88,8 mil visualizaciones', crop: { left: 0, top: 113, width: 399, height: 499 } },
  { src: 'img/results/animacion-86mil.webp', views: '85,9 mil', who: 'Vídeo animado', alt: 'Reel animado sobre cómo coger un móvil que se cae, con 85,9 mil visualizaciones', crop: { left: 0, top: 115, width: 403, height: 504 } },
  { src: 'img/results/exoneris-casa-20000-euros.webp', views: '52,9 mil', who: 'Exoneris Consulting', alt: 'Reel de Javier Núñez, de Exoneris Consulting, sobre una casa por 20.000 euros, con 52,9 mil visualizaciones', crop: { left: 0, top: 45, width: 404, height: 505 } },
  { src: 'img/results/exoneris-te-ocupan-la-casa.webp', views: '47,5 mil', who: 'Exoneris Consulting', alt: 'Reel de Javier Núñez, de Exoneris Consulting, sobre qué no decir si te ocupan la casa, con 47,5 mil visualizaciones', crop: { left: 0, top: 45, width: 400, height: 500 } },
  { src: 'img/results/exoneris-filtro-boe.webp', views: '43,4 mil', who: 'Exoneris Consulting', alt: 'Reel de Javier Núñez, de Exoneris Consulting, sobre el filtro del BOE que nadie usa, con 43,4 mil visualizaciones', crop: { left: 0, top: 45, width: 396, height: 495 } },
  { src: 'img/results/michel-tobias-32mil.webp', views: '32 mil', who: 'Míchel Tobías, psicólogo deportivo', alt: 'Reel de Míchel Tobías, psicólogo deportivo, sobre jugar con presión, con 32 mil visualizaciones', crop: { left: 0, top: 0, width: 399, height: 499 } },
  { src: 'img/results/tatuajes-22mil.webp', views: '22,1 mil', who: 'Estudio de tatuajes', alt: 'Reel de un estudio de tatuajes con ideas de tatuajes según tu edad, con 22,1 mil visualizaciones', crop: { left: 0, top: 92, width: 400, height: 500 } },
  { src: 'img/results/tatuajes-21mil.webp', views: '20,8 mil', who: 'Estudio de tatuajes', alt: 'Reel de un estudio de tatuajes sobre los tatuajes que peor envejecen, con 20,8 mil visualizaciones', crop: { left: 0, top: 129, width: 399, height: 499 } },
].sort((a, b) => num(b.views) - num(a.views));

export const HERO = {
  // Una línea por elemento: el titular corta siempre igual (sin saltos al cargar la fuente).
  title: ['Más clientes', 'desde tus', 'redes sociales'],
  sub: 'Para negocios nuevos o que ya tienen clientes y quieren que las redes les traigan más.',
  note: 'Te lo mando por WhatsApp en menos de 24 horas. Sin llamadas.',
  trust: [RATING, '+40 negocios', '+20 M de visitas'], // la primera lleva la estrella
  // Tres reels de clientes distintos: el del centro, el de más visitas.
  cards: ['406 mil', '1,1 M', '752 mil'].map((v) => RESULTS.find((r) => r.views === v)),
};

// Testimonios en vídeo (carrusel debajo del hero). El primero arranca solo al
// entrar. Para añadir otro: deja el .mp4 en assets/video y el primer fotograma en
// assets/img/testimonios, y añade una línea aquí (en el orden en que se ven).
// Vídeos en 720x1280 (H.264 a ~1,5 Mbps + AAC, "faststart"); el original de 100 MB no sirve.
// Debajo de cada vídeo: quién es y su resultado en una línea (`result`).
export const VIDEO_TESTIMONIALS = [
  { name: 'Diego', business: 'VDN Performance', result: '+5.000 interesados y unos 30 clientes al mes con 900 € en anuncios', video: 'video/testimonio-diego-vdn.mp4', poster: 'img/testimonios/diego-vdn.jpg' },
  { name: 'Javier Núñez', business: 'Exoneris', result: 'De 0 a casi 12.000 seguidores en un mes', video: 'video/testimonio-javier-nunez.mp4', poster: 'img/testimonios/javier-nunez.jpg' },
  { name: 'Ana', business: 'tatuadora en Málaga', result: '+3 millones de visualizaciones', video: 'video/testimonio-ana-tello.mp4', poster: 'img/testimonios/ana-tello.jpg' },
];

// Cifras confirmadas (web, casos y capturas). Ya no salen en la landing: las usan
// las historias de Instagram (historias/generar.mjs).
export const STATS = [
  { value: '+20 M', label: 'visitas en vídeos de clientes' },
  { value: '+5.000', label: 'interesados con Meta Ads' },
  { value: '1,1 M', label: 'visitas en un solo reel' },
  { value: '+40', label: 'negocios' },
  { value: '+2,5 M', label: 'visitas en menos de 2 meses' },
  { value: '+500', label: 'vídeos editados' },
  { value: '+5.000', label: 'seguidores nuevos con un solo vídeo' },
  { value: '+11.000', label: 'seguidores para un solo cliente' },
  { value: '5,0', label: 'en Google', star: true },
];

export const PAINS = [
  'Publicas y no te llegan clientes.',
  'No tienes tiempo para las redes.',
  'Has pagado anuncios que no traían nada.',
];

// Titulares con cifras (los demás titulares de sección están en la plantilla).
export const HEADLINES = {
  results: 'Más de 20 millones de visitas generadas',
  accounts: 'Más de 40 negocios confían en mí',
};

export const VDN = {
  title: '2,5 millones de visitas en menos de 2 meses',
  client: 'VDN Performance',
  sector: 'Reprogramaciones de coches en Madrid',
  logo: 'img/cases/vdn-logo.webp',
  // Las mismas cifras que Diego da en su testimonio en vídeo.
  kpis: [
    { value: '+5.000', label: 'interesados con Meta Ads' },
    { value: '~30', label: 'clientes nuevos al mes' },
    { value: '+5.000', label: 'seguidores entre todas las plataformas' },
  ],
  account: [
    { src: 'img/cases/vdn-perfil-instagram.webp', alt: 'Perfil de Instagram de VDN Performance con 1.768 seguidores' },
    { src: 'img/cases/vdn-perfil-tiktok.webp', alt: 'Perfil de TikTok de VDN Performance con 3.541 seguidores y 74,2 mil me gusta' },
  ],
  // Sus dos mejores vídeos (los de más visitas del muro de resultados).
  videos: RESULTS.filter((r) => r.who === 'VDN Performance').slice(0, 2),
};

// Caso actualizado con las capturas del 7 de diciembre de 2026. Sus dos reels:
// "¿De quién es esta casa?" (752.719 reproducciones, 586.084 espectadores, 5.076
// seguidores nuevos) y "¿Dónde comprar pisos baratos?" (498.694 reproducciones,
// 392.396 espectadores, 5.411 seguidores nuevos). Entre los dos: 1.251.413
// reproducciones, 978.480 espectadores y 10.487 seguidores nuevos. La cuenta tenía
// 11,3 mil seguidores con 31 publicaciones (7 de diciembre); en el testimonio en vídeo (diciembre de
// 2026), 12,2 mil con 32: de 0 a casi 12.000 en su primer mes. Las interacciones (7.475 me gusta, 742
// comentarios) son de la captura del 4 de noviembre y solo salen en las historias.
export const EXONERIS = {
  title: 'De 0 a casi 12.000 seguidores en su primer mes',
  client: 'Javier Núñez',
  sector: 'Exoneris Consulting, subastas y NPL',
  // La foto de su perfil, recortada de la captura.
  avatar: { src: 'img/cases/exoneris-perfil.jpg', crop: { left: 48, top: 26, width: 256, height: 256 } },
  kpis: [
    { value: '12,2 mil', label: 'seguidores en la cuenta' },
    { value: '+1,2 M', label: 'visitas con 2 vídeos' },
    { value: '+978 mil', label: 'personas los vieron' },
  ],
  reels: EXONERIS_REELS,
  videos: EXONERIS_REELS,
  // Su perfil con 12,2 mil seguidores (la tarjeta que sale en su testimonio en vídeo).
  account: [{ src: 'img/accounts/javier-nunez-exoneris.webp', alt: 'Perfil de Instagram de Javier Núñez (Subastas y NPL) con 32 publicaciones y 12,2 mil seguidores' }],
  // Estadísticas de cada reel, en el mismo orden que EXONERIS_REELS.
  stats: [
    { src: 'img/cases/exoneris-estadisticas-casa.jpg', alt: 'Estadísticas del reel sobre de quién es una casa abandonada: 752.719 reproducciones, 586.084 espectadores, 16 segundos de tiempo medio de reproducción y 5.076 seguidores nuevos' },
    { src: 'img/cases/exoneris-estadisticas-pisos.jpg', alt: 'Estadísticas del reel sobre dónde comprar pisos baratos: 498.694 reproducciones, 392.396 espectadores, 15 segundos de tiempo medio de reproducción y 5.411 seguidores nuevos' },
  ],
  // Solo en las historias destacadas: el perfil (nombre y cifras, sin la biografía).
  profile: { src: 'img/accounts/javier-nunez-exoneris.webp', alt: 'Perfil de Instagram de Javier Núñez (Subastas y NPL) con 32 publicaciones y 12,2 mil seguidores' },
  engagement: { src: 'img/cases/exoneris-interacciones-casa.jpg', alt: 'Interacciones del reel sobre de quién es una casa abandonada: 7.475 me gusta, 742 comentarios, 210 republicaciones y 3.929 veces compartido' },
};

// Caso de Javier Ruiz (VytalGroup): cliente, titular, cifras y su perfil (la misma
// captura que en "Más de 40 negocios confían en mí"). Sin vídeos ni estadísticas.
export const VYTALGROUP = {
  title: '450 € en anuncios el primer mes y más de 45.000 € vendidos en equipos médicos',
  client: 'VytalGroup',
  sector: 'Javier Ruiz, fisio y equipos médicos',
  avatar: { src: 'img/accounts/javier-ruiz-vytalgroup.webp', crop: { left: 38, top: 28, width: 218, height: 218 } },
  account: [{ src: 'img/accounts/javier-ruiz-vytalgroup.webp', alt: 'Perfil de Instagram de Javier Ruiz (Fisio y Equipos Médicos) con 45 publicaciones y 4.784 seguidores' }],
  kpis: [
    { value: '450 €', label: 'en anuncios el primer mes' },
    { value: '+45.000 €', label: 'vendidos en equipos médicos' },
  ],
};

// Así trabajo: cuatro pasos en dos columnas y el último a todo el ancho (`wide`).
export const WORK = [
  { icon: 'search', title: 'Estudio tu sector', text: 'Estudio tu nicho y tu competencia y diseño la estrategia a seguir.' },
  { icon: 'pen', title: 'Escribo tus guiones', text: 'Preparo todos los guiones del mes adaptados a tu estilo.' },
  { icon: 'camera', title: 'Voy a grabar a tu negocio', text: 'A cualquier parte de España y de Europa.' },
  { icon: 'film', title: 'Edito y publico', text: 'Gancho en 3 segundos, subtítulos y publicación.' },
  { icon: 'chart', title: 'Optimización mensual', text: 'Optimizo la estrategia mes a mes, validando los formatos que mejor te funcionen.', wide: true },
];

// Nombre, sector y seguidores salen del alt de cada imagen en el origen.
export const ACCOUNTS = [
  ['alex-zsurzs', 'Alex Zsurzs', '', '59,1 mil'],
  ['david-archilla', 'David Archilla', 'nutrición', '19 mil'],
  ['javier-nunez-exoneris', 'Javier Núñez', 'subastas y NPL', '12,2 mil'],
  ['gerard-rehabilitywod', 'Gerard', 'fisioterapeuta en CrossFit', '8.975'],
  ['paula-martinez', 'Paula Martínez', '', '7.772'],
  ['daniel-pueyo', 'Daniel Pueyo', 'entrenador online', '5.784'],
  ['marisa-le-fay', 'Marisa Le Fay', 'tarot y guía del alma', '4.878'],
  ['javier-ruiz-vytalgroup', 'Javier Ruiz', 'fisio y equipos médicos', '4.784'],
  ['pao-guarino', 'Pao Guarino', 'registros akáshicos y tarot', '3.878'],
  ['wash-go-detailing', 'Wash & Go Detailing', '', '3.159'],
  ['logolea', 'LogoLEA', 'logopedia y psicología en Madrid', '2.616'],
  ['vdn-performance', 'VDN Performance', 'reprogramaciones en Madrid', '1.768'],
  ['carlos-sanchez', 'Carlos Sánchez', 'entrenador online', '1.377'],
  ['creaciones-jmc', 'Creaciones JMC', 'regalos personalizados', '1.368'],
  ['monica-baena', 'Mónica Baena', 'terapeuta en Málaga', '1.267'],
  ['vanessa', 'Vanessa', 'facilitadora de Kundalini', '1.057'],
  ['gloria', 'Gloria Díaz', 'psicóloga', '1.046'],
  ['programa-mujeres-30', 'Programa de entrenamiento para mujeres de más de 30', '', '863'],
  ['psiquekarolina', 'Karolina Cieliczka', 'psicóloga', '790'],
  ['aniitatellootattoo', 'Ana Tello', 'tatuadora en Málaga', '732'],
  ['brandon-palate', 'Brandon', 'nutricionista online', '716'],
  ['laura-dominguez', 'Laura Domínguez Partia', '', '583'],
  ['michel-tobias', 'Míchel Tobías', 'psicólogo deportivo', '543'],
  ['yallah-viajes', 'Yallah Viajes', 'viajes a Marruecos', '148'],
  ['crearte', 'CreArte', 'talleres de personalización', '128'],
].map(([file, name, sector, followers]) => ({ file, name, sector, followers }));

// Copiados tal cual de index.html del origen, en el orden pedido. Al final,
// reseñas de Google genéricas (las de diseño web se dejan fuera a propósito).
// Fuera la de Adriana Aleksandrova y la de Maram Psicología (no quiere que salga
// su nombre); la de Aleks Nikolaev Antonov se queda, por petición suya. Las
// demás, de su ficha de Google (octubre de 2026), sin el emoji de la de Fátima y
// con los párrafos de Marisa y Laura en uno. Las últimas cinco (Orpheus Psicología,
// Gerard, Míchel Tobías, Pilar y Ana) son de noviembre de 2026 y van al final para
// no cambiar la numeración de las historias ya subidas.
export const TESTIMONIALS = [
  { name: 'Adrián López', role: 'Meta Ads', text: 'Después de probar con otras personas para la publicidad de mi negocio, decidí confiar en Aleks para llevar las campañas de Meta Ads. La diferencia ha sido enorme. Me explicó cómo iba a trabajar, fue transparente en todo momento y empezamos a recibir muchos más contactos. Muy profesional y siempre disponible para cualquier duda.' },
  { name: 'AeroFlex', role: 'Landing + Ads', text: 'Lo que más me gustó fue el trato. Aleks no intenta venderte cosas que no necesitas, sino que busca la mejor solución para tu negocio. Me hizo una landing para captar clientes con anuncios y está funcionando realmente bien. Muy contento con el trabajo.' },
  { name: 'Esther Argibay Martín', role: 'Edición de vídeo', text: 'La edición de vídeo ha sido espectacular. Le envié varias grabaciones que parecían imposibles de aprovechar y consiguió transformarlas en vídeos muy dinámicos para Instagram y TikTok. Los resultados han sido muy buenos y la calidad es muchísimo mejor de lo que esperaba.' },
  { name: 'Aleks Nikolaev Antonov', role: 'Gestión de redes', text: 'Contraté a Aleks para gestionar nuestras redes sociales porque apenas teníamos tiempo para publicar. En pocas semanas empezamos a tener una imagen mucho más profesional y un contenido mucho más cuidado. Lo que más me gustó es que todo tenía una estrategia detrás y no eran publicaciones hechas por hacer. Muy recomendable.' },
  { name: 'Víctor', role: 'Reseña en Google', text: 'Necesitábamos una tienda online para empezar a vender nuestros productos y el resultado ha sido increíble. Todo funciona perfectamente, el proceso de compra es muy sencillo y la web transmite una imagen muy profesional. Además, nos enseñó a gestionarla para que pudiéramos hacerlo nosotros mismos sin depender de nadie.' },
  { name: 'Erika Suarez', role: 'Reseña en Google', text: 'Llevaba meses posponiendo la creación de mi página web porque no encontraba a alguien que me transmitiera confianza. Desde la primera conversación con Aleks vi que sabía perfectamente cómo enfocar mi proyecto. Me explicó todo de forma muy sencilla, resolvió todas mis dudas y el resultado ha sido una web moderna, rápida y muy profesional. Además, siempre respondió enseguida cuando necesitaba hacer algún cambio. Ha sido un placer trabajar con él.' },
  { name: 'Laura Domínguez', role: 'Reseña en Google', text: 'Quiero agradecer el excelente trabajo realizado en la creación de mi página web. Desde el primer momento Aleks supo captar perfectamente la esencia de mi proyecto y plasmarla en una web profesional, atractiva y fácil de navegar. Ha conseguido transmitir la identidad y los valores de mis terapias, creando un espacio que refleja exactamente lo que quería ofrecer a mis clientes. Además, durante todo el proceso destacó por su cercanía, profesionalidad y una atención excepcional. Quiero destacar especialmente lo atento que ha sido en todo momento y la rapidez con la que ha respondido y gestionado cada detalle y cada solicitud. Su implicación y disponibilidad han hecho que todo el proceso fuese muy sencillo y agradable. Se nota la pasión y la dedicación que pone en su trabajo, y el resultado ha superado mis expectativas. No tengo ninguna duda de que le espera un gran futuro profesional. Lo recomiendo totalmente a cualquier persona o empresa que busque una página web personalizada, cuidada y creada con implicación, rapidez y profesionalidad. ¡Muchas gracias por hacer realidad este proyecto!' },
  { name: 'Naiala Martin Echave', role: 'Reseña en Google', text: 'Conocí a Aleks por recomendación y la verdad es que ha sido una de las mejores decisiones que he tomado para mi negocio. Necesitaba una página web que transmitiera confianza y que fuera fácil de utilizar, y supo entender desde el primer momento lo que buscaba. Durante todo el proceso estuvo pendiente de cada detalle, escuchó todas mis ideas y aportó otras que mejoraron muchísimo el resultado. Se nota que disfruta con su trabajo y que busca que todo quede perfecto. Lo recomendaría sin ninguna duda.' },
  { name: 'Nuria', role: 'Reseña en Google', text: 'Trabajo muy profesional. Yo estoy encantada con la página web que Aleks creó para mí. La comunicación con él para trabajar sobre el proyecto y cambiar cosas a mí gusto fue perfecto. Sin duda, recomiendo a Aleks (ASS Marketing) si deseas ayuda con tu web o con cualquier otra cosa, como el uso de las redes sociales para sacarle el máximo partido. Un trabajo excelente.' },
  { name: 'Carlos Martínez Fernández', role: 'Reseña en Google', text: 'Trabajar con Aleks fue un verdadero placer! Supo entender muy bien lo que quería para mi proyecto y estoy más que contento con el resultado. Un profesional, cumpliendo en tiempo y forma, siempre atento a las indicaciones que le daba. Muy recomendable!' },
  { name: 'Paula Martinez Santana', role: 'Reseña en Google', text: 'La experiencia de trabajar con Aleks ha sido increíble. Muy profesional, siempre atento y rápido para hacer cualquier cambio en la web y ha plasmado totalmente las ideas y visión que yo tenía de lo que quería compartir de mi con el Mundo. Estoy muy agradecida de haber tomado la decisión de contratarle y confiarle parte de mi expansión con la página Web. Gracias gracias gracias :)' },
  { name: 'Irene Perez Diaz', role: 'Reseña en Google', text: 'No puedo estar más contenta con el trabajo realizado. Además de crear una página web preciosa, Aleks se preocupó por entender mi negocio y por hacer que la web estuviera pensada para atraer clientes, no solo para verse bonita. La comunicación fue excelente de principio a fin y siempre me hizo sentir que mi proyecto era importante. Da mucha tranquilidad trabajar con alguien así.' },
  { name: 'Daniel Hranimirov', role: 'Reseña en Google', text: 'Necesitábamos renovar completamente nuestra presencia en Internet y Aleks nos ayudó desde el primer momento. Diseñó una web muy profesional, optimizó todo para móviles y además nos dio muchos consejos para mejorar nuestro marketing digital. Se implica muchísimo en cada proyecto y eso se nota en el resultado final.' },
  { name: 'Bea Abad', role: 'Reseña en Google', text: 'Muy contenta hasta ahora con el trabajo de Aleks. La web está muy bonita y profesional, el contenido también. El trato es muy cercano y siempre está muy predispuesto a lo que necesito. He empezado hace poco a trabajar con él, así que en unos meses volveré para reportar sobre los resultados que estoy teniendo con las campañas de meta ads.' },
  { name: 'Marisa Le Fay', role: 'Reseña en Google', text: 'Quiero agradecer de corazón a Aleks por el gran trabajo que ha realizado creando mi primera página web. Desde el primer momento ha demostrado una enorme profesionalidad, paciencia y cercanía, cuidando cada detalle y haciendo que todo el proceso fuera muy fácil. Ha sabido plasmar exactamente la idea que tenía en mente. Sin duda, lo recomiendo a cualquier persona que busque un profesional serio, implicado y siempre dispuesto a ayudar. ¡Gracias por hacerlo todo tan fácil!' },
  { name: 'teeo_18', role: 'Reseña en Google', text: 'Necesitaba una página web que transmitiera confianza y fuera fácil de usar, y el resultado ha sido incluso mejor de lo que esperaba. En todo momento fue muy atento, escuchó mis ideas y supo convertirlas en una web moderna, profesional y adaptada a lo que buscaba. Lo que más valoro es la rapidez con la que trabajó y la facilidad para hacer cualquier cambio. Siempre respondía pronto y se aseguraba de que todo quedara exactamente como yo quería. Da gusto encontrar a alguien que se implique de verdad en su trabajo y no se limite a hacer lo justo. Si estás buscando a alguien para crear una página web, lo recomendaría sin dudarlo. Ha sido una experiencia muy positiva de principio a fin.' },
  { name: 'Silvia Koeva', role: 'Reseña en Google', text: 'Lo que más valoro de Aleks es la cercanía. No solo hace un buen trabajo, sino que se implica de verdad en que tu proyecto salga adelante. Siempre aporta ideas nuevas, escucha cualquier sugerencia y busca soluciones cuando aparece algún problema. Es difícil encontrar profesionales así.' },
  { name: 'Alex Zsurzs', role: 'Z Solutions · Formación', text: 'Estaba buscando un informático, pero no quería cualquiera, ni mucho menos una empresa donde ser un número más en la cola de sus proyectos. Aleks fue el primero en enseñarme algo real, algo que yo podía ver, y cuadraba exactamente con lo que tenía en la cabeza: mismo estilo y acabado. Después de entrevistar a otros que solo me pasaban presupuestos, sin una imagen, decidí seguir con Aleks por su rapidez al contestar y proponer. El precio nunca fue lo decisivo; me guié por las sensaciones y no me equivoqué. Me presta atención, me escucha, no me presiona cuando me tomo mis tiempos, y cuando vuelvo a aparecer está al 100% como si nada. Siempre voy a recomendar a Aleks en cualquier proyecto: sé que nunca me dejará mal. Destaca muchísimo por su seriedad y su compromiso constante.' },
  { name: 'Fátima Machín De Toro', role: 'Reseña en Google', text: 'Hace un trabajo impresionante! Estoy encantada con lo poco que tardó y lo eficaz que ha sido. Un gran profesional! Gracias por tu trabajo, ha sido una maravilla' },
  { name: 'Cookie Cup', role: 'Web y redes', text: 'Gran profesional y experto en todo lo relacionado con la creación de páginas web y el conocimiento de redes.' },
  { name: 'Mari Trini Cruz', role: 'Reseña en Google', text: 'Profesional que entiende las necesidades del cliente, encuentra soluciones y está siempre disponible.' },
  { name: 'Diego Sanchez', role: 'Reseña en Google', text: 'Servicio de lo más profesional. La web impecable y totalmente a mí gusto.' },
  { name: 'Juan José Sánchez', role: 'Reseña en Google', text: 'Estupendo profesional, muy recomendable y de toda confianza.' },
  { name: 'Miguel C.', role: 'Reseña en Google', text: 'Muy profesional y trabajador. Altamente recomendado para todo tipo de públicos, un 10/10.' },
  { name: 'Comunidad Herederos', role: 'Reseña en Google', text: 'Buen profesional, de confianza y recomendable 100%.' },
  { name: 'Orpheus Psicología', role: 'Reseña en Google', text: 'Muy satisfecha con el trato y el servicio de Aleks. Responde siempre muy rápido, te ayuda con cualquier cosa que necesites y es muy atento y resolutivo. Da gusto trabajar con él.' },
  { name: 'Gerard Barrantes Bautista', role: 'Reseña en Google', text: 'Muy satisfecho con el servicio. Profesional, responsable y comprometido con ayudarte a obtener resultados. En menos de dos meses empezaron a aumentar exponencialmente seguidores en redes, más personas interesadas y tenía un nuevo sistema para ello super organizado. Super recomendable.' },
  { name: 'Míchel Tobías', role: 'Reseña en Google', text: 'Encantado con el trabajo de Aleks, de AAS Marketing. Me diseñó la página web y también las redes sociales, ayudándome a dar a conocer mi consulta de psicología. Desde el primer momento mi proyecto ha explotado y está teniendo mucho alcance, gracias a él. Es cercano, atento y se implica en entender lo que quiero transmitir. En caso de duda te responde al instante. Valoro mucho poder contar con alguien que me orienta y me facilita esta parte del proyecto. Mi confianza en él es plena. Lo recomiendo totalmente sin lugar a dudas.' },
  { name: 'Pilar Arribas', role: 'Reseña en Google', text: 'Si buscas a alguien para tu web y redes, Aleks es la persona. Desde el primer día entendió mi idea (viajes para Marruecos) y lo plasmó perfecto en la web y en los reels. Muy profesional, creativo y súper responsable con los tiempos. Además su edición con su tipografía tan característica hace que mi perfil se vea muy profesional. Estoy muy feliz con el resultado.' },
  { name: 'Ana Alguera', role: 'Reseña en Google', text: 'Llevo trabajando con Aleks unos 4 meses y ha sido un antes y después! Muy muy cómodo, nos hemos comunicado y entendido genial a pesar de que mi gremio es muy grande. He crecido en TODAS mis redes al menos 300 seguidores, increíble. Ahora tengo colaboraciones de marcas muy top gracias a su edición' },
];

export const ABOUT = {
  title: 'Soy Aleks',
  lines: [
    'Llevo las redes y los anuncios de más de 40 negocios y voy yo a grabar a cada uno.',
    'Trabajo con un número limitado de plazas para que cada cuenta tenga resultados.',
  ],
};

export const FORM = {
  title: 'Cuéntame tu negocio',
  sub: 'Te mando un plan por WhatsApp en menos de 24 horas. Sin llamadas y sin compromiso.',
  intro: OFFER,
  done: 'Analizo tu perfil y te mando tu plan por WhatsApp en menos de 24 horas.',
  promise: 'Te respondo yo personalmente en menos de 24 h. Sin llamadas.',
};

// Así de fácil: cómo se pide el plan y qué pasa después.
export const STEPS = [
  'Me cuentas tu negocio en 30 segundos.',
  'Analizo tu perfil y te preparo un plan para tus redes.',
  'Te lo mando por WhatsApp en menos de 24 horas, con un precio cerrado por si quieres que lo haga yo.',
  'Si te encaja, me encargo de todo: grabo en tu negocio, edito, publico y llevo los anuncios. Cada mes te enseño los números.',
];


// `review` marca respuestas redactadas o adaptadas que Aleks debe confirmar.
export const FAQS = [
  { q: '¿Tiene algún coste?', a: 'El plan no tiene coste ni compromiso. Si quieres que lo ejecute yo, junto con el plan te paso un precio cerrado, sin sorpresas.' },
  { q: '¿Qué recibo exactamente?', a: 'Un análisis de tu perfil y el plan que seguiría con tu negocio: qué cambiar en tu perfil, qué vídeos grabar y cómo usar los anuncios para conseguir clientes.' },
  { q: '¿Por qué me preguntas cuánto quieres invertir?', a: 'Para prepararte un plan que encaje con tu negocio. No es lo mismo empezar con vídeos orgánicos que con anuncios todos los meses.' },
  { q: '¿Tengo que hacer una llamada?', a: 'No. Me dejas tus datos, analizo tu perfil y te mando el plan por WhatsApp. Si tienes dudas, me escribes.' },
  { q: '¿Tengo que grabar yo los vídeos?', a: 'No. Voy yo a tu negocio a grabar, estés en cualquier parte de España o de Europa, y me encargo de la edición y la publicación. Si prefieres grabar tú, te paso los guiones y te guío para que salga bien a la primera.' },
  { q: '¿Vienes a mi ciudad?', a: 'Sí. Me desplazo por toda España y Europa. Lo vemos cuando te mande el plan.', review: 'REVISAR: adaptada a la oferta nueva (antes terminaba en otro paso que ya no existe)' },
  { q: '¿Cuánto cuesta?', a: 'Depende de lo que necesites. Junto con el plan te mando un precio cerrado, sin sorpresas.' },
  { q: '¿Hay plazas?', a: 'Trabajo con un número limitado de cuentas a la vez para que cada una tenga resultados. Si ahora no hay hueco, te lo digo al mandarte el plan.' },
  { q: '¿Cuándo se notan los resultados con Meta Ads?', a: 'Depende del sector y del presupuesto, pero una campaña bien montada suele traer contactos desde la primera semana. Con VDN Performance conseguí más de 5.000 interesados y unos 30 clientes al mes.' },
  { q: '¿Qué necesito para empezar?', a: 'Con saber a qué te dedicas y tener tu Instagram, tu TikTok o tu web es suficiente. Con eso preparo tu plan. Del resto te guío yo paso a paso.', review: 'REVISAR: adaptada de la respuesta de la web a la oferta nueva' },
];

export const CLOSING = {
  title: 'Tus redes pueden traerte clientes',
  sub: 'Te preparo un plan para tu negocio. Precio cerrado si quieres que lo haga yo.',
};

export const FOOTER = {
  about: 'Redes sociales y Meta Ads para negocios. Grabo en tu negocio, edito, publico y lanzo tus anuncios.',
  services: ['Gestión de redes sociales', 'Meta Ads', 'Grabación en tu negocio', 'Edición de vídeo'],
  area: 'Grabo en toda España y Europa',
};
