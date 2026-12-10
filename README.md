# Un mundo de convergencia · Premium 0.6.0

La rama publicada `premium-v050` contiene la experiencia móvil 0.6.0 y el modo presentación de escritorio heredado de la 0.5.0. El commit de restauración de la 0.5.0 es `d1380d107d179f6adbdf1369c32f18d4939c375a`.

- [Versión original](https://andefla.github.io/Credismart-juego/)
- [Versión experimental](https://andefla.github.io/Credismart-juego-dev/)
- [Comparativa, grabación y ficha de entrega](https://andefla.github.io/Credismart-juego-dev/evidencia/)

## Explorar desde el celular

Elige **Explorar la ciudad** o **Ver espacios**. Arrastra y pellizca para navegar en el mapa, o usa sus botones de zoom. Alterna entre **Mapa** y **Espacios** para abrir las cinco salas desde la vista que prefieras. **Caminar** permite mover el personaje al tocar el suelo. Tocar un edificio o una sala abre su contenido directamente.

## Presentar desde el computador

1. Abre la versión experimental en una pestaña de escritorio. Activa **Modo presentación** y luego **Iniciar experiencia**.
2. Usa `1` a `5` desde la ciudad o selecciona los edificios en el mapa o en la barra. Las flechas siguen moviendo al personaje libremente. Vuelve con el botón de la sala o con `Esc` cuando el navegador entregue esa tecla a la experiencia.
3. En Convergencia, selecciona **Reproducir**. En Marcas, cada tarjeta inicia su video. Si falla, **Reintentar** vuelve a solicitar el archivo.
4. Tras visitar las cuatro zonas principales, usa **Ver despedida** cuando quieras terminar. La sala especial es opcional. En la despedida, **Volver a vivir la experiencia** restablece el recorrido.

## Estructura

`index.html` contiene la estructura del sitio y las pantallas de campaña. `css/original.css` conserva los estilos base y `css/experience.css` da forma al modo presentación y las salas. `js/experience.js` coordina el recorrido, `js/city.js` dibuja y anima la ciudad, y `js/rooms.js` administra las salas, datos y videos. `assets/city/` contiene el mapa original extraído del HTML y un atlas sin pérdida con los 16 fotogramas existentes alineados por el pie.

Se puede servir la carpeta con cualquier servidor HTTP estático. GitHub Pages puede utilizar la raíz de la rama como origen. Las imágenes y los seis MP4 institucionales originales permanecen en las rutas de la campaña.
