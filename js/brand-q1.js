// Las rutas se resuelven desde este módulo. Un recorte puede compartir el
// encuadre de la fotografía o usar su propia posición mediante CSS.
const art = {
  enero: {photo: '../assets/brand-q1/compra.webp', cutout: null, label: 'Una mujer revisa un celular en una tienda'},
  carnaval: {photo: '../assets/brand-q1/barranquilla.webp', cutout: null, label: 'Un bailarín con traje multicolor en el Carnaval de Barranquilla'},
  casa: {photo: '../assets/brand-q1/casa.webp', cutout: null, label: 'Invitados conversan durante una grabación en Casa PRISA'},
  marzo: {photo: '../assets/brand-q1/foro.webp', cutout: null, label: 'Participantes del foro posan frente al público en el auditorio'}
};

function imageLayer(source, name, alt) {
  return `<img class="${name}" src="${new URL(source, import.meta.url)}" alt="${alt}" loading="lazy" decoding="async">`;
}

function stage(key, title, heading = 'h3') {
  const {photo, cutout, label} = art[key];
  return `<div class="q1-stage" data-art="${key}">
    <div class="q1-image">
      ${photo ? imageLayer(photo, 'q1-photo', label) : `<p class="q1-pending">Fotografía pendiente <span>${label}</span></p>`}
    </div>
    <${heading} class="q1-month" id="q1-${key}">${title}</${heading}>
    ${cutout ? imageLayer(cutout, 'q1-cutout', '') : ''}
  </div>`;
}

export function mountBrandQ1(container) {
  container.tabIndex = 0;
  container.setAttribute('role', 'region');
  container.setAttribute('aria-label', 'Propuesta CrediSmart · Primer trimestre 2027');
  container.innerHTML = `
    <article class="q1">
      <header class="q1-opening">
        <h3><span>Construyamos juntos el</span><strong>2027</strong></h3>
        <p>Tres meses. Tres oportunidades.</p>
      </header>

      <section class="q1-chapter" aria-labelledby="q1-enero">
        ${stage('enero', 'Enero')}
        <div class="q1-copy">
          <p class="q1-verb">Impulsar.</p>
          <div><h4>Dinamizamos tu negocio.</h4>
          <p>Amplificamos tus promociones e incentivamos las ventas desde nuestro ecosistema de medios.</p></div>
        </div>
      </section>

      <section class="q1-chapter q1-february" aria-labelledby="q1-carnaval">
        ${stage('carnaval', 'Febrero')}
        <div class="q1-copy">
          <p class="q1-verb">Conectar.</p>
          <div><h4>Desde Barranquilla, con toda Colombia.</h4>
          <p>Contenidos, invitados, entrevistas y cubrimientos especiales con el patrocinio de CrediSmart. El Carnaval de Barranquilla será el punto de partida de una estrategia de posicionamiento nacional.</p></div>
        </div>
        <div class="q1-casa">
          ${stage('casa', 'Casa PRISA', 'h4')}
          <div class="q1-copy">
            <p class="q1-verb">Casa PRISA.</p>
            <div><h5>El lugar donde converge el Carnaval.</h5>
            <p>Una oportunidad para convertirte en patrocinador de nuestro punto de encuentro con talentos, invitados y protagonistas del Carnaval.</p></div>
          </div>
        </div>
      </section>

      <section class="q1-chapter" aria-labelledby="q1-marzo">
        ${stage('marzo', 'Marzo')}
        <div class="q1-copy">
          <p class="q1-verb">Inspirar.</p>
          <div><h4>Grandes conversaciones. Nuevas posibilidades.</h4>
          <div class="q1-capacity"><strong>400</strong><p>Personas de aforo previsto en nuestro foro para mujeres.</p></div>
          <p>Una oportunidad de patrocinio para construir cercanía y relevancia.</p></div>
        </div>
      </section>

      <footer class="q1-close">
        <h3><span>Impulsar.</span><span>Conectar.</span><span>Inspirar.</span></h3>
        <p>Así comienza nuestro 2027 juntos.</p>
      </footer>
    </article>`;

  container.scrollTop = 0;
  const root = container.firstElementChild;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let disposed = false;
  let motion;
  function enableMotion() {
    if (reduced.matches || motion || disposed) return;
    reduced.removeEventListener('change', enableMotion);
    import('./brand-q1-motion.js').then(async ({mountBrandMotion}) => {
      if (disposed) return;
      const stop = await mountBrandMotion(root, container);
      if (disposed) stop();
      else motion = stop;
    }).catch(() => {
      // The full editorial remains available if the effects cannot load.
    });
  }
  reduced.addEventListener('change', enableMotion);
  enableMotion();

  return () => {
    disposed = true;
    reduced.removeEventListener('change', enableMotion);
    motion?.();
    container.removeAttribute('tabindex');
    container.removeAttribute('role');
    container.removeAttribute('aria-label');
    container.scrollTop = 0;
  };
}
