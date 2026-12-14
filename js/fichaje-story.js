import {assets} from './fichaje-assets.js';
import {peaks} from './fichaje-waveform.js';

const asset = (name) => new URL(assets[name], import.meta.url).href;
const stages = [
  ['Convocar', 'Radio y contenidos que impulsaron la participación.'],
  ['Movilizar', 'Van Caracol y presencia territorial que acercaron la oportunidad a los hinchas.'],
  ['Sostener', 'La programación de 6AM y el santo y seña mantuvieron la expectativa.'],
  ['Emocionar', 'Las llamadas y los ganadores convirtieron la expectativa en emoción.']
];
const route = [
  ['Lunes', 'Suba'], ['Martes', 'Engativá y Fontibón'], ['Miércoles', 'Kennedy y Bosa'],
  ['Jueves', 'Chapinero y Teusaquillo'], ['Viernes', 'Caracol Radio']
];
const metrics = [
  [9000, 'etiquetas recolectadas', '+'], [20, 'cupos gestionados', ''],
  [4677923, 'páginas vistas', ''], [1100412, 'impresiones de audio', ''],
  [482245, 'reproducciones en redes', ''], [413927, 'de alcance en redes', ''],
  [318272, 'usuarios únicos del epígrafe', '']
];
const number = new Intl.NumberFormat('es-CO', {minimumIntegerDigits: 1, useGrouping: 'always'});
export const scoreText = (value, prefix) => prefix + number.format(value);

function clip(file, heading, description) {
  return `<figure class="fn-clip">
    <div class="fn-video-frame" data-clip="${file}">
      <img src="${asset('poster:' + file)}" alt="" loading="lazy" decoding="async">
      <button type="button" data-insert-video aria-label="Reproducir ${heading}">▶ Reproducir</button>
    </div>
    <figcaption><h4>${heading}</h4><p>${description}</p></figcaption>
  </figure>`;
}

