// ============================================================================
// CONFIGURACIÓN — Editá acá tus datos, textos y fotos
// ============================================================================
window.SOL_CONFIG = {
  whatsappNumber: "5493491417400",

  // NOTIFICACIÓN INSTANTÁNEA AL CELU (ntfy.sh - gratis, sin cuenta):
  // Bajá la app "ntfy" en tu celu, tocá "+" y suscribite a este canal:
  ntfyTopic: "sol-extrana-rafa-3491",

  // OPCIONAL (CallMeBot WhatsApp si llega a contestarte con apikey):
  callmebotApiKey: "",

  // Poné el MP3 de "Tu jardín con enanitos" como musica.mp3 dentro de esta carpeta
  musicaSrc: "musica.mp3",

  nombreElla: "Sol",
  tuNombre: "Rafa",

  // Frases que van apareciendo cada vez que toca el corazón
  frasesAlTocar: [
    "Cada vez que tocás acá, te mando un abrazo enorme desde lejos.",
    "Aunque estemos a distancia unos días, estás en cada pensamiento mío.",
    "Ya falta poquito para volver a vernos y no soltarte.",
    "Si mirás el cielo esta noche, estamos viendo las mismas estrellas.",
    "Gracias por hacerme tan feliz, Sol. Te extraño un montón.",
    "Un besito virtual que pronto te cobro en persona.",
    "Contando los días para abrazarte fuerte otra vez.",
  ],

  // Carta que se abre dentro del sobre
  carta: {
    saludo: "Mi amor,",
    parrafos: [
      "Armé este rinconcito para vos, para que cada vez que me extrañes un poquito tengas a dónde entrar y acordarte de cuánto te quiero.",
      "Estos días sin vernos se sienten largos, pero también me hacen dar cuenta de lo lindo que es tenerte en mi vida y las ganas que tengo de compartir mil momentos más con vos.",
      "Ya falta muy poquito para que vuelvas. Mientras tanto, guardá este lugarcito en tu celu y abajo te dejé una sorpresa para cuando llegues.",
    ],
    despedida: "Te extraño y te espero con todo mi corazón,",
    firma: "Rafa",
  },

  // Fotos y videos (carpeta /fotos). Si dejás la lista vacía [], la galería se oculta.
  fotos: [
    { src: "fotos/foto-1.jpeg", caption: "Uno de mis momentos favoritos con vos" },
    { src: "fotos/video-1.mp4", type: "video", caption: "Este videito me saca una sonrisa siempre" },
    { src: "fotos/foto-2.jpeg", caption: "Con vos todo es más lindo" },
    { src: "fotos/foto-3.jpeg", caption: "Tu sonrisa que ilumina todo" },
    { src: "fotos/video-2.mp4", type: "video", caption: "Ganas de volver a vivir momentos así" },
    { src: "fotos/foto-4.jpeg", caption: "Nosotros" },
    { src: "fotos/foto-5.jpeg", caption: "Extrañándote un poquito más hoy" },
    { src: "fotos/video-3.mp4", type: "video", caption: "Ya falta poquito para volver a vernos" },
    { src: "fotos/foto-6.jpeg", caption: "Te espero con todo mi amor" },
  ],

  // Las 3 opciones del vale final
  vales: [
    {
      id: "cenita",
      numeral: "I",
      titulo: "Cenita de a 2",
      subtitulo: "Una noche especial para nosotros, rica comida y mil charlas sin apuro.",
      etiqueta: "Plan romántico",
    },
    {
      id: "depto",
      numeral: "II",
      titulo: "Comidita, helado, cervecita y serie en el depto",
      subtitulo: "Plan casero perfecto: sillón, algo rico, birra bien fría y maratón juntos.",
      etiqueta: "Plan relax",
    },
    {
      id: "merienda",
      numeral: "III",
      titulo: "Merienda juntitos",
      subtitulo: "Cafecito, cosas ricas y toda la tarde para ponernos al día.",
      etiqueta: "Plan dulce",
    },
  ],
};
