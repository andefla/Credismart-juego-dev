# Development Handoff · Fichaje Nacional 0.7.1

## 1. Punto de partida y estado

Repositorio DEV: [andefla/Credismart-juego-dev](https://github.com/andefla/Credismart-juego-dev). Rama de continuidad: `creative-motion-071`. El commit funcional que se debe tomar como referencia es `1eb59595263c609d119dc13924a52ad9d10677ab`. Este documento y la evidencia visual se guardan en el commit de transferencia, descendiente directo de esa revisión.

| Referencia | Commit completo | Significado |
| --- | --- | --- |
| DEV 0.7.0 | `8e89742835c425944b4614139827829651f7a3b0` | Restauración funcional. Fichaje tenía siete capítulos con pestañas, controles anterior/siguiente y contenido audiovisual. |
| `docs/contexto-proyecto-070` | `031ca97badaf7b8e8adc2fd9440751f48c3abce9` | Primer respaldo documental, incorporado a la rama experimental. |
| 0.7.1 de referencia | `1eb59595263c609d119dc13924a52ad9d10677ab` | Prueba interactiva de Apertura, El reto y El insight. |
| DEV publicado, `premium-v050` | `1eb59595263c609d119dc13924a52ad9d10677ab` | GitHub Pages sirve la raíz de esta rama. Se actualizó con autorización posterior a la entrega experimental. |
| Producción, `main` | `7ae28b789d9690f55fa96dfb5dcb2f2647899dba` | Repositorio independiente. |

**Implementado y publicado en DEV.** Los tres primeros momentos forman un único recorrido vertical dentro de «La convergencia en acción», la sala opcional de la ciudad. La 0.7.1 retira del recorrido las pestañas, anterior/siguiente y el bloque blanco de logos. Retira CrediSmart del interior del caso, preservándolo en la personalización general. Las cuatro secciones posteriores de la 0.7.0 quedan fuera de esta prueba. Su código anterior es recuperable desde la base y sus medios siguen en el repositorio.

**Planteado para después de la aprobación.** Extender el lenguaje a La jugada, En acción, El marcador y El legado, con foco en estrategia, ejecución, resultados y cierre emocional y comercial. Excluir premios y reconocimientos.

**Pendiente.** Aprobación creativa y validación en Safari, dispositivos físicos y proyección. Las referencias a una 0.7.0 publicada en documentos previos describen el momento en que se redactaron. Prima el estado de Pages consignado arriba. Este traspaso es exclusivamente documental.

## 2. Inventario de cambios

| Estado | Archivos |
| --- | --- |
| Creados para documentar 0.7.0 | `AGENTS.md`, `CHANGELOG.md`, `docs/PROJECT_CONTEXT.md`, `docs/ART_DIRECTION.md`, `docs/ARCHITECTURE.md`, `docs/ROADMAP.md`, `docs/ASSET_MANIFEST.md`. |
| Creados en 0.7.1 | `js/fichaje-motion.js`, `js/vendor/gsap.min.js`, `js/vendor/ScrollTrigger.min.js`, `assets/fichaje/tipografia/barlow-condensed-900-italic-latin.woff2`, `assets/fichaje/tipografia/OFL.txt`. |
| Modificados en 0.7.1 | `js/fichaje.js`, `js/rooms.js`, `js/mobile.js`, `css/fichaje.css`, `CHANGELOG.md`, `docs/ARCHITECTURE.md`, `docs/ART_DIRECTION.md`, `docs/ASSET_MANIFEST.md`, `docs/ROADMAP.md`. |
| Eliminados del árbol | Ninguno. |
| Creados en la transferencia | `docs/HANDOFF_071.md` y `docs/evidencia-071/` con nueve JPG y un MP4 de la entrega. |

`js/fichaje-assets.js` conserva el catálogo original. El fondo `room4.jpg`, la ciudad, el personaje y las demás salas mantienen sus archivos y comportamiento. El historial local de desarrollo coincidía con la rama experimental remota y el checkout estaba limpio antes del handoff. Las pruebas y capturas se hicieron con herramientas locales. La evidencia final se respalda en la rama.

## 3. Dirección de arte y recursos

**Sistema.** Editorial deportivo en movimiento. Collage asimétrico, diagonales como transición, fotografía protagonista, tipografía monumental y capas independientes. Barlow Condensed Black Italic, peso 900, para titulares en mayúscula y de interlineado compacto. WOFF2 latino local (~23 kB), licencia SIL OFL 1.1 incluida. Fuente del sistema para texto secundario. Sin dependencias tipográficas externas.

**Color.** Amarillo `#f2cd01` extraído de la textura de campaña, azul profundo `#001d66` de la etiqueta, azul de marca `#1f4391` del logo de Fichaje y blanco `#fff` para contraste. La secuencia cromática va del amarillo de apertura al azul de El reto y regresa al amarillo en El insight. Las composiciones preservan los archivos, colores y proporciones originales. Los encuadres se resuelven en CSS.

| Momento | Composición y archivos en `assets/fichaje/graficos/` |
| --- | --- |
| Apertura | Logo `logo_fichaje_azul_original.png`, textura `image1.webp`, `etiqueta_aguila_original.png` dominante e `ilustracion_personajes_original.png` en primer plano. «Cuando una etiqueta puso a jugar a todo un país» ocupa cuatro líneas y se relaciona con el collage. |
| El reto | «8 años de espera», con el 8 monumental sobre azul junto al plano diagonal de `image10.webp`, fotografía de las camisetas. El texto explica el regreso al Mundial y el paso de patrocinio a pertenencia. |
| El insight | Fotografía de hinchas `image13.webp`, franja fotográfica `image34.webp` y textura `image1.webp`. La frase «también juega» recibe el golpe tipográfico. La firma sobre azul usa `logo_aguila_original.png`, `logo_prisa_original.png` y Caracol Radio en texto por falta de un logotipo independiente en el catálogo. |

**Referentes.** Michigan y la pieza editorial de fútbol orientaron contraste, escala, collage y jerarquía. De Cola & Pola se estudió el código público de movimiento para entender scrub, pausas y máscaras. El sitio pidió fecha de nacimiento y la grabación adjunta no estuvo accesible en el entorno durante la implementación. El arte final utiliza recursos propios del caso.

## 4. Arquitectura, capas y timelines

`renderRoom(4)` en `js/rooms.js` usa el mismo `#video` que comparten escritorio y móvil. Carga `css/fichaje.css` bajo demanda y monta `mountFichaje` cuando la hoja está lista. Durante la espera muestra un estado de carga y evita insertar la pieza si la sala ya cerró. Una falla de CSS permite reintentar al reabrir. `js/fichaje.js` construye el artículo y tres secciones semánticas, habilita el foco de la región para scroll por teclado y reinicia el desplazamiento al montar o salir. `js/mobile.js` resuelve por URL absoluta el fondo original de esta sala para evitar que se busque dentro de `css/`.

`js/fichaje-motion.js` carga localmente GSAP y ScrollTrigger **3.13.0** (~117 kB sin compresión), en ese orden, como scripts clásicos de navegador. Se mantienen los avisos del proveedor y aplica la [licencia estándar de GSAP](https://gsap.com/standard-license/). Las fotografías posteriores tienen carga diferida del navegador. La prueba no solicita audio ni video. No hay compilación ni instalación requerida para ejecutar.

Cinco timelines con `ease: none`, `scrub: true` y `invalidateOnRefresh: true`. El scroller es `#video`. En altura suficiente, CSS sticky sostiene la escena y su sección aporta aproximadamente 1,53 veces la altura del escenario. El presentador puede avanzar, parar o retroceder con scroll nativo.

| Timeline | Intervalo | Movimiento por capa |
| --- | --- | --- |
| Apertura | `top top → bottom bottom` | La textura escala a 1,10 y sube 4 %. La etiqueta escala a 1,24 y se eleva 30 % con rotación. Los hinchas escalan a 1,14 en una trayectoria diferente. Las líneas se retraen dentro de sus máscaras con escalonamiento y la diagonal azul se expande a todo el plano. Logo y pie se atenúan. |
| Entrada del reto | `top bottom → top top` | La foto se abre por máscara poligonal mientras baja de escala. El 8 entra desde la izquierda a partir de 0,54 de su escala. |
| Desarrollo del reto | `top top → bottom bottom` | El 8, la foto y la diagonal se desplazan a ritmos distintos. El 8 crece a 1,10 y la fotografía a 1,12. |
| Entrada del insight | `top bottom → top top` | La foto principal pasa de una franja diagonal a cuadro completo. La segunda foto entra en un plano independiente y una máscara horizontal revela «también juega». |
| Desarrollo del insight | `top top → bottom bottom` | El retrato se acerca y sube. La franja fotográfica se desplaza en otro vector. |

`gsap.matchMedia` regula los vectores compacto y ancho. `ResizeObserver` y las cargas de imágenes solicitan un refresh agrupado por frame. Al cerrar se revierten el contexto, los estilos y sus triggers, se desconectan observadores y listeners y se cancela el frame pendiente. Si falla la carga del motor o está activado movimiento reducido, quedan disponibles las tres composiciones en lectura vertical. Cambiar la preferencia durante la sesión activa o revierte el movimiento.

## 5. Adaptación y pruebas

- **Escritorio.** Recuadro ancho centrado sobre la galería, con salida de la sala visible. Admite rueda, teclado y Escape.
- **Móvil.** Reordena titular, etiqueta e hinchas en vertical. Ajusta encuadre de las fotos, conserva áreas seguras y el regreso a mapa o directorio. CSS usa el ancho del recuadro para recomponer a 650 y 375 px. En horizontal de poca altura, cabecera de sala y controles comparten fila. Por debajo del rango de altura para sticky, las escenas avanzan en flujo normal.
- **Pruebas de implementación.** Chromium a 1440×900 y móvil emulado a 390×844, 844×390 y 320×640. Pasaron acceso a tres escenas, ausencia de scroll horizontal, avance y reversión táctil y por teclado, cambio de orientación y de preferencia, apertura repetida desde el inicio, regreso y limpieza de triggers. Se comprobó el recorrido estático al bloquear la dependencia. La sala especial conserva su exclusión del progreso. El video institucional permaneció inicialmente pausado y la selección de marca cargó su video.
- **Incidencias resueltas.** Se corrigió el destello sin estilos con la carga previa de la hoja, la incompatibilidad de cargar las distribuciones UMD como módulos y el 404 de `room4.jpg` en móvil. Se compactó la cabecera horizontal y se ajustó el encuadre de foto y titulares tras revisar las capturas.
- **Límites.** En la base se observaron 404 de fondos móviles de Centro de convergencia y Universo de marcas. Se acotó la corrección a la sala especial. Las pruebas de regresión de video no equivalen a validación en Safari ni en dispositivos reales. Esta transferencia verificó las referencias de Git y la coincidencia de los módulos y CSS de Fichaje servidos por Pages con el commit funcional.

## 6. Ejecutar, visualizar y continuar

1. Abre [DEV publicado](https://andefla.github.io/Credismart-juego-dev/). Escritorio: **Iniciar experiencia → En acción**. Móvil: **Ver espacios → La convergencia en acción** o el marcador ★ desde el mapa.
2. Desplázate dentro del recuadro hasta El insight y vuelve hacia arriba para verificar la reversión. Usa el control habitual para volver a la ciudad.
3. Para ejecutar localmente en un checkout nuevo, usa:

   ```sh
   git clone --branch creative-motion-071 https://github.com/andefla/Credismart-juego-dev.git
   cd Credismart-juego-dev
   python3 -m http.server 8765
   ```

   Abre `http://localhost:8765/`. Para reproducir exactamente la primera implementación, consulta el commit funcional completo de la tabla. La [vista previa privada de Cloud](https://ed0af194cf548191bb295d43b423d8e3--3000--preview.chatgpt.site/) depende del entorno y del acceso de su propietario. [Capturas y grabación respaldadas](evidencia-071/).

**Continuidad recomendada.** Revisar primero el corte amarillo–azul, la legibilidad y el ritmo en una presentación real. Tras aprobación, extender el artículo existente con escenas semánticas y sus propias capas. Recuperar de 0.7.0 el catálogo y la carga manual y diferida del video de calle, ejecución, etiquetas y audio Momento gol. Descargar y reproducir esos medios solo al solicitarlos y liberar su fuente al salir. Validar las denominaciones de las cifras contra los materiales fuente y mantener separados sus indicadores. Conservar el fondo original, mantener el caso fuera del progreso y exigir evidencia de reversión, teclado, cierre y movimiento reducido antes de publicar otro corte. Trabajar en una rama autorizada y verificar Pages antes de cualquier actualización.