export function story(art) {
  return `
    <section class="fn-scene fn-continuation fn-play" aria-labelledby="fn-play-title">
      <div class="fn-story-head">
        <p class="fn-kicker">La gran jugada</p>
        <h3 id="fn-play-title">De una etiqueta a una oportunidad.</h3>
        <p>La etiqueta de Águila fue el punto de partida. La convocatoria llegó a los hinchas por radio y contenidos, se trasladó a la calle con la recolección de etiquetas y culminó con las llamadas a los ganadores.</p>
      </div>
      <div class="fn-play-layout">
        <div class="fn-play-art">${art('etiqueta','fn-play-label','Etiqueta original de Águila')}</div>
        <ol class="fn-steps">${stages.map(([title,copy]) => `<li><h4>${title}</h4><p>${copy}</p></li>`).join('')}</ol>
      </div>
      <p class="fn-statement">No vendimos formatos aislados. Construimos un recorrido de participación.</p>
      <p>Cada punto de contacto impulsaba al siguiente.</p>
    </section>

    <section class="fn-scene fn-continuation fn-field" aria-labelledby="fn-field-title">
      <div class="fn-story-head">
        <p class="fn-kicker">La convergencia en acción</p>
        <h3 id="fn-field-title">De la radio a la calle.</h3>
        <p>La radio convocó y los contenidos digitales amplificaron la campaña. La Van Caracol llevó la activación a los barrios: los hinchas se acercaron, se recogieron etiquetas y las llamadas conectaron el recorrido con sus ganadores.</p>
      </div>
      ${clip('ejecucion_slide07.mp4','La convocatoria en movimiento','La ejecución de la campaña, de la convocatoria a la presencia en calle.')}
      <div class="fn-route">
        ${art('image15.png','fn-route-photo','Registro original de la activación')}
        <div><h4>La ruta en Bogotá</h4><dl>${route.map(([day,place]) => `<div><dt>${day}</dt><dd>${place}</dd></div>`).join('')}</dl></div>
      </div>
      ${clip('calle_01.mp4','Encuentro con los hinchas','Un registro de la activación en calle y de la participación alrededor de Fichaje Nacional.')}
      ${clip('etiquetas.mp4','Las etiquetas recolectadas','La etiqueta que abrió la historia reaparece como registro tangible de la participación.')}
    </section>

    <section class="fn-scene fn-continuation fn-goal" aria-labelledby="fn-goal-title">
      <div class="fn-story-head">
        <p class="fn-kicker">El momento gol</p>
        <h3 id="fn-goal-title">Hay momentos que no se explican. Se escuchan.</h3>
        <p>Las llamadas llevaron la expectativa a su momento más personal: la voz de quienes vivieron la campaña.</p>
      </div>
      <div class="fn-goal-layout">
        ${art('image18.png','fn-goal-photo')}
        <div class="fn-audio" role="group" aria-label="Reproductor de Momento gol">
          <div class="fn-wave" aria-hidden="true">${peaks.map((peak) => `<i style="--amplitude:${peak}"></i>`).join('')}</div>
          <label class="fn-seek">Posición del audio <input type="range" data-seek min="0" max="182.95" step=".1" value="0"></label>
          <div class="fn-audio-controls">
            <button type="button" data-audio-toggle>Reproducir</button>
            <span class="fn-audio-time"><span data-elapsed>0:00</span> / <span data-duration>3:03</span></span>
            <label>Volumen <input type="range" data-volume min="0" max="1" step=".05" value="1"></label>
          </div>
          <p data-audio-status role="status"></p>
        </div>
      </div>
    </section>

    <section class="fn-scene fn-continuation fn-scoreboard" aria-labelledby="fn-score-title">
      <div class="fn-story-head"><p class="fn-kicker">El marcador final</p><h3 id="fn-score-title">La pasión también se mide.</h3></div>
      <dl class="fn-scores">${metrics.map(([value,label,prefix]) => `<div>
        <dt>${label}</dt><dd aria-label="${prefix ? 'Más de ' : ''}${number.format(value)}">
          <span aria-hidden="true" data-score="${value}" data-prefix="${prefix}">${scoreText(value,prefix)}</span>
        </dd></div>`).join('')}</dl>
      <p class="fn-score-source">Periodo del reporte digital: 26 de abril al 5 de junio de 2026.</p>
    </section>

    <section class="fn-scene fn-continuation fn-legacy" aria-labelledby="fn-legacy-title">
      <div class="fn-legacy-collage" aria-hidden="true">
        ${art('image34.webp','fn-legacy-main')}${art('image37.webp','fn-legacy-cut')}${art('image40.webp','fn-legacy-last')}
      </div>
      <div class="fn-story-head">
        <p class="fn-kicker">El legado</p>
        <h3 id="fn-legacy-title">Una marca convocó a un país.</h3>
        <p>La convergencia convirtió esa convocatoria en participación, emoción y resultados. PRISA Media conectó radio, contenidos digitales y activación territorial en una sola experiencia.</p>
        <p class="fn-statement">Eso sucede cuando los medios dejan de actuar por separado y comienzan a jugar en equipo.</p>
      </div>
    </section>`;
}

const time = (seconds) => {
  const value = Math.max(0, Math.round(seconds));
  return `${Math.floor(value / 60)}:${String(value % 60).padStart(2,'0')}`;
};

