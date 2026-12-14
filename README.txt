DREAMSCAPE — Te construí un sueño | DmnZmen | v1.2 PORTAL JOURNEY
==================================================================

EJECUTAR EN WINDOWS
1. Extrae el ZIP completo, no abras index.html dentro del ZIP.
2. Abre INICIAR.bat o index.html con Google Chrome o Microsoft Edge.
3. No se necesita Node.js, npm, Python, internet ni librerías externas.
4. Activa la aceleración gráfica del navegador si WebGL 2 no está disponible.
   Hay un modo Canvas 2D de respaldo.

PERSONALIZACIÓN (SOLO UN ARCHIVO)
Abre PERSONALIZAR.js con Visual Studio Code o el Bloc de notas.
Cambia los valores, conservando las comillas y las comas.
- to: nombre de quien recibe el sueño.
- from: nombre de quien lo dedica.
- occasion: amor, aniversario, sanvalentin, cumple, navidad, distancia.
- palette: rose, violet, blue o gold.
- seed: número entero entre 0 y 4294967295 que determina el paisaje.
- reasons: tres recuerdos, uno por cada mundo.
- photos: tres fotos opcionales, una por cada recuerdo.
- letter: carta final, puede tener varios párrafos. Escribe entre ` y `.
- sound, volume, music, musicVolume, quality: audio y gráficos.
- motion: cinematic (animaciones completas), auto (preferencia del sistema) o reduced (movimiento reducido).
  Si tu archivo anterior no incluye motion, se utiliza cinematic.
Guarda (Ctrl+S) y recarga la página (Ctrl+R).
Si aparece una pantalla vacía, revisa las comillas y las comas.

AGREGAR FOTOGRAFÍAS
Copia tus JPG/PNG/WEBP a la carpeta fotos. Usa nombres sencillos,
por ejemplo recuerdo1.jpg, recuerdo2.jpg y recuerdo3.jpg.
En PERSONALIZAR.js escribe:
  photos: [
    { src: 'fotos/recuerdo1.jpg', caption: 'Nuestra primera cita' },
    { src: 'fotos/recuerdo2.jpg', caption: 'Nuestro viaje' },
    { src: 'fotos/recuerdo3.jpg', caption: 'Mi momento favorito' }
  ],
Cada foto se muestra al desbloquear su recuerdo y en la galería final.
Toca una imagen para ampliarla. Si una ruta está vacía o no existe,
se oculta esa foto y puedes seguir el recorrido sin problemas.
La tarjeta PNG exporta la carta; las fotografías se ven en la experiencia.

MÚSICA OPCIONAL
Copia tu propio MP3 a musica/ y escribe music: 'musica/nuestra-cancion.mp3'.
Sin MP3, los efectos originales de Web Audio funcionan igualmente.
El audio comienza con una interacción, según las reglas del navegador.

CONTROLES
Clic/toque: interactuar. Espacio: avanzar cuando no hay botón enfocado.
Cada viaje dura unos 5.8 segundos a velocidad normal: aproximación, túnel y llegada.
Las acciones sobre flores, faroles y estrellas se animan antes de desbloquear el recuerdo.
H: modo cine. Esc: salir del modo cine. F: pantalla completa. R: reiniciar.
Audio: activar/desactivar efectos y música. Calidad: AUTO, BAJA, ALTA, ULTRA.

COMPARTIR UNA COPIA PERSONALIZADA
No existe editor público ni servicio de enlaces personalizados.
Puedes comprimir y enviar la carpeta completa (incluidas las fotos y música).
La persona que recibe el ZIP deberá extraerlo y abrir index.html.
También puedes publicar TU copia en GitHub Pages: sube index.html,
PERSONALIZAR.js, src/, fotos/ y musica/ en la raíz del repositorio.
Settings > Pages > Deploy from a branch > main > / (root) > Save.
Si el repositorio o sitio es público, las fotos y cartas pueden ser vistas
por terceros. No publiques material privado sin permiso.

TECNOLOGÍA
WebGL 2, GLSL, Canvas 2D, Web Audio, HTML, CSS y JavaScript.
src/cinema.js: túnel de portal, partículas de interacción, sonidos.
src/worlds.js: geometrías procedurales. src/app.js: recorrido y galería.
src/data.js: textos de respaldo y validación. src/engine.js: motor gráfico.
