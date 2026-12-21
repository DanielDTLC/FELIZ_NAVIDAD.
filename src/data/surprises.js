/**
 * ════════════════════════════════════════════════════════════════
 *  SORPRESAS · mensajes escondidos
 * ════════════════════════════════════════════════════════════════
 *  1) `surprises`      → las sorpresas de la sección "Sorpresas".
 *     type: 'gift' | 'envelope' | 'scratch' | 'ornament' | 'jar' | 'locked'
 *     (cada tipo tiene su propia animación; puedes cambiar los textos libremente)
 *
 *  2) `worldSecrets`   → los secretos escondidos en el mundo navideño (Inicio).
 *
 *  3) `starPhrases`    → frases que aparecen al tocar estrellas.
 *
 *  4) `loveReasons`    → razones del "frasco de razones" (una por toque).
 */

export const surprises = [
  {
    id: 'gift-1',
    type: 'gift',
    label: 'Un regalito',
    hint: 'Toca la caja',
    title: 'Vale por un abrazo eterno',
    message: 'Canjeable en cualquier momento, sin fecha de vencimiento. Puedes usarlo las veces que quieras, de verdad.',
  },
  {
    id: 'envelope-1',
    type: 'envelope',
    label: 'Sobre secreto',
    hint: 'Ábrelo con cuidado',
    title: 'Algo que no te digo tanto',
    message: 'Me encanta cómo te ríes de mis tonterías, incluso de las que no dan risa. Gracias por hacerme sentir tan yo contigo.',
  },
  {
    id: 'scratch-1',
    type: 'scratch',
    label: 'Raspa la nieve',
    hint: 'Desliza el dedo sobre la nieve',
    title: 'Debajo de la nieve…',
    message: 'Mi plan favorito siempre va a ser cualquier plan contigo.',
  },
  {
    id: 'ornament-1',
    type: 'ornament',
    label: 'La esfera mágica',
    hint: 'Hazla girar',
    title: 'Mi deseo para ti',
    message: 'Que esta Navidad te sientas tan querida como yo te quiero: muchísimo, todos los días.',
  },
  {
    id: 'jar-1',
    type: 'jar',
    label: 'Frasco de razones',
    hint: 'Sacúdelo para sacar un papelito',
    title: 'Una razón por la que te quiero',
    message: '',
  },
  {
    id: 'locked-1',
    type: 'locked',
    label: 'El cofre de Snoopy',
    hint: 'Se abre cuando descubras 5 secretos del mundo navideño',
    requiredSecrets: 5,
    title: '¡Lo encontraste todo, exploradora!',
    message: 'Sabía que ibas a descubrirlo. Así como encontraste cada secreto aquí, encontraste el camino directo a mi corazón. Premio: un beso grandote la próxima vez que nos veamos 💋',
  },
]

export const worldSecrets = {
  tree: {
    title: 'El árbol de los deseos',
    message: 'Cada lucecita de este árbol es un momento bonito contigo. Y todavía nos faltan muchas por encender.',
  },
  house: {
    title: 'Nuestra casita',
    message: 'Algún día quiero que tengamos una casita así: con luces, chocolate caliente y tú acurrucada a mi lado.',
  },
  snoopy: {
    title: 'Snoopy tiene algo que decirte',
    message: '¡Guau! Me pidió tu loquito que te cuidara mientras recorres este lugar. Dice que eres su persona favorita del universo.',
  },
  bird: {
    title: 'Pío, pío',
    message: 'El pajarito vino volando solo para decirte que hoy te ves preciosa. (Ya sé que no te está viendo… pero es verdad).',
  },
  moon: {
    title: 'La luna también lo sabe',
    message: 'Te quiero hasta la luna… y de regreso, y otra vez de ida, por si acaso.',
  },
  gift1: {
    title: 'Regalito rojo',
    message: 'Adentro hay un cupón: vale por una tarde de cine, con palomitas y tu mano en la mía.',
  },
  gift2: {
    title: 'Regalito verde',
    message: 'Adentro hay un cupón: vale por un paseo por el malecón, sin prisa y con helado.',
  },
  gift3: {
    title: 'Regalito dorado',
    message: 'Adentro hay un cupón: vale por una llamada de dibujos… y esta vez no te dejo ganar 😏',
  },
  lights: {
    title: 'Luces encendidas',
    message: 'Así se me prende el corazón cada vez que me escribes.',
  },
  shootingStar: {
    title: '¡Atrapaste una estrella fugaz!',
    message: 'Pide un deseo… El mío ya se cumplió: eres tú.',
  },
  snowman: {
    title: 'Un muñequito de nieve',
    message: 'Hecho con nieve, pero con el corazón calientito, como tú me dejas cada vez que hablamos.',
  },
}

/**
 * Pistas para los secretos que faltan (botón "¿Una pista?" en Inicio).
 * Aparece cuando le quedan 3 o menos por descubrir.
 */
export const secretHints = {
  tree: 'El árbol grande guarda un deseo… tócalo 🎄',
  house: 'Toca la casita, a ver quién vive ahí 🏡',
  snoopy: 'Snoopy, en su bola de nieve, quiere decirte algo 🐶',
  bird: 'Hay un pajarito paseando por la nieve… atrápalo antes de que se vaya volando 🐤',
  moon: 'Mira al cielo: la luna también tiene un secreto 🌙',
  gift1: 'Debajo del árbol, el regalito rojo sigue cerrado 🎁',
  gift2: 'Debajo del árbol, el regalito verde sigue cerrado 🎁',
  gift3: 'Debajo del árbol, el regalito dorado sigue cerrado 🎁',
  lights: 'Psst… mira arriba del todo: las lucecitas de colores también se pueden tocar 💡',
  shootingStar: 'De vez en cuando cruza una estrella fugaz por el cielo… espérala y atrápala 🌠',
  snowman: 'Abajo a la izquierda hay un muñequito de nieve tímido ⛄',
}

export const starPhrases = [
  'Eres mi estrella favorita, aunque el cielo tenga millones.',
  'Si cada estrella fuera un “te quiero”, aún me faltaría cielo.',
  'Contigo hasta las noches más frías se sienten calientitas.',
  'Brillas incluso cuando no te das cuenta.',
  'Mirar el cielo contigo es mi forma favorita de perder el tiempo.',
]

export const loveReasons = [
  'Porque tu risa arregla cualquier día malo.',
  'Porque contigo puedo ser completamente yo.',
  'Porque haces que las cosas simples se sientan especiales.',
  'Porque nuestras locuras son las mejores locuras.',
  'Porque cuando me abrazas el mundo se calla un ratito.',
  'Porque dibujas conmigo aunque los dos dibujemos chistoso.',
  'Porque me cuidas de maneras que ni te imaginas.',
  'Porque tus ojitos dicen cosas bonitas sin hablar.',
  'Porque eres mi persona favorita para todo.',
  'Porque desde el 2 de junio de 2024 mi vida es más bonita.',
]