export function mountStoryMedia(root) {
  const lifecycle = new AbortController();
  const listen = (target,event,callback) => target.addEventListener(event,callback,{signal:lifecycle.signal});
  let active;
  const audio = document.createElement('audio');
  audio.preload = 'none';
  const players = new Set([audio]);

  function activate(media) {
    for (const player of players) if (player !== media && !player.paused) player.pause();
    active = media;
  }
  function release(media) {
    media.pause();
    media.removeAttribute('src');
    media.load();
  }

  for (const frame of root.querySelectorAll('[data-clip]')) {
    const button = frame.querySelector('button');
    const file = frame.dataset.clip;
    listen(button,'click',() => {
      const video = document.createElement('video');
      video.controls = true;
      video.playsInline = true;
      video.preload = 'none';
      video.poster = asset('poster:' + file);
      video.setAttribute('aria-label',button.getAttribute('aria-label').replace('Reproducir ', ''));
      const status = document.createElement('p');
      status.setAttribute('role','status');
      status.className = 'fn-video-status';
      const retry = document.createElement('button');
      retry.type = 'button';
      retry.textContent = 'Reintentar';
      retry.hidden = true;
      function play() {
        retry.hidden = true;
        status.textContent = '';
        activate(video);
        video.src = asset(file);
        video.play().catch((error) => {
          if (error.name === 'AbortError' || active !== video) return;
          status.textContent = error.name === 'NotAllowedError'
            ? 'Usa el control de reproducción del video.' : 'No se pudo cargar el video.';
          retry.hidden = error.name === 'NotAllowedError';
        });
      }
      listen(video,'play',() => activate(video));
      listen(video,'error',() => { status.textContent = 'No se pudo cargar el video.'; retry.hidden = false; });
      listen(retry,'click',play);
      players.add(video);
      frame.replaceChildren(video,status,retry);
      video.focus({preventScroll:true});
      play();
    });
  }

  const panel = root.querySelector('.fn-audio');
  const find = (name) => panel.querySelector(`[data-${name}]`);
  const toggle = find('audio-toggle');
  const seek = find('seek');
  const volume = find('volume');
  const status = find('audio-status');
  panel.append(audio);
  let frame = 0;
  let pendingPosition = 0;
  function update() {
    const duration = Number.isFinite(audio.duration) ? audio.duration : Number(seek.max);
    const position = audio.readyState ? audio.currentTime : pendingPosition;
    seek.max = duration;
    seek.value = position;
    seek.setAttribute('aria-valuetext',time(position));
    find('elapsed').textContent = time(position);
    find('duration').textContent = time(duration);
    panel.style.setProperty('--played',`${position / duration * 100}%`);
    toggle.textContent = audio.paused ? 'Reproducir' : 'Pausar';
    panel.classList.toggle('is-playing', !audio.paused);
  }
  function tick() {
    update();
    if (!audio.paused) frame = requestAnimationFrame(tick);
  }
  listen(toggle,'click',() => {
    if (!audio.paused) { audio.pause(); return; }
    status.textContent = '';
    activate(audio);
    if (!audio.hasAttribute('src') || audio.error) audio.src = asset('momento_gol.mp3');
    audio.play().catch((error) => {
      if (error.name !== 'AbortError' && active === audio) status.textContent = 'No se pudo reproducir. Pulsa Reproducir para reintentar.';
    });
  });
  listen(audio,'loadedmetadata',() => { if (pendingPosition) audio.currentTime = pendingPosition; update(); });
  listen(audio,'play',() => { activate(audio); cancelAnimationFrame(frame); tick(); });
  for (const event of ['pause','ended','seeked']) listen(audio,event,() => { if (audio.paused) cancelAnimationFrame(frame); update(); });
  listen(audio,'error',() => { status.textContent = 'No se pudo cargar el audio. Pulsa Reproducir para reintentar.'; });
  listen(seek,'input',() => {
    pendingPosition = Number(seek.value);
    if (audio.readyState) audio.currentTime = pendingPosition;
    update();
  });
  listen(volume,'input',() => {
    const level = Number(volume.value);
    audio.volume = level;
    if (audio.volume !== level) status.textContent = 'Ajusta el volumen con los controles del dispositivo.';
  });
  update();
  return () => {
    lifecycle.abort();
    cancelAnimationFrame(frame);
    players.forEach(release);
  };
}
