export const siteConfig = {
  herName: "Lizbeth",
  hisName: "Ale",
  herBirthday: { day: 20, month: 1 },
  hisBirthday: { day: 23, month: 12 },
  coupleName: "Ale & Lizbeth",
  togetherSince: { day: 20, month: 7, year: 2026 },

  nav: [
    { id: "inicio", label: "Inicio", icon: "🏠" },
    { id: "vuelo", label: "Vuelo", icon: "✈️" },
    { id: "juegos", label: "Juegos", icon: "🎮" },
    { id: "recuerdos", label: "Recuerdos", icon: "📸" },
  ],

  inicio: {
    heroTitle: "Para Mi Amor",
    heroSubtitle: "Aunque la distancia nos separe, el amor nos une siempre",
    heroName: "Lizbeth",
    togetherTitle: "Tiempo Juntos",
    togetherMessage:
      "Cada segundo a tu lado es el mejor regalo de mi vida",
  },

  loveLetter: {
    title: "Una Carta Para vos",
    content: `Mi querida Lizbeth,

      No hay distancia que pueda apagar lo que siento por vos. Cada día que pasa, mi amor crece más y más. Desde Argentina hasta México, mi corazón late por ti.

      Este vuelo que vas a tomar, de Monterrey a Aguascalientes, pasando por la CDMX, es como nuestro amor: un viaje hermoso que nos lleva a un destino maravilloso: estar juntos.

      Quiero que sepas que aunque haya kilómetros de por medio, siempre estoy contigo. Cada mensaje, cada llamada, cada "buenos días" y "buenas noches" son un abrazo que la distancia no puede robar.

      Te amo con todo mi ser, y este pequeño detalle es solo una muestra de lo mucho que significas para mí. Porque para el amor verdadero, no hay fronteras.

      Con todo mi amor,
      Ale 💕`,
  },

  flight: {
    title: "Tu Vuelo",
    subtitle: "Monterrey → CDMX → Aguascalientes",
    origin: { city: "Monterrey", state: "Nuevo León", code: "MTY" },
    layover: { city: "Ciudad de México", state: "CDMX", code: "CDMX" },
    destination: {
      city: "Aguascalientes",
      state: "Aguascalientes",
      code: "AGU",
    },
    message:
      "Así como este vuelo cruza el país, mi amor por vos cruza cualquier distancia. Cada kilómetro es un latido más cerca de ti.",
    checklist: {
      title: "Cosas a Tener en Cuenta",
      items: [
        { id: 1, text: "Documentos: INE o pasaporte vigente", done: false },
        { id: 2, text: "Comprobante de vuelo (digital o impreso)", done: false },
        { id: 3, text: "Llegar 2 horas antes al aeropuerto MTY", done: false },
        { id: 4, text: "Maleta de mano con lo esencial", done: false },
        { id: 5, text: "Cargador portátil para el celular", done: false },
        { id: 6, text: "Audífonos para el viaje", done: false },
        { id: 7, text: "Chamarra ligera (el avión enfria)", done: false },
        { id: 8, text: "Golosinas para el camino", done: false },
        { id: 9, text: "Confirmar puerta de abordar en CDMX", done: false },
        { id: 10, text: "Llamarme cuando llegues 🤍", done: false },
      ],
    },
  },

  puzzle: {
    title: "¿Cuánto me conoces?",
    subtitle: "Encuentra los pares de amor",
    cards: [
      { id: 1, emoji: "❤️", label: "Daun" },
      { id: 2, emoji: "💋", label: "Bechito" },
      { id: 3, emoji: "🌹", label: "Te amo" },
      { id: 4, emoji: "💍", label: "Te necesito" },
      { id: 5, emoji: "🌟", label: "Lizbeth" },
      { id: 6, emoji: "🌙", label: "Alejandro" },
      { id: 7, emoji: "🎶", label: "Duki" },
      { id: 8, emoji: "💕", label: "Amor" },
    ],
  },

  memories: {
    title: "Nuestros Recuerdos",
    subtitle: "Cada momento con vos es único e irremplazable",
    photos: [
      { src: "/images/photo1.jpg", alt: "Te amo" },
      { src: "/images/photo2.jpg", alt: "Tu sonrisa que ilumina mis días" },
      { src: "/images/photo3.jpg", alt: "Instantes inolvidables" },
      { src: "/images/photo4.jpg", alt: "Sueños compartidos" },
      { src: "/images/photo5.jpg", alt: "El amor en su máxima expresión" },
      { src: "/images/photo6.jpg", alt: "Siempre vos y yo" },
      { src: "/images/photo7.jpg", alt: "Mi lugar favorito es a tu lado" },
      { src: "/images/photo8.jpg", alt: "Juntos, todo es mejor" },
    ],
    poem: {
      title: "Poema Para vos",
      content: `Eres la luz que alumbra mi camino,
la razón de cada sonrisa en mi destino.
Aunque el mar nos separe, yo te siento,
porque eres mi más hermoso pensamiento.

Tus ojos son mi mapa, tu voz mi guía,
en cada latido, tu nombre sería.
No importa la distancia, ni el tiempo,
porque nuestro amor es eterno como el viento.

Lizbeth, mi niña hermosa,
para vos son estas humildes cosas.
Un detalle que nace del corazón,
para decirte que eres mi única canción.
      
      — Ale`,
    },
  },

  music: {
    songTitle: "Canción de Amor",
    artist: "Para vos, Lizbeth",
    src: "/music/cancion.mp3",
    fallbackText:
      "🎵 Imaginemos nuestra canción sonando... Cada nota es un te quiero",
  },

  footer: {
    message: "Hecho con todo mi amor, desde Argentina para vos",
    herBirthdayLabel: "🎂 Lizbeth: 20 de Enero",
    hisBirthdayLabel: "🎂 Ale: 23 de Diciembre",
  },
};
