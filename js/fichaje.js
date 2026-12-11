import {assets} from './fichaje-assets.js';

function art(key, className, alt = '', eager = false) {
  const src = new URL(assets[key], import.meta.url);
  return `<img class="${className}" src="${src}" alt="${alt}" loading="${eager ? 'eager' : 'lazy'}" decoding="async" draggable="false">`;
}

export function mountFichaje(container) {
  container.tabIndex = 0;
  container.setAttribute('role', 'region');
  container.setAttribute('aria-label', 'Fichaje Nacional · recorrido editorial');
  container.innerHTML = `
    <article class="fn">
      <section class="fn-scene fn-opening" aria-labelledby="fn-title">
        <div class="fn-stage">
          <div class="fn-texture" aria-hidden="true"></div>
          <div class="fn-ink" aria-hidden="true"></div>
          ${art('logo:fichaje', 'fn-mark', 'Fichaje Nacional', true)}
          <h3 class="fn-title" id="fn-title">
            <span class="fn-line"><span>Cuando una</span></span>
            <span class="fn-line"><span>etiqueta</span></span>
            <span class="fn-line"><span>puso a jugar</span></span>
            <span class="fn-line"><span>a todo un país.</span></span>
          </h3>
          ${art('etiqueta', 'fn-label', 'Etiqueta original de Águila', true)}
          ${art('personajes', 'fn-fans', 'Ilustración original de los tres hinchas', true)}
          <div class="fn-opening-foot">
            <span>Águila × Caracol Radio</span>
            <span class="fn-scroll-cue">Desplaza para recorrer <span aria-hidden="true">↓</span></span>
          </div>
        </div>
      </section>

      <section class="fn-scene fn-challenge" aria-labelledby="fn-challenge-title">
        <div class="fn-stage">
          <div class="fn-challenge-rule" aria-hidden="true"></div>
          <div class="fn-challenge-photo">
            ${art('image10.webp', 'fn-photo', 'Dos hinchas con camisetas amarillas de PRISA y Águila')}
          </div>
          <p class="fn-kicker">El reto</p>
          <h3 id="fn-challenge-title" class="fn-challenge-title">
            <span class="fn-number">8</span>
            <span class="fn-challenge-words">Años de<br> espera</span>
          </h3>
          <div class="fn-challenge-copy">
            <p>El regreso al Mundial no pedía una campaña más. <strong>Pedía una idea capaz de unir.</strong></p>
            <p>Después de ocho años, la Selección volvía al escenario más grande del fútbol. Águila debía transformar el patrocinio en pertenencia nacional.</p>
          </div>
        </div>
      </section>

      <section class="fn-scene fn-insight" aria-labelledby="fn-insight-title">
        <div class="fn-stage">
          <div class="fn-texture" aria-hidden="true"></div>
          <div class="fn-insight-photo">
            ${art('image13.webp', 'fn-photo', 'Hinchas celebrando con la bandera de Colombia')}
          </div>
          <div class="fn-insight-strip" aria-hidden="true">
            ${art('image34.webp', 'fn-photo')}
          </div>
          <p class="fn-kicker">El insight</p>
          <div class="fn-insight-copy">
            <h3 id="fn-insight-title">
              <span>El hincha colombiano no quiere ser <em>espectador.</em></span>
              <span class="fn-insight-line">Quiere sentir que</span>
              <strong class="fn-insight-flash">también juega.</strong>
            </h3>
            <p>Cuando juega la Selección, juega un país entero.</p>
          </div>
          <div class="fn-signature" aria-label="Águila, Caracol Radio y PRISA Media">
            ${art('logo:aguila', 'fn-aguila')}
            <span>Caracol Radio</span>
            ${art('logo:prisa', 'fn-prisa')}
          </div>
        </div>
      </section>
    </article>`;

  const root = container.firstElementChild;
  container.scrollTop = 0;

  let disposed = false;
  let stopMotion;
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  function enableMotion() {
    if (preference.matches) return;
    preference.removeEventListener('change', enableMotion);
    import('./fichaje-motion.js').then(async ({loadMotionDependencies, mountMotion}) => {
      if (disposed) return;
      await loadMotionDependencies();
      if (!disposed) stopMotion = mountMotion(root, container);
    }).catch((error) => console.warn('Fichaje se abrió sin animación avanzada.', error));
  }
  preference.addEventListener('change', enableMotion);
  enableMotion();

  return () => {
    disposed = true;
    preference.removeEventListener('change', enableMotion);
    stopMotion?.();
    container.removeAttribute('tabindex');
    container.removeAttribute('role');
    container.removeAttribute('aria-label');
    container.scrollTop = 0;
  };
}
