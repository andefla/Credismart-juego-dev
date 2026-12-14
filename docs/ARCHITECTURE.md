# Arquitectura verificada al 11 de diciembre de 2026

| Entorno | Rama predeterminada y fuente de Pages | Commit publicado |
| --- | --- | --- |
| [Producción](https://andefla.github.io/Credismart-juego/) | `main`, raíz | `7ae28b789d9690f55fa96dfb5dcb2f2647899dba` |
| [DEV](https://andefla.github.io/Credismart-juego-dev/) | `premium-v050`, raíz | `1eb59595263c609d119dc13924a52ad9d10677ab` |

GitHub Pages usa publicación por rama en ambos repositorios. Los últimos builds figuran como `built` en sus respectivas puntas. Antes de esta documentación, cada repositorio tenía una rama remota. DEV tiene las etiquetas `v0.5.0` y `v0.6.0`. La 0.7.0 está identificada por commit. El README de DEV todavía corresponde a 0.6.0.

## Ejecución y módulos

Ambos repositorios sirven archivos estáticos. Producción concentra el código en `index.html` e incorpora allí el mapa y los fotogramas. DEV usa HTML, CSS, módulos ES nativos y Canvas 2D. En la base revisada no hay manifiesto de paquetes, compilación ni dependencias JavaScript externas. Para revisar DEV desde su raíz, ejecuta `python3 -m http.server 8000` y abre `http://localhost:8000/`.

| Archivo | Responsabilidad |
| --- | --- |
| `index.html`, `js/start.js` | Estructura, plantilla móvil y arranque. La variante móvil se selecciona al cargar con puntero grueso y ancho de hasta 1100 px. Si su inicio falla, restaura el escritorio. |
| `js/city.js` | Dibuja el mapa fijo y el personaje desde un atlas, anima la ciudad y gestiona movimiento y selección de puntos. |
| `js/experience.js` | Coordina pantallas, progreso, atajos 1–5 en modo presentación, fullscreen opcional, transiciones y diálogo de salas. |
| `js/mobile.js` | Monta mapa táctil y directorio, controla desplazamiento, zoom y caminata opcional. Usa el historial para volver de una sala. |
| `js/rooms.js` | Define espacios, contenido, audiencias, reproductores y limpieza. Escritorio y móvil comparten este módulo. |
| `js/fichaje.js`, `js/fichaje-assets.js`, `css/fichaje.css` | Renderizado, catálogo y estilos del caso especial. La hoja se solicita al abrir la sala. |
| `css/original.css`, `css/experience.css`, `css/mobile.css` | Estilos base, modo de escritorio y variante táctil. |

El progreso vive en memoria. En móvil, mapa y directorio comparten el mismo conjunto de visitas. Escritorio mantiene su propio conjunto. Completar cuatro visitas habilita el control manual de despedida. Recargar reinicia el estado.

## Fichaje 0.7.0

`renderRoom(4)` monta el caso en `#video` sobre el fondo fijo `room4.jpg`. La pieza tiene siete capítulos con botones y navegación anterior/siguiente. La jugada y En acción añaden selectores internos. Usa animaciones breves nativas y respeta la preferencia de movimiento reducido en las transiciones del artículo. El reproductor se crea a petición y el cambio de capítulo o cierre de sala pausa el medio y libera su fuente. Los videos institucionales y de marca también liberan su fuente al salir. El video institucional se inicia manualmente y el de marca intenta reproducirse al seleccionar una tarjeta.

## Alcance de la verificación

La revisión cubre el árbol y el historial de ambos repositorios y la configuración pública de Pages. La validación funcional se realizó sobre la base de DEV servida localmente. Las pruebas en un navegador con emulación táctil tienen alcance distinto de una validación con dispositivos reales, proyectores o pantalla compartida.

La prueba local en Chromium cubrió escritorio a 1400 × 850 y emulación táctil a 390 × 844 y 844 × 390, con movimiento reducido. Se comprobó la entrada al caso y sus siete controles de capítulo, la carga del primer video y del audio, la liberación del audio al salir, la apertura desde mapa y directorio en móvil, el video institucional inicialmente pausado, la carga de un video de marca al seleccionarla, la exclusión del caso del progreso, la activación manual de la despedida y el reinicio. El diagnóstico no abarca todos los medios, navegadores ni gestos táctiles.

## Rama experimental 0.7.1

La prueba se monta en el mismo `#video` de la sala especial y conserva `room4.jpg` y los controles originales de salida. Su base funcional de restauración es `8e89742835c425944b4614139827829651f7a3b0`. El punto de partida de la rama incluye el commit documental `031ca97`, sin cambios funcionales sobre esa base.

`js/fichaje.js` monta tres secciones semánticas e importa `js/fichaje-motion.js` solo al abrir la sala con movimiento permitido. Se distribuyen localmente las compilaciones de navegador de GSAP y ScrollTrigger 3.13.0 (~117 kB combinados, sin compresión), con sus avisos originales y [licencia estándar de GSAP](https://gsap.com/standard-license/). La fuente WOFF2 añade ~23 kB. La carga de fotografías posteriores es diferida mediante el navegador. La prueba no solicita audio ni video.

ScrollTrigger usa `#video` como scroller nativo. Las escenas se sostienen con CSS sticky cuando hay altura disponible. El scrub sincroniza desplazamiento, escala y máscaras con la posición, de forma reversible. Un ResizeObserver y los eventos de carga recalculan los rangos, mientras que al cerrar la sala se revierten timelines y se limpia la observación. La secuencia conserva las tres composiciones y su lectura con movimiento reducido o si falla la dependencia. En un recuadro de poca altura se retira la fijación de las escenas.

Validado en Chromium a 1440 × 900, táctil emulado a 390 × 844, 844 × 390 y 320 × 640. Se comprobaron reversión, scroll táctil y de teclado, cambio de orientación y de preferencia de movimiento, reapertura, limpieza de ScrollTrigger, salida mediante el control habitual y Escape en escritorio. También se comprobó reproducción de marca y pausa inicial del video institucional. Los 404 de fondos móviles de Centro de convergencia y Universo de marcas existen en la base 0.7.0. La prueba resuelve solo la ruta de `room4.jpg` en la sala especial. Pendiente validación en Safari, equipos físicos y proyección.


## Vista previa 0.7.2

La etiqueta `v0.7.1` identifica el commit funcional aprobado. `creative-motion-072` parte del handoff de esa versión y conserva el mismo panel y scroller. `js/fichaje-story.js` aporta los cinco momentos nuevos y el ciclo de vida multimedia. Cada video se instancia al pulsar su portada. El código editorial y su hoja se solicitan al abrir la estrella. La pista de audio se solicita al reproducir. Solo se reproduce un medio del caso a la vez, y al salir se liberan fuentes y listeners. El control de volumen puede delegarse al dispositivo en iOS.

La onda se genera fuera del navegador a partir de 96 picos del MP3 original decodificado en mono. En ejecución, la posición real del audio colorea la onda y actualiza el tiempo; buscar no inicia la reproducción. GSAP/ScrollTrigger conserva las cinco secuencias de la apertura y extiende el movimiento reversible a los capítulos nuevos, con una entrada única del contador y valores finales accesibles. En movimiento reducido se muestran los valores finales y las composiciones estáticas. El contenido audiovisual no depende de GSAP.
