const experiences = [
  {
    capability: 'Convocatoria',
    brand: 'Radioacktiva',
    title: 'Movilizar audiencias',
    value: 'Radioacktiva presenta el alcance de su comunidad en distintos canales. Esa capacidad de convocatoria permite reunir a la audiencia alrededor de una experiencia compartida.',
    file: 'radioacktiva',
    wide: true
  },
  {
    capability: 'Conexión internacional',
    brand: 'LOS40',
    title: 'Conectar a través de fronteras',
    value: 'LOS40 muestra cómo la música y una comunidad compartida conectan audiencias de distintos países.',
    file: 'los40'
  },
  {
    capability: 'Exclusividad y emoción',
    brand: 'Bésame',
    title: 'Un encuentro íntimo con Santiago Cruz',
    value: 'Un formato cercano entre artista y público crea un espacio para compartir una experiencia musical.',
    file: 'besame'
  },
  {
    capability: 'Cercanía territorial',
    brand: 'Tropicana',
    title: 'Una noche con la Tropa Roja',
    value: 'La presencia en calle conecta con las personas en sus propios espacios y acompaña las tradiciones de sus comunidades.',
    file: 'tropicana'
  },
  {
    capability: 'Diálogo y comunidad',
    brand: 'Bésame · Caracol Radio',
    title: 'Reunir audiencias alrededor de ideas',
    value: 'El foro de emprendimiento de Bésame y Caracol Radio muestra cómo PRISA Media lleva la conversación a un encuentro presencial. Un formato que reúne voces, historias y público alrededor de temas que importan a su comunidad.',
    file: 'foro-besame'
  }
];

export function mountArena(pane, mountPlayer, releaseVideos) {
  const section = document.createElement('section');
  section.className = 'arena';
  pane.replaceChildren(section);

  function showGallery(restore) {
    section.innerHTML = `
      <header class="arena-intro">
        <h3>Hay cosas que no basta con escuchar. Hay que vivirlas.</h3>
        <p>Trascendemos las ondas y las pantallas para conectar marcas y personas en escenarios reales. Desde grandes convocatorias hasta encuentros íntimos, desde conexiones internacionales hasta el corazón de nuestros barrios.</p>
      </header>
      <div class="arena-choices">${experiences.map(({capability,brand,title,file},index) => `
        <article class="arena-option">
          <img src="assets/arena/${file}.webp" loading="lazy" decoding="async" alt="">
          <div class="arena-option-copy">
            <p class="arena-capability">${capability}</p>
            <h4>${title}</h4>
            <p>${brand}</p>
            <button type="button" data-arena-video="${index}">▶ Ver experiencia<span class="arena-sr"> · ${title}</span></button>
          </div>
        </article>`).join('')}</div>`;
    pane.scrollTop = 0;
    if (restore !== undefined) section.querySelector(`[data-arena-video="${restore}"]`)?.focus();
  }

  section.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;
    if ('arenaBack' in button.dataset) {
      releaseVideos();
      showGallery(Number(button.dataset.arenaBack));
    } else if ('arenaVideo' in button.dataset) {
      const index = Number(button.dataset.arenaVideo);
      const {title,capability,brand,value,file,wide} = experiences[index];
      section.innerHTML = `<div class="arena-detail">
        <button type="button" data-arena-back="${index}">← Volver a experiencias</button>
        <div class="arena-screen${wide ? ' arena-screen-wide' : ''}">
          <div data-arena-player></div>
          <div class="arena-story"><p class="arena-capability">${capability}</p><h3>${title}</h3>
          <p>${brand}</p><p>${value}</p></div>
        </div>
      </div>`;
      pane.scrollTop = 0;
      mountPlayer(section.querySelector('[data-arena-player]'), {
        src: `assets/arena/${file}.mp4`,
        poster: `assets/arena/${file}.webp`,
        name: title,
        autoplay: true
      });
      section.querySelector('[data-arena-back]').focus({preventScroll:true});
    }
  });
  showGallery();
}
