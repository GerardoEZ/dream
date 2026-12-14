/*
  DREAMSCAPE · DmnZmen
  EDITA SOLO ESTE ARCHIVO para dedicar tu propio sueño.
  Conserva las comillas y las comas. Guarda y recarga (Ctrl+R).
  No necesitas modificar src/ ni instalar nada.
*/
window.DREAM_CONFIG = {
  // 1. Nombres de la pareja
  to: 'Mi amor',
  from: 'Alguien que piensa en ti',

  // 2. Ocasión: amor, aniversario, sanvalentin, cumple, navidad, distancia
  occasion: 'amor',

  // 3. Ambiente: rose, violet, blue, gold
  palette: 'rose',
  seed: 20261214, // Número fijo = mismo paisaje cada vez. Cambia el número para otro mundo.

  // 4. Tres recuerdos. Deja '' para usar el mensaje de ejemplo.
  reasons: [
    'Me encanta recordar esos pequeños momentos que se vuelven enormes cuando estamos juntos.',
    'Todavía tenemos tantos lugares que conocer y tantas historias que escribir.',
    'Entre todos los mundos posibles, siempre elegiría uno en el que estés tú.'
  ],

  // 5. Tres fotos opcionales. Copia tus imágenes en fotos/.
  // Ejemplo: { src: 'fotos/recuerdo1.jpg', caption: 'Nuestra primera cita' },
  // Deja src: '' para no mostrar una fotografía en ese recuerdo.
  photos: [
    { src: '', caption: 'Nuestro primer recuerdo' },
    { src: '', caption: 'Un deseo para los dos' },
    { src: '', caption: 'Mi universo favorito' }
  ],

  // 6. Carta final. Puedes escribir varios párrafos entre las comillas invertidas (`).
  // Deja el contenido vacío para usar la carta romántica incluida.
  letter: ``,

  // 7. Audio y calidad
  sound: true,               // true = audio al cruzar el portal; false = silencio inicial
  volume: 0.28,              // de 0 a 1
  music: '',                 // opcional: 'musica/nuestra-cancion.mp3'
  musicVolume: 0.20,         // de 0 a 1
  motion: 'cinematic',       // cinematic = viaje completo; auto = preferencia del sistema; reduced = movimiento reducido
  quality: 'auto'            // auto, low, high, ultra
};
