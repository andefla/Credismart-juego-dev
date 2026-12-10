import {assets} from './fichaje-assets.js';

const chapters = ['El inicio', 'El reto', 'El insight', 'La jugada', 'En acción', 'El marcador', 'El legado'];
const steps = [
  ['Convocar', 'Radio + contenidos', 'image14.webp'],
  ['Movilizar', 'Van Caracol + zonas', 'image15.png'],
  ['Sostener', '6AM + santo y seña', 'image16.webp'],
  ['Emocionar', 'Llamadas + ganadores', 'image16.webp']
];
const blocks = [
  {title:'La calle', media:['calle_01.mp4','ejecucion_slide07.mp4'], images:['image15.png','image22.png','image23.png','image25.webp','image33.webp','image40.webp']},
  {title:'Momento gol', media:['momento_gol.mp3'], images:['image18.png']},
  {title:'Las etiquetas', media:['etiquetas.mp4'], images:['image35.webp','image36.png','image37.webp','image38.webp','image39.webp']}
];
const metrics = [
  ['+9.000','etiquetas',''],
  ['20','cupos gestionados en activación Caracol',''],
  ['4,7 M','páginas vistas','4.677.923'],
  ['414 K','de alcance en redes','413.927'],
  ['1,1 M','impresiones de audio','1.100.412']
];

function url(key) {
  return assets[key] ? new URL(assets[key], import.meta.url).href : '';
}

function picture(key, alt = '', className = '') {
  const src = url(key);
  return src ? `<img class="${className}" src="${src}" alt="${alt}" loading="lazy" decoding="async">` : '';
}

function photos(keys) {
  const images = keys.map((key) => picture(key)).join('');
  return images ? `<div class="fn-photos">${images}</div>` : '';
}

function selector(labels, active, name) {
  return `<div class="fn-selector" role="group" aria-label="${name}">${labels.map((label,index) =>
    `<button type="button" data-selector="${index}" aria-pressed="${index === active}">${label}</button>`).join('')}</div>`;
}

function releaseMedia(root) {
  for (const media of root.querySelectorAll('video, audio')) {
    media.pause();
    media.removeAttribute('src');
    media.load();
  }
}

