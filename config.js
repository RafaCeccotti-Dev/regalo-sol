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
  musicaSrc: "musica.mp3?v=3",
  musicaInicioSegundos: 0,

  nombreElla: "Sol",
  tuNombre: "Rafa",

  // Frases que van apareciendo cada vez que toca el corazón
  frasesAlTocar: [
    "Cada vez que tocás acá, te mando un abrazo enorme desde lejos.",
    "Aunque estemos lejos unos días, estás siempre en mi cabeza.",
    "Estoy contando los días para volver a verte.",
    "Si mirás el cielo esta noche, estamos viendo las mismas estrellas.",
    "Gracias por hacerme feliz en tan poco tiempo. Te extraño mucho.",
    "Un besito de los míos a la distancia que dentro de poquito me lo cobro en persona.",
    "No veo la hora de volver a abrazarte mi linda.",
  ],

  // Carta que se abre dentro del sobre
  carta: {
    saludo: "Mi amor,",
    parrafos: [
      "Armé este rinconcito para vos, para que cada vez que me extrañes un poquito tengas a dónde entrar y acordarte de cuánto te quiero.",
      "Estos días sin vernos se sienten largos, pero también me hacen dar cuenta de lo lindo que es tenerte en mi vida y las ganas que tengo de compartir mil momentos más con vos.",
      "Ya falta muy poquito para que vuelvas. Mientras tanto, guardá este lugarcito en tu celu y abajo te dejé una sorpresa para cuando llegues.",
    ],
    despedida: "Te extraño y te espero mi gordita,",
    firma: "Rafa",
  },

  // Fotos y videos (carpeta /fotos). Si dejás la lista vacía [], la galería se oculta.
  fotos: [
    { src: "fotos/foto-1.jpeg", caption: "Mi foto favorita con vos" },
    { src: "fotos/video-1.mp4", type: "video", caption: "Este videito me saca una sonrisa siempre" },
    { src: "fotos/foto-4.jpeg", caption: "Nosotros" },
    { src: "fotos/video-2.mp4", type: "video", caption: "Mi after preferido siempre" },
    { src: "fotos/foto-2.jpeg", caption: "Con vos estos días fue todo más lindo" },
    { src: "fotos/foto-5.jpeg", caption: "Extrañándote un poquito más hoy" },
    { src: "fotos/video-3.mp4", type: "video", caption: "Ya falta poquito para volver a vernos" },
    { src: "fotos/foto-3.jpeg", caption: "Tu sonrisa que ilumina todo" },
    { src: "fotos/foto-6.jpeg", caption: "Te espero gordita" },
  ],

  // Las 3 opciones del vale final
  vales: [
    {
      id: "cenita",
      numeral: "I",
      titulo: "Cena juntos",
      subtitulo: "Una noche especial, rica comida, mucha cervecita y nuestras charlas que solo nosotros entendemos.",
      etiqueta: "Plancito romántico",
    },
    {
      id: "depto",
      numeral: "II",
      titulo: "Comidita, helado, cervecita y serie en el depto",
      subtitulo: "Plancito que amamos, comidita, sillón, cervecita bien fría y nuestra serie.",
      etiqueta: "Plan relax",
    },
    {
      id: "merienda",
      numeral: "III",
      titulo: "Merienda juntitos",
      subtitulo: "Algo rico como nos gusta a nosotros y toda la tarde para disfrutar juntos.",
      etiqueta: "Plan dulce",
    },
  ],
};
