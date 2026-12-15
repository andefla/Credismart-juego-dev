# Inventario de recursos en DEV 0.7.0

Las rutas se cuentan desde la raíz del repositorio. Los nombres de origen se conservan para rastrear la implementación. Confirma con el equipo creativo los archivos maestros, los créditos y los permisos de reutilización cuando corresponda.

## Experiencia principal

| Rutas | Uso |
| --- | --- |
| `welcome.jpg`, `closing.jpg`, `credismart.png` | Fondos y logotipo de la experiencia personalizada. El logotipo también aparece en el caso 0.7.0 y requiere revisión editorial en 0.7.1. |
| `assets/city/map.webp`, `assets/city/sprites.webp` | Mapa fijo y atlas de 16 fotogramas del personaje. |
| `room0.jpg` a `room4.jpg` | Fondos de las cinco salas según el orden de `nodes` en `js/rooms.js`. `room4.jpg` es la galería especial y se conserva intacta. |
| `convergencia.mp4` | Video institucional. |
| `media2.mp4` y `p2.jpg`, `media6.mp4` y `p6.jpg`, `media5.mp4` y `p5.jpg`, `media4.mp4` y `p4.jpg`, `media7.mp4` y `p7.jpg` | Video y portada de Caracol Radio, Radioacktiva, Bésame, Tropicana y LOS40, respectivamente. |
| `evidencia/` | Capturas, grabación y ficha de entrega del recorrido. |

## Fichaje Nacional

Todos los archivos de esta sección están bajo `assets/fichaje/`. El catálogo operativo es `js/fichaje-assets.js`.

| Rutas | Uso |
| --- | --- |
| `graficos/logo_aguila_original.png`, `graficos/logo_fichaje_azul_original.png`, `graficos/logo_prisa_original.png` | Logotipos presentes en portada. Caracol Radio aparece en texto y el catálogo carece de un logotipo separado para esa marca. |
| `graficos/etiqueta_aguila_original.png`, `graficos/ilustracion_personajes_original.png` | Etiqueta e ilustración de portada. La etiqueta reaparece en El insight. |
| `graficos/image1.webp` | Textura del caso. |
| `graficos/image10.webp`, `graficos/image13.webp` | El reto y El insight. |
| `graficos/image14.webp`, `graficos/image15.png`, `graficos/image16.webp` | Selector de etapas de La jugada. |
| `graficos/image15.png`, `graficos/image22.png`, `graficos/image23.png`, `graficos/image25.webp`, `graficos/image33.webp`, `graficos/image40.webp` | Galería de La calle. |
| `graficos/image18.png` | Imagen de Momento gol. |
| `graficos/image35.webp`, `graficos/image36.png`, `graficos/image37.webp`, `graficos/image38.webp`, `graficos/image39.webp` | Galería de Las etiquetas. |
| `graficos/image34.webp`, `graficos/image37.webp`, `graficos/image40.webp` | Galería de El legado. |
| `video/calle_01.mp4`, `portadas/calle_01.webp` | La calle. Video vertical H.264/AAC, 3:18. |
| `video/ejecucion_slide07.mp4`, `portadas/ejecucion_slide07.webp` | La ejecución. Video vertical H.264/AAC, 0:12. |
| `video/etiquetas.mp4`, `portadas/etiquetas.webp` | Las etiquetas. Video vertical H.264/AAC, 0:10. |
| `audio/momento_gol.mp3` | Audio de Momento gol, 3:03. |

Preserva el archivo fuente, las proporciones, los colores y el encuadre de los recursos oficiales. Los nombres genéricos de los gráficos identifican archivos; su procedencia exacta requiere confirmación editorial.

## Recursos usados por la prueba experimental 0.7.1

La apertura utiliza la textura `image1.webp`, el logotipo de Fichaje, la etiqueta y la ilustración de los hinchas. El reto utiliza `image10.webp`. El insight utiliza `image13.webp` y `image34.webp`. Los logotipos oficiales de Águila y PRISA Media acompañan la firma de la prueba. Se aloja localmente `tipografia/barlow-condensed-900-italic-latin.woff2` con `tipografia/OFL.txt`. El inventario de medios de la 0.7.0 se conserva para etapas autorizadas posteriores.


## Recursos activos en 0.7.2

Se reutilizan los tres MP4, sus portadas y el audio documentados arriba. `js/fichaje-waveform.js` contiene 96 picos normalizados derivados de `audio/momento_gol.mp3`; el archivo maestro permanece intacto. La etiqueta original conduce La gran jugada; `image15.png` acompaña la ruta, `image18.png` acompaña el audio y `image34.webp`, `image37.webp` e `image40.webp` forman el montaje de cierre. Se retira la firma azul del insight. Los logotipos originales que forman parte del key visual y la etiqueta permanecen.

## Arena 0.8.1

`assets/arena/foro-besame.mp4` contiene el foro de emprendimiento de Bésame y Caracol Radio en formato vertical 720 × 1280. `assets/arena/foro-besame.webp` es un fotograma del mismo video y funciona como miniatura y portada del reproductor. El archivo de video se solicita al elegir la quinta experiencia.
