/**
 * ════════════════════════════════════════════════════════════════
 *  ÁLBUM DE FOTOS · "Nuestros recuerdos"
 * ════════════════════════════════════════════════════════════════
 *  Cada foto vive en la carpeta img/ (no se mueve ni se renombra).
 *
 *  Para AGREGAR una foto:
 *   1. Cópiala dentro de img/
 *   2. Ejecuta: npm run optimize-images   (crea la versión ligera)
 *   3. Añade un objeto aquí abajo con su nombre de archivo exacto.
 *
 *  Para REEMPLAZAR una foto: cambia `file` por el nuevo nombre.
 *
 *  Campos:
 *   file      → nombre exacto del archivo dentro de img/
 *   category  → id de una categoría de la lista `photoCategories`
 *   caption   → texto escrito a mano debajo de la polaroid
 *   note      → (opcional) frase que aparece al ampliar la foto
 *   position  → (opcional) encuadre CSS, ej. 'center 30%'
 *
 *  Si una foto no sabes dónde va, usa category: 'pendiente'.
 *
 *  Las fotos y videos de img/recuerdos/ (recuerdo-1.jpg, recuerdo-2.mp4, …) se suman solas
 *  al álbum en la categoría "Nuestra historia", con el título de su recuerdo.
 */

export const photoCategories = [
  { id: 'todas', label: 'Todas' },
  { id: 'nosotros', label: 'Nosotros' },
  { id: 'abrazos', label: 'Abrazos' },
  { id: 'navidad', label: 'Navidad' },
  { id: 'arte', label: 'Dibujos y arte' },
  { id: 'historia', label: 'Nuestra historia' },
  { id: 'pendiente', label: 'Por clasificar' },
]

export const photos = [
  {
    file: 'IMG-20251225-WA0039.jpg',
    category: 'navidad',
    caption: 'Navidad 2025',
    note: 'Las lucecitas de atrás no brillaban tanto como tú.',
  },
  {
    file: 'IMG_20260412_210323_232.jpg',
    category: 'nosotros',
    caption: 'Esas sonrisas',
    note: 'Si tuviera que guardar una sola sonrisa, sería esta.',
    position: 'center 35%',
  },
  {
    file: 'IMG-20250728-WA0106.jpg',
    category: 'nosotros',
    caption: 'Cachetito con cachetito',
    note: 'Muy cerquita, como me gusta estar contigo.',
    position: 'center 40%',
  },
  {
    file: 'IMG_20260426_145811_264.jpg',
    category: 'abrazos',
    caption: 'Abrazo de espejo',
    note: 'Mi lugar favorito del mundo: tus abrazos.',
  },
  {
    file: 'IMG-20260405-WA0003.jpg',
    category: 'nosotros',
    caption: '06:02 · nuestras miradas',
    note: 'Tus ojitos y los míos, en fila.',
  },
  {
    file: 'IMG_20260411_133733_785.jpg',
    category: 'abrazos',
    caption: 'Abrazados, como siempre',
    note: 'Ni el espejo pudo separarnos.',
  },
  {
    file: 'IMG-20261105-WA0032.jpg',
    category: 'arte',
    caption: 'Nosotros, en dibujo',
    note: 'Hasta en dibujo te abrazo así de fuerte.',
  },
  {
    file: 'IMG_20260903_170238_618.jpg',
    category: 'nosotros',
    caption: 'Un gatito y nosotros',
    note: 'Tres miradas tiernas en una sola foto.',
    position: 'center 40%',
  },
  {
    file: 'Imagen de WhatsApp 2025-07-28 a las 01.12.29_810094cf.jpg',
    category: 'arte',
    caption: 'Arte en cuadritos',
    note: 'Snoopy, cuadrito por cuadrito.',
  },
  {
    file: 'IMG_20260411_123756_334.jpg',
    category: 'nosotros',
    caption: 'Escondiditos',
    note: 'Aunque esté oscuro, se nota que estamos felices.',
  },
  {
    file: 'IMG-20250728-WA0038.jpg',
    category: 'arte',
    caption: 'Nuestro collage',
    note: 'Fresitas, corazones y nosotros en el centro.',
  },
  {
    file: 'IMG_20260426_145620_806.jpg',
    category: 'nosotros',
    caption: 'Pasitos juntos',
    note: 'Cuatro zapatos, un mismo camino.',
  },
  {
    file: 'IMG-20250728-WA0078.jpg',
    category: 'arte',
    caption: 'Un gatito dibujado',
    note: 'Un dibujito lleno de cariño.',
  },
]

export default photos
