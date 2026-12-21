/**
 * ════════════════════════════════════════════════════════════════
 *  LÍNEA DEL TIEMPO · "Nuestra historia"
 * ════════════════════════════════════════════════════════════════
 *  Edita, reordena o agrega recuerdos libremente.
 *
 *  Campos:
 *   title  → título del recuerdo
 *   text   → descripción corta
 *   icon   → ilustración: 'beach' | 'kiss' | 'malecon' | 'cinema' | 'drawing' | 'crazy' | 'heart'
 *   date   → (opcional) texto libre, ej. 'Julio 2024'. Si lo dejas vacío no se muestra.
 *   photo  → (opcional) nombre de un archivo de img/ para mostrar en la tarjeta.
 *            Si no tiene foto, se muestra la ilustración del icono.
 *   (Más fácil: guarda img/recuerdos/recuerdo-N.jpg y se usa automáticamente.)
 *   photoPosition → (opcional) qué parte de la foto se ve, ej. 'center 20%' para subir el encuadre.
 */

export const memories = [
  {
    title: 'Nuestra primera salida a la playa',
    text: 'El mar, la arena y nosotros dos. Fue el comienzo de muchas aventuras juntos.',
    icon: 'beach',
    date: '',
    photo: null,
    photoPosition: 'center 22%',
  },
  {
    title: 'Nuestro primer beso',
    text: 'Ese momento en el que todo se quedó en silencio y solo existíamos tú y yo.',
    icon: 'kiss',
    date: '',
    photo: null,
  },
  {
    title: 'Los paseos por el malecón',
    text: 'Caminar a tu lado, sin prisa, viendo cómo el día se despedía. Así de simple, así de bonito.',
    icon: 'malecon',
    date: '',
    photo: null,
  },
  {
    title: 'Las visitas al cine',
    text: 'Las películas eran lo de menos. Lo mejor siempre fue la compañía.',
    icon: 'cinema',
    date: '',
    photo: 'IMG_20260411_123756_334.jpg',
  },
  {
    title: 'Llamadas de dibujos y competencias',
    text: 'Horas en llamada dibujando, compitiendo y riéndonos de nuestras obras maestras.',
    icon: 'drawing',
    date: '',
    photo: 'Imagen de WhatsApp 2025-07-28 a las 01.12.29_810094cf.jpg',
  },
  {
    title: 'Nuestras pequeñas locuras',
    text: 'Todas esas cosas que solo tienen sentido para nosotros, y que no cambiaría por nada.',
    icon: 'crazy',
    date: '',
    photo: 'IMG-20250728-WA0038.jpg',
  },
]

export default memories
