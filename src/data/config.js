/**
 * ════════════════════════════════════════════════════════════════
 *  PECYSNOO'S CHRISTMAS · CONFIGURACIÓN PRINCIPAL
 *  Cambia aquí los textos, la contraseña y la música.
 *  No necesitas tocar los componentes.
 * ════════════════════════════════════════════════════════════════
 */

export const config = {
  // ── Identidad ──────────────────────────────────────────────────
  siteName: "PECYSNOO'S CHRISTMAS",
  tagline: 'Una Navidad, mil recuerdos y una personita especial.',
  recipientName: 'Pecysnoo', // nombre cariñoso de ella
  senderSignature: 'tu loquito', // cómo firmas

  // ── Bloqueo hasta Navidad ──────────────────────────────────────
  // Antes de esta fecha solo se ve una cuenta regresiva.
  // La hora es la del dispositivo de quien abre la página.
  unlock: {
    enabled: true,
    date: '2026-12-25T00:00:00', // AAAA-MM-DDTHH:MM:SS (25 de diciembre, 00:00)
    title: 'Tu sorpresa todavía está envuelta…',
    message: 'Se abrirá solita cuando llegue la Navidad. Mientras tanto, aquí la estoy cuidando para ti.',
    footnote: 'Vuelve cuando el contador llegue a cero ❤️',
    // Para que TÚ puedas revisar la página antes de Navidad, abre:
    //   https://tu-pagina/?preview=loquito-prueba
    // (cámbialo por algo que solo tú sepas)
    previewKey: 'loquito-prueba',
  },

  // ── Acceso secreto ─────────────────────────────────────────────
  // OJO: es una protección VISUAL, no segura. Cualquiera que lea el código
  // podría verla. Se ignoran mayúsculas, tildes y espacios al inicio/final.
  // Puedes poner varias contraseñas válidas.
  // Se acepta escrita como 02/06/2024, 02-06-2024, 02.06.2024 o 02062024.
  passwords: ['02/06/2024'],
  passwordHint: 'Pista: el día en que empezó lo nuestro (dd/mm/aaaa) 💌',
  welcomeMessage: 'Esta Navidad alguien muy especial tiene una sorpresa esperándola...',
  enterButton: 'Entrar a mi sorpresa ❤️',
  // Mensajes cariñosos cuando la clave no es correcta (se van rotando)
  wrongPasswordMessages: [
    'Mmm… casi, mi niña. Inténtalo otra vez 🥺',
    'Esa no es, pero me encanta que lo intentes ❤️',
    'Snoopy dice que pienses en nuestra fecha especial 🐶',
    'Nop… pero te sigo esperando aquí, con la luz encendida ✨',
  ],

  // ── Nuestra historia ───────────────────────────────────────────
  // Formato AAAA-MM-DD
  relationshipStart: '2024-06-02',
  storyIntro:
    'Todo empezó un 2 de junio de 2024. Desde entonces, cada día contigo se ha ido convirtiendo en mi recuerdo favorito.',

  // ── Carta ──────────────────────────────────────────────────────
  letter: {
    greeting: 'Mi Pecysnoo:',
    // Cada elemento es un párrafo
    paragraphs: [
      'Esta Navidad quería regalarte algo diferente, algo que no fuera solamente un objeto, sino un pequeño espacio donde pudieras encontrar un poquito de todo lo bonito que significas para mí.',
      'Tal vez no siempre encuentre las palabras correctas para expresar lo que siento, pero quiero que sepas que me hace muy feliz tenerte en mi vida.',
      'Gracias por cada sonrisa, cada locura, cada recuerdo y cada momento que hemos compartido juntos.',
      'Espero que esta sea una de muchas Navidades que podamos seguir compartiendo.',
      'Te quiero muchísimo, mi niña bonita.',
    ],
    closing: 'Con amor,',
    signature: 'tu loquito.',
  },

  // ── Regalo final ───────────────────────────────────────────────
  finalGift: {
    intro: 'Hay regalos que se pueden envolver y otros que simplemente se sienten en el corazón.',
    button: 'ABRIR MI REGALO ❤️',
    // La dedicatoria se lee del archivo dedicatoria.txt (en la raíz del proyecto).
    // Cada párrafo separado por una línea en blanco aparece por separado.
    // Si ese archivo está vacío, se usa este texto de respaldo:
    dedication: [
      'Mi deseo de Navidad no es pedirte algo que todavía no tengo, sino seguir teniendo la oportunidad de compartir muchas Navidades contigo.',
    ],
    closingLine: 'Feliz Navidad, mi Pecysnoo. ❤️',
  },

  // ── Música ─────────────────────────────────────────────────────
  music: {
    // Coloca tu archivo en public/audio/christmas-music.mp3
    // (instrumental y libre de derechos). Si no existe, suena una
    // cajita musical generada por el navegador con "Noche de paz"
    // (melodía de dominio público).
    src: 'audio/christmas-music.mp3',
    useMusicBoxFallback: false, // sin cajita musical: solo suena christmas-music.mp3
    defaultVolume: 0.45,
    title: 'Música navideña',
  },
}

export default config