export function mountFichaje(container) {
  let chapter = 0;
  let step = 0;
  let block = 0;
  container.innerHTML = `<section class="fn" aria-label="Fichaje Nacional">
    <header class="fn-header"><p>Fichaje Nacional</p><output aria-live="polite"></output></header>
    <nav class="fn-chapters" aria-label="Capítulos">${chapters.map((name,index) =>
      `<button type="button" data-chapter="${index}"><span>${String(index+1).padStart(2,'0')}</span> ${name}</button>`).join('')}</nav>
    <article class="fn-article"></article>
    <footer class="fn-footer"><button type="button" data-move="-1">← Anterior</button><button type="button" data-move="1">Siguiente →</button></footer>
  </section>`;
  const root = container.firstElementChild;
  const article = root.querySelector('article');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const title = (text) => `<h3 tabindex="-1">${text}</h3>`;
  const copy = (text) => `<p class="fn-copy">${text}</p>`;

  function action() {
    const selected = blocks[block];
    const options = selected.media.filter((key) => url(key)).map((key) => {
      const label = {'calle_01.mp4':'La calle','ejecucion_slide07.mp4':'La ejecución','etiquetas.mp4':'Las etiquetas','momento_gol.mp3':'Momento gol'}[key];
      const poster = url(`poster:${key}`);
      return `<button type="button" data-media="${key}">${poster ? `<img src="${poster}" alt="" loading="lazy">` : ''}<span>Reproducir ${label}</span></button>`;
    }).join('');
    return title('La historia empezó a suceder en la radio.') +
      selector(blocks.map(({title}) => title),block,'En acción') +
      `<h4>${selected.title}</h4>` +
      (options ? `<div class="fn-media-options">${options}</div><div class="fn-media"></div>` : '') +
      (block === 1 ? '<div class="fn-wave" aria-hidden="true"></div>' : '') +
      (block === 0 ? `<details><summary>Ruta de la semana</summary>
        <dl class="fn-route"><dt>Lunes</dt><dd>Suba</dd><dt>Martes</dt><dd>Engativá y Fontibón</dd>
        <dt>Miércoles</dt><dd>Kennedy y Bosa</dd><dt>Jueves</dt><dd>Chapinero y Teusaquillo</dd>
        <dt>Viernes</dt><dd>Caracol Radio</dd></dl></details>
        ${copy('Producción y pauta, logística territorial, validación y coordinación editorial y comercial.')}` : '') +
      photos(selected.images);
  }

  const panels = [
    () => `<div class="fn-cover">${picture('logo:fichaje','Fichaje Nacional','fn-case-logo')}
      ${title('Cuando una etiqueta puso a jugar a todo un país.')}
      <div class="fn-cover-art">${picture('personajes','Personajes de Fichaje Nacional')}${picture('etiqueta','Etiqueta original')}</div>
      <div class="fn-logos">${url('logo:prisa') ? picture('logo:prisa','PRISA Media') : '<span>PRISA Media</span>'}
      ${url('logo:aguila') ? picture('logo:aguila','Águila') : '<span>Águila</span>'}
      <span>Caracol Radio</span><img src="credismart.png" alt="CrediSmart" loading="lazy"></div></div>`,
    () => `<div class="fn-split"><div>${title('Transformar patrocinio en pertenencia.')}
      ${copy('Después de ocho años, la Selección volvía al escenario más grande del fútbol. Águila necesitaba una idea capaz de unir.')}</div>
      ${picture('image10.webp')}</div>`,
    () => `<div class="fn-insight">${picture('image13.webp')}<div>${title('El hincha colombiano no quiere ser espectador. Quiere sentir que también juega.')}
      ${copy('La camiseta es barrio, música, humor y cultura.')}
      <details><summary>La posibilidad de participar</summary>${picture('etiqueta','Etiqueta original')}
      ${copy('Una etiqueta abrió la posibilidad de participar.')}</details></div></div>`,
    () => title('No vendimos formatos aislados. Construimos un recorrido de participación.') +
      selector(steps.map(([label]) => label),step,'Etapas de la jugada') +
      `<div class="fn-step"><div><h4>${steps[step][0]}</h4>${copy(steps[step][1])}</div>${picture(steps[step][2])}</div>` +
      copy('Cada contacto empujaba al siguiente.'),
    action,
    () => title('La pasión también se mide.') + `<dl class="fn-score">${metrics.map(([value,label,detail]) =>
      `<div><dt>${label}</dt><dd><strong>${value}</strong>${detail ? `<small>${detail}</small>` : ''}</dd></div>`).join('')}</dl>
      <details><summary>Ver detalle del reporte</summary>
      <dl class="fn-route"><dt>Reproducciones</dt><dd>482.245</dd><dt>Usuarios únicos del epígrafe</dt><dd>318.272</dd>
      <dt>Interacciones</dt><dd>8.091</dd><dt>Engagement</dt><dd>2,0 %</dd></dl></details>
      <p class="fn-source">Fuente: reporte final interno Fichaje Águila, 26 de abril–5 de junio de 2026. Audio: Tritón.</p>`,
    () => title('No entregamos solo un premio. Hicimos que una marca formara parte de un sueño.') +
      copy('Pasión cultural + mecánica simple + convergencia = plataforma de participación.') +
      photos(['image34.webp','image37.webp','image40.webp'])
  ];

  function render(focus) {
    releaseMedia(article);
    article.dataset.chapter = chapter;
    article.innerHTML = panels[chapter]();
    if (!reducedMotion.matches) {
      article.animate([{opacity:.72,translate:'0 5px'},{opacity:1,translate:'0 0'}],{duration:240});
      const scores = article.querySelectorAll('.fn-score strong');
      scores.forEach((value,index) => value.animate(
        [{opacity:.25,transform:'translateY(5px)'},{opacity:1,transform:'translateY(0)'}],
        {duration:250,delay:index*35,fill:'backwards'}
      ));
    }
    root.querySelector('output').textContent = `${chapter+1} / ${chapters.length}`;
    for (const [index,button] of [...root.querySelectorAll('[data-chapter]')].entries()) {
      if (index === chapter) button.setAttribute('aria-current','step');
      else button.removeAttribute('aria-current');
    }
    root.querySelector('[data-move="-1"]').disabled = chapter === 0;
    root.querySelector('[data-move="1"]').disabled = chapter === chapters.length-1;
    if (focus === 'heading') {
      article.querySelector('h3').focus({preventScroll:true});
      root.scrollIntoView({block:'start'});
    }
    if (focus === 'selector') article.querySelector('[aria-pressed="true"]').focus({preventScroll:true});
  }

  function play(key, trigger) {
    const slot = article.querySelector('.fn-media');
    releaseMedia(slot);
    const audio = key.endsWith('.mp3');
    const media = document.createElement(audio ? 'audio' : 'video');
    media.controls = true;
    media.preload = 'none';
    if (!audio) {
      media.playsInline = true;
      const poster = url(`poster:${key}`);
      if (poster) media.poster = poster;
    }
    const status = document.createElement('p');
    status.setAttribute('role','status');
    const retry = document.createElement('button');
    retry.type = 'button';
    retry.textContent = 'Reintentar';
    retry.hidden = true;
    slot.replaceChildren(media,status,retry);
    const failed = () => {
      if (!media.isConnected) return;
      status.textContent = 'No se pudo reproducir el archivo.';
      retry.hidden = false;
    };
    function request() {
      retry.hidden = true;
      status.textContent = 'Cargando…';
      media.src = url(key);
      media.play().catch((error) => {
        if (error.name !== 'AbortError' && error.name !== 'NotAllowedError') failed();
        if (error.name === 'NotAllowedError' && media.isConnected) {
          status.textContent = 'Pulsa reproducir en el reproductor.';
        }
      });
    }
    retry.addEventListener('click',request);
    media.addEventListener('error',failed);
    media.addEventListener('playing',() => { status.textContent = ''; });
    request();
    trigger.focus({preventScroll:true});
    slot.scrollIntoView({block:'nearest'});
  }

  if (url('image1.webp')) root.style.setProperty('--fn-texture',`url("${url('image1.webp')}")`);
  root.addEventListener('click',(event) => {
    const button = event.target.closest('button');
    if (!button) return;
    const {chapter:next,move,selector:selected,media} = button.dataset;
    if (next !== undefined || move !== undefined) {
      chapter = next !== undefined ? Number(next) : chapter + Number(move);
      render('heading');
    } else if (selected !== undefined) {
      if (chapter === 3) step = Number(selected);
      if (chapter === 4) block = Number(selected);
      render('selector');
    } else if (media) {
      play(media,button);
    }
  });
  render();
  return () => releaseMedia(root);
}
